// ============================================================
// DATA.JS — Los 22 Arcanos Mayores con sus significados
// ============================================================
// Las imágenes deben estar en: images/cartas/
// Nombres de archivo: 00-loco.jpg, 01-mago.jpg, etc.
// Cambia la extensión si usas .png o .webp

const ARCANOS = [
  {
    id: 0,
    nombre: "El Loco",
    glifo: "0",
    imagen: "images/cartas/00-loco.jpg",
    significado: "Nuevos comienzos, libertad, espontaneidad y aventura. Un salto de fe hacia lo desconocido.",
    significadoInv: "Imprudencia, descuido, riesgos innecesarios. Falta de planificación.",
    keywords: ["nuevo inicio", "libertad", "aventura", "espontaneidad"],
    energia: "positiva",
    elemento: "Aire"
  },
  {
    id: 1,
    nombre: "El Mago",
    glifo: "I",
    imagen: "images/cartas/01-mago.jpg",
    significado: "Voluntad, habilidad, manifestación. Tienes todo lo necesario para crear tu realidad.",
    significadoInv: "Manipulación, engaño, talentos sin usar. Ilusión de poder.",
    keywords: ["manifestación", "poder", "habilidad", "voluntad"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 2,
    nombre: "La Sacerdotisa",
    glifo: "II",
    imagen: "images/cartas/02-sacerdotisa.jpg",
    significado: "Intuición, misterio, sabiduría interior. Confía en tu voz interna y en lo que aún no se revela.",
    significadoInv: "Secretos ocultos, desconexión de la intuición, información retenida.",
    keywords: ["intuición", "misterio", "sabiduría", "interior"],
    energia: "neutral",
    elemento: "Agua"
  },
  {
    id: 3,
    nombre: "La Emperatriz",
    glifo: "III",
    imagen: "images/cartas/03-emperatriz.jpg",
    significado: "Abundancia, fertilidad, creatividad y nurturing. Conecta con la naturaleza y tu poder creativo.",
    significadoInv: "Dependencia, bloqueo creativo, neglecto personal.",
    keywords: ["abundancia", "creatividad", "fertilidad", "naturaleza"],
    energia: "positiva",
    elemento: "Tierra"
  },
  {
    id: 4,
    nombre: "El Emperador",
    glifo: "IV",
    imagen: "images/cartas/04-emperador.jpg",
    significado: "Autoridad, estructura, estabilidad y liderazgo. Establece bases sólidas para tu vida.",
    significadoInv: "Rigidez, dominancia excesiva, falta de flexibilidad.",
    keywords: ["autoridad", "estructura", "liderazgo", "estabilidad"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 5,
    nombre: "El Hierofante",
    glifo: "V",
    imagen: "images/cartas/05-hierofante.jpg",
    significado: "Tradición, conocimiento espiritual, instituciones y guía. Busca la sabiduría establecida.",
    significadoInv: "Rebeldía, dogmatismo, ruptura con las normas.",
    keywords: ["tradición", "espiritualidad", "guía", "institución"],
    energia: "neutral",
    elemento: "Tierra"
  },
  {
    id: 6,
    nombre: "Los Enamorados",
    glifo: "VI",
    imagen: "images/cartas/06-enamorados.jpg",
    significado: "Amor, unión, elecciones del corazón y valores. Una decisión importante se acerca.",
    significadoInv: "Desequilibrio relacional, malas elecciones, valores comprometidos.",
    keywords: ["amor", "unión", "elección", "valores"],
    energia: "positiva",
    elemento: "Aire"
  },
  {
    id: 7,
    nombre: "El Carro",
    glifo: "VII",
    imagen: "images/cartas/07-carro.jpg",
    significado: "Victoria, determinación, control y movimiento. Avanza con confianza hacia tu objetivo.",
    significadoInv: "Falta de control, derrota, agresividad mal dirigida.",
    keywords: ["victoria", "determinación", "avance", "control"],
    energia: "positiva",
    elemento: "Agua"
  },
  {
    id: 8,
    nombre: "La Fuerza",
    glifo: "VIII",
    imagen: "images/cartas/08-fuerza.jpg",
    significado: "Valentía interior, paciencia y compasión. La fuerza verdadera viene de adentro.",
    significadoInv: "Inseguridad, cobardía, fuerza bruta sin control.",
    keywords: ["valentía", "compasión", "paciencia", "interior"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 9,
    nombre: "El Ermitaño",
    glifo: "IX",
    imagen: "images/cartas/09-ermitano.jpg",
    significado: "Introspección, soledad productiva, búsqueda interior. Es tiempo de reflexión profunda.",
    significadoInv: "Aislamiento excesivo, rechazo a la guía, soledad dañina.",
    keywords: ["introspección", "soledad", "búsqueda", "reflexión"],
    energia: "neutral",
    elemento: "Tierra"
  },
  {
    id: 10,
    nombre: "La Rueda de la Fortuna",
    glifo: "X",
    imagen: "images/cartas/10-rueda.jpg",
    significado: "Cambio, ciclos, destino y oportunidad. Todo gira: lo que fue volverá a ser.",
    significadoInv: "Mala suerte, resistencia al cambio, ciclos negativos.",
    keywords: ["cambio", "ciclos", "destino", "oportunidad"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 11,
    nombre: "La Justicia",
    glifo: "XI",
    imagen: "images/cartas/11-justicia.jpg",
    significado: "Equilibrio, verdad, causa y efecto. Las acciones tienen consecuencias justas.",
    significadoInv: "Injusticia, desequilibrio, deshonestidad.",
    keywords: ["equilibrio", "verdad", "justicia", "karma"],
    energia: "neutral",
    elemento: "Aire"
  },
  {
    id: 12,
    nombre: "El Colgado",
    glifo: "XII",
    imagen: "images/cartas/12-colgado.jpg",
    significado: "Pausa, sacrificio, perspectiva diferente. Suelta el control y gana una visión nueva.",
    significadoInv: "Resistencia, martirio, sacrificio sin propósito.",
    keywords: ["pausa", "sacrificio", "perspectiva", "rendición"],
    energia: "neutral",
    elemento: "Agua"
  },
  {
    id: 13,
    nombre: "La Muerte",
    glifo: "XIII",
    imagen: "images/cartas/13-muerte.jpg",
    significado: "Transformación, final de ciclo, renacimiento. No temas el cambio: es necesario para crecer.",
    significadoInv: "Resistencia al cambio, estancamiento, fin sin transformación.",
    keywords: ["transformación", "final", "renacimiento", "cambio"],
    energia: "neutral",
    elemento: "Agua"
  },
  {
    id: 14,
    nombre: "La Templanza",
    glifo: "XIV",
    imagen: "images/cartas/14-templanza.jpg",
    significado: "Moderación, equilibrio, paciencia y propósito. Fluye entre los extremos con gracia.",
    significadoInv: "Excesos, impaciencia, falta de armonía.",
    keywords: ["moderación", "equilibrio", "paciencia", "armonía"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 15,
    nombre: "El Diablo",
    glifo: "XV",
    imagen: "images/cartas/15-diablo.jpg",
    significado: "Sombra, apego, materialismo. Reconoce qué te encadena para poder liberarte.",
    significadoInv: "Liberación, recuperación del poder, ruptura de cadenas.",
    keywords: ["sombra", "apego", "materialismo", "liberación"],
    energia: "negativa",
    elemento: "Tierra"
  },
  {
    id: 16,
    nombre: "La Torre",
    glifo: "XVI",
    imagen: "images/cartas/16-torre.jpg",
    significado: "Ruptura repentina, revelación, caos transformador. Lo que cae debía caer.",
    significadoInv: "Resistencia al colapso inevitable, desastre evitado.",
    keywords: ["ruptura", "revelación", "caos", "transformación"],
    energia: "negativa",
    elemento: "Fuego"
  },
  {
    id: 17,
    nombre: "La Estrella",
    glifo: "XVII",
    imagen: "images/cartas/17-estrella.jpg",
    significado: "Esperanza, renovación, fe e inspiración. Después de la tormenta, la luz regresa.",
    significadoInv: "Desesperanza, falta de fe, desconexión espiritual.",
    keywords: ["esperanza", "fe", "inspiración", "renovación"],
    energia: "positiva",
    elemento: "Aire"
  },
  {
    id: 18,
    nombre: "La Luna",
    glifo: "XVIII",
    imagen: "images/cartas/18-luna.jpg",
    significado: "Ilusión, miedo, el inconsciente y los sueños. No todo es lo que parece.",
    significadoInv: "Confusión disipada, liberación del miedo, claridad.",
    keywords: ["ilusión", "miedo", "inconsciente", "sueños"],
    energia: "negativa",
    elemento: "Agua"
  },
  {
    id: 19,
    nombre: "El Sol",
    glifo: "XIX",
    imagen: "images/cartas/19-sol.jpg",
    significado: "Alegría, éxito, vitalidad y claridad. Un período de luz y abundancia se abre ante ti.",
    significadoInv: "Pesimismo, bloqueo, éxito retrasado.",
    keywords: ["alegría", "éxito", "vitalidad", "claridad"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 20,
    nombre: "El Juicio",
    glifo: "XX",
    imagen: "images/cartas/20-juicio.jpg",
    significado: "Renacimiento, llamado interior, reflexión y absolución. Es momento de despertar.",
    significadoInv: "Autojuicio excesivo, negación, oportunidad perdida.",
    keywords: ["renacimiento", "llamado", "absolución", "despertar"],
    energia: "positiva",
    elemento: "Fuego"
  },
  {
    id: 21,
    nombre: "El Mundo",
    glifo: "XXI",
    imagen: "images/cartas/21-mundo.jpg",
    significado: "Completitud, integración, logro y celebración. Has llegado al final de un ciclo importante.",
    significadoInv: "Incompletitud, falta de cierre, búsqueda del atajo.",
    keywords: ["completitud", "logro", "integración", "celebración"],
    energia: "positiva",
    elemento: "Tierra"
  }
];

// Posiciones de la tirada clásica (3 cartas)
const POS_CLASICA = ["Pasado", "Presente", "Futuro"];

// Posiciones de la tirada de amor (5 cartas)
const POS_AMOR = [
  "Tú en la relación",
  "Tu pareja / interés",
  "La conexión entre ustedes",
  "El desafío",
  "El resultado posible"
];

// Posiciones Cruz Celta (10 cartas)
const POS_CELTA = [
  "La situación actual",
  "El desafío / lo que te cruza",
  "Lo que está sobre ti (meta)",
  "Lo que está bajo ti (base)",
  "El pasado reciente",
  "El futuro próximo",
  "Tu actitud interna",
  "Influencias externas",
  "Esperanzas y miedos",
  "El resultado final"
];

// Productos de la tienda
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Mazo Rider-Waite Clásico",
    categoria: "mazos",
    precio: 28990,
    descripcion: "El mazo de tarot más icónico del mundo. 78 cartas con el ilustración original de Pamela Colman Smith.",
    imagen: "images/productos/producto-1.jpg"
  },
  {
    id: 2,
    nombre: "Mazo Tarot de Marsella",
    categoria: "mazos",
    precio: 24990,
    descripcion: "Tradición francesa del siglo XVII. Diseño geométrico, colores vibrantes y simbología pura.",
    imagen: "images/productos/producto-2.jpg"
  },
  {
    id: 3,
    nombre: "Vela de Amatista",
    categoria: "accesorios",
    precio: 8990,
    descripcion: "Vela artesanal con cristales de amatista. Perfecta para crear un ambiente de meditación antes de tu lectura.",
    imagen: "images/productos/producto-3.jpg"
  },
  {
    id: 4,
    nombre: "Cuarzo Rosa para Lectura",
    categoria: "cristales",
    precio: 12990,
    descripcion: "Cristal de cuarzo rosa pulido. Colócalo junto a tus cartas para potenciar las lecturas de amor.",
    imagen: "images/productos/producto-4.jpg"
  },
  {
    id: 5,
    nombre: "Diario de Lecturas",
    categoria: "accesorios",
    precio: 16990,
    descripcion: "Cuaderno de tapa dura con páginas especiales para registrar tus tiradas, sueños y reflexiones.",
    imagen: "images/productos/producto-5.jpg"
  },
  {
    id: 6,
    nombre: "Paño de Lectura Violeta",
    categoria: "accesorios",
    precio: 9990,
    descripcion: "Paño de terciopelo 50x50cm para extender tus cartas. Protege y purifica el espacio sagrado.",
    imagen: "images/productos/producto-6.jpg"
  }
];
