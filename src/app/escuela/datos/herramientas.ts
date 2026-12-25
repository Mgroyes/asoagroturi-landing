import { Dimension, Etapa, PreguntaEtapa } from '../modelos';

/** Quiz «¿En qué momento está su finca?» */
export const PREGUNTAS_ETAPA: PreguntaEtapa[] = [
  {
    "pregunta": "¿Cómo lleva las cuentas de su finca?",
    "opciones": [
      "De memoria",
      "Anoto a veces",
      "Anoto cada semana",
      "Calculo costos por producto",
      "Tengo plan anual y flujo de caja"
    ]
  },
  {
    "pregunta": "¿Sabe cuánto le cuesta producir?",
    "opciones": [
      "No",
      "Tengo una idea aproximada",
      "Sí, en mi producto principal",
      "Sí, en todos mis productos",
      "Sí, y lo uso para negociar y planear"
    ]
  },
  {
    "pregunta": "¿Cómo está su ahorro?",
    "opciones": [
      "No ahorro",
      "Ahorro a veces",
      "Tengo un fondo pequeño",
      "Tengo fondo y metas claras",
      "Ahorro y reinvierto con plan"
    ]
  },
  {
    "pregunta": "¿Qué mejoras ha hecho en la finca?",
    "opciones": [
      "Apenas lo urgente",
      "Reparaciones",
      "Estoy pensando en tecnificar",
      "Ya mejoré agua o pasturas",
      "Invierto por etapas con un plan"
    ]
  },
  {
    "pregunta": "¿Cómo vende?",
    "opciones": [
      "A quien llegue",
      "A uno o dos compradores fijos",
      "Negocio el precio con mis costos",
      "Vendo directo o transformo algo",
      "Tengo varios canales y clientes fijos"
    ]
  },
  {
    "pregunta": "¿Cuántas actividades productivas tiene?",
    "opciones": [
      "Una sola",
      "Una principal y algo de patio",
      "Dos actividades",
      "Estoy probando una nueva",
      "Varias que se complementan"
    ]
  },
  {
    "pregunta": "¿Cómo participa en la asociación o con vecinos?",
    "opciones": [
      "Trabajo solo",
      "A veces con vecinos",
      "Estoy asociado",
      "Participo activamente",
      "Lidero o vendo en grupo"
    ]
  },
  {
    "pregunta": "¿Hasta dónde planea?",
    "opciones": [
      "El día a día",
      "El mes",
      "El año",
      "Tengo un plan de mejora",
      "Tengo plan de crecimiento y relevo"
    ]
  }
];

export const ETAPAS: Etapa[] = [
  {
    "titulo": "Estoy comenzando",
    "texto": "Organizar los recursos que ya tiene: cuentas, ahorro y deudas bajo control.",
    "recomienda": "Empiece por el Mes 1 y siga en orden.",
    "mes": "m1",
    "boton": "Ir al Mes 1: Mi plata en orden"
  },
  {
    "titulo": "Mi finca funciona, pero necesito organizarla",
    "texto": "Controlar costos, conocer la ganancia real y planear las compras.",
    "recomienda": "Repase el Mes 1 y 2 y concéntrese en el Mes 3.",
    "mes": "m3",
    "boton": "Ir al Mes 3: Las cuentas de mi finca"
  },
  {
    "titulo": "Quiero mejorar y tecnificar mi finca",
    "texto": "Priorizar inversiones de agua, pasturas e infraestructura por etapas.",
    "recomienda": "Vaya al Mes 4 y apóyese en el Mes 3 para hacer las cuentas.",
    "mes": "m4",
    "boton": "Ir al Mes 4: Una finca que rinde"
  },
  {
    "titulo": "Quiero diversificar mi producción",
    "texto": "Crear nuevas fuentes de ingreso: transformar, vender directo, turismo.",
    "recomienda": "Concéntrese en el Mes 5.",
    "mes": "m5",
    "boton": "Ir al Mes 5: Emprender y vender mejor"
  },
  {
    "titulo": "Quiero hacer crecer mi negocio rural",
    "texto": "Consolidar la administración, reinvertir y preparar el relevo.",
    "recomienda": "Vaya al Mes 6 y repase los planes de los meses 3 y 5.",
    "mes": "m6",
    "boton": "Ir al Mes 6: Crecer juntos y con futuro"
  }
];

/** Indicador de sostenibilidad: 5 dimensiones con 4 preguntas. */
export const DIMENSIONES: Dimension[] = [
  {
    "id": "eco",
    "nombre": "Económica",
    "preguntas": [
      "Llevo las cuentas de ingresos y gastos de la finca.",
      "Sé cuánto me cuesta producir.",
      "La finca cubre sus costos y deja ganancia.",
      "Tengo ahorro o fondo de emergencia."
    ],
    "lecciones": [
      "libreta",
      "cosecha",
      "casa"
    ]
  },
  {
    "id": "pro",
    "nombre": "Productiva",
    "preguntas": [
      "Planeo la producción del año.",
      "Llevo registros de producción.",
      "Aplico buenas prácticas en animales y cultivos.",
      "Tengo más de una fuente de ingreso."
    ],
    "lecciones": [
      "planfinca",
      "leche",
      "corral"
    ]
  },
  {
    "id": "amb",
    "nombre": "Ambiental",
    "preguntas": [
      "Protejo las fuentes de agua.",
      "Conservo árboles y cubro el suelo.",
      "Manejo con cuidado residuos y agroquímicos.",
      "Tengo un plan para la sequía."
    ],
    "lecciones": [
      "aguatodos",
      "coberturas",
      "ensilaje"
    ]
  },
  {
    "id": "soc",
    "nombre": "Social",
    "preguntas": [
      "Las decisiones de plata se toman en familia.",
      "Mujeres y jóvenes tienen ingresos y voz.",
      "Hay relevo preparado para la finca.",
      "El trabajo es seguro y se reconoce."
    ],
    "lecciones": [
      "equipo",
      "autonomia",
      "relevo"
    ]
  },
  {
    "id": "org",
    "nombre": "Organizativa",
    "preguntas": [
      "Participo en la asociación.",
      "Compro o vendo en grupo.",
      "Tengo los papeles al día.",
      "Me capacito con frecuencia."
    ],
    "lecciones": [
      "liderazgo",
      "grupo",
      "documentos"
    ]
  }
];
