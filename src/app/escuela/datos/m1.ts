import { Leccion } from '../modelos';

/** Mes 1 · Mi plata en orden */
export const LECCIONES: Record<string, Leccion> = {
  "porton": {
    "titulo": "Cómo organizar la plata de la casa y hacer un presupuesto",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 7 minutos",
    "imagen": "2640",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Toda finca empieza en el portón, y toda decisión de plata empieza en saber cuánto entra y cuánto sale.</p><div class=\"ba-key\"><span>Idea clave</span><p>Ingresos − gastos = dinero disponible. Si da negativo, la diferencia se está pagando con deudas.</p></div><h3>Paso 1 · Conozca sus ingresos</h3><p>Anote todo lo que entra a la casa: venta de leche, de animales y de cosecha, jornales, subsidios y ayudas de la familia. En el campo los ingresos llegan por temporadas, así que conviene mirar un año completo.</p><h3>Paso 2 · Conozca sus gastos</h3><p>Separe los <b>gastos fijos</b>, que se repiten cada mes (servicios, cuotas, colegio, mercado básico), de los <b>gastos variables</b>, que cambian (salidas, regalos, arreglos, gustos). Los fijos se planean; los variables se controlan.</p><h3>Paso 3 · Reparta con una regla sencilla</h3><p>La regla <b>50 · 30 · 20</b> propone usar el 50&nbsp;% del ingreso para lo básico y el pago de deudas, el 30&nbsp;% para gustos y gastos variables, y el 20&nbsp;% para ahorrar. Es un punto de partida: si hoy no le alcanza, empiece ahorrando aunque sea el 5&nbsp;% y súbalo poco a poco.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "r503020"
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-tip\"><p><b>Consejo de la finca.</b> Si la plata llega con la cosecha o con la venta de animales, sume lo que recibió en el último año, divídalo entre 12 y use ese promedio como su «sueldo». Lo que sobre en los meses buenos se guarda para los meses flacos.</p></div><h3>Paso 4 · Revise cada mes</h3><p>Un presupuesto no es una camisa de fuerza: es un mapa. Al final de cada mes compare lo que planeó con lo que pasó y ajuste.</p>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Si sus ingresos son $1.200.000 y sus gastos $1.350.000, ¿qué está pasando?",
            "opciones": [
              "Le sobran $150.000",
              "Le faltan $150.000 y probablemente los cubre con deudas",
              "Está en equilibrio"
            ],
            "correcta": 1,
            "explica": "Ingresos − gastos = −$150.000. Ese faltante suele terminar en fiado o en préstamos."
          },
          {
            "pregunta": "¿Cuál de estos es un gasto fijo?",
            "opciones": [
              "El recibo de la luz",
              "Una salida al pueblo",
              "Un regalo de cumpleaños"
            ],
            "correcta": 0,
            "explica": "Los servicios se repiten cada mes: por eso son fijos."
          },
          {
            "pregunta": "En la regla 50 · 30 · 20, ¿qué parte va al ahorro?",
            "opciones": [
              "El 50 %",
              "El 30 %",
              "El 20 %"
            ],
            "correcta": 2,
            "explica": "El 20 % es para el futuro: ahorro e inversión."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Anote durante 30 días todo lo que entra y todo lo que sale.</li><li>Separe sus gastos en fijos y variables.</li><li>Calcule su promedio mensual y pruebe la regla 50 · 30 · 20.</li></ul></div>"
      }
    ]
  },
  "ingresos": {
    "titulo": "Anote todo lo que entra a la casa",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchas familias calculan sus ingresos «a ojo». Anotarlos durante un mes muestra la realidad y evita sorpresas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Efraín creía que ganaba $1.500.000 al mes. Al anotar, vio que en dos semanas no entró nada y que el promedio era menor.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Use una hoja o el celular solo para ingresos.</li><li>Anote fecha, de dónde vino y cuánto.</li><li>Incluya lo pequeño: un jornal, una venta de huevos.</li><li>Sume al final de cada semana.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Contar la plata que todavía no ha llegado.</li><li>Olvidar ingresos de otros miembros de la familia.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Hoy, anote todo lo que entró a la casa en la última semana.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué ingreso se debe anotar?",
            "opciones": [
              "Todos, incluso una venta pequeña de huevos",
              "Solo la venta de leche",
              "Solo lo que llega al banco"
            ],
            "correcta": 0,
            "explica": "Lo pequeño, sumado, también cuenta."
          }
        ]
      }
    ]
  },
  "fijosvar": {
    "titulo": "Gastos fijos y gastos variables",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los gastos fijos se repiten cada mes: servicios, cuotas, colegio. Los variables cambian: salidas, regalos, arreglos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La familia Ruiz descubrió que sus gastos fijos ya se comían el 70&nbsp;% del ingreso. Por eso nunca alcanzaba para ahorrar.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga dos columnas: fijos y variables.</li><li>Ponga cada gasto del mes donde corresponde.</li><li>Sume cada columna.</li><li>Busque qué variable puede bajar.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pensar que todo es fijo y no se puede cambiar.</li><li>Olvidar gastos que llegan cada dos o tres meses.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Clasifique los gastos de esta semana en fijos y variables.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Cuál es un gasto variable?",
            "opciones": [
              "El recibo del agua",
              "Una salida al pueblo el fin de semana",
              "La cuota de un préstamo"
            ],
            "correcta": 1,
            "explica": "Las salidas cambian de un mes a otro."
          }
        ]
      }
    ]
  },
  "cocina": {
    "titulo": "Cómo reducir los gastos hormiga y gastar bien",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 6 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En la cocina se ve si la plata rinde. Gastar bien no es dejar de vivir: es gastar en lo que de verdad importa.</p><div class=\"ba-key\"><span>Idea clave</span><p>Antes de comprar, pregúntese: ¿lo necesito o lo quiero? Las dos cosas están bien, pero las necesidades van primero.</p></div><h3>Necesidades y gustos</h3><p>Las necesidades son lo que hace falta para vivir y producir: comida, servicios, salud, insumos de la finca. Los gustos hacen la vida más agradable, pero se pueden aplazar.</p>"
      },
      {
        "tipo": "juego",
        "titulo": "Juego: ¿necesidad o gusto?",
        "nota": "Toque la opción correcta para cada gasto.",
        "opciones": [
          {
            "v": "n",
            "t": "Necesidad"
          },
          {
            "v": "g",
            "t": "Gusto"
          }
        ],
        "casos": [
          {
            "texto": "Arroz, aceite y granos del mes",
            "respuesta": "n"
          },
          {
            "texto": "Un celular de última generación",
            "respuesta": "g"
          },
          {
            "texto": "Vacunas para el ganado",
            "respuesta": "n"
          },
          {
            "texto": "Gaseosa todos los días",
            "respuesta": "g"
          },
          {
            "texto": "El recibo del agua",
            "respuesta": "n"
          },
          {
            "texto": "Ropa de marca",
            "respuesta": "g"
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Los gastos hormiga</h3><p>Son esos gastos pequeños y diarios que no se sienten: la gaseosa, el paquete, la recarga, el tinto en la tienda. Uno por uno parecen nada; sumados en un año pueden ser un ternero o una matrícula.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "hormiga"
      },
      {
        "tipo": "texto",
        "html": "<h3>Ideas para que el mercado alcance</h3><ul class=\"list\"><li>Haga lista antes de salir y cúmplala.</li><li>No vaya a comprar con hambre: se compra de más.</li><li>Compare precios y aproveche lo que da la finca: huevos, leche, yuca, plátano.</li><li>Apague luces y desconecte los aparatos que no use.</li><li>Revise los recibos y quédese solo con los servicios que necesita.</li></ul><div class=\"ba-tip\"><p><b>Consejo de la finca.</b> Una huerta junto a la cocina, con cebollín, cilantro, ají y tomate, ahorra plata cada semana y mejora la comida de la familia.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Un gasto de $3.000, cinco días a la semana, ¿cuánto suma más o menos en un año?",
            "opciones": [
              "Unos $78.000",
              "Unos $780.000",
              "Unos $7.800.000"
            ],
            "correcta": 1,
            "explica": "$3.000 × 5 días × 52 semanas = $780.000."
          },
          {
            "pregunta": "¿Qué conviene hacer antes de ir al mercado?",
            "opciones": [
              "Ir con hambre para comprar todo de una vez",
              "Hacer una lista y respetarla",
              "Llevar la tarjeta de crédito por si acaso"
            ],
            "correcta": 1,
            "explica": "La lista evita compras impulsivas."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Anote sus gastos hormiga durante una semana.</li><li>Calcule cuánto suman en un año.</li><li>Elija uno para reducir a la mitad y guarde esa plata.</li></ul></div>"
      }
    ]
  },
  "impulso": {
    "titulo": "Cómo evitar las compras por impulso",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las compras por impulso son las que se hacen sin pensar: porque estaba en promoción, porque el vendedor insistió o porque había plata en el bolsillo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la feria del pueblo, Andrés compró un parlante a cuotas. Un mes después no le alcanzaba para el purgante del ganado.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Antes de una compra que no estaba en la lista, espere un día.</li><li>Pregúntese: ¿lo necesito, lo quiero o me lo están vendiendo?</li><li>Lleve solo la plata que piensa gastar.</li><li>Desconfíe de «solo por hoy».</li><li>Si es algo grande, compare precios en al menos dos lugares.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar a cuotas cosas que no producen.</li><li>Ir al pueblo sin lista.</li><li>Comprar para quedar bien con otros.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Esta semana, aplique la regla de esperar un día antes de cualquier compra que no estaba planeada.</p></div>"
      }
    ]
  },
  "variable": {
    "titulo": "Cómo organizar la plata cuando los ingresos cambian cada mes",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 5 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En el campo hay meses de vacas gordas y meses de vacas flacas. El truco es no vivir al ritmo de la venta, sino de un promedio.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Doña Marta vendió $18 millones en el año, pero en diciembre recibió $4 millones y en marzo casi nada. Si gasta todo en diciembre, en marzo se endeuda.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "variable"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Sume todo lo que recibió en los últimos 12 meses.</li><li>Divídalo entre 12: ese es su «sueldo» mensual.</li><li>En los meses buenos, guarde lo que pase de ese sueldo.</li><li>En los meses flacos, saque de ese ahorro hasta completar el sueldo.</li><li>Revise el promedio cada seis meses.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Gastar el mes bueno como si todos fueran iguales.</li><li>Pedir prestado en el mes flaco sin haber guardado nada.</li><li>Olvidar los gastos de la finca al calcular.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Busque los recibos o anote de memoria lo que vendió cada mes del último año y saque su promedio.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Si en el año recibió $12.000.000, ¿cuál es su «sueldo» mensual?",
            "opciones": [
              "$1.000.000",
              "$1.200.000",
              "$12.000"
            ],
            "correcta": 0,
            "explica": "$12.000.000 ÷ 12 = $1.000.000."
          }
        ]
      }
    ]
  },
  "separar": {
    "titulo": "Separe la plata de la casa y la de la finca",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Cuando todo sale del mismo bolsillo, no se sabe si la finca da plata o si la casa la está manteniendo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Luz Marina abrió una cuenta solo para la finca. Ahí entra la leche y de ahí salen los insumos. Al año supo cuánto le dejaba de verdad.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Defina qué gastos son de la casa y cuáles de la finca.</li><li>Use dos bolsillos, dos sobres o dos cuentas.</li><li>Si la casa toma plata de la finca, anótelo como un «sueldo».</li><li>Revise cada mes ambos lados.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pagar la comida con la plata de los insumos sin anotarlo.</li><li>Creer que separar es solo para empresas grandes.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Prepare hoy dos sobres o dos columnas: casa y finca.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Para qué sirve separar la plata?",
            "opciones": [
              "Para saber si la finca deja ganancia",
              "Para pagar más impuestos",
              "No sirve para nada"
            ],
            "correcta": 0,
            "explica": "Separar muestra el resultado real de la finca."
          }
        ]
      }
    ]
  },
  "reparto": {
    "titulo": "Cómo repartir la plata después de vender la cosecha o el ganado",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 5 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El día de la venta es el día más peligroso para la plata: todo parece alcanzar. Repartirla apenas llega evita que se escurra.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Luis vende cuatro novillos y recibe $4 millones. Si primero paga lo que debe, separa la comida de tres meses, guarda una parte y compra la sal y la vacuna, la venta le rinde hasta la próxima.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "reparto"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Anote lo que debe y pague primero lo más urgente.</li><li>Separe la comida y los servicios de los próximos meses.</li><li>Guarde una parte para emergencias.</li><li>Reserve para insumos y mejoras de la finca.</li><li>Lo que sobre, puede ir a un gusto planeado.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacer compras grandes el mismo día de la venta.</li><li>Prestar la plata de la venta sin plan de cobro.</li><li>Olvidar que la próxima venta puede tardar meses.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>La próxima vez que venda, escriba el reparto antes de salir a gastar.</p></div>"
      }
    ]
  },
  "mercado": {
    "titulo": "El mercado del mes: comprar mejor",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La comida es uno de los gastos más grandes de la casa. Comprar con plan puede ahorrar bastante cada mes.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Doña Carmen compraba cada dos días en la tienda. Ahora hace un mercado grande al mes con lista y complementa con lo que da la finca.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga un menú sencillo de la semana.</li><li>Escriba la lista según el menú.</li><li>Compare precios entre tienda y plaza.</li><li>Aproveche huevos, leche, yuca y plátano de la finca.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar por antojo.</li><li>Dejar que se dañe comida por comprar de más.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba el menú de la próxima semana y saque de ahí la lista del mercado.</p></div>"
      }
    ]
  },
  "servicios": {
    "titulo": "Baje la factura de luz y agua",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los servicios son gastos fijos, pero se pueden reducir con hábitos sencillos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al cambiar los bombillos viejos y desconectar la nevera vieja que casi no usaban, la familia Pérez bajó el recibo de la luz.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Apague luces y desconecte lo que no use.</li><li>Revise fugas de agua.</li><li>Use bombillos ahorradores.</li><li>Compare el recibo mes a mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Dejar aparatos conectados todo el día.</li><li>No revisar el recibo y pagar errores.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Busque hoy una fuga o un aparato que pueda desconectar.</p></div>"
      }
    ]
  },
  "metas": {
    "titulo": "Metas de la familia: soñar con números",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una meta es un sueño con número y fecha: «arreglar el techo, $800.000, en diciembre».</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Los Martínez escribieron su meta en la puerta de la nevera. Cada vez que alguien quería gastar en un gusto, la miraba.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "meta"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Elijan juntos una meta.</li><li>Pónganle valor y fecha.</li><li>Dividan para saber cuánto ahorrar al mes.</li><li>Pongan la meta en un lugar visible.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Metas sin número ni fecha.</li><li>Metas tan grandes que desaniman.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriban en familia una meta con valor y fecha.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué le falta a la meta «ahorrar para algo»?",
            "opciones": [
              "Valor y fecha",
              "Nada, así está bien",
              "Un préstamo"
            ],
            "correcta": 0,
            "explica": "Sin número ni fecha es solo un deseo."
          }
        ]
      }
    ]
  },
  "hijos": {
    "titulo": "Cómo enseñar a los hijos a cuidar el dinero",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los niños aprenden más de lo que ven que de lo que se les dice. Si ven que en la casa se planea, aprenden a planear.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la casa de los Pérez, cada hijo tiene una alcancía con tres divisiones: gastar, ahorrar y compartir. Lo que ganan ayudando con los huevos se reparte en las tres.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Hable de plata en familia, sin miedo y con palabras sencillas.</li><li>Deje que decidan sobre una pequeña cantidad.</li><li>Enséñeles a esperar para comprar algo que quieren.</li><li>Muéstreles cuánto cuesta producir lo que comen.</li><li>Celebre cuando cumplan una meta de ahorro.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esconder siempre los problemas de plata: genera angustia.</li><li>Dar todo lo que piden sin explicar.</li><li>Prometer premios que no se pueden pagar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga una alcancía con su hijo o hija y pónganle juntos una meta.</p></div>"
      }
    ]
  },
  "equipo": {
    "titulo": "Cómo organizar las finanzas familiares en equipo",
    "tema": "Mujeres, jóvenes y familias",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "3001",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Cuando todos saben cuánto entra y en qué se va, es más fácil ponerse de acuerdo y menos probable pelear por plata.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Los Martínez se sientan el primer domingo de cada mes con la libreta. Revisan lo que entró, lo que salió y deciden la meta del mes.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Hagan una reunión corta cada mes.</li><li>Revisen juntos ingresos y gastos.</li><li>Pongan una meta común.</li><li>Repartan responsabilidades según las capacidades de cada uno.</li><li>Celebren cuando cumplan.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Manejar la plata en secreto.</li><li>Culparse en vez de buscar soluciones.</li><li>Dejar a los jóvenes por fuera.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Propongan la primera reunión familiar de plata este mes.</p></div>"
      }
    ]
  },
  "pareja": {
    "titulo": "Hablar de plata en pareja sin pelear",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchas peleas en la casa son por plata. Hablar con calma y con números ayuda a ponerse de acuerdo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Jorge y Marta acordaron no hacer compras mayores a $100.000 sin consultarlo. Las discusiones bajaron.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escojan un momento tranquilo.</li><li>Miren juntos ingresos y gastos.</li><li>Acuerden un monto para gastos personales de cada uno.</li><li>Definan qué compras se consultan.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esconder deudas o compras.</li><li>Hablar de plata solo cuando hay problemas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Acuerden esta semana un monto de compra que siempre se consulta.</p></div>"
      }
    ]
  },
  "temporadas": {
    "titulo": "Gastos de temporada: colegio, diciembre y fiestas",
    "tema": "Mi plata y mi familia",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los útiles en enero, las fiestas y diciembre no son sorpresa: llegan cada año. Si se ahorran por partes, no hay que endeudarse.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Doña Rosa guarda $40.000 al mes para los útiles. En enero ya tiene casi $500.000 listos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga la lista de gastos que llegan cada año.</li><li>Calcule cuánto cuesta cada uno.</li><li>Divida entre los meses que faltan.</li><li>Guarde esa parte cada mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a enero para pensar en los útiles.</li><li>Pagar diciembre con tarjeta a muchas cuotas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto debe guardar al mes para los útiles del próximo año.</p></div>"
      }
    ]
  },
  "fiestas": {
    "titulo": "Celebrar sin endeudarse",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Celebrar es importante, pero una fiesta no debería costar meses de deudas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Para el cumpleaños de su hija, Ana hizo la comida con lo de la finca y los vecinos llevaron postres. Gastó la mitad.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Defina cuánto puede gastar antes de planear.</li><li>Use lo que tiene la finca.</li><li>Comparta gastos con la familia.</li><li>Pague de contado.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Endeudarse para aparentar.</li><li>No poner tope al gasto.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Para la próxima celebración, escriba el presupuesto antes de comprar.</p></div>"
      }
    ]
  },
  "salud": {
    "titulo": "Salud y plata: prevenir sale más barato",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una enfermedad puede acabar con los ahorros. Tener la afiliación al día y prevenir reduce ese riesgo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Por no tener la afiliación al día, don Pablo pagó particular una consulta urgente que le habría salido casi gratis.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Verifique que toda la familia esté afiliada a salud.</li><li>Asista a controles de prevención.</li><li>Tenga un botiquín básico.</li><li>Guarde una parte del fondo de emergencia para salud.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a que el problema sea grave.</li><li>Automedicarse.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise hoy que todos en la casa tengan su afiliación al día.</p></div>"
      }
    ]
  },
  "transporte": {
    "titulo": "¿Cuánto le cuesta ir al pueblo?",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Cada viaje al pueblo cuesta pasaje o combustible, y a veces se gasta de más estando allá.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Los vecinos de la vereda se turnan para hacer las vueltas de todos en un solo viaje.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote cuánto gasta en viajes al mes.</li><li>Junte varias vueltas en un solo viaje.</li><li>Compártalo con vecinos.</li><li>Lleve la lista de lo que va a comprar.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Ir al pueblo por una sola cosa.</li><li>Gastar de más por estar allá.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Sume cuánto gastó en transporte el último mes.</p></div>"
      }
    ]
  },
  "datos": {
    "titulo": "El celular y los datos: gastar con inteligencia",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El celular es una herramienta de trabajo, pero las recargas pequeñas y seguidas salen caras.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Camilo compraba recargas de $2.000 casi a diario. Con un paquete mensual pagó menos y tuvo más datos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Sume cuánto gasta en recargas al mes.</li><li>Compare con un paquete o plan.</li><li>Use wifi cuando pueda.</li><li>Desactive descargas automáticas.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Recargas pequeñas todos los días.</li><li>Pagar suscripciones que no usa.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Sume hoy lo que gastó en recargas el último mes.</p></div>"
      }
    ]
  },
  "celular": {
    "titulo": "Cómo llevar las cuentas de la finca desde el celular",
    "tema": "Tecnología sencilla",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2904",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">No hace falta un computador ni un programa caro. Con el celular se pueden anotar gastos, ventas y producción, y sumar al final del mes.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Un productor anota desde el celular cuánto gastó en alimento y cuánto recibió por la leche. Al final del mes ve si le alcanzó.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Elija una herramienta sencilla: una hoja de cálculo o las notas del celular.</li><li>Cree columnas: fecha, concepto, entra, sale.</li><li>Anote cada movimiento el mismo día.</li><li>Sume al final de la semana y del mes.</li><li>Haga una copia de seguridad.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Anotar solo a veces.</li><li>Usar una herramienta tan complicada que se deja.</li><li>No hacer copia y perder la información.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Cree hoy su hoja de cuentas en el celular con cuatro columnas.</p></div>"
      }
    ]
  },
  "libretacasa": {
    "titulo": "La libreta de la casa: el repaso semanal",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Anotar sirve si se revisa. Un repaso semanal corto evita llegar a fin de mes sin saber qué pasó.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cada domingo, después del almuerzo, doña Elvira suma lo de la semana y lo compara con lo que había planeado.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Elija un día fijo de la semana.</li><li>Sume lo que entró y lo que salió.</li><li>Compárelo con lo planeado.</li><li>Anote un ajuste para la semana siguiente.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Anotar y nunca revisar.</li><li>Hacer el repaso solo cuando ya no hay plata.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escoja hoy su día de repaso semanal.</p></div>"
      }
    ]
  },
  "cierremes": {
    "titulo": "Cierre del mes: plan contra realidad",
    "tema": "Mi plata y mi familia",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Al final del mes se ve si el presupuesto funcionó. Las diferencias enseñan dónde ajustar.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En su cierre, Pedro vio que en transporte gastó el doble de lo planeado y ajustó para el mes siguiente.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Sume los ingresos y gastos del mes.</li><li>Compárelos con el plan.</li><li>Marque dónde se pasó.</li><li>Ajuste el presupuesto del mes siguiente.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacer el mismo presupuesto sin aprender del anterior.</li><li>Culparse en vez de ajustar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga el cierre de este mes en su libreta.</p></div>"
      }
    ]
  },
  "prioridades": {
    "titulo": "Cuando la plata no alcanza: qué pagar primero",
    "tema": "Mi plata y mi familia",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En los meses flacos no alcanza para todo. Tener un orden de prioridades evita decisiones de afán.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En plena sequía, la familia Díaz pagó primero comida, servicios y la cuota del banco; aplazó la compra del televisor.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Primero: comida y agua.</li><li>Segundo: servicios y salud.</li><li>Tercero: cuotas y deudas, hablando con la entidad si no alcanza.</li><li>Lo demás, se aplaza.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pagar gustos antes que lo básico.</li><li>Esconderse de los acreedores.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba su orden de prioridades y péguelo en la libreta.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "En un mes difícil, ¿qué va primero?",
            "opciones": [
              "Comida y agua",
              "Un celular nuevo",
              "Una fiesta"
            ],
            "correcta": 0,
            "explica": "Lo básico siempre primero."
          }
        ]
      }
    ]
  },
  "extras": {
    "titulo": "Ingresos extra con lo que sabe hacer",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Tener más de una fuente de ingreso protege a la familia cuando la principal falla.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Mientras la leche bajó en verano, Rosa vendió bollos y arepas los fines de semana.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga la lista de lo que sabe hacer.</li><li>Piense quién podría pagar por eso.</li><li>Empiece en pequeño.</li><li>Anote lo que gana y lo que gasta.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Descuidar la actividad principal.</li><li>No cobrar lo justo.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba tres cosas que sabe hacer y que alguien podría pagar.</p></div>"
      }
    ]
  },
  "ayudas": {
    "titulo": "Subsidios y ayudas: úselos con plan",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los subsidios y transferencias son un apoyo, no un premio para gastar de una. Planearlos multiplica su efecto.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cuando llegó la ayuda, la familia Rojas ya tenía decidido: mitad comida, una parte para el ahorro y otra para semillas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Infórmese de los programas en la alcaldía y entidades oficiales.</li><li>Decida el uso antes de recibirla.</li><li>Guarde una parte.</li><li>Desconfíe de quien cobra por «ayudarle» a recibirla.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pagar a intermediarios para inscribirse.</li><li>Gastarla toda el mismo día.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Si recibe alguna ayuda, escriba hoy en qué la va a usar.</p></div>"
      }
    ]
  },
  "documentos": {
    "titulo": "Papeles al día: cédula, RUT y documentos de la finca",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchas oportunidades se pierden porque falta un papel. Tenerlos ordenados ahorra tiempo y plata.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Para vender a un comprador grande, Luis necesitó el RUT. Como lo tenía al día, no perdió la venta.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga una carpeta con los documentos de la familia y la finca.</li><li>Revise fechas de vencimiento.</li><li>Guarde copias y fotos en el celular.</li><li>Pregunte en entidades oficiales qué papeles necesita para cada trámite.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Guardar papeles en cualquier lado.</li><li>Pagar a tramitadores por lo que es gratis.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Arme hoy su carpeta de documentos.</p></div>"
      }
    ]
  },
  "despensa": {
    "titulo": "La despensa del verano",
    "tema": "Mi plata y mi familia",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En verano la plata entra menos. Una despensa planeada evita endeudarse por comida.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Durante las lluvias, doña Marta guarda granos secos y harinas. En verano compra menos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Calcule qué comida básica necesita la familia al mes.</li><li>Compre de a poco en la temporada buena.</li><li>Guarde en lugar seco y protegido.</li><li>Use primero lo más viejo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a que suban los precios.</li><li>Guardar sin proteger de plagas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la lista de su despensa básica de un mes.</p></div>"
      }
    ]
  },
  "estres": {
    "titulo": "Plata y bienestar: cuando la plata quita el sueño",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las preocupaciones de plata afectan el sueño, el genio y la salud. Ordenar las cuentas y hablar ayuda a recuperar la calma.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cuando Jaime hizo la lista de todo lo que debía y un plan de pago, sintió alivio: el problema tenía tamaño y salida.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba lo que debe y lo que tiene: ponerle número calma.</li><li>Hable con su familia o alguien de confianza.</li><li>Haga un plan pequeño y cúmplalo.</li><li>Si la angustia no baja, busque apoyo profesional.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Callarse y cargar todo solo.</li><li>Tomar decisiones de afán.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba hoy en una hoja lo que más le preocupa de la plata y un primer paso.</p></div>"
      }
    ]
  },
  "anual": {
    "titulo": "Su presupuesto del año por temporadas",
    "tema": "Mi plata y mi familia",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En el campo el año tiene temporadas. Un presupuesto anual muestra cuándo guardar y cuándo se va a necesitar.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Álvaro marcó en un calendario los meses de cosecha y los de gastos fuertes. Ahora guarda en los primeros para los segundos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Marque en un calendario los meses de más ingresos.</li><li>Marque los de gastos fuertes.</li><li>Calcule cuánto guardar en los meses buenos.</li><li>Revíselo cada trimestre.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Planear solo mes a mes.</li><li>Olvidar la temporada seca.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Marque en un calendario sus meses de cosecha y de gastos fuertes.</p></div>"
      }
    ]
  },
  "repaso1": {
    "titulo": "Repaso del mes 1: su plan financiero familiar",
    "tema": "Mi plata y mi familia",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2620",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Este mes aprendió a anotar, separar, repartir y planear. Hoy lo junta en un plan sencillo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La familia Gómez hizo su plan en una hoja: ingreso promedio, gastos fijos, meta del año y tres reglas de la casa.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba su ingreso promedio.</li><li>Liste sus gastos fijos.</li><li>Escriba su meta principal.</li><li>Escriba tres reglas de plata de su casa.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Dejar el plan guardado sin usarlo.</li><li>Hacerlo solo, sin la familia.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Llene hoy su plan financiero familiar en una hoja.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué debe tener un plan financiero familiar?",
            "opciones": [
              "Ingreso promedio, gastos, metas y reglas",
              "Solo las deudas",
              "Solo los gustos"
            ],
            "correcta": 0,
            "explica": "Es el mapa de la plata de la casa."
          }
        ]
      }
    ]
  }
};
