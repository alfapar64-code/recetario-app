window.RecetarioBuscador = (function () {
  const RECETAS = [
    // ==========================================
    // ADEREZOS IRRESISTIBLES (9)
    // ==========================================
    {
      id: "salsa-pesto",
      titulo: "Salsa Pesto",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=salsa-pesto",
      imagen: "grupo_aderezos/img/pesto.webp",
      descripcion: "Clásico italiano aromático de albahaca fresca, nueces y queso parmesano.",
      ingredientes: "ajo sal albahaca fresca nueces castanas queso parmesano aceite de oliva pimienta negra",
      etiquetas: ["aderezo", "sabrosa", "vegetariana", "sin_azucar", "mediterranea", "rapida", "baja_calorias", "albahaca", "frutos_secos", "parmesano", "queso", "ajo"]
    },
    {
      id: "salsa-arabe",
      titulo: "Salsa Árabe",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=salsa-arabe",
      imagen: "grupo_aderezos/img/arabe.webp",
      descripcion: "Vinagreta vibrante y refrescante con doble toque de limón, menta picada y lemon pepper.",
      ingredientes: "aceite de oliva limon taiti limon siciliano sal lemon pepper menta picada",
      etiquetas: ["aderezo", "baja_calorias", "sabrosa", "fresca", "rapida", "sin_azucar", "vegetariana", "vegana", "limon", "menta"]
    },
    {
      id: "yogur-mostaza",
      titulo: "Salsa de Yogur con Mostaza",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=yogur-mostaza",
      imagen: "grupo_aderezos/img/yogur_mostaza.webp",
      descripcion: "Aderezo suave y untuoso que equilibra la frescura del yogur natural con la mostaza amarilla.",
      ingredientes: "huevo cocido jugo de limon sal pimienta negra ajo cebolla mostaza amarilla aceite de oliva yogur natural",
      etiquetas: ["aderezo", "cremosa", "sabrosa", "sin_azucar", "vegetariana", "yogur", "mostaza", "huevo", "limon", "ajo", "cebolla"]
    },
    {
      id: "salsa-yogur",
      titulo: "Salsa de Yogur",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=salsa-yogur",
      imagen: "grupo_aderezos/img/yogur.webp",
      descripcion: "Ligera, cremosa y sumamente versátil, perfumada con ajo machacado y pimienta recién molida.",
      ingredientes: "yogur natural aceite de oliva ajo sal pimienta negra",
      etiquetas: ["aderezo", "baja_calorias", "cremosa", "fresca", "rapida", "sin_azucar", "vegetariana", "sabrosa", "yogur", "ajo"]
    },
    {
      id: "salsa-caesar",
      titulo: "Salsa Caesar con Mayonesa Casera",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=salsa-caesar",
      imagen: "grupo_aderezos/img/caesar.webp",
      descripcion: "El clásico cremoso preparado desde cero con mayonesa casera y doble textura de parmesano.",
      ingredientes: "leche descremada sin lactosa aceite de oliva vinagre de manzana sal mayonesa casera queso parmesano ajo limon",
      etiquetas: ["aderezo", "cremosa", "sabrosa", "sin_azucar", "vegetariana", "mayonesa", "parmesano", "queso", "ajo", "limon"]
    },
    {
      id: "salsa-mostaza",
      titulo: "Salsa de Mostaza",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=salsa-mostaza",
      imagen: "grupo_aderezos/img/mostaza.webp",
      descripcion: "Aderezo con cuerpo y notas frescas aportadas por el jugo y la ralladura de limón siciliano.",
      ingredientes: "mostaza amarilla agua aceite de oliva limon siciliano sal pimienta negra",
      etiquetas: ["aderezo", "baja_calorias", "rapida", "fresca", "sabrosa", "sin_azucar", "vegetariana", "vegana", "mostaza", "limon"]
    },
    {
      id: "shoyu-light",
      titulo: "Salsa Shoyu Light",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=shoyu-light",
      imagen: "grupo_aderezos/img/shoyu_light.webp",
      descripcion: "Aderezo ligero de inspiración oriental ideal para ensaladas crujientes y vegetales.",
      ingredientes: "shoyu light salsa de soja ligera aceite de oliva vinagre blanco sal",
      etiquetas: ["aderezo", "baja_calorias", "oriental", "rapida", "sin_azucar", "vegetariana", "vegana", "sabrosa", "soja"]
    },
    {
      id: "vinagre-balsamico",
      titulo: "Salsa de Vinagre Balsámico",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=vinagre-balsamico",
      imagen: "grupo_aderezos/img/balsamico.webp",
      descripcion: "Reducción rápida y brillante con azúcar demerara para dar un acabado de restaurante.",
      ingredientes: "vinagre balsamico azucar demerara",
      etiquetas: ["aderezo", "sabrosa", "tropical", "rapida", "vegetariana", "vegana", "balsamico"]
    },
    {
      id: "balsamico-endulzado",
      titulo: "Salsa de Vinagre Balsámico Endulzado",
      categoria: "Aderezos Irresistibles",
      url: "receta-aderezos.html?id=balsamico-endulzado",
      imagen: "grupo_aderezos/img/balsamico_endulzado.webp",
      descripcion: "Vinagreta agridulce en frío que equilibra el balsámico con miel y mostaza.",
      ingredientes: "aceite de oliva miel mostaza vinagre balsamico",
      etiquetas: ["aderezo", "sabrosa", "tropical", "rapida", "vegetariana", "balsamico", "miel", "mostaza"]
    },

    // ==========================================
    // PARA DIABÉTICOS (11)
    // ==========================================
    {
      id: "cesar-fit",
      titulo: "Ensalada César Fit",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=cesar-fit",
      imagen: "grupo_diabeticos/img/cesar_fit.webp",
      descripcion: "Versión ligera de todo un clásico, con pollo asado jugoso y aderezo fresco de limón y mostaza Dijon.",
      ingredientes: "pollo a la parrilla lechuga romana queso parmesano aceite de oliva jugo de limon mostaza dijon ajo sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "proteica", "sabrosa", "rapida", "pollo", "lechuga", "parmesano", "queso", "limon", "mostaza", "ajo"]
    },
    {
      id: "pollo-aguacate",
      titulo: "Bowl de Pollo, Rúcula y Aguacate",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=pollo-aguacate",
      imagen: "grupo_diabeticos/img/pollo_aguacate.webp",
      descripcion: "Bowl completo, rico en proteínas y grasas saludables sobre una base fresca de rúcula con limón.",
      ingredientes: "pechuga de pollo asada aguacate palta rucula tomates cherry zanahoria rallada aceituna negra limon aceite de oliva sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "proteica", "sabrosa", "saciante", "fresca", "pollo", "palta", "rucula", "tomate", "zanahoria", "aceituna", "limon"]
    },
    {
      id: "griega-feta",
      titulo: "Ensalada Griega con Queso Feta",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=griega-feta",
      imagen: "grupo_diabeticos/img/griega_feta.webp",
      descripcion: "Todo el frescor del Mediterráneo en un plato rápido, crujiente y enriquecido con queso feta y orégano.",
      ingredientes: "tomates maduros pepino cebolla morada aceitunas negras queso feta requeson oregano aceite de oliva jugo de limon sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "fresca", "crujiente", "rapida", "mediterranea", "vegetariana", "sabrosa", "tomate", "pepino", "cebolla", "aceituna", "feta", "queso", "limon"]
    },
    {
      id: "salmon-parrilla",
      titulo: "Ensalada de Salmón a la Parrilla",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=salmon-parrilla",
      imagen: "grupo_diabeticos/img/salmon_parrilla.webp",
      descripcion: "Plato principal sofisticado, rico en omega 3, con el toque aromático del eneldo y las alcaparras.",
      ingredientes: "filete de salmon mezcla de hojas verdes lechuga tomates cherry pepino alcaparras limon amarillo aceite de oliva sal pimienta eneldo",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "proteica", "sabrosa", "saciante", "fresca", "salmon", "pescado", "lechuga", "tomate", "pepino", "limon"]
    },
    {
      id: "atun-pepino",
      titulo: "Ensalada de Atún con Pepino",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=atun-pepino",
      imagen: "grupo_diabeticos/img/atun_pepino.webp",
      descripcion: "Súper práctica, refrescante y libre de almidones pesados para resolver un almuerzo nutritivo.",
      ingredientes: "atun en agua pepino japones cebolla morada tomates cherry aceitunas negras perejil jugo de limon aceite de oliva sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "proteica", "rapida", "fresca", "sabrosa", "atun", "pescado", "pepino", "cebolla", "tomate", "aceituna", "limon"]
    },
    {
      id: "garbanzo-curcuma",
      titulo: "Ensalada de Garbanzo y Espinaca con Cúrcuma",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=garbanzo-curcuma",
      imagen: "grupo_diabeticos/img/garbanzo_curcuma.webp",
      descripcion: "Perfil mediterráneo cargado de fibra, proteína vegetal y el toque antioxidante de la cúrcuma y el limón.",
      ingredientes: "garbanzo cocido espinaca baby cebolla morada tomate perejil aceite de oliva jugo de limon curcuma sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "proteica", "vegetariana", "vegana", "mediterranea", "saciante", "sabrosa", "detox", "garbanzo", "espinaca", "cebolla", "tomate", "limon", "curcuma"]
    },
    {
      id: "huevos-espinaca",
      titulo: "Ensalada de Huevos con Espinaca",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=huevos-espinaca",
      imagen: "grupo_diabeticos/img/huevos_espinaca.webp",
      descripcion: "Sencilla, muy proteica y realzada con una vinagreta clásica de mostaza Dijon y limón.",
      ingredientes: "huevos cocidos espinaca baby tomates cherry cebolla morada aceite de oliva mostaza dijon jugo de limon sal pimienta negra",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "proteica", "rapida", "vegetariana", "sabrosa", "huevo", "espinaca", "tomate", "cebolla", "mostaza", "limon"]
    },
    {
      id: "quinoa-verduras",
      titulo: "Ensalada de Quinoa con Verduras",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=quinoa-verduras",
      imagen: "grupo_diabeticos/img/quinoa_verduras.webp",
      descripcion: "Nutritiva, colorida y llena de vegetales asados con un toque ahumado delicioso.",
      ingredientes: "quinoa cocida calabacita zapallito asada pimiento rojo morron asado tomates cherry cebolla morada perejil aceite de oliva jugo de limon sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "proteica", "vegetariana", "vegana", "tibia", "saciante", "sabrosa", "quinoa", "calabacita", "pimiento", "tomate", "cebolla", "limon"]
    },
    {
      id: "pepino-yogur",
      titulo: "Ensalada de Pepino con Yogur y Menta",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=pepino-yogur",
      imagen: "grupo_diabeticos/img/pepino_yogur.webp",
      descripcion: "Cremosa, ligera y sumamente refrescante para servir bien fría.",
      ingredientes: "pepinos japoneses menta fresca yogur natural entero ajo machacado jugo de limon aceite de oliva sal pimienta negra",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "fresca", "cremosa", "rapida", "vegetariana", "sabrosa", "pepino", "menta", "yogur", "ajo", "limon"]
    },
    {
      id: "rucula-nueces",
      titulo: "Ensalada de Rúcula con Nueces y Parmesano",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=rucula-nueces",
      imagen: "grupo_diabeticos/img/rucula_nueces.webp",
      descripcion: "Elegante, crujiente y lista en cinco minutos con nueces tostadas y lajas de parmesano.",
      ingredientes: "rucula nueces tostadas queso parmesano tomates cherry aceite de oliva extra virgen jugo de limon amarillo sal pimienta negra",
      etiquetas: ["sin_azucar", "baja_calorias", "low_carb", "crujiente", "rapida", "vegetariana", "mediterranea", "sabrosa", "rucula", "frutos_secos", "parmesano", "queso", "tomate", "limon"]
    },
    {
      id: "lenteja-zanahoria",
      titulo: "Ensalada de Lenteja con Zanahoria Asada",
      categoria: "Para Diabéticos",
      url: "receta-diabeticos.html?id=lenteja-zanahoria",
      imagen: "grupo_diabeticos/img/lenteja_zanahoria.webp",
      descripcion: "Saciante, reconfortante y perfumada con comino, ideal para disfrutar tibia o fría.",
      ingredientes: "lenteja verde cocida zanahorias asadas cebolla morada perejil cebollin aceite de oliva vinagre de manzana comino sal pimienta",
      etiquetas: ["sin_azucar", "baja_calorias", "proteica", "saciante", "tibia", "vegetariana", "vegana", "sabrosa", "lenteja", "zanahoria", "cebolla"]
    },

    // ==========================================
    // ENSALADAS DETOX (5)
    // ==========================================
    {
      id: "ensalada-verano",
      titulo: "Ensalada Verano",
      categoria: "Ensaladas Detox",
      url: "receta-plantilla.html?id=ensalada-verano",
      imagen: "grupo_detox/img/ensalada-verano.webp",
      descripcion: "Explosión de sabores tropicales con camarón jugoso, mango dulce y aguacate cremoso.",
      ingredientes: "lechuga americana morada rucula mango maduro aguacate palta ajonjoli sesamo negro camaron limones sicilianos miel chile rojo aceite de oliva",
      etiquetas: ["detox", "baja_calorias", "sabrosa", "fresca", "tropical", "proteica", "lechuga", "rucula", "mango", "palta", "sesamo", "camaron", "pescado", "limon", "miel", "pimiento"]
    },
    {
      id: "ensalada-detox",
      titulo: "Ensalada Detox",
      categoria: "Ensaladas Detox",
      url: "receta-plantilla.html?id=ensalada-detox",
      imagen: "grupo_detox/img/ensalada_detox.webp",
      descripcion: "La estrella de la desintoxicación: pollo asado, pepino marinado y aderezo cremoso de aguacate.",
      ingredientes: "lechugas rucula pepino japones vinagre xilitol granola salada pechuga de pollo aguacate palta limon ajo aceite de oliva mostaza dijon paprika",
      etiquetas: ["detox", "baja_calorias", "sin_azucar", "proteica", "cremosa", "crujiente", "sabrosa", "saciante", "lechuga", "rucula", "pepino", "pollo", "palta", "limon", "ajo", "mostaza"]
    },
    {
      id: "ensalada-primavera",
      titulo: "Ensalada Primavera",
      categoria: "Ensaladas Detox",
      url: "receta-plantilla.html?id=ensalada-primavera",
      imagen: "grupo_detox/img/ensalada_primavera.webp",
      descripcion: "Colores vibrantes y textura crujiente de col y zanahoria con aderezo cremoso de yogur y atún.",
      ingredientes: "col blanca morada repollo zanahoria rallada pasas cebolla morada perejil atun en agua yogur natural limon siciliano hierbabuena menta aceite de oliva",
      etiquetas: ["detox", "baja_calorias", "proteica", "crujiente", "cremosa", "fresca", "sabrosa", "repollo", "zanahoria", "cebolla", "atun", "pescado", "yogur", "limon", "menta"]
    },
    {
      id: "ensalada-italiana",
      titulo: "Ensalada Italiana",
      categoria: "Ensaladas Detox",
      url: "receta-plantilla.html?id=ensalada-italiana",
      imagen: "grupo_detox/img/ensalada_italiana.webp",
      descripcion: "Carpaccio de calabacita marinado acompañado de huevos de codorniz, tomates cherry y parmesano.",
      ingredientes: "calabacita italiana zapallito lechuga rucula zanahoria huevos de codorniz tomates cherry parmesano hierbabuena menta vinagreta aceite de oliva vinagre mostaza hierbas ajo cebolla",
      etiquetas: ["detox", "baja_calorias", "low_carb", "mediterranea", "sabrosa", "fresca", "vegetariana", "sin_azucar", "calabacita", "lechuga", "rucula", "zanahoria", "huevo", "tomate", "parmesano", "queso", "menta", "mostaza", "ajo", "cebolla"]
    },
    {
      id: "ensalada-garbanzo",
      titulo: "Ensalada de Garbanzo",
      categoria: "Ensaladas Detox",
      url: "receta-plantilla.html?id=ensalada-garbanzo",
      imagen: "grupo_detox/img/ensalada_garbanzo.webp",
      descripcion: "Ensalada robusta y completa con garbanzo en su punto exacto, brócoli al dente y nueces crujientes.",
      ingredientes: "garbanzo brocoli tomates cherry nueces hojas de lechuga rucula champinon paris pimiento amarillo morron cebolla morada vinagre de manzana aceite de oliva perejil cilantro",
      etiquetas: ["detox", "baja_calorias", "proteica", "saciante", "crujiente", "vegetariana", "vegana", "sin_azucar", "sabrosa", "garbanzo", "brocoli", "tomate", "frutos_secos", "lechuga", "rucula", "pimiento", "cebolla"]
    },

    // ==========================================
    // GUÍA RÁPIDA (31)
    // ==========================================
    {
      id: "ensalada-cesar",
      titulo: "Ensalada César",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-cesar",
      imagen: "grupo_rápidas/img/cesar.webp",
      descripcion: "Un clásico infalible con pechuga de pollo dorada, crutones crujientes y queso parmesano.",
      ingredientes: "mayonesa queso parmesano jugo de limon aceite de oliva pechuga de pollo anchoa ajo sal pimienta negra lechuga romana crutones",
      etiquetas: ["rapida", "sabrosa", "proteica", "crujiente", "cremosa", "saciante", "mayonesa", "parmesano", "queso", "limon", "pollo", "ajo", "lechuga"]
    },
    {
      id: "carne-asada",
      titulo: "Carne Asada",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=carne-asada",
      imagen: "grupo_rápidas/img/asada.webp",
      descripcion: "Osobuco deshilachado súper sabroso para transformar cualquier cama de vegetales en plato principal.",
      ingredientes: "osobuco de vaca carne ajo tomate cebolla aceite de oliva perejil pimienta negra sal",
      etiquetas: ["sabrosa", "proteica", "saciante", "tibia", "sin_azucar", "low_carb", "carne", "ajo", "tomate", "cebolla"]
    },
    {
      id: "ensalada-calabaza-azul",
      titulo: "Ensalada de Calabaza con Queso Azul",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-calabaza-azul",
      imagen: "grupo_rápidas/img/azul.webp",
      descripcion: "Mezcla sofisticada donde el dulzor de la calabaza asada contrasta con la intensidad del queso azul.",
      ingredientes: "garbanzo cocido semilla de girasol aceite de oliva queso azul calabaza kabocha zapallo lechuga rizada mini berro paprika picante sal pimienta negra",
      etiquetas: ["sabrosa", "tibia", "saciante", "crujiente", "vegetariana", "garbanzo", "semillas", "queso_azul", "queso", "calabaza", "lechuga"]
    },
    {
      id: "ensalada-loto-pollo",
      titulo: "Ensalada Loto de Pollo",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-loto-pollo",
      imagen: "grupo_rápidas/img/loto.webp",
      descripcion: "Explosión de texturas: fideos de arroz, carnes caramelizadas y vegetales crujientes con toque asiático.",
      ingredientes: "fideo de arroz bifum calabaza zapallo osobuco de vaca pechuga de pollo garbanzo queso azul repollo colorado lechuga rizada berro semilla de girasol castanas de caju aceite de oliva ajo cebolla salsa de soja azucar mascabo limon jengibre tomate perejil cebollin aji serrano paprika",
      etiquetas: ["sabrosa", "oriental", "proteica", "saciante", "crujiente", "bifum", "calabaza", "carne", "pollo", "garbanzo", "queso_azul", "queso", "repollo", "lechuga", "semillas", "frutos_secos", "soja", "limon", "jengibre", "tomate", "cebolla", "ajo", "pimiento"]
    },
    {
      id: "salpicon-figfit",
      titulo: "Salpicón FIGFIT",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=salpicon-figfit",
      imagen: "grupo_rápidas/img/salpicon.webp",
      descripcion: "Receta robusta que integra proteínas, pastas ligeras, frutos secos y aderezo de yogur.",
      ingredientes: "pollo deshebrado osobuco pollo en cubos lechuga berro repollo colorado zanahoria tomate puerro bifum garbanzo choclo arveja calabaza zapallo semilla de girasol castanas de caju pasas yogur natural queso salsa de soja azucar mascabo limon jengibre ajo cebolla sesamo aji picante paprika perejil",
      etiquetas: ["sabrosa", "proteica", "saciante", "cremosa", "pollo", "carne", "lechuga", "repollo", "zanahoria", "tomate", "cebolla", "bifum", "garbanzo", "choclo", "arveja", "calabaza", "semillas", "frutos_secos", "yogur", "queso", "soja", "limon", "jengibre", "ajo", "sesamo"]
    },
    {
      id: "chips-batata",
      titulo: "Chips de Batata",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=chips-batata",
      imagen: "grupo_rápidas/img/batata.webp",
      descripcion: "Batatas horneadas, finas y crujientes, con un toque ahumado de paprika.",
      ingredientes: "batatas aceite de oliva sal paprika picante pimienta negra",
      etiquetas: ["rapida", "crujiente", "tibia", "sabrosa", "vegetariana", "vegana", "sin_azucar", "batata"]
    },
    {
      id: "ensalada-light",
      titulo: "Ensalada LIGHT",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-light",
      imagen: "grupo_rápidas/img/light.webp",
      descripcion: "Láminas de salmón asado al romero sobre un lecho fresco de hojas verdes y parmesano.",
      ingredientes: "crutones salmon hojas de lechuga queso parmesano romero tomates cherry sal hojas de arugla rucula pimienta negra",
      etiquetas: ["baja_calorias", "sabrosa", "proteica", "fresca", "rapida", "salmon", "pescado", "lechuga", "rucula", "parmesano", "queso", "tomate"]
    },
    {
      id: "ensalada-repollo",
      titulo: "Ensalada de Repollo Cremosa",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-repollo",
      imagen: "grupo_rápidas/img/repollo.webp",
      descripcion: "Refrescante ensalada de col estilo coleslaw con aderezo de yogur vegano y toque dulce de pasas.",
      ingredientes: "repollo col choclo pasas yogur natural vegano mostaza aceite de oliva salsa de soja sal pimienta negra",
      etiquetas: ["rapida", "baja_calorias", "cremosa", "crujiente", "fresca", "vegetariana", "vegana", "sabrosa", "repollo", "choclo", "yogur", "mostaza", "soja"]
    },
    {
      id: "ensalada-zanahoria",
      titulo: "Ensalada Cruda de Zanahoria",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-zanahoria",
      imagen: "grupo_rápidas/img/zanahoria.webp",
      descripcion: "Práctica, luminosa y muy ligera: zanahorias cortadas finas y marinadas al limón.",
      ingredientes: "zanahorias aceite de oliva pimienta negra sal vinagre limon",
      etiquetas: ["rapida", "baja_calorias", "fresca", "crujiente", "vegetariana", "vegana", "sin_azucar", "detox", "zanahoria", "limon"]
    },
    {
      id: "ensalada-repollo-colorado",
      titulo: "Ensalada Colorida de Repollo Colorado",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-repollo-colorado",
      imagen: "grupo_rápidas/img/colorida.webp",
      descripcion: "Festival crujiente de col lombarda, zanahoria y palmito con semillas y cúrcuma.",
      ingredientes: "repollo colorado col zanahoria palmito mix de semillas calabaza girasol linaza sal pimienta negra curcuma vinagre balsamico aceite de oliva",
      etiquetas: ["rapida", "baja_calorias", "crujiente", "fresca", "vegetariana", "vegana", "sin_azucar", "detox", "sabrosa", "repollo", "zanahoria", "palmito", "semillas", "curcuma", "balsamico"]
    },
    {
      id: "ensalada-papa-atun",
      titulo: "Ensalada de Papa con Atún",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-papa-atun",
      imagen: "grupo_rápidas/img/atun.webp",
      descripcion: "Clásico rápido y saciante de papa con atún, aceitunas, arvejas y morrón.",
      ingredientes: "cebolla aceitunas morron rojo pimiento arvejas papas cocidas aceite de oliva atun sal pimienta perejil",
      etiquetas: ["rapida", "proteica", "saciante", "sabrosa", "papa", "atun", "pescado", "cebolla", "aceituna", "pimiento", "arveja"]
    },
    {
      id: "ensalada-parma",
      titulo: "Ensalada con Parma",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-parma",
      imagen: "grupo_rápidas/img/parma.webp",
      descripcion: "Elegante y fresca: jamón crudo de Parma, melón dulce, ricota y vinagreta de naranja.",
      ingredientes: "lechuga rizada romana rucula arugla melon tomate jamon de parma crudo ricota jugo de naranja vinagre balsamico miel mostaza pimienta negra",
      etiquetas: ["rapida", "sabrosa", "fresca", "tropical", "mediterranea", "baja_calorias", "lechuga", "rucula", "melon", "tomate", "jamon", "queso", "balsamico", "miel", "mostaza"]
    },
    {
      id: "ensalada-kani",
      titulo: "Ensalada Fresca con KANI",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-kani",
      imagen: "grupo_rápidas/img/kani.webp",
      descripcion: "Ligera, oriental y llena de sabor con kanikama y aderezo de mostaza Dijon y miel.",
      ingredientes: "lechuga romana repollo tomate zanahoria kanikama miel mostaza dijon aceite de oliva sal pimienta negra",
      etiquetas: ["rapida", "baja_calorias", "fresca", "oriental", "sabrosa", "lechuga", "repollo", "tomate", "zanahoria", "kanikama", "pescado", "miel", "mostaza"]
    },
    {
      id: "ensalada-pollo-palta",
      titulo: "Ensalada de Pollo y Palta",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-pollo-palta",
      imagen: "grupo_rápidas/img/palta.webp",
      descripcion: "Presentación creativa de palta rellena con pollo deshebrado, vegetales y nueces.",
      ingredientes: "palta aguacate pollo deshebrado zanahoria rallada tomate morron verde pimiento aceituna negra alcaparras albahaca baby nueces semillas sal aceite",
      etiquetas: ["rapida", "proteica", "sabrosa", "saciante", "sin_azucar", "low_carb", "cremosa", "palta", "pollo", "zanahoria", "tomate", "pimiento", "aceituna", "albahaca", "frutos_secos", "semillas"]
    },
    {
      id: "ensalada-portuguesa",
      titulo: "Ensalada a la Portuguesa",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-portuguesa",
      imagen: "grupo_rápidas/img/portuguesa.webp",
      descripcion: "Comida completa con huevos, jamón crujiente, palmito, arvejas y aderezo clásico.",
      ingredientes: "huevos arvejas jamon lechuga romana palmito mayonesa mostaza aceite de oliva sal pimienta negra vinagre",
      etiquetas: ["rapida", "proteica", "saciante", "sabrosa", "huevo", "arveja", "jamon", "lechuga", "palmito", "mayonesa", "mostaza"]
    },
    {
      id: "ensalada-proteica-garbanzo",
      titulo: "Ensalada Proteica de Garbanzo",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-proteica-garbanzo",
      imagen: "grupo_rápidas/img/proteica.webp",
      descripcion: "Boost de energía vegetal con garbanzos, espinaca, jengibre y aderezo oriental de soja y sésamo.",
      ingredientes: "garbanzo cocido aceite de oliva cebolla cebollin jengibre jugo de limon salsa de soja puerro espinaca aceite de sesamo perejil",
      etiquetas: ["rapida", "proteica", "oriental", "vegetariana", "vegana", "sin_azucar", "saciante", "sabrosa", "baja_calorias", "garbanzo", "cebolla", "jengibre", "limon", "soja", "espinaca", "sesamo"]
    },
    {
      id: "ensalada-palta-choclo",
      titulo: "Ensalada de Palta con Choclo",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-palta-choclo",
      imagen: "grupo_rápidas/img/choclo.webp",
      descripcion: "Sencilla, colorida y fresca con palta cremosa, choclo, tomate y cebolla morada.",
      ingredientes: "cebolla morada tomates maduros choclo cocido palta aguacate jugo de limon sal aceite de oliva lechuga lisa",
      etiquetas: ["rapida", "baja_calorias", "fresca", "vegetariana", "vegana", "sin_azucar", "sabrosa", "cebolla", "tomate", "choclo", "palta", "limon", "lechuga"]
    },
    {
      id: "ensalada-waldorf",
      titulo: "Ensalada Waldorf",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-waldorf",
      imagen: "grupo_rápidas/img/waldorf.webp",
      descripcion: "Clásico mundial que equilibra manzana, uvas, apio y nueces tostadas con aderezo cremoso.",
      ingredientes: "yogur natural mayonesa jugo de limon sal pimienta negra uvas sin semilla apio manzanas verdes rojas nueces tostadas hojas de lechuga",
      etiquetas: ["rapida", "cremosa", "crujiente", "sabrosa", "tropical", "fresca", "vegetariana", "yogur", "mayonesa", "limon", "manzana", "frutos_secos", "lechuga"]
    },
    {
      id: "ensalada-fresh-mango",
      titulo: "Ensalada Fresh con Mango",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-fresh-mango",
      imagen: "grupo_rápidas/img/fresh.webp",
      descripcion: "Refrescante, dulce y salada con mango, palta, pepino japonés y tomate.",
      ingredientes: "mango palmer palta aguacate pepinos japoneses tomates saladet perejil sal vinagre de manzana",
      etiquetas: ["rapida", "baja_calorias", "fresca", "tropical", "vegetariana", "vegana", "detox", "sabrosa", "mango", "palta", "pepino", "tomate"]
    },
    {
      id: "ensalada-mango",
      titulo: "Ensalada de Mango",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-mango",
      imagen: "grupo_rápidas/img/mango.webp",
      descripcion: "Inspiración tailandesa que combina mango dulce, ají picante, cilantro y maní tostado.",
      ingredientes: "azucar mascabo salsa de pescado jugo de limon aji picante mango grande cebolla morada cilantro mani tostado",
      etiquetas: ["rapida", "oriental", "tropical", "fresca", "sabrosa", "baja_calorias", "limon", "pimiento", "mango", "cebolla", "frutos_secos"]
    },
    {
      id: "ensalada-rucula-caprese",
      titulo: "Ensalada de Rúcula Caprese",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-rucula-caprese",
      imagen: "grupo_rápidas/img/rucula.webp",
      descripcion: "Reinterpretación fresca de la caprese con mozzarella de búfala, tomates cherry y pesto rápido.",
      ingredientes: "rucula arugla tomates cherry mozzarella de bufala ajo albahaca fresca cilantro cebollin nueces queso parmesano limon aceite de oliva sal pimienta negra",
      etiquetas: ["rapida", "mediterranea", "sabrosa", "fresca", "vegetariana", "sin_azucar", "low_carb", "baja_calorias", "rucula", "tomate", "queso", "parmesano", "ajo", "albahaca", "cebolla", "frutos_secos", "limon"]
    },
    {
      id: "ensalada-garbanzo-batata",
      titulo: "Ensalada de Garbanzo con Batata",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-garbanzo-batata",
      imagen: "grupo_rápidas/img/garbanzo.webp",
      descripcion: "Confortable y llena de contrastes con batata asada, garbanzos, rúcula y sésamo.",
      ingredientes: "cebolla morada hojas de rucula garbanzo cocido batata cocida pepino japones sesamo tomillo vinagre de manzana azucar mascabo sal pimienta aceite de oliva",
      etiquetas: ["saciante", "proteica", "sabrosa", "vegetariana", "vegana", "cebolla", "rucula", "garbanzo", "batata", "pepino", "sesamo"]
    },
    {
      id: "ensalada-acelga-oriental",
      titulo: "Ensalada de Acelga Oriental",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-acelga-oriental",
      imagen: "grupo_rápidas/img/acelga.webp",
      descripcion: "Salteado rápido y vibrante de acelga, zanahoria y morrón con ajo, jengibre, soja y sésamo.",
      ingredientes: "hojas de acelga zanahoria cebolla morron verde pimiento aceite de oliva ajo jengibre salsa de soja vinagre sesamo blanco",
      etiquetas: ["rapida", "baja_calorias", "oriental", "tibia", "vegetariana", "vegana", "sin_azucar", "sabrosa", "acelga", "zanahoria", "cebolla", "pimiento", "ajo", "jengibre", "soja", "sesamo"]
    },
    {
      id: "ensalada-poroto-negro",
      titulo: "Ensalada de Poroto Negro",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-poroto-negro",
      imagen: "grupo_rápidas/img/poroto.webp",
      descripcion: "Energizante y rápida con porotos negros, vegetales frescos, menta y toque cítrico.",
      ingredientes: "poroto negro frijol cebolla morron verde pimiento tomates cherry pepino jugo de limon perejil menta sal aji molido aceite de oliva vinagre",
      etiquetas: ["rapida", "proteica", "fresca", "saciante", "vegetariana", "vegana", "baja_calorias", "sabrosa", "poroto", "cebolla", "pimiento", "tomate", "pepino", "limon", "menta"]
    },
    {
      id: "ensalada-colorida-palta",
      titulo: "Ensalada Colorida con Palta",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-colorida-palta",
      imagen: "grupo_rápidas/img/colorida_palta.webp",
      descripcion: "Paleta visual de hojas verdes, radicchio morado, tomate y láminas de palta con vinagreta clásica.",
      ingredientes: "lechuga rucula arugla radicchio morado zanahoria cebollin tomate palta aguacate aceite de oliva sal pimienta negra vinagre",
      etiquetas: ["rapida", "baja_calorias", "fresca", "vegetariana", "vegana", "sin_azucar", "low_carb", "detox", "lechuga", "rucula", "zanahoria", "cebolla", "tomate", "palta"]
    },
    {
      id: "ensalada-brocoli-lenteja",
      titulo: "Ensalada de Brócoli con Lenteja",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-brocoli-lenteja",
      imagen: "grupo_rápidas/img/brocoli.webp",
      descripcion: "Plato principal tibio, robusto y nutritivo con cebolla caramelizada al vinagre balsámico.",
      ingredientes: "salsa de soja de coco vinagre balsamico cebolla ajo brocoli lenteja cocida aceituna negra sal aceite de oliva nuez picada hierbas",
      etiquetas: ["tibia", "proteica", "saciante", "sabrosa", "vegetariana", "vegana", "sin_azucar", "soja", "balsamico", "cebolla", "ajo", "brocoli", "lenteja", "aceituna", "frutos_secos"]
    },
    {
      id: "ensalada-tropical",
      titulo: "Ensalada Tropical",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-tropical",
      imagen: "grupo_rápidas/img/tropical.webp",
      descripcion: "Ligera y festiva, donde el mango, el palmito y las nueces de Brasil se llevan el protagonismo.",
      ingredientes: "mix de hojas lechuga palmito mango tomates cherry nueces de brasil aceite de oliva miel vinagre balsamico sal pimienta negra",
      etiquetas: ["rapida", "baja_calorias", "fresca", "tropical", "sabrosa", "vegetariana", "lechuga", "palmito", "mango", "tomate", "frutos_secos", "miel", "balsamico"]
    },
    {
      id: "ensalada-hojas-verdes",
      titulo: "Ensalada de Hojas Verdes",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-hojas-verdes",
      imagen: "grupo_rápidas/img/hojas.webp",
      descripcion: "Exquisita combinación de hojas con manzana, caqui, granada y aliño de yogur con mostaza Dijon.",
      ingredientes: "lechuga rucula col rizada repollo tomate cherry manzana caqui granada menta cilantro yogur natural mostaza dijon aceite de oliva jugo de limon sal",
      etiquetas: ["rapida", "baja_calorias", "fresca", "tropical", "cremosa", "sabrosa", "vegetariana", "detox", "lechuga", "rucula", "repollo", "tomate", "manzana", "menta", "yogur", "mostaza", "limon"]
    },
    {
      id: "ensalada-primavera-sencilla",
      titulo: "Ensalada Primavera Sencilla",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-primavera-sencilla",
      imagen: "grupo_rápidas/img/primavera_sencilla.webp",
      descripcion: "Sin complicaciones, colorida y veloz con lechugas, palmito, tomates cherry y mango.",
      ingredientes: "lechuga romana lechuga rizada tomate cherry palmito pupunha mango picado sal aceite de oliva oregano",
      etiquetas: ["rapida", "baja_calorias", "fresca", "tropical", "vegetariana", "vegana", "sabrosa", "lechuga", "tomate", "palmito", "mango"]
    },
    {
      id: "ensalada-trigo-grano",
      titulo: "Ensalada de Trigo en Grano",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-trigo-grano",
      imagen: "grupo_rápidas/img/trigo.webp",
      descripcion: "Saciante y de perfil mediterráneo con trigo cocido, queso fresco, limón amarillo y rúcula.",
      ingredientes: "trigo en grano cocido tomates cherry queso fresco hojas de rucula ralladura jugo de limon amarillo sal pimienta negra aceite de oliva",
      etiquetas: ["rapida", "saciante", "mediterranea", "fresca", "vegetariana", "sin_azucar", "sabrosa", "trigo", "tomate", "queso", "rucula", "limon"]
    },
    {
      id: "ensalada-griega",
      titulo: "Ensalada Griega",
      categoria: "Guía Rápida",
      url: "receta-plantilla.html?id=ensalada-griega",
      imagen: "grupo_rápidas/img/griega.webp",
      descripcion: "Fresca, icónica y crujiente con tomates maduros, pepino y aceitunas enteras.",
      ingredientes: "tomates maduros pepino cebolla aceitunas enteras aceite de oliva sal pimienta perejil",
      etiquetas: ["rapida", "baja_calorias", "fresca", "crujiente", "mediterranea", "vegetariana", "vegana", "sin_azucar", "low_carb", "tomate", "pepino", "cebolla", "aceituna"]
    }
  ];

  // Frases de varias palabras que se reconocen antes de separar palabras sueltas
  const FRASES_CONCEPTOS = [
    { frases: ["baja en calorias", "bajas en calorias", "bajo en calorias", "pocas calorias", "poca caloria", "poco calorica", "para adelgazar", "bajar de peso", "hacer dieta"], clave: "baja_calorias", etiqueta: "baja en calorías" },
    { frases: ["sin azucar", "para diabeticos", "para diabetico", "indice glucemico", "bajo indice", "controlar glucosa", "no suba el azucar"], clave: "sin_azucar", etiqueta: "sin azúcar / diabéticos" },
    { frases: ["baja en carbohidratos", "bajo en carbohidratos", "pocos carbohidratos", "low carb", "sin harinas"], clave: "low_carb", etiqueta: "baja en carbohidratos" },
    { frases: ["alta en proteinas", "alto en proteinas", "alta en proteina", "alto en proteina", "mucha proteina", "rica en proteinas", "con proteina"], clave: "proteica", etiqueta: "alta en proteínas" },
    { frases: ["sin carne", "sin pollo", "no tenga carne"], clave: "vegetariana", etiqueta: "vegetariana" },
    { frases: ["muy sabrosa", "muy sabroso", "bien sabrosa", "super rica", "muy rica", "muy rico", "bien rica", "muy deliciosa"], clave: "sabrosa", etiqueta: "muy sabrosa" },
    { frases: ["muy rapida", "muy facil", "pocos ingredientes", "en 5 minutos", "en cinco minutos", "para hacer rapido"], clave: "rapida", etiqueta: "rápida y fácil" },
    { frases: ["plato principal", "bien completa", "que llene", "para almorzar", "para cenar"], clave: "saciante", etiqueta: "saciante" },
    { frases: ["queso azul", "queso roquefort"], clave: "queso_azul", etiqueta: "queso azul" },
    { frases: ["queso feta"], clave: "feta", etiqueta: "queso feta" },
    { frases: ["queso parmesano"], clave: "parmesano", etiqueta: "parmesano" },
    { frases: ["salsa de soja", "shoyu light"], clave: "soja", etiqueta: "salsa de soja" },
    { frases: ["vinagre balsamico"], clave: "balsamico", etiqueta: "vinagre balsámico" },
    { frases: ["frutos secos"], clave: "frutos_secos", etiqueta: "frutos secos" },
    { frases: ["hojas verdes"], clave: "lechuga", etiqueta: "hojas verdes" },
    { frases: ["poroto negro", "porotos negros", "frijol negro", "frijoles negros"], clave: "poroto", etiqueta: "poroto negro" },
    { frases: ["fideos de arroz", "fideo de arroz"], clave: "bifum", etiqueta: "fideos de arroz" },
    { frases: ["pechuga de pollo"], clave: "pollo", etiqueta: "pollo" },
    { frases: ["tomates cherry", "tomate cherry"], clave: "tomate", etiqueta: "tomate cherry" },
    { frases: ["huevo duro", "huevos duros", "huevo cocido", "huevos cocidos"], clave: "huevo", etiqueta: "huevo" }
  ];

  // Sinónimos regionales y conceptos de una sola palabra
  const PALABRAS_CONCEPTOS = {
    // Características y estilos
    light: { clave: "baja_calorias", etiqueta: "baja en calorías" },
    ligera: { clave: "baja_calorias", etiqueta: "ligera" },
    ligero: { clave: "baja_calorias", etiqueta: "ligero" },
    liviana: { clave: "baja_calorias", etiqueta: "liviana" },
    liviano: { clave: "baja_calorias", etiqueta: "liviano" },
    fit: { clave: "baja_calorias", etiqueta: "fit / ligera" },
    dieta: { clave: "baja_calorias", etiqueta: "baja en calorías" },
    calorias: { clave: "baja_calorias", etiqueta: "baja en calorías" },
    adelgazar: { clave: "baja_calorias", etiqueta: "baja en calorías" },

    sabrosa: { clave: "sabrosa", etiqueta: "sabrosa" },
    sabroso: { clave: "sabrosa", etiqueta: "sabrosa" },
    sabrosas: { clave: "sabrosa", etiqueta: "sabrosa" },
    deliciosa: { clave: "sabrosa", etiqueta: "deliciosa" },
    delicioso: { clave: "sabrosa", etiqueta: "deliciosa" },
    rica: { clave: "sabrosa", etiqueta: "sabrosa" },
    rico: { clave: "sabrosa", etiqueta: "sabrosa" },
    gourmet: { clave: "sabrosa", etiqueta: "gourmet" },
    irresistible: { clave: "sabrosa", etiqueta: "sabrosa" },
    irresistibles: { clave: "sabrosa", etiqueta: "sabrosa" },

    diabetico: { clave: "sin_azucar", etiqueta: "para diabéticos" },
    diabeticos: { clave: "sin_azucar", etiqueta: "para diabéticos" },
    diabetes: { clave: "sin_azucar", etiqueta: "para diabéticos" },
    glucosa: { clave: "sin_azucar", etiqueta: "bajo índice glucémico" },
    glucemico: { clave: "sin_azucar", etiqueta: "bajo índice glucémico" },
    keto: { clave: "low_carb", etiqueta: "baja en carbohidratos" },

    proteica: { clave: "proteica", etiqueta: "alta en proteínas" },
    proteico: { clave: "proteica", etiqueta: "alta en proteínas" },
    proteina: { clave: "proteica", etiqueta: "alta en proteínas" },
    proteinas: { clave: "proteica", etiqueta: "alta en proteínas" },

    detox: { clave: "detox", etiqueta: "detox" },
    depurativa: { clave: "detox", etiqueta: "detox" },
    desintoxicante: { clave: "detox", etiqueta: "detox" },
    limpieza: { clave: "detox", etiqueta: "detox" },

    vegetariana: { clave: "vegetariana", etiqueta: "vegetariana" },
    vegetariano: { clave: "vegetariana", etiqueta: "vegetariana" },
    veggie: { clave: "vegetariana", etiqueta: "vegetariana" },
    vegana: { clave: "vegana", etiqueta: "vegana" },
    vegano: { clave: "vegana", etiqueta: "vegana" },

    rapida: { clave: "rapida", etiqueta: "rápida" },
    rapido: { clave: "rapida", etiqueta: "rápida" },
    rapidas: { clave: "rapida", etiqueta: "rápida" },
    facil: { clave: "rapida", etiqueta: "fácil" },
    faciles: { clave: "rapida", etiqueta: "fácil" },
    sencilla: { clave: "rapida", etiqueta: "sencilla" },
    sencillo: { clave: "rapida", etiqueta: "sencilla" },
    practica: { clave: "rapida", etiqueta: "práctica" },

    fresca: { clave: "fresca", etiqueta: "fresca" },
    fresco: { clave: "fresca", etiqueta: "fresca" },
    frescas: { clave: "fresca", etiqueta: "fresca" },
    refrescante: { clave: "fresca", etiqueta: "refrescante" },
    verano: { clave: "fresca", etiqueta: "fresca / verano" },
    calor: { clave: "fresca", etiqueta: "fresca" },
    fria: { clave: "fresca", etiqueta: "fría" },

    tibia: { clave: "tibia", etiqueta: "tibia" },
    tibio: { clave: "tibia", etiqueta: "tibia" },
    caliente: { clave: "tibia", etiqueta: "tibia" },
    horno: { clave: "tibia", etiqueta: "horneada" },
    asada: { clave: "tibia", etiqueta: "asada" },
    asado: { clave: "tibia", etiqueta: "asada" },

    cremosa: { clave: "cremosa", etiqueta: "cremosa" },
    cremoso: { clave: "cremosa", etiqueta: "cremosa" },
    crujiente: { clave: "crujiente", etiqueta: "crujiente" },
    crocante: { clave: "crujiente", etiqueta: "crujiente" },
    dulce: { clave: "tropical", etiqueta: "toque dulce" },
    agridulce: { clave: "tropical", etiqueta: "agridulce" },
    tropical: { clave: "tropical", etiqueta: "tropical" },
    frutal: { clave: "tropical", etiqueta: "con fruta" },
    fruta: { clave: "tropical", etiqueta: "con fruta" },
    frutas: { clave: "tropical", etiqueta: "con frutas" },
    oriental: { clave: "oriental", etiqueta: "oriental" },
    asiatica: { clave: "oriental", etiqueta: "oriental" },
    tailandesa: { clave: "oriental", etiqueta: "oriental" },
    mediterranea: { clave: "mediterranea", etiqueta: "mediterránea" },
    italiana: { clave: "mediterranea", etiqueta: "italiana" },
    griega: { clave: "mediterranea", etiqueta: "griega" },
    saciante: { clave: "saciante", etiqueta: "saciante" },
    llenadora: { clave: "saciante", etiqueta: "saciante" },
    contundente: { clave: "saciante", etiqueta: "contundente" },
    completa: { clave: "saciante", etiqueta: "completa" },

    aderezo: { clave: "aderezo", etiqueta: "aderezo" },
    aderezos: { clave: "aderezo", etiqueta: "aderezos" },
    salsa: { clave: "aderezo", etiqueta: "salsa" },
    salsas: { clave: "aderezo", etiqueta: "salsas" },
    vinagreta: { clave: "aderezo", etiqueta: "vinagreta" },
    alino: { clave: "aderezo", etiqueta: "aliño" },

    // Ingredientes con sinónimos regionales
    pollo: { clave: "pollo", etiqueta: "pollo" },
    pechuga: { clave: "pollo", etiqueta: "pollo" },
    salmon: { clave: "salmon", etiqueta: "salmón" },
    atun: { clave: "atun", etiqueta: "atún" },
    camaron: { clave: "camaron", etiqueta: "camarón" },
    camarones: { clave: "camaron", etiqueta: "camarón" },
    langostino: { clave: "camaron", etiqueta: "camarón" },
    langostinos: { clave: "camaron", etiqueta: "camarón" },
    pescado: { clave: "pescado", etiqueta: "pescado" },
    mariscos: { clave: "pescado", etiqueta: "pescado / mariscos" },
    kanikama: { clave: "kanikama", etiqueta: "kanikama" },
    kani: { clave: "kanikama", etiqueta: "kanikama" },
    carne: { clave: "carne", etiqueta: "carne" },
    vaca: { clave: "carne", etiqueta: "carne" },
    res: { clave: "carne", etiqueta: "carne" },
    osobuco: { clave: "carne", etiqueta: "carne" },
    jamon: { clave: "jamon", etiqueta: "jamón" },
    parma: { clave: "jamon", etiqueta: "jamón" },
    huevo: { clave: "huevo", etiqueta: "huevo" },
    huevos: { clave: "huevo", etiqueta: "huevo" },

    palta: { clave: "palta", etiqueta: "palta / aguacate" },
    aguacate: { clave: "palta", etiqueta: "aguacate / palta" },
    avocado: { clave: "palta", etiqueta: "aguacate / palta" },
    mango: { clave: "mango", etiqueta: "mango" },
    mangos: { clave: "mango", etiqueta: "mango" },
    manzana: { clave: "manzana", etiqueta: "manzana" },
    manzanas: { clave: "manzana", etiqueta: "manzana" },
    melon: { clave: "melon", etiqueta: "melón" },
    lechuga: { clave: "lechuga", etiqueta: "lechuga" },
    lechugas: { clave: "lechuga", etiqueta: "lechuga" },
    rucula: { clave: "rucula", etiqueta: "rúcula" },
    arugula: { clave: "rucula", etiqueta: "rúcula" },
    espinaca: { clave: "espinaca", etiqueta: "espinaca" },
    espinacas: { clave: "espinaca", etiqueta: "espinaca" },
    acelga: { clave: "acelga", etiqueta: "acelga" },
    repollo: { clave: "repollo", etiqueta: "repollo / col" },
    col: { clave: "repollo", etiqueta: "col / repollo" },
    pepino: { clave: "pepino", etiqueta: "pepino" },
    pepinos: { clave: "pepino", etiqueta: "pepino" },
    tomate: { clave: "tomate", etiqueta: "tomate" },
    tomates: { clave: "tomate", etiqueta: "tomate" },
    jitomate: { clave: "tomate", etiqueta: "tomate" },
    jitomates: { clave: "tomate", etiqueta: "tomate" },
    cherry: { clave: "tomate", etiqueta: "tomate cherry" },
    zanahoria: { clave: "zanahoria", etiqueta: "zanahoria" },
    zanahorias: { clave: "zanahoria", etiqueta: "zanahoria" },
    cebolla: { clave: "cebolla", etiqueta: "cebolla" },
    cebollas: { clave: "cebolla", etiqueta: "cebolla" },
    cebollin: { clave: "cebolla", etiqueta: "cebollín" },
    puerro: { clave: "cebolla", etiqueta: "puerro" },
    morron: { clave: "pimiento", etiqueta: "morrón / pimiento" },
    morrones: { clave: "pimiento", etiqueta: "morrón / pimiento" },
    pimiento: { clave: "pimiento", etiqueta: "pimiento / morrón" },
    pimientos: { clave: "pimiento", etiqueta: "pimiento / morrón" },
    aji: { clave: "pimiento", etiqueta: "ají / chile" },
    chile: { clave: "pimiento", etiqueta: "chile / ají" },
    brocoli: { clave: "brocoli", etiqueta: "brócoli" },
    calabacita: { clave: "calabacita", etiqueta: "calabacita / zapallito" },
    zapallito: { clave: "calabacita", etiqueta: "zapallito / calabacita" },
    zucchini: { clave: "calabacita", etiqueta: "zucchini / calabacita" },
    calabacin: { clave: "calabacita", etiqueta: "calabacín" },
    calabaza: { clave: "calabaza", etiqueta: "calabaza / zapallo" },
    zapallo: { clave: "calabaza", etiqueta: "zapallo / calabaza" },
    kabocha: { clave: "calabaza", etiqueta: "calabaza" },
    batata: { clave: "batata", etiqueta: "batata / camote" },
    batatas: { clave: "batata", etiqueta: "batata / camote" },
    camote: { clave: "batata", etiqueta: "camote / batata" },
    boniato: { clave: "batata", etiqueta: "boniato / batata" },
    papa: { clave: "papa", etiqueta: "papa" },
    papas: { clave: "papa", etiqueta: "papa" },
    patata: { clave: "papa", etiqueta: "papa" },
    patatas: { clave: "papa", etiqueta: "papa" },
    palmito: { clave: "palmito", etiqueta: "palmito" },
    palmitos: { clave: "palmito", etiqueta: "palmito" },
    choclo: { clave: "choclo", etiqueta: "choclo / maíz" },
    maiz: { clave: "choclo", etiqueta: "maíz / choclo" },
    elote: { clave: "choclo", etiqueta: "elote / choclo" },
    arveja: { clave: "arveja", etiqueta: "arvejas" },
    arvejas: { clave: "arveja", etiqueta: "arvejas" },
    guisantes: { clave: "arveja", etiqueta: "arvejas" },
    chicharos: { clave: "arveja", etiqueta: "arvejas" },

    garbanzo: { clave: "garbanzo", etiqueta: "garbanzo" },
    garbanzos: { clave: "garbanzo", etiqueta: "garbanzo" },
    lenteja: { clave: "lenteja", etiqueta: "lentejas" },
    lentejas: { clave: "lenteja", etiqueta: "lentejas" },
    poroto: { clave: "poroto", etiqueta: "poroto negro" },
    porotos: { clave: "poroto", etiqueta: "poroto negro" },
    frijol: { clave: "poroto", etiqueta: "frijol / poroto" },
    frijoles: { clave: "poroto", etiqueta: "frijoles / porotos" },
    quinoa: { clave: "quinoa", etiqueta: "quinoa" },
    quinua: { clave: "quinoa", etiqueta: "quinoa" },
    trigo: { clave: "trigo", etiqueta: "trigo" },
    bifum: { clave: "bifum", etiqueta: "fideos de arroz" },

    queso: { clave: "queso", etiqueta: "queso" },
    quesos: { clave: "queso", etiqueta: "queso" },
    parmesano: { clave: "parmesano", etiqueta: "parmesano" },
    feta: { clave: "feta", etiqueta: "queso feta" },
    roquefort: { clave: "queso_azul", etiqueta: "queso azul" },
    gorgonzola: { clave: "queso_azul", etiqueta: "queso azul" },
    yogur: { clave: "yogur", etiqueta: "yogur" },
    yogurt: { clave: "yogur", etiqueta: "yogur" },
    mayonesa: { clave: "mayonesa", etiqueta: "mayonesa" },
    aceituna: { clave: "aceituna", etiqueta: "aceitunas" },
    aceitunas: { clave: "aceituna", etiqueta: "aceitunas" },
    nuez: { clave: "frutos_secos", etiqueta: "nueces" },
    nueces: { clave: "frutos_secos", etiqueta: "nueces" },
    castana: { clave: "frutos_secos", etiqueta: "castañas" },
    castanas: { clave: "frutos_secos", etiqueta: "castañas" },
    mani: { clave: "frutos_secos", etiqueta: "maní" },
    cacahuate: { clave: "frutos_secos", etiqueta: "maní" },
    semilla: { clave: "semillas", etiqueta: "semillas" },
    semillas: { clave: "semillas", etiqueta: "semillas" },
    girasol: { clave: "semillas", etiqueta: "semillas de girasol" },
    sesamo: { clave: "sesamo", etiqueta: "sésamo / ajonjolí" },
    ajonjoli: { clave: "sesamo", etiqueta: "ajonjolí / sésamo" },
    menta: { clave: "menta", etiqueta: "menta" },
    hierbabuena: { clave: "menta", etiqueta: "hierbabuena / menta" },
    albahaca: { clave: "albahaca", etiqueta: "albahaca" },
    pesto: { clave: "albahaca", etiqueta: "pesto" },
    mostaza: { clave: "mostaza", etiqueta: "mostaza" },
    dijon: { clave: "mostaza", etiqueta: "mostaza Dijon" },
    miel: { clave: "miel", etiqueta: "miel" },
    limon: { clave: "limon", etiqueta: "limón" },
    limones: { clave: "limon", etiqueta: "limón" },
    soja: { clave: "soja", etiqueta: "salsa de soja" },
    soya: { clave: "soja", etiqueta: "salsa de soja" },
    shoyu: { clave: "soja", etiqueta: "shoyu / soja" },
    balsamico: { clave: "balsamico", etiqueta: "vinagre balsámico" },
    curcuma: { clave: "curcuma", etiqueta: "cúrcuma" },
    jengibre: { clave: "jengibre", etiqueta: "jengibre" },
    ajo: { clave: "ajo", etiqueta: "ajo" }
  };

  // Palabras de relleno que el buscador ignora al interpretar frases habladas
  const PALABRAS_IGNORADAS = new Set([
    "a", "al", "algo", "alguna", "algunas", "alguno", "algunos", "ante", "aqui", "asi",
    "bien", "buena", "buenas", "bueno", "buenos", "busca", "buscame", "buscar", "busco",
    "caracteristicas", "casa", "cocinar", "combinar", "comer", "comida", "como", "con",
    "condiciones", "contenga", "contengan", "cual", "cuales", "dame", "de", "del", "deseo",
    "dime", "donde", "e", "el", "elementos", "ella", "en", "encuentra", "ensalada",
    "ensaladas", "entre", "es", "esa", "esas", "ese", "eso", "esta", "estas", "este",
    "esto", "estos", "favor", "gustaria", "hacer", "hay", "heladera", "hola", "hoy",
    "idea", "ideas", "ingrediente", "ingredientes", "la", "las", "le", "lleve", "lo",
    "los", "mas", "me", "mi", "mis", "mucho", "muchos", "muy", "necesito", "nevera",
    "ni", "no", "o", "opcion", "opciones", "para", "pero", "plato", "platos", "poco",
    "poder", "por", "preparar", "pueda", "puedo", "que", "quiero", "receta", "recetas",
    "recomienda", "recomiendame", "requerimientos", "se", "sea", "sean", "si", "sin",
    "sobre", "solo", "son", "su", "sus", "tambien", "te", "tenga", "tengan", "tengo",
    "tipo", "toda", "todas", "todo", "todos", "tu", "un", "una", "unas", "uno", "unos",
    "usar", "usarlos", "ver", "y", "ya", "yo"
  ]);

  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Precomputa texto normalizado para búsquedas instantáneas
  const CATALOGO = RECETAS.map((r) => ({
    ...r,
    _tituloNorm: normalizar(r.titulo),
    _textoNorm: normalizar(
      r.titulo + " " + r.categoria + " " + r.descripcion + " " + r.ingredientes + " " + r.etiquetas.join(" ")
    ),
    _etiquetasSet: new Set(r.etiquetas)
  }));

  function extraerCriterios(consulta) {
    let restante = " " + normalizar(consulta) + " ";
    const criterios = [];
    const vistos = new Set();

    // 1. Detectar frases de varias palabras
    for (const item of FRASES_CONCEPTOS) {
      for (const frase of item.frases) {
        const patron = " " + frase + " ";
        if (restante.includes(patron)) {
          if (!vistos.has(item.clave)) {
            vistos.add(item.clave);
            criterios.push({ tipo: "tag", clave: item.clave, etiqueta: item.etiqueta });
          }
          restante = restante.split(patron).join(" ");
        }
      }
    }

    // 2. Analizar palabras restantes
    const palabras = restante.trim().split(" ").filter(Boolean);
    for (const palabra of palabras) {
      if (PALABRAS_IGNORADAS.has(palabra) || palabra.length < 2) continue;

      if (PALABRAS_CONCEPTOS[palabra]) {
        const info = PALABRAS_CONCEPTOS[palabra];
        if (!vistos.has(info.clave)) {
          vistos.add(info.clave);
          criterios.push({ tipo: "tag", clave: info.clave, etiqueta: info.etiqueta });
        }
      } else {
        // Palabra libre (por ejemplo: "waldorf", "cesar", "caqui", "granada", "eneldo", "pasas", "apio")
        const raiz = palabra.length > 4 && palabra.endsWith("s") ? palabra.slice(0, -1) : palabra;
        const claveLibre = "txt:" + raiz;
        if (!vistos.has(claveLibre)) {
          vistos.add(claveLibre);
          criterios.push({ tipo: "texto", clave: raiz, etiqueta: palabra });
        }
      }
    }

    return criterios;
  }

  function buscar(consulta) {
    const consultaLimpia = String(consulta || "").trim();
    if (!consultaLimpia) {
      return { estado: "vacio", criterios: [], resultados: [] };
    }

    const criterios = extraerCriterios(consultaLimpia);
    if (criterios.length === 0) {
      return { estado: "sin_criterios", criterios: [], resultados: [] };
    }

    const consultaNorm = normalizar(consultaLimpia);
    const evaluados = [];

    for (const receta of CATALOGO) {
      const coincidencias = [];
      const faltantes = [];
      let bonusTitulo = 0;

      if (consultaNorm.length >= 3 && receta._tituloNorm.includes(consultaNorm)) {
        bonusTitulo += 4;
      }

      for (const crit of criterios) {
        let cumple = false;
        if (crit.tipo === "tag") {
          cumple = receta._etiquetasSet.has(crit.clave);
        } else {
          cumple = receta._textoNorm.includes(crit.clave);
          if (cumple && receta._tituloNorm.includes(crit.clave)) {
            bonusTitulo += 2;
          }
        }

        if (cumple) {
          coincidencias.push(crit.etiqueta);
        } else {
          faltantes.push(crit.etiqueta);
        }
      }

      if (coincidencias.length > 0) {
        evaluados.push({
          receta,
          coincidencias,
          faltantes,
          puntaje: coincidencias.length,
          total: criterios.length,
          bonus: bonusTitulo
        });
      }
    }

    evaluados.sort((a, b) => {
      if (b.puntaje !== a.puntaje) return b.puntaje - a.puntaje;
      if (b.bonus !== a.bonus) return b.bonus - a.bonus;
      return a.receta.titulo.localeCompare(b.receta.titulo, "es");
    });

    const exactos = evaluados.filter((item) => item.puntaje === criterios.length);

    if (exactos.length > 0) {
      return {
        estado: "exacto",
        criterios: criterios.map((c) => c.etiqueta),
        resultados: exactos
      };
    }

    if (evaluados.length > 0) {
      return {
        estado: "parcial",
        criterios: criterios.map((c) => c.etiqueta),
        resultados: evaluados.slice(0, 12)
      };
    }

    return {
      estado: "ninguno",
      criterios: criterios.map((c) => c.etiqueta),
      resultados: []
    };
  }

  return { buscar };
})();