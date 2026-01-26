export type ServiceImage = {
  src: string
  alt: string
}

export type ServiceDetail = {
  id: string
  title: string
  bulletPoints: string[]
  images?: ServiceImage[]
  singleImage?: ServiceImage
  description?: string[]
  layout:
    | "image-grid-left"
    | "single-image-right"
    | "image-grid-right"
    | "single-image-left"
    | "images-bottom"
  bgColor?: "white" | "gray"
}

export const servicesData: ServiceDetail[] = [
  {
    id: "mantenimiento-reformas",
    title: "Mantenimiento y Reformas edilicias",
    layout: "image-grid-left",
    bgColor: "white",
    bulletPoints: [
      "Pintura, reformas, construcciones menores y cerrajería.",
      "Reparaciones generales y mejoras operativas.",
      "Servicios integrales para consorcios: mantenimiento programado, emergencias y reformas.",
      "Movimientos y traslados de activos con enfoque en seguridad y eficiencia.",
    ],
    images: [
      {
        src: "/images/instalaciones-electricas-techo.jpg",
        alt: "Instalaciones eléctricas profesionales en techo con cableado organizado",
      },
      {
        src: "/images/oficina-en-reforma.jpg",
        alt: "Oficina en proceso de reforma y mantenimiento",
      },
      {
        src: "/images/cocina-industrial.jpg",
        alt: "Cocina industrial con instalaciones profesionales",
      },
      {
        src: "/images/panel-control-electrico.jpg",
        alt: "Panel de control eléctrico con equipos de medición",
      },
    ],
  },
  {
    id: "riesgos-electricos",
    title: "Asesoramiento en Riesgos Eléctricos",
    layout: "single-image-right",
    bgColor: "gray",
    bulletPoints: [
      "Diagnóstico y corrección de deficiencias según Norma AEA 90364.",
      "Verificación de protecciones diferenciales, puesta a tierra y continuidad de masas.",
      "Asesoramiento en cumplimiento de Resolución SRT 900/15 y requisitos del ENRE.",
      "Informes técnicos y acompañamiento en inspecciones de viviendas, comercios y consorcios.",
      "Revisión de proyectos eléctricos nuevos: diseño, cálculo y adecuación reglamentaria.",
    ],
    singleImage: {
      src: "/images/tecnico-panel-electrico.jpg",
      alt: "Técnico trabajando en panel eléctrico",
    },
  },
  {
    id: "ensayos-media-tension",
    title: "Ensayos en Media Tensión",
    layout: "image-grid-left",
    bgColor: "white",
    bulletPoints: [
      "Medición de rigidez dieléctrica, resistividad y capacidad de aislamiento.",
      "Ensayos normalizados según requerimientos de distribuidoras y reglamentos técnicos.",
      "Armado de Terminales de Media tensión(MT), ensayos de Hitpot (High-potencial o alto potencial).",
    ],
    images: [
      {
        src: "/images/transformador-prueba-alta-tension.jpg",
        alt: "Transformador de prueba de alta tensión en operación",
      },
      {
        src: "/images/sala-ensayos-media-tension.jpg",
        alt: "Sala de ensayos en media tensión con equipos de prueba",
      },
      {
        src: "/images/tecnico-mediciones-campo.jpg",
        alt: "Técnico realizando mediciones en campo",
      },
      {
        src: "/images/terminales-media-tension-exterior.jpg",
        alt: "Terminales de media tensión en instalación exterior",
      },
    ],
  },
  {
    id: "automatizacion-control",
    title: "Automatización y Control",
    layout: "image-grid-left",
    bgColor: "gray",
    bulletPoints: [
      "Instalación de sistemas de control de iluminación, motores y bombas.",
      "Integración de sensores, temporizadores y PLC en instalaciones nuevas o existentes.",
      "Soluciones personalizadas para automatización edilicia e industrial.",
      "Mejora de la eficiencia energética y operativa con tecnologías accesibles.",
    ],
    images: [
      {
        src: "/images/20230525_112157.jpg",
        alt: "Panel de control eléctrico con contactor Schneider Electric y módulos de relé",
      },
      {
        src: "/images/20230525_112153.jpg",
        alt: "Relé de monitoreo Schneider Electric RM22TR32 con indicadores de diagnóstico",
      },
      {
        src: "/images/20241214_115851.jpg",
        alt: "Controlador de generador SmartGen con panel de control y sistema de seguridad",
      },
      {
        src: "/images/20221217_104700.jpg",
        alt: "Display SmartGen Genset Controller mostrando estado de operación y energía",
      },
    ],
  },
  {
    id: "plomeria-sanitarios",
    title: "Plomería y Servicios Sanitarios",
    layout: "single-image-right",
    bgColor: "white",
    bulletPoints: [
      "Reparaciones e instalaciones de cañerías de agua y desagües.",
      "Mantenimiento preventivo de instalaciones sanitarias.",
      "Soluciones para consorcios, industrias y obras en ejecución.",
      "Asistencia en emergencias y readecuaciones según normativas locales.",
    ],
    singleImage: {
      src: "/images/plomeria-trabajo.png",
      alt: "Trabajo de plomería con herramientas",
    },
  },
  {
    id: "seguridad-higiene",
    title: "Seguridad e Higiene en el Trabajo",
    layout: "single-image-right",
    bgColor: "gray",
    bulletPoints: [
      "Asesoramiento e implementacion de Sistemas de Gestión SST (ISO 45001).",
      "Análisis de riesgos, planes de acción y auditorías internas.",
      "Elaboración de protocolos, cartelería y documentación legal.",
      "Elaboración de Plan de Seguridad e higiene, confección de planes de evacuación.",
      "Marco legal argentino, Ley 19587 Higiene y seguridad en el trabajo, Ley de riesgos del trabajo 24557.",
    ],
    singleImage: {
      src: "/images/trabajadores-seguridad.jpg",
      alt: "Trabajadores en capacitación de seguridad",
    },
  },
  {
    id: "estudios-mediciones",
    title: "Estudios y Mediciones Ambientales",
    layout: "single-image-left",
    bgColor: "white",
    bulletPoints: [
      "Carga de Fuego.",
      "Protocolos de Mediciones:",
      "Iluminación (Res. 84/12).",
      "Ruido (Res. 85/12).",
      "Ergonomía (Res. 886/15).",
      "Puesta a Tierra y Continuidad de Masas (Res. 900/15).",
    ],
    singleImage: {
      src: "/images/equipo-medicion.jpg",
      alt: "Equipo de medición Fluke con carretes",
    },
  },
  {
    id: "drones",
    title: "Servicios de Inspecciones con Drones",
    layout: "images-bottom",
    bgColor: "gray",
    description: [
      "Las inspecciones con drones son una herramienta cada vez más utilizada en diversos sectores, ya que ofrecen ventajas como rapidez, seguridad, precisión y ahorro de costes. Los drones pueden acceder a lugares de difícil acceso o peligrosos para las inspecciones humanas, como alturas, espacios reducidos o zonas contaminadas, y capturar imágenes y datos que permiten evaluar el estado de las estructuras y detectar posibles anomalías o defectos, reduciendo el tiempo, el riesgo y el coste de las inspecciones tradicionales, y mejorando la fiabilidad y la eficiencia de los procesos de mantenimiento y reparación.",
      "Analizar las posibilidades de instalar dispositivos de seguridad para poder llegar a esos sitios, en donde es necesaria una intervención o una reparación.",
    ],
    bulletPoints: [
      "Avance de obra en registro fílmico y fotográfico.",
      "Estado de mampostería, estructuras de hormigón, membranas y cubiertas de techo en edificios de construcción tradicional.",
      "Detección de corrosión en diferentes superficies.",
      "Inspección de techos y naves industriales.",
      "Obras viales y de construcción.",
      "Estructura en altura.",
    ],
    images: [
      {
        src: "/images/drone-1.jpg",
        alt: "Inspección con drone en edificio",
      },
      {
        src: "/images/drone-2.jpg",
        alt: "Drone realizando inspección técnica",
      },
    ],
  },
]
