import { DefCalculadora } from '../modelos';

/** Textos y campos de cada calculadora. Las fórmulas están en ../calculos.ts */
export const CALCULADORAS: Record<string, DefCalculadora> = {
  "r503020": {
    "titulo": "Calculadora 50 · 30 · 20",
    "nota": "",
    "campos": [
      {
        "k": "ing",
        "etiqueta": "Su ingreso promedio al mes",
        "ej": "Ej.: 1.500.000"
      }
    ],
    "salidas": [
      {
        "k": "a",
        "etiqueta": "50 % necesidades y deudas"
      },
      {
        "k": "b",
        "etiqueta": "30 % gustos y gastos variables"
      },
      {
        "k": "c",
        "etiqueta": "20 % ahorro y futuro"
      }
    ]
  },
  "hormiga": {
    "titulo": "¿Cuánto le cuesta un gasto pequeño?",
    "nota": "",
    "campos": [
      {
        "k": "val",
        "etiqueta": "Valor del gasto",
        "ej": "Ej.: 3.000"
      },
      {
        "k": "vec",
        "etiqueta": "Veces por semana",
        "ej": "Ej.: 5"
      }
    ],
    "salidas": [
      {
        "k": "sem",
        "etiqueta": "A la semana"
      },
      {
        "k": "mes",
        "etiqueta": "Al mes"
      },
      {
        "k": "ano",
        "etiqueta": "Al año"
      }
    ]
  },
  "variable": {
    "titulo": "Su «sueldo» cuando el ingreso cambia",
    "nota": "",
    "campos": [
      {
        "k": "ano",
        "etiqueta": "Lo que recibió en los últimos 12 meses",
        "ej": "Ej.: 18.000.000"
      },
      {
        "k": "gas",
        "etiqueta": "Gastos básicos de la casa al mes",
        "ej": "Ej.: 1.100.000"
      }
    ],
    "salidas": [
      {
        "k": "pro",
        "etiqueta": "Su ingreso promedio al mes"
      },
      {
        "k": "mar",
        "etiqueta": "Le queda cada mes"
      },
      {
        "k": "col",
        "etiqueta": "Colchón sugerido (3 meses)"
      }
    ]
  },
  "reparto": {
    "titulo": "Reparta la venta antes de gastarla",
    "nota": "Mueva las barras. Lo ideal es que sumen 100 %.",
    "campos": [
      {
        "k": "ven",
        "etiqueta": "¿Cuánto recibió por la venta?",
        "ej": "Ej.: 4.000.000"
      }
    ],
    "salidas": []
  },
  "meta": {
    "titulo": "Plan para una meta de ahorro",
    "nota": "",
    "campos": [
      {
        "k": "meta",
        "etiqueta": "¿Cuánto cuesta su meta?",
        "ej": "Ej.: 1.200.000"
      },
      {
        "k": "mes",
        "etiqueta": "¿En cuántos meses?",
        "ej": "Ej.: 12"
      }
    ],
    "salidas": [
      {
        "k": "cuo",
        "etiqueta": "Debe guardar al mes"
      },
      {
        "k": "sem",
        "etiqueta": "Equivale a la semana"
      }
    ]
  },
  "fondo": {
    "titulo": "¿Cuánto necesita su fondo de emergencia?",
    "nota": "",
    "campos": [
      {
        "k": "gas",
        "etiqueta": "Gastos básicos al mes",
        "ej": "Ej.: 900.000"
      },
      {
        "k": "aho",
        "etiqueta": "Lo que puede ahorrar al mes",
        "ej": "Ej.: 100.000"
      }
    ],
    "salidas": [
      {
        "k": "m1",
        "etiqueta": "Primera meta · 1 mes"
      },
      {
        "k": "m3",
        "etiqueta": "Meta · 3 meses"
      },
      {
        "k": "m6",
        "etiqueta": "Meta · 6 meses"
      }
    ]
  },
  "reto": {
    "titulo": "Reto del ahorro que crece",
    "nota": "El día 1 guarda una moneda, el día 2 dos, el día 3 tres… cada día un poquito más.",
    "campos": [
      {
        "k": "base",
        "etiqueta": "Valor de la «moneda» diaria",
        "ej": "Ej.: 500"
      },
      {
        "k": "dias",
        "etiqueta": "Días del reto",
        "ej": "30"
      }
    ],
    "salidas": [
      {
        "k": "ult",
        "etiqueta": "El último día guarda"
      },
      {
        "k": "tot",
        "etiqueta": "Al terminar tendrá"
      }
    ]
  },
  "cuota": {
    "titulo": "¿Le alcanza para la cuota?",
    "nota": "",
    "campos": [
      {
        "k": "ing",
        "etiqueta": "Ingreso del mes",
        "ej": "1.500.000"
      },
      {
        "k": "gas",
        "etiqueta": "Gastos necesarios",
        "ej": "1.100.000"
      },
      {
        "k": "cuo",
        "etiqueta": "Cuota del préstamo",
        "ej": "250.000"
      }
    ],
    "salidas": []
  },
  "bola": {
    "titulo": "Ordene sus deudas en bola de nieve",
    "nota": "Escriba sus deudas y su saldo. Le decimos cuál atacar primero.",
    "campos": [
      {
        "k": "n1",
        "etiqueta": "Deuda 1",
        "ej": "Ej.: tarjeta",
        "texto": true
      },
      {
        "k": "s1",
        "etiqueta": "Saldo",
        "ej": "$"
      },
      {
        "k": "n2",
        "etiqueta": "Deuda 2",
        "ej": "Ej.: almacén",
        "texto": true
      },
      {
        "k": "s2",
        "etiqueta": "Saldo",
        "ej": "$"
      },
      {
        "k": "n3",
        "etiqueta": "Deuda 3",
        "ej": "Ej.: préstamo",
        "texto": true
      },
      {
        "k": "s3",
        "etiqueta": "Saldo",
        "ej": "$"
      },
      {
        "k": "n4",
        "etiqueta": "Deuda 4",
        "ej": "Otra",
        "texto": true
      },
      {
        "k": "s4",
        "etiqueta": "Saldo",
        "ej": "$"
      }
    ],
    "salidas": []
  },
  "credito": {
    "titulo": "Compare dos ofertas de crédito",
    "nota": "Use la tasa mensual que le dé cada entidad. El cálculo es aproximado: pida siempre el plan de pagos y los costos adicionales.",
    "campos": [
      {
        "k": "ma",
        "etiqueta": "Monto",
        "ej": "Ej.: 5.000.000"
      },
      {
        "k": "ta",
        "etiqueta": "Tasa mensual (%)",
        "ej": "Ej.: 1,8",
        "decimal": true
      },
      {
        "k": "pa",
        "etiqueta": "Plazo en meses",
        "ej": "Ej.: 24"
      },
      {
        "k": "mb",
        "etiqueta": "Monto",
        "ej": "Ej.: 5.000.000"
      },
      {
        "k": "tb",
        "etiqueta": "Tasa mensual (%)",
        "ej": "Ej.: 1,8",
        "decimal": true
      },
      {
        "k": "pb",
        "etiqueta": "Plazo en meses",
        "ej": "Ej.: 24"
      }
    ],
    "salidas": [
      {
        "k": "ca",
        "etiqueta": "Cuota aproximada"
      },
      {
        "k": "xa",
        "etiqueta": "Total a pagar"
      },
      {
        "k": "ia",
        "etiqueta": "Intereses"
      },
      {
        "k": "cb",
        "etiqueta": "Cuota aproximada"
      },
      {
        "k": "xb",
        "etiqueta": "Total a pagar"
      },
      {
        "k": "ib",
        "etiqueta": "Intereses"
      }
    ]
  },
  "minimo": {
    "titulo": "¿Qué pasa si solo paga el mínimo?",
    "nota": "Si la cuota no alcanza a cubrir los intereses, la deuda nunca baja.",
    "campos": [
      {
        "k": "sal",
        "etiqueta": "Lo que debe en la tarjeta",
        "ej": "Ej.: 2.000.000"
      },
      {
        "k": "tas",
        "etiqueta": "Tasa mensual (%)",
        "ej": "Ej.: 2,2",
        "decimal": true
      },
      {
        "k": "pag",
        "etiqueta": "Lo que paga cada mes",
        "ej": "Ej.: 100.000"
      }
    ],
    "salidas": [
      {
        "k": "mes",
        "etiqueta": "Meses para terminar"
      },
      {
        "k": "tot",
        "etiqueta": "Total que pagaría"
      },
      {
        "k": "int",
        "etiqueta": "Intereses"
      }
    ]
  },
  "patri": {
    "titulo": "Su patrimonio en un minuto",
    "nota": "",
    "campos": [
      {
        "k": "ten",
        "etiqueta": "Lo que tiene (tierra, animales, ahorros, equipos)",
        "ej": "Ej.: 40.000.000"
      },
      {
        "k": "deb",
        "etiqueta": "Lo que debe (todas sus deudas)",
        "ej": "Ej.: 6.000.000"
      }
    ],
    "salidas": [
      {
        "k": "pat",
        "etiqueta": "Su patrimonio"
      },
      {
        "k": "pct",
        "etiqueta": "Parte que es suya de verdad"
      }
    ]
  },
  "interes": {
    "titulo": "La fuerza del interés compuesto",
    "nota": "La tasa es solo un ejemplo para comparar escenarios: pregunte en su entidad la tasa real y el riesgo antes de decidir.",
    "campos": [
      {
        "k": "apo",
        "etiqueta": "Ahorro al mes",
        "ej": "Ej.: 100.000"
      },
      {
        "k": "tasa",
        "etiqueta": "Rendimiento al año (%)",
        "ej": "Ej.: 8",
        "decimal": true
      },
      {
        "k": "anos",
        "etiqueta": "Años",
        "ej": "Ej.: 10"
      }
    ],
    "salidas": [
      {
        "k": "ap",
        "etiqueta": "Lo que usted guardó"
      },
      {
        "k": "fin",
        "etiqueta": "Lo que tendría"
      },
      {
        "k": "gan",
        "etiqueta": "Lo que ganó el ahorro"
      }
    ]
  },
  "costo": {
    "titulo": "¿Cuánto le cuesta producir un litro de leche?",
    "nota": "",
    "campos": [
      {
        "k": "cos",
        "etiqueta": "Costos de la finca en el mes",
        "ej": "Ej.: 1.800.000"
      },
      {
        "k": "lit",
        "etiqueta": "Litros vendidos en el mes",
        "ej": "Ej.: 1.200"
      },
      {
        "k": "pre",
        "etiqueta": "Precio de venta por litro",
        "ej": "Ej.: 1.900"
      }
    ],
    "salidas": [
      {
        "k": "cl",
        "etiqueta": "Costo por litro"
      },
      {
        "k": "gl",
        "etiqueta": "Le queda por litro"
      },
      {
        "k": "gm",
        "etiqueta": "Resultado del mes"
      }
    ]
  },
  "cosecha": {
    "titulo": "¿Cuánto le dejó la cosecha?",
    "nota": "",
    "campos": [
      {
        "k": "ven",
        "etiqueta": "Lo que recibió por la venta",
        "ej": "Ej.: 6.000.000"
      },
      {
        "k": "sem",
        "etiqueta": "Semilla",
        "ej": "$"
      },
      {
        "k": "pre",
        "etiqueta": "Preparación del terreno",
        "ej": "$"
      },
      {
        "k": "fer",
        "etiqueta": "Fertilizantes y venenos",
        "ej": "$"
      },
      {
        "k": "jor",
        "etiqueta": "Jornales",
        "ej": "$"
      },
      {
        "k": "tra",
        "etiqueta": "Transporte",
        "ej": "$"
      },
      {
        "k": "otr",
        "etiqueta": "Otros gastos",
        "ej": "$"
      }
    ],
    "salidas": [
      {
        "k": "cos",
        "etiqueta": "Costos totales"
      },
      {
        "k": "gan",
        "etiqueta": "Ganancia"
      },
      {
        "k": "mar",
        "etiqueta": "Por cada $100 vendidos le quedan"
      }
    ]
  },
  "equilibrio": {
    "titulo": "¿Cuánto debo vender para no perder?",
    "nota": "Una unidad puede ser un litro, un kilo o un bulto.",
    "campos": [
      {
        "k": "fij",
        "etiqueta": "Gastos fijos del mes",
        "ej": "Ej.: 900.000"
      },
      {
        "k": "pre",
        "etiqueta": "Precio de venta por unidad",
        "ej": "Ej.: 1.900"
      },
      {
        "k": "var",
        "etiqueta": "Costo variable por unidad",
        "ej": "Ej.: 900"
      }
    ],
    "salidas": [
      {
        "k": "uni",
        "etiqueta": "Unidades para cubrir gastos"
      },
      {
        "k": "din",
        "etiqueta": "Ventas mínimas del mes"
      }
    ]
  },
  "precio": {
    "titulo": "Precio de venta sugerido",
    "nota": "Compárelo con lo que cobran otros en su mercado antes de decidir.",
    "campos": [
      {
        "k": "cos",
        "etiqueta": "Lo que le cuesta producir una unidad",
        "ej": "Ej.: 6.000"
      },
      {
        "k": "mar",
        "etiqueta": "Ganancia que quiere (%)",
        "ej": "Ej.: 30",
        "decimal": true
      }
    ],
    "salidas": [
      {
        "k": "pre",
        "etiqueta": "Precio sugerido"
      },
      {
        "k": "gan",
        "etiqueta": "Ganancia por unidad"
      }
    ]
  },
  "alquiler": {
    "titulo": "¿Comprar o alquilar la máquina?",
    "nota": "",
    "campos": [
      {
        "k": "com",
        "etiqueta": "Precio de compra",
        "ej": "Ej.: 4.000.000"
      },
      {
        "k": "vid",
        "etiqueta": "Años que dura",
        "ej": "Ej.: 5"
      },
      {
        "k": "man",
        "etiqueta": "Mantenimiento al año",
        "ej": "Ej.: 300.000"
      },
      {
        "k": "alq",
        "etiqueta": "Alquiler por día",
        "ej": "Ej.: 120.000"
      },
      {
        "k": "dia",
        "etiqueta": "Días de uso al año",
        "ej": "Ej.: 15"
      }
    ],
    "salidas": [
      {
        "k": "cc",
        "etiqueta": "Comprar le cuesta al año"
      },
      {
        "k": "ca",
        "etiqueta": "Alquilar le cuesta al año"
      }
    ]
  },
  "payback": {
    "titulo": "¿En cuánto tiempo se paga la inversión?",
    "nota": "",
    "campos": [
      {
        "k": "inv",
        "etiqueta": "Lo que cuesta la mejora",
        "ej": "Ej.: 3.500.000"
      },
      {
        "k": "ing",
        "etiqueta": "Ingreso extra que dará al mes",
        "ej": "Ej.: 400.000"
      },
      {
        "k": "gas",
        "etiqueta": "Gasto extra al mes (energía, mantenimiento)",
        "ej": "Ej.: 80.000"
      }
    ],
    "salidas": [
      {
        "k": "net",
        "etiqueta": "Le deja de más al mes"
      },
      {
        "k": "mes",
        "etiqueta": "Meses para recuperarla"
      }
    ]
  },
  "queso": {
    "titulo": "¿Vender leche o hacer queso?",
    "nota": "Use los datos de su propia producción: cada leche rinde distinto.",
    "campos": [
      {
        "k": "lpk",
        "etiqueta": "Litros para un kilo de queso",
        "ej": "Ej.: 9",
        "decimal": true
      },
      {
        "k": "pl",
        "etiqueta": "Precio del litro de leche",
        "ej": "Ej.: 1.900"
      },
      {
        "k": "pq",
        "etiqueta": "Precio del kilo de queso",
        "ej": "Ej.: 22.000"
      },
      {
        "k": "oc",
        "etiqueta": "Otros costos por kilo (sal, cuajo, empaque, trabajo)",
        "ej": "Ej.: 3.000"
      }
    ],
    "salidas": [
      {
        "k": "vl",
        "etiqueta": "Si vende la leche recibe"
      },
      {
        "k": "vq",
        "etiqueta": "Si hace queso le queda"
      },
      {
        "k": "dif",
        "etiqueta": "Diferencia por kilo"
      }
    ]
  }
};
