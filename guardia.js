(function () {
  const CLAVE_ACCESO = "recetario_acceso_v1";
  const PROJECT_ID = "recetario-saludable-9f05e";
  const API_KEY = "AIzaSyCVvZnjNKRxhr9FkZL-yiQpvNFJk7iZkV8";

  function redirigirAlInicio() {
    try {
      document.documentElement.style.display = "none";
    } catch (e) {}
    window.location.replace("index.html");
  }

  function obtenerAccesoLocal() {
    try {
      const raw = localStorage.getItem(CLAVE_ACCESO);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (
        data &&
        typeof data.codigo === "string" &&
        data.codigo.trim().length >= 4 &&
        typeof data.dispositivoId === "string" &&
        data.dispositivoId.trim().length >= 8
      ) {
        return data;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  // 1. Bloqueo inmediato antes de renderizar la receta o reproducir audios
  const acceso = obtenerAccesoLocal();
  if (!acceso) {
    redirigirAlInicio();
    return;
  }

  // Si es una prueba temporal ya vencida, redirige a index.html para mostrar el aviso y pedir código definitivo
  if (typeof acceso.vencePruebaEn === "number" && Date.now() >= acceso.vencePruebaEn) {
    redirigirAlInicio();
    return;
  }

  // 2. Revalida si el usuario regresa usando el botón Atrás del navegador
  window.addEventListener("pageshow", function (evento) {
    if (evento.persisted) {
      const actual = obtenerAccesoLocal();
      if (!actual || (typeof actual.vencePruebaEn === "number" && Date.now() >= actual.vencePruebaEn)) {
        redirigirAlInicio();
      }
    }
  });

  // 3. Verificación en segundo plano contra Firestore (revocación o fin de prueba)
  if (location.protocol.startsWith("http")) {
    const url =
      "https://firestore.googleapis.com/v1/projects/" +
      PROJECT_ID +
      "/databases/(default)/documents/codigos_acceso/" +
      encodeURIComponent(acceso.codigo.trim().toUpperCase()) +
      "?key=" +
      encodeURIComponent(API_KEY);

    fetch(url, { cache: "no-store" })
      .then(function (res) {
        if (res.status === 404) {
          try {
            localStorage.removeItem(CLAVE_ACCESO);
          } catch (e) {}
          redirigirAlInicio();
          return null;
        }
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (doc) {
        if (!doc || !doc.fields) return;

        const activo = doc.fields.activo && doc.fields.activo.booleanValue === true;
        const dispositivoRegistrado =
          doc.fields.dispositivoId && doc.fields.dispositivoId.stringValue;

        if (!activo || dispositivoRegistrado !== acceso.dispositivoId) {
          try {
            localStorage.removeItem(CLAVE_ACCESO);
          } catch (e) {}
          redirigirAlInicio();
          return;
        }

        let duracionHoras = null;
        if (doc.fields.duracionHoras) {
          if (doc.fields.duracionHoras.integerValue !== undefined) {
            duracionHoras = Number(doc.fields.duracionHoras.integerValue);
          } else if (doc.fields.duracionHoras.doubleValue !== undefined) {
            duracionHoras = Number(doc.fields.duracionHoras.doubleValue);
          }
        }

        if (duracionHoras && duracionHoras > 0) {
          let venceMs = typeof acceso.vencePruebaEn === "number" ? acceso.vencePruebaEn : null;
          if (doc.fields.usadoEn && doc.fields.usadoEn.timestampValue) {
            const usadoMs = Date.parse(doc.fields.usadoEn.timestampValue);
            if (!isNaN(usadoMs)) {
              venceMs = usadoMs + duracionHoras * 3600 * 1000;
            }
          }
          if (typeof venceMs === "number") {
            if (Date.now() >= venceMs) {
              redirigirAlInicio();
              return;
            }
            if (acceso.vencePruebaEn !== venceMs) {
              try {
                acceso.vencePruebaEn = venceMs;
                localStorage.setItem(CLAVE_ACCESO, JSON.stringify(acceso));
              } catch (e) {}
            }
          }
        } else if (typeof acceso.vencePruebaEn === "number") {
          try {
            acceso.vencePruebaEn = null;
            localStorage.setItem(CLAVE_ACCESO, JSON.stringify(acceso));
          } catch (e) {}
        }
      })
      .catch(function () {
        // Si el teléfono está sin señal momentáneamente, conserva el acceso ya validado
      });
  }

  // 4. Respaldo automático de audio de introducción cuando iOS bloquea el autoplay
  if (typeof HTMLMediaElement !== "undefined" && HTMLMediaElement.prototype.play) {
    const playOriginal = HTMLMediaElement.prototype.play;
    const CLAVE_INTRO_IOS = "recetario_ios_intro_" + location.pathname + location.search;

    let audioIntroPendiente = null;
    let audioIntroSonando = null;
    let barraIntroEl = null;

    function yaVioIntroIOS() {
      try {
        return sessionStorage.getItem(CLAVE_INTRO_IOS) === "1";
      } catch (e) {
        return false;
      }
    }

    function marcarIntroIOS() {
      try {
        sessionStorage.setItem(CLAVE_INTRO_IOS, "1");
      } catch (e) {}
    }

    function esErrorAutoplay(err) {
      if (!err) return false;
      const nombre = String(err.name || "");
      const msg = String(err.message || "").toLowerCase();
      return (
        nombre === "NotAllowedError" ||
        msg.indexOf("not allowed") !== -1 ||
        msg.indexOf("user didn't interact") !== -1 ||
        msg.indexOf("gesture") !== -1
      );
    }

    function ocultarBarraIntro() {
      if (barraIntroEl && barraIntroEl.parentNode) {
        barraIntroEl.parentNode.removeChild(barraIntroEl);
      }
      barraIntroEl = null;
      audioIntroPendiente = null;
    }

    function detenerIntroFlotante(marcarVista) {
      if (audioIntroSonando) {
        try {
          audioIntroSonando.pause();
          audioIntroSonando.currentTime = 0;
        } catch (e) {}
        audioIntroSonando = null;
      }
      if (marcarVista) marcarIntroIOS();
      ocultarBarraIntro();
    }

    function mostrarBarraIntro(audioEl) {
      if (yaVioIntroIOS() || barraIntroEl) return;
      audioIntroPendiente = audioEl;

      function insertar() {
        if (!document.body || barraIntroEl) return;

        const contenedor = document.createElement("div");
        contenedor.id = "barra-intro-ios";
        contenedor.style.cssText = [
          "position:fixed",
          "left:50%",
          "bottom:calc(18px + env(safe-area-inset-bottom, 0px))",
          "transform:translateX(-50%)",
          "z-index:9999",
          "display:flex",
          "align-items:center",
          "gap:8px",
          "background:linear-gradient(135deg,#1b5e20,#2e7d32)",
          "color:#ffffff",
          "padding:8px 10px 8px 16px",
          "border-radius:999px",
          "box-shadow:0 8px 24px rgba(0,0,0,0.28)",
          "font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif",
          "max-width:calc(100vw - 28px)"
        ].join(";");

        const btnPlay = document.createElement("button");
        btnPlay.type = "button";
        btnPlay.textContent = "🔊 Escuchar introducción";
        btnPlay.style.cssText = [
          "background:none",
          "border:none",
          "color:#ffffff",
          "font-size:0.92rem",
          "font-weight:600",
          "cursor:pointer",
          "padding:4px 2px",
          "white-space:nowrap"
        ].join(";");

        const btnCerrar = document.createElement("button");
        btnCerrar.type = "button";
        btnCerrar.setAttribute("aria-label", "Cerrar");
        btnCerrar.textContent = "✕";
        btnCerrar.style.cssText = [
          "background:rgba(255,255,255,0.2)",
          "border:none",
          "color:#ffffff",
          "width:28px",
          "height:28px",
          "border-radius:50%",
          "font-size:0.85rem",
          "font-weight:700",
          "cursor:pointer",
          "display:flex",
          "align-items:center",
          "justify-content:center",
          "flex-shrink:0"
        ].join(";");

        btnPlay.addEventListener("click", function () {
          if (audioIntroSonando === audioEl && !audioEl.paused) {
            audioEl.pause();
            btnPlay.textContent = "🔊 Escuchar introducción";
            return;
          }

          const p = playOriginal.call(audioEl);
          audioIntroSonando = audioEl;
          marcarIntroIOS();
          btnPlay.textContent = "⏸ Pausar introducción";

          if (!audioEl.__guardiaEndedLigado) {
            audioEl.__guardiaEndedLigado = true;
            audioEl.addEventListener("ended", function () {
              if (audioIntroSonando === audioEl) {
                audioIntroSonando = null;
                ocultarBarraIntro();
              }
            });
          }

          if (p && typeof p.catch === "function") {
            p.catch(function () {
              detenerIntroFlotante(false);
            });
          }
        });

        btnCerrar.addEventListener("click", function () {
          detenerIntroFlotante(true);
        });

        contenedor.appendChild(btnPlay);
        contenedor.appendChild(btnCerrar);
        document.body.appendChild(contenedor);
        barraIntroEl = contenedor;
      }

      if (document.body) {
        insertar();
      } else {
        document.addEventListener("DOMContentLoaded", insertar, { once: true });
      }
    }

    HTMLMediaElement.prototype.play = function () {
      const audioEl = this;

      if (audioIntroSonando && audioIntroSonando !== audioEl) {
        detenerIntroFlotante(false);
      } else if (audioIntroPendiente && audioIntroPendiente !== audioEl) {
        ocultarBarraIntro();
      }

      const promesa = playOriginal.apply(audioEl, arguments);
      if (promesa && typeof promesa.catch === "function") {
        promesa.catch(function (err) {
          if (
            esErrorAutoplay(err) &&
            audioEl.src &&
            audioEl.src.indexOf("undefined") === -1
          ) {
            mostrarBarraIntro(audioEl);
          }
        });
      }
      return promesa;
    };

    window.addEventListener("pagehide", function () {
      if (audioIntroSonando) {
        try {
          audioIntroSonando.pause();
          audioIntroSonando.currentTime = 0;
        } catch (e) {}
        audioIntroSonando = null;
      }
    });
  }

  // 5. Si la receta se abrió desde el buscador, el botón Volver regresa directo a los resultados
  if (location.search.indexOf("desde=buscador") !== -1) {
    document.addEventListener("DOMContentLoaded", function () {
      const backLink = document.querySelector(".back-link");
      if (backLink) {
        backLink.href = "index.html";
        backLink.innerHTML = "&#8592; Volver a la búsqueda";
        return;
      }

      const backBtn = document.querySelector(".back-btn");
      if (backBtn) {
        backBtn.removeAttribute("onclick");
        backBtn.href = "index.html";
        const catHeader = document.getElementById("ui-categoria");
        if (catHeader) {
          catHeader.textContent = "Volver a la búsqueda";
        }
      }
    });
  }
})();