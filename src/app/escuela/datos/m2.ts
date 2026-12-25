import { Leccion } from '../modelos';

/** Mes 2 · Ahorro, crédito y bancos */
export const LECCIONES: Record<string, Leccion> = {
  "casa": {
    "titulo": "Cómo empezar a ahorrar y armar su fondo de emergencia",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 8 minutos",
    "imagen": "2994",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una casa firme no se cae con el primer aguacero. Con la plata pasa igual: el ahorro es lo que nos sostiene cuando llega un imprevisto.</p><div class=\"ba-key\"><span>Idea clave</span><p>Ahorre primero y gaste lo que queda, no al revés. Separe el ahorro apenas le llegue la plata.</p></div><h3>Póngale nombre a cada ahorro</h3><p>Ahorrar «por si acaso» cuesta. Ahorrar para algo concreto motiva. Separe sus metas en <b>corto plazo</b> (menos de un año: arreglar el techo, útiles escolares) y <b>largo plazo</b> (un año o más: comprar novillas, un tanque, el estudio de los hijos).</p><h3>Un plan en seis pasos</h3><ol class=\"olist\"><li>Defina sus metas.</li><li>Clasifíquelas por plazo.</li><li>Calcule cuánto cuesta cada una.</li><li>Divida y sepa cuánto guardar al mes.</li><li>Revise que quepa en su presupuesto.</li><li>Decida cuál va primero.</li></ol>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "meta"
      },
      {
        "tipo": "texto",
        "html": "<h3>El fondo de emergencia</h3><p>Es una plata que se usa solo para imprevistos: una enfermedad, un daño o una mala temporada. Empiece por reunir <b>un mes</b> de gastos básicos y avance hasta tener entre <b>tres y seis meses</b>. Guárdelo en una cuenta de ahorros de donde pueda sacarlo rápido, y no lo use para gustos.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "fondo"
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-tip\"><p><b>Consejo de la finca.</b> En La Elvira el imprevisto más conocido es la sequía. Un fondo, aunque sea pequeño, evita vender animales a mal precio o endeudarse de afán cuando no llueve.</p></div><h3>¿Dónde guardar?</h3><p>Una cuenta de ahorros en una entidad vigilada por la Superintendencia Financiera es más segura que el colchón, la alcancía o las cadenas informales, que pueden perderse o desaparecer.</p><h3>Para empezar hoy: el ahorro que crece</h3><p>Ahorre un poquito el primer día y un poquito más cada día siguiente. Al principio no se nota; al final del mes, sí.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "reto"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Para qué sirve el fondo de emergencia?",
            "opciones": [
              "Para las vacaciones de fin de año",
              "Para imprevistos como una enfermedad o una sequía",
              "Para comprar un televisor en promoción"
            ],
            "correcta": 1,
            "explica": "Es una reserva solo para imprevistos."
          },
          {
            "pregunta": "Si su meta cuesta $1.200.000 y quiere lograrla en 12 meses, ¿cuánto debe guardar al mes?",
            "opciones": [
              "$10.000",
              "$100.000",
              "$120.000"
            ],
            "correcta": 1,
            "explica": "$1.200.000 ÷ 12 = $100.000."
          },
          {
            "pregunta": "¿Cuál es el lugar más seguro para su ahorro?",
            "opciones": [
              "Debajo del colchón",
              "Una cuenta en una entidad vigilada",
              "Prestárselo a un vecino"
            ],
            "correcta": 1,
            "explica": "Las entidades vigiladas están supervisadas por el Estado."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Escriba una meta de corto plazo y otra de largo plazo, con su valor.</li><li>Calcule su primera meta de emergencia: un mes de gastos básicos.</li><li>Empiece hoy el reto del ahorro que crece.</li></ul></div>"
      }
    ]
  },
  "cuenta": {
    "titulo": "Abrir una cuenta de ahorros: qué preguntar",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una cuenta de ahorros guarda la plata con seguridad, pero no todas cobran lo mismo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Antes de abrir su cuenta, Luz preguntó en dos entidades por cuota de manejo y retiros gratis. Eligió la más barata.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte si cobra cuota de manejo.</li><li>Pregunte cuántos retiros y transferencias son gratis.</li><li>Verifique que la entidad sea vigilada.</li><li>Pregunte qué documentos necesita.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Abrir la primera que le ofrezcan sin comparar.</li><li>Tener muchas cuentas que cobran.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Pregunte hoy por la cuota de manejo de su cuenta actual o de una que quiera abrir.</p></div>"
      }
    ]
  },
  "automatico": {
    "titulo": "Ahorro automático: que el ahorro llegue solo",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Si se ahorra lo que sobra, casi nunca sobra. El ahorro automático se separa primero.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cada vez que le pagan la leche, Martha pasa el 10&nbsp;% a otra cuenta. Ni lo piensa.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Decida un porcentaje fijo.</li><li>Sepárelo el mismo día que recibe la plata.</li><li>Use otra cuenta o un sobre.</li><li>Súbalo cuando pueda.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Ahorrar lo que sobra a fin de mes.</li><li>Sacar el ahorro para gustos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Decida hoy qué porcentaje va a separar de su próximo ingreso.</p></div>"
      }
    ]
  },
  "pocoingreso": {
    "titulo": "Ahorrar cuando los ingresos son bajos",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Con ingresos bajos, ahorrar parece imposible. Pero el hábito de guardar aunque sea poco cambia la forma de manejar la plata.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Rosa empezó guardando $2.000 diarios. A fin de año tenía más de $700.000.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Empiece con una cantidad que no duela.</li><li>Guárdela todos los días o semanas.</li><li>Celebre cada meta pequeña.</li><li>Súbala cuando mejoren los ingresos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a ganar más para empezar.</li><li>Pensar que poquito no sirve.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Guarde hoy una moneda o un billete pequeño y empiece.</p></div>"
      }
    ]
  },
  "buenatemp": {
    "titulo": "Ahorrar en la buena temporada",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La buena temporada tienta a gastar. Es justo el momento de guardar para cuando no haya.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la cosecha, don Rafael guarda la mitad de lo que pasa de su «sueldo» mensual. En verano vive de eso.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Calcule su sueldo promedio.</li><li>Todo lo que pase de ese promedio, guárdelo en parte.</li><li>Defina para qué meses es.</li><li>No lo toque para gustos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Gastar todo en la buena temporada.</li><li>Endeudarse en la mala.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto debería guardar de su próxima buena venta.</p></div>"
      }
    ]
  },
  "natillera": {
    "titulo": "Natilleras y fondos comunitarios: ventajas y riesgos",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las natilleras y los fondos de ahorro comunitario ayudan a ahorrar en grupo, pero sin reglas pueden terminar en pérdidas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la vereda, la natillera tiene libro de actas, tesorera y dos personas que revisan las cuentas. Nunca ha habido problemas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Exijan reglas escritas.</li><li>Lleven un libro con cada aporte.</li><li>Que las cuentas las revisen al menos dos personas.</li><li>Acuerden qué pasa si alguien no paga.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Entregar la plata sin recibo.</li><li>Dejar todo en manos de una sola persona.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Si participa en una natillera, pida ver el registro de sus aportes.</p></div>"
      }
    ]
  },
  "trampas": {
    "titulo": "Cómo reconocer una inversión que puede hacerle perder la plata",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Cuando alguien promete ganar mucho, rápido y sin riesgo, casi siempre hay trampa. Las pirámides pagan a los primeros con la plata de los que llegan después, hasta que se caen.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la vereda llegó un «negocio» que prometía duplicar la plata en un mes. Los primeros cobraron; los que entraron después lo perdieron todo.</p></div>"
      },
      {
        "tipo": "lista",
        "clave": "piramide",
        "titulo": "¿Es una trampa? Revise",
        "nota": "",
        "items": [
          "Promete ganancias muy altas y seguras.",
          "Le piden traer más personas para ganar.",
          "No explican de dónde sale la ganancia.",
          "Le meten afán para entrar ya.",
          "No es una entidad vigilada por la Superintendencia Financiera."
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Desconfíe de la ganancia alta y segura.</li><li>Pregunte de dónde sale la plata.</li><li>Verifique si la entidad está vigilada.</li><li>Nunca invierta la plata de la comida ni la del fondo de emergencia.</li><li>Consulte con alguien de confianza antes de decidir.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Entrar porque un familiar ya entró.</li><li>Invertir lo que no puede perder.</li><li>Creer en los testimonios de los primeros que cobraron.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Comparta con su familia las cinco señales de alerta.</p></div>"
      }
    ]
  },
  "techo": {
    "titulo": "Seguros: un techo para los imprevistos",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2793",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El techo no evita la lluvia, pero evita que la casa se moje. Un seguro no evita el problema, pero evita que el problema acabe con la plata de la familia.</p><div class=\"ba-key\"><span>Idea clave</span><p>Un seguro sirve cuando el daño sería tan grande que no podría pagarlo con su ahorro.</p></div><h3>Ahorro, préstamo o seguro</h3><p>Para los imprevistos pequeños, el fondo de emergencia. Para los grandes y poco frecuentes (una enfermedad grave, la muerte de quien sostiene la casa, la pérdida de una cosecha), el seguro. El préstamo debería ser la última opción.</p><h3>Las palabras del seguro</h3><p>Toque cada tarjeta para ver qué significa.</p>"
      },
      {
        "tipo": "glosario",
        "terminos": [
          {
            "termino": "Prima",
            "definicion": "Lo que usted paga por el seguro, cada mes o cada año."
          },
          {
            "termino": "Cobertura",
            "definicion": "Lo que el seguro sí paga si ocurre el evento."
          },
          {
            "termino": "Exclusión",
            "definicion": "Lo que el seguro no cubre. Léalo antes de firmar."
          },
          {
            "termino": "Deducible",
            "definicion": "La parte del daño que le toca pagar a usted."
          },
          {
            "termino": "Beneficiario",
            "definicion": "La persona que recibe el pago del seguro."
          },
          {
            "termino": "Siniestro",
            "definicion": "El evento que activa el seguro: un daño, una enfermedad, una pérdida."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Antes de comprar un seguro</h3><ul class=\"list\"><li>Pregunte qué cubre y, sobre todo, qué no cubre.</li><li>Compare la prima con lo que podría perder.</li><li>Cómprelo solo por canales oficiales de la aseguradora o de su entidad.</li><li>Revise si su tarjeta o su crédito ya incluyen algún seguro, para no pagar dos veces.</li><li>Cuente a su familia qué seguros tiene y dónde están los papeles.</li></ul><div class=\"ba-tip\"><p><b>Consejo de la finca.</b> En el campo existen seguros para cosechas y animales. Pregunte en su entidad financiera o en la secretaría de agricultura del municipio por las opciones y apoyos vigentes.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué es la prima?",
            "opciones": [
              "Lo que paga el seguro si hay un daño",
              "Lo que usted paga por tener el seguro",
              "Un familiar beneficiario"
            ],
            "correcta": 1,
            "explica": "La prima es el precio del seguro."
          },
          {
            "pregunta": "¿Qué es lo primero que debe leer de un seguro?",
            "opciones": [
              "El color del folleto",
              "Las exclusiones: lo que no cubre",
              "El nombre del vendedor"
            ],
            "correcta": 1,
            "explica": "Las exclusiones evitan sorpresas el día que lo necesite."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Haga una lista de los riesgos más grandes de su familia y de su finca.</li><li>Revise qué seguros tiene hoy y qué cubren.</li><li>Guarde los papeles en un lugar que su familia conozca.</li></ul></div>"
      }
    ]
  },
  "seguroagro": {
    "titulo": "Seguro agropecuario: proteger la cosecha y los animales",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El seguro agropecuario protege contra pérdidas por clima y otros riesgos. En Colombia existe el Incentivo al Seguro Agropecuario, que puede cubrir buena parte de la prima para pequeños productores.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Por el fenómeno de El Niño, un productor aseguró su cultivo con el incentivo y pagó solo una parte pequeña de la póliza.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte en su entidad financiera o en una aseguradora por el seguro agropecuario.</li><li>Pregunte si su póliza puede tener el incentivo del Estado.</li><li>Lea qué riesgos cubre y cuáles no.</li><li>Verifique fechas: hay que asegurar antes del riesgo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Asegurar cuando el daño ya está ocurriendo.</li><li>No leer las exclusiones.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Pregunte esta semana en su entidad por el seguro agropecuario y el incentivo vigente.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Cuándo se debe tomar el seguro?",
            "opciones": [
              "Antes de que llegue el riesgo",
              "Cuando ya se perdió la cosecha",
              "Nunca"
            ],
            "correcta": 0,
            "explica": "El seguro protege lo que todavía no ha pasado."
          }
        ]
      }
    ]
  },
  "granero": {
    "titulo": "Qué es un crédito y cuándo conviene pedirlo",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Principiante",
    "lectura": "lectura de 9 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En el granero se guarda lo que se va a sembrar. Un buen crédito es semilla; uno malo se come la cosecha.</p><div class=\"ba-key\"><span>Idea clave</span><p>Un préstamo es plata ajena que se devuelve con intereses. Pídalo solo si sabe con qué lo va a pagar.</p></div><h3>Para qué se pide</h3><p>Hay tres usos: <b>inversión</b> (comprar novillas, sembrar, un tanque), <b>emergencia</b> y <b>consumo</b>. El de inversión puede producir la plata con la que se paga. Los de emergencia y consumo se pagan con lo que ya se gana; por eso, cuando se pueda, es mejor usar el ahorro.</p><div class=\"ba-cmp\"><div class=\"ok\"><b>Préstamo solución</b><ul class=\"list\"><li>Tiene un propósito claro.</li><li>La cuota cabe en su presupuesto.</li><li>Llega a tiempo.</li></ul></div><div class=\"bad\"><b>Préstamo problema</b><ul class=\"list\"><li>No se puede pagar.</li><li>Se gasta en lo que no se necesitaba.</li><li>Llega cuando ya no sirve.</li></ul></div></div><h3>Antes de firmar, pregunte</h3><ul class=\"list\"><li>¿Para qué es exactamente?</li><li>¿La cuota cabe en lo que me queda después de los gastos necesarios?</li><li>¿Cuánto voy a pagar en total, con intereses, seguros y otros cobros?</li><li>¿Qué pasa si me atraso?</li></ul>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "cuota"
      },
      {
        "tipo": "texto",
        "html": "<h3>Cuidado con el gota a gota</h3><p>Es fácil y rápido, pero cobra intereses muy altos, presiona con amenazas y puede poner en riesgo a la familia. Si necesita plata urgente, pregunte primero en una entidad formal o en una cooperativa.</p><h3>Si ya tiene varias deudas: la bola de nieve</h3><ol class=\"olist\"><li>Haga una lista de todas sus deudas, con saldo, cuota y fecha de pago.</li><li>Ordénelas de la más pequeña a la más grande.</li><li>Pague el mínimo de todas, a tiempo, y lo que le sobre póngalo a la más pequeña.</li><li>Cuando la termine, esa plata pasa a la siguiente. Así la bola crece.</li></ol><p>Terminar deudas rápido da ánimo para seguir. Otra forma, la <b>avalancha</b>, empieza por la deuda con el interés más alto: suele costar menos en intereses, aunque los logros se ven más despacio.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "bola"
      },
      {
        "tipo": "texto",
        "html": "<h3>Cuide su historial</h3><p>Pagar a tiempo construye un buen historial de crédito, y eso abre puertas para préstamos más baratos en el futuro. Ponga recordatorios en el celular unos días antes de cada fecha de pago.</p>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Cuál de estos es un préstamo de inversión?",
            "opciones": [
              "Para comprar un televisor",
              "Para sembrar maíz que va a vender",
              "Para una fiesta"
            ],
            "correcta": 1,
            "explica": "La inversión produce la plata con la que se paga."
          },
          {
            "pregunta": "En el método bola de nieve, ¿qué deuda se paga primero?",
            "opciones": [
              "La más grande",
              "La de interés más alto",
              "La más pequeña"
            ],
            "correcta": 2,
            "explica": "La más pequeña se termina rápido y libera plata para la siguiente."
          },
          {
            "pregunta": "¿Qué es lo más importante de mirar antes de firmar?",
            "opciones": [
              "Solo el valor de la cuota",
              "El costo total y si la cuota cabe en su presupuesto",
              "Qué tan rápido lo aprueban"
            ],
            "correcta": 1,
            "explica": "La cuota sola no dice cuánto va a pagar en total."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Haga la lista de sus deudas con saldo, cuota y fecha.</li><li>Ordénelas en bola de nieve.</li><li>Ponga recordatorios de pago en el celular.</li></ul></div>"
      }
    ]
  },
  "intereses": {
    "titulo": "Cómo entender los intereses y comparar dos créditos",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 6 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El interés es lo que se paga por usar plata ajena. Entre más alta la tasa y más largo el plazo, más se paga en total.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>A Carmen le ofrecen el mismo préstamo en dos lugares: uno con cuota más baja a más meses y otro con cuota más alta a menos meses. La cuota baja parece mejor, pero al final sale más cara.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "credito"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Pida la tasa de interés y pregunte si es mensual o anual.</li><li>Pida el plan de pagos completo, no solo la cuota.</li><li>Pregunte por seguros, estudios de crédito y otros cobros.</li><li>Compare el total a pagar de cada oferta.</li><li>Elija la que pueda pagar con tranquilidad y cueste menos en total.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Fijarse solo en la cuota.</li><li>No preguntar por cobros adicionales.</li><li>Firmar sin leer el plan de pagos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Si tiene un crédito hoy, pida su plan de pagos y mire cuánto va a pagar en total.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué conviene comparar entre dos créditos?",
            "opciones": [
              "Solo la cuota mensual",
              "El total a pagar y los cobros adicionales",
              "El color del logo"
            ],
            "correcta": 1,
            "explica": "La cuota baja a muchos meses puede salir más cara."
          }
        ]
      }
    ]
  },
  "tasas": {
    "titulo": "Tasa mensual y tasa anual: no las confunda",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los créditos expresan la tasa de distintas formas. Confundirlas lleva a pensar que un préstamo es barato cuando no lo es.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>A Julio le dijeron «es solo el 3&nbsp;%». Era mensual: en el año, mucho más de 36&nbsp;%.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte siempre si la tasa es mensual o anual.</li><li>Pida la tasa efectiva anual para comparar.</li><li>Compare ofertas con la misma clase de tasa.</li><li>Pida el total a pagar.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comparar una tasa mensual con una anual.</li><li>Creer en «solo el 3&nbsp;%» sin preguntar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise la tasa de su crédito actual: ¿es mensual o anual?</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Un 3 % mensual, al año es…",
            "opciones": [
              "3 %",
              "Más de 36 %",
              "Menos de 3 %"
            ],
            "correcta": 1,
            "explica": "Mes a mes, los intereses se acumulan."
          }
        ]
      }
    ]
  },
  "ocultos": {
    "titulo": "Costos ocultos de un crédito",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La tasa no es lo único que se paga. Seguros, estudios de crédito y comisiones suben el costo total.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>El préstamo de María tenía buena tasa, pero con el seguro y la comisión la cuota subió casi un 15&nbsp;%.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pida por escrito todos los cobros.</li><li>Pregunte por seguros obligatorios y opcionales.</li><li>Pregunte si hay penalidad por pagar antes.</li><li>Compare el costo total.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Firmar sin ver el desglose.</li><li>Aceptar seguros que ya tiene.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Pida el desglose completo de su crédito o de uno que esté pensando pedir.</p></div>"
      }
    ]
  },
  "minimo": {
    "titulo": "Qué pasa cuando solo paga la cuota mínima de la tarjeta",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La tarjeta de crédito es útil si se usa bien, pero el pago mínimo es una trampa cómoda: casi todo se va en intereses.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Julián debe $2 millones en la tarjeta y paga solo lo mínimo. Dos años después, todavía debe casi lo mismo.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "minimo"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Pague el total de la tarjeta cada mes, si puede.</li><li>Si no puede, pague bastante más que el mínimo.</li><li>Use la tarjeta para lo planeado, no para gastos del día a día.</li><li>Evite los avances en efectivo: suelen ser más caros.</li><li>Si tiene varias deudas, organícelas en bola de nieve.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pagar solo el mínimo por meses.</li><li>Usar una tarjeta para pagar otra.</li><li>Diferir compras pequeñas a muchas cuotas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Mire su último extracto y calcule cuánto tardaría pagando solo el mínimo.</p></div>"
      }
    ]
  },
  "tarjeta": {
    "titulo": "La tarjeta de crédito bien usada",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La tarjeta puede ser útil: compras seguras, emergencias, historial. El problema es usarla para vivir por encima de lo que se gana.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Andrea usa la tarjeta para el mercado y la paga completa cada mes. No paga intereses y construye buen historial.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Compre con tarjeta solo lo que ya tiene presupuestado.</li><li>Pague el total cada mes.</li><li>Compre a una cuota cuando sea posible.</li><li>Revise el extracto.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Usarla para gastos que no puede pagar.</li><li>Sacar avances en efectivo.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise su último extracto y verifique cada compra.</p></div>"
      }
    ]
  },
  "fiador": {
    "titulo": "Qué debe saber antes de ser fiador o codeudor",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Ser fiador no es un favor pequeño: si la otra persona no paga, la deuda pasa a ser suya y puede afectar su historial.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Rosa firmó como codeudora del préstamo de un vecino. Él se fue del pueblo y el banco empezó a cobrarle a ella.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregúntese si podría pagar esa deuda completa si le toca.</li><li>Pida ver el monto, la cuota y el plazo.</li><li>Conozca bien a la persona y para qué es el crédito.</li><li>Pida que le cuenten cómo van los pagos.</li><li>Si no está seguro, es válido decir que no.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Firmar por compromiso.</li><li>No leer lo que firma.</li><li>Pensar que «es solo una firma».</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Si ya es codeudor de alguien, pregunte esta semana cómo van los pagos.</p></div>"
      }
    ]
  },
  "nopago": {
    "titulo": "Qué hacer cuando no puede pagar una cuota",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una sequía o una enfermedad pueden dejar sin plata para la cuota. Lo peor es no decir nada: los intereses de mora y los reportes crecen.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Por la sequía, Pedro no pudo pagar en marzo. Fue a la oficina antes del vencimiento, explicó su caso y pidió un nuevo plazo.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Hable con la entidad antes de la fecha de pago.</li><li>Explique la causa y cuándo espera volver a tener ingresos.</li><li>Pregunte por opciones como un nuevo plazo o un periodo de gracia.</li><li>Pida por escrito cualquier acuerdo.</li><li>Ajuste su presupuesto para cumplir lo acordado.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Dejar de contestar las llamadas.</li><li>Pedir otro préstamo informal para pagar el formal.</li><li>Aceptar un acuerdo que tampoco podrá cumplir.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise las fechas de pago de sus créditos y anote el teléfono de cada entidad.</p></div>"
      }
    ]
  },
  "gotagota": {
    "titulo": "Cómo evitar los préstamos informales abusivos y las estafas",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los préstamos informales llegan rápido, sin papeles, pero cobran intereses altísimos y pueden poner en riesgo a la familia. Por internet, además, abundan las estafas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>A Luz le ofrecieron un préstamo por mensaje de texto: solo tenía que pagar primero un «estudio de crédito». Pagó y nunca recibió el préstamo.</p></div>"
      },
      {
        "tipo": "lista",
        "clave": "alertas",
        "titulo": "Señales de alerta de un préstamo",
        "nota": "",
        "items": [
          "Le piden pagar algo antes de entregarle la plata.",
          "No hay contrato ni papeles.",
          "Los intereses diarios o semanales no son claros.",
          "Le presionan o amenazan para cobrar.",
          "La «entidad» no aparece como vigilada por la Superintendencia Financiera."
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte primero en entidades formales y cooperativas.</li><li>Verifique que la entidad esté vigilada.</li><li>Nunca pague por adelantado para recibir un préstamo.</li><li>Lea y guarde todo lo que firme.</li><li>Si lo amenazan, denuncie.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Creer que lo informal es más barato porque es más rápido.</li><li>Dar datos personales por mensajes desconocidos.</li><li>Pagar «estudios» por adelantado.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga una lista de las entidades formales y cooperativas que hay en su municipio.</p></div>"
      }
    ]
  },
  "noventa": {
    "titulo": "Plan para salir de deudas en 90 días",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Salir de deudas necesita un plan con metas cortas. Noventa días bastan para ver avances reales.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con su plan de 90 días, Carlos pagó dos deudas pequeñas y bajó una tercera. La bola de nieve empezó a rodar.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "bola"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Liste todas sus deudas.</li><li>Ordénelas en bola de nieve.</li><li>Recorte un gasto y destine esa plata a la deuda pequeña.</li><li>Revise el avance cada mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Seguir endeudándose mientras paga.</li><li>Rendirse en el primer mes.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga hoy la lista de deudas y elija cuál atacar primero.</p></div>"
      }
    ]
  },
  "historial": {
    "titulo": "Su historial de crédito: la hoja de vida financiera",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las entidades consultan su comportamiento de pago antes de prestarle. Un buen historial consigue mejores condiciones.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Por pagar siempre a tiempo un pequeño crédito, Rosa consiguió después un préstamo más grande y más barato.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pague a tiempo, aunque sea poco.</li><li>Consulte su historial en las centrales de riesgo: tiene derecho a hacerlo.</li><li>Si hay un error, pida que lo corrijan.</li><li>Evite deudas que no puede pagar.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pensar que una cuota atrasada no importa.</li><li>Pagar a alguien por «borrar» reportes.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Averigüe cómo consultar gratis su historial de crédito.</p></div>"
      }
    ]
  },
  "solicitud": {
    "titulo": "Crédito para producir: prepare la solicitud",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las entidades quieren saber para qué es la plata y cómo se va a pagar. Ir preparado ayuda.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Antes de pedir el crédito para novillas, don Héctor llevó sus cuentas, el plan de alimentación y cuándo vendería.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba para qué es y cuánto necesita.</li><li>Calcule los ingresos extra que generará.</li><li>Lleve sus registros de la finca.</li><li>Pregunte por líneas de crédito agropecuario y sus condiciones vigentes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pedir más de lo necesario.</li><li>No tener cómo demostrar ingresos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba en una hoja para qué pediría un crédito y cómo lo pagaría.</p></div>"
      }
    ]
  },
  "garantias": {
    "titulo": "Garantías: qué se arriesga al pedir prestado",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una garantía es lo que respalda el préstamo si no se paga. Puede ser la tierra, un bien o una persona.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Por un préstamo pequeño, a Luis le pidieron hipotecar la finca. Prefirió buscar otra opción con menos riesgo.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte qué garantía le piden.</li><li>Piense qué pasaría si no puede pagar.</li><li>Evite arriesgar la tierra por gastos de consumo.</li><li>Lea el contrato completo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hipotecar la finca por un gusto.</li><li>Firmar sin entender.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Si tiene un crédito, revise qué garantía lo respalda.</p></div>"
      }
    ]
  },
  "cooperativa": {
    "titulo": "Microcrédito y cooperativas",
    "tema": "Créditos, deudas y bancos",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2798",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las cooperativas y entidades de microcrédito prestan montos pequeños con requisitos más sencillos que un banco grande.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Varios asociados abrieron cuenta en una cooperativa. Ahorrando allí, pudieron acceder a pequeños créditos para insumos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte por cooperativas y entidades de microcrédito en su zona.</li><li>Verifique que sean vigiladas.</li><li>Compare tasas y costos.</li><li>Lea los estatutos si se asocia.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Confundir una cooperativa con una cadena informal.</li><li>No comparar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga una lista de las cooperativas de su municipio.</p></div>"
      }
    ]
  },
  "pagos": {
    "titulo": "Pagos digitales sin riesgo",
    "tema": "Tecnología sencilla",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2904",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Pagar y cobrar con el celular ahorra viajes, pero hay que hacerlo con cuidado.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Doña Carmen cobra la leche por transferencia. Antes de entregar, verifica en su aplicación que el pago llegó.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Use solo la aplicación oficial de su banco.</li><li>Verifique en su aplicación que el pago llegó; no confíe en capturas.</li><li>Revise el nombre del destinatario antes de enviar.</li><li>Active alertas de movimientos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Entregar mercancía por una captura de pantalla.</li><li>Enviar plata sin revisar el destinatario.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Active hoy las alertas de movimiento de su cuenta.</p></div>"
      }
    ]
  },
  "cerca": {
    "titulo": "Cómo proteger sus cuentas y evitar estafas",
    "tema": "Tecnología sencilla",
    "nivel": "Principiante",
    "lectura": "lectura de 5 minutos",
    "imagen": "3017",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Así como la cerca protege el potrero, unos hábitos sencillos protegen su plata de los ladrones de ahora, que no saltan cercas sino que llaman o escriben.</p><div class=\"ba-key\"><span>Idea clave</span><p>Ningún banco le pide su clave ni el código que le llega al celular. Si se lo piden, es una estafa.</p></div><h3>Reglas de oro</h3><ul class=\"list\"><li>No comparta su clave ni los códigos que le llegan por mensaje, con nadie.</li><li>Entre al banco solo por la aplicación oficial o escribiendo usted mismo la dirección; no por enlaces que le envíen.</li><li>Cambie la clave del cajero cada cierto tiempo y tápela al digitarla.</li><li>Revise los topes de sus cuentas y active las alertas de movimientos.</li><li>Desconfíe de lo urgente: «hágalo ya o pierde la plata» es la señal típica de una estafa.</li><li>Si algo le parece raro, cuelgue y llame usted a la línea oficial de su banco.</li></ul>"
      },
      {
        "tipo": "juego",
        "titulo": "Juego: ¿mensaje seguro o estafa?",
        "nota": "Lea cada caso y decida.",
        "opciones": [
          {
            "v": "n",
            "t": "Seguro"
          },
          {
            "v": "g",
            "t": "Estafa"
          }
        ],
        "casos": [
          {
            "texto": "«Su cuenta fue bloqueada. Entre a este enlace y escriba su clave para desbloquearla.»",
            "respuesta": "g"
          },
          {
            "texto": "Lo llaman «del banco» y le piden el código que le acaba de llegar por mensaje.",
            "respuesta": "g"
          },
          {
            "texto": "Usted mismo entra a la aplicación oficial de su banco, descargada de la tienda del celular, para ver su saldo.",
            "respuesta": "n"
          },
          {
            "texto": "Un desconocido le ofrece duplicar su plata en una semana si le consigna hoy.",
            "respuesta": "g"
          },
          {
            "texto": "«Ganó un premio. Para reclamarlo, pague primero los impuestos a esta cuenta.»",
            "respuesta": "g"
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Si cae en una estafa</h3><p>Llame de inmediato a su banco para bloquear la cuenta o la tarjeta, cambie sus claves y denuncie ante las autoridades. Actuar rápido puede salvar parte de la plata.</p>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Lo llaman y dicen ser del banco. Le piden el código que le acaba de llegar. ¿Qué hace?",
            "opciones": [
              "Se lo doy para no perder la cuenta",
              "Cuelgo y llamo yo a la línea oficial del banco",
              "Le doy la mitad del código"
            ],
            "correcta": 1,
            "explica": "El banco nunca le pide ese código."
          },
          {
            "pregunta": "¿Cuál es la señal más común de una estafa?",
            "opciones": [
              "Le dan tiempo para pensarlo",
              "Le meten afán y le prometen ganancias fáciles",
              "Le hablan por la aplicación oficial"
            ],
            "correcta": 1,
            "explica": "La urgencia y las promesas fáciles son la trampa."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Active las alertas de movimientos de su cuenta.</li><li>Cambie la clave del cajero si hace mucho no la cambia.</li><li>Cuéntele a su familia la regla de oro: nunca compartir códigos.</li></ul></div>"
      }
    ]
  },
  "whatsapp": {
    "titulo": "Estafas por WhatsApp y redes sociales",
    "tema": "Tecnología sencilla",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2904",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las estafas por mensajes son cada vez más comunes: «mamá, cambié de número», «ganó un premio», ofertas imposibles.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>A don Jesús le escribió su «hijo» desde otro número pidiendo plata urgente. Llamó al número de siempre: era falso.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Si le piden plata, llame a la persona a su número conocido.</li><li>Nunca comparta códigos que le lleguen.</li><li>Desconfíe de premios que no pidió.</li><li>Active la verificación en dos pasos de WhatsApp.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Enviar plata por afán.</li><li>Abrir enlaces desconocidos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Active hoy la verificación en dos pasos en su WhatsApp.</p></div>"
      }
    ]
  },
  "cultivo": {
    "titulo": "Cómo invertir sin arriesgar la plata de la casa",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 7 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La semilla guardada no da cosecha. La plata ahorrada tampoco crece si no se siembra bien.</p><div class=\"ba-key\"><span>Idea clave</span><p>Primero el fondo de emergencia y las deudas caras; después la inversión.</p></div><h3>¿Cuánto vale lo suyo? El patrimonio</h3><p>Su patrimonio es <b>lo que tiene menos lo que debe</b>. Lo que tiene: tierra, animales, equipos, ahorros. Lo que debe: préstamos, fiados, tarjetas. Si el patrimonio crece con los años, va por buen camino.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "patri"
      },
      {
        "tipo": "texto",
        "html": "<h3>El interés compuesto</h3><p>Cuando el ahorro gana intereses y esos intereses también ganan intereses, la plata crece cada vez más rápido. Por eso empezar temprano, aunque sea con poco, pesa más que empezar tarde con mucho.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "interes"
      },
      {
        "tipo": "texto",
        "html": "<h3>Riesgo, plazo y liquidez</h3><ul class=\"list\"><li><b>Riesgo:</b> entre más le prometen ganar, más puede perder. Desconfíe de lo que promete ganancias altas y seguras.</li><li><b>Plazo:</b> invierta solo la plata que no va a necesitar pronto.</li><li><b>Liquidez:</b> qué tan rápido puede sacar la plata si la necesita.</li></ul><p>Para empezar, lo más común son opciones de bajo riesgo, como los CDT o los fondos conservadores de entidades vigiladas.</p><h3>La mejor inversión puede estar en la finca</h3><p>Una inversión productiva (mejorar pasturas, guardar agua, una cerca para rotar potreros) también es sembrar la plata, siempre que antes se hagan las cuentas: cuánto cuesta, cuánto produce y en cuánto tiempo se recupera.</p>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Si tiene $30.000.000 en bienes y debe $5.000.000, ¿cuál es su patrimonio?",
            "opciones": [
              "$35.000.000",
              "$25.000.000",
              "$30.000.000"
            ],
            "correcta": 1,
            "explica": "Lo que tiene menos lo que debe."
          },
          {
            "pregunta": "Le prometen duplicar su plata en un mes sin riesgo. ¿Qué es lo más probable?",
            "opciones": [
              "Una gran oportunidad",
              "Una estafa o una inversión muy riesgosa",
              "Un CDT"
            ],
            "correcta": 1,
            "explica": "Ganancia alta y segura no existe."
          },
          {
            "pregunta": "¿Qué conviene tener antes de invertir?",
            "opciones": [
              "Un fondo de emergencia y las deudas caras pagadas",
              "Un celular nuevo",
              "Una tarjeta de crédito"
            ],
            "correcta": 0,
            "explica": "Así no tendrá que sacar la inversión de afán."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Calcule su patrimonio de hoy y anótelo.</li><li>Compare cuánto tendría ahorrando lo mismo durante 5 y 10 años.</li><li>Antes de invertir en la finca, escriba cuánto cuesta y cuánto producirá.</li></ul></div>"
      }
    ]
  },
  "cdt": {
    "titulo": "CDT y opciones de bajo riesgo",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un CDT es un depósito a término: usted deja la plata un tiempo fijo y la entidad le paga un interés pactado.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con lo que no iba a necesitar en seis meses, Ana abrió un CDT. Su fondo de emergencia lo dejó en la cuenta de ahorros.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Use solo plata que no necesitará en ese plazo.</li><li>Compare tasas entre entidades vigiladas.</li><li>Pregunte qué pasa si necesita sacarla antes.</li><li>Mantenga aparte su fondo de emergencia.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Meter el fondo de emergencia en un CDT largo.</li><li>No comparar tasas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Pregunte en su entidad qué tasa pagan hoy por un CDT a seis meses.</p></div>"
      }
    ]
  },
  "vejez": {
    "titulo": "Ahorrar para la vejez en el campo",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchos campesinos no cotizan pensión. Existen alternativas como BEPS, un ahorro voluntario de Colpensiones para personas con ingresos bajos, en el que el Estado suma un subsidio al cumplir la edad de retiro.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Doña Elena ahorra en BEPS cuando vende la cosecha. Ahorra lo que puede y cuando puede.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Infórmese en Colpensiones sobre BEPS y sus requisitos vigentes.</li><li>Ahorre lo que pueda, cuando pueda.</li><li>Guarde los comprobantes.</li><li>Piense en la vejez desde joven.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pensar que la vejez está lejos.</li><li>Confiar solo en los hijos para la vejez.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Averigüe esta semana cómo vincularse a un programa de ahorro para la vejez.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Para quién es BEPS?",
            "opciones": [
              "Personas con ingresos bajos que quieren ahorrar para la vejez",
              "Solo empleados con contrato",
              "Solo empresas"
            ],
            "correcta": 0,
            "explica": "Es un ahorro voluntario y flexible."
          }
        ]
      }
    ]
  },
  "repaso2": {
    "titulo": "Repaso del mes 2: su plan de ahorro y deudas",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Este mes aprendió a ahorrar, a entender el crédito y a protegerse. Hoy lo junta en un plan.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En su plan, Pedro escribió: fondo de un mes en seis meses, terminar la deuda del almacén y nunca compartir códigos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba su meta de fondo de emergencia.</li><li>Liste sus deudas en bola de nieve.</li><li>Escriba sus reglas de seguridad.</li><li>Defina cuánto ahorrará cada mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Dejar el plan en el papel.</li><li>Olvidar las reglas de seguridad.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Llene hoy su plan de ahorro y deudas.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué va primero antes de invertir?",
            "opciones": [
              "El fondo de emergencia y las deudas caras",
              "Un televisor",
              "Un CDT con el fondo de emergencia"
            ],
            "correcta": 0,
            "explica": "Primero la base, después el crecimiento."
          }
        ]
      }
    ]
  }
};
