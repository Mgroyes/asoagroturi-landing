import { Leccion } from '../modelos';

/** Mes 4 · Una finca que rinde */
export const LECCIONES: Record<string, Leccion> = {
  "prioridad": {
    "titulo": "Qué mejorar primero en la finca cuando hay poca plata",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La finca siempre pide algo: agua, cercas, pasto, corral. Con poca plata, la clave es empezar por lo que más limita la producción y cuesta menos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En la finca de Ramiro faltaba de todo, pero lo que más le hacía perder era el agua en verano. Empezó por proteger y limpiar el jagüey antes de pensar en riego.</p></div>"
      },
      {
        "tipo": "lista",
        "clave": "prioridad",
        "titulo": "Para elegir su primera mejora, responda",
        "nota": "",
        "items": [
          "¿Qué es lo que más me hace perder producción hoy?",
          "¿Qué mejora cuesta menos y ayuda más?",
          "¿La puedo hacer con trabajo de la familia o de la asociación?",
          "¿Sé cuánto me dejaría de más al mes?",
          "¿La puedo pagar sin endeudarme de más?"
        ]
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Haga un recorrido y anote lo que falla.</li><li>Ordénelo por lo que más le hace perder.</li><li>Busque soluciones de bajo costo primero.</li><li>Calcule cuánto rendiría cada mejora.</li><li>Avance por etapas.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar equipos antes de resolver lo básico.</li><li>Copiar la inversión del vecino sin mirar su finca.</li><li>Hacer todo a la vez y quedarse a medias.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga esta semana el recorrido de su finca y anote las tres cosas que más le hacen perder.</p></div>"
      }
    ]
  },
  "diagnostico": {
    "titulo": "Diagnóstico de su finca en un recorrido",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un recorrido ordenado muestra qué funciona y qué falla. Es el punto de partida de cualquier mejora.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al recorrer con una lista, Ramiro notó cercas caídas, un jagüey sin protección y potreros sobrepastoreados.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Recorra con una lista: agua, suelo, pasto, animales, instalaciones.</li><li>Califique cada punto: bien, regular, mal.</li><li>Tome fotos.</li><li>Elija tres mejoras prioritarias.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacerlo de afán.</li><li>Ver solo lo que falla y no lo que funciona.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga hoy el recorrido con la lista.</p></div>"
      }
    ]
  },
  "etapas": {
    "titulo": "Plan de inversión por etapas",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Tecnificar no se hace de una vez. Un plan por etapas permite avanzar con la plata que hay.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La finca de Luz mejoró en tres etapas: agua primero, luego cercas para rotar, después riego.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Ordene las mejoras por prioridad.</li><li>Asigne una etapa a cada una.</li><li>Calcule cuánto cuesta cada etapa.</li><li>Avance cuando la anterior esté pagada.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Querer todo de una vez.</li><li>Empezar una etapa sin terminar la anterior.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Divida sus mejoras en tres etapas.</p></div>"
      }
    ]
  },
  "fuentes": {
    "titulo": "Inventario de agua de la finca",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Antes de invertir en riego hay que saber cuánta agua hay, en qué época y de qué calidad.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al medir su jagüey en verano, don Pablo supo que solo alcanzaba para los animales, no para riego.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Liste todas sus fuentes de agua.</li><li>Observe cómo cambian en lluvias y en verano.</li><li>Calcule cuánta agua necesitan sus animales y cultivos.</li><li>Pida apoyo técnico para medir.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Invertir en riego sin saber si hay agua.</li><li>Descuidar la calidad del agua.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la lista de sus fuentes de agua y cómo están hoy.</p></div>"
      }
    ]
  },
  "jaguey": {
    "titulo": "Cómo mejorar el agua y la comida para el verano",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2656",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En La Elvira el jagüey marca el ritmo del año. Prepararse para el verano empieza cuando todavía llueve.</p><div class=\"ba-key\"><span>Idea clave</span><p>El verano se gana en el invierno: lo que se guarda en lluvias es lo que alimenta en sequía.</p></div><h3>Pastos que aguantan</h3><p>En zonas secas del Caribe se usan pastos más tolerantes a la sequía, como la guinea, la estrella, la tanzania y algunas brachiarias. La guinea, además, aguanta bien la sombra de los árboles.</p><h3>Comida guardada</h3><p>El silo de maíz y el heno, hechos en la temporada de lluvias, son la reserva para cuando el potrero se seca.</p><h3>Árboles y diversidad</h3><p>Los árboles y arbustos toman agua y nutrientes de lo profundo del suelo, y mezclar leguminosas en la pradera ayuda a que el pasto sea más parejo.</p><h3>Agua que se cuida</h3><ul class=\"list\"><li>Proteja el borde del jagüey para que el ganado no lo pisotee.</li><li>Aísle con cerca las zonas donde nace el agua.</li><li>Revise la calidad del agua que toman los animales.</li></ul><div class=\"ba-links\"><a target=\"_blank\" class=\"rel\" href=\"https://asoagroturi.com/proyecto\">Fincas que Rinden: agua y riego<span aria-hidden=\"true\">→</span></a><a target=\"_blank\" class=\"rel\" href=\"https://asoagroturi.com/sembrando-bienestar\">Campaña Sembrando Bienestar<span aria-hidden=\"true\">→</span></a></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Cuándo se prepara el forraje para el verano?",
            "opciones": [
              "Cuando ya no hay pasto",
              "En la temporada de lluvias",
              "No se prepara"
            ],
            "correcta": 1,
            "explica": "Se guarda cuando hay abundancia."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Calcule cuánto forraje necesita guardar para el próximo verano.</li><li>Pregunte por semilla de pastos tolerantes a la sequía.</li><li>Revise y proteja las orillas de su jagüey.</li></ul></div>"
      }
    ]
  },
  "lluvia": {
    "titulo": "Cosechar agua lluvia",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El agua de los techos se puede recoger con canales y guardarla en tanques para usar en verano.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con canales en el techo de la casa y un tanque, la familia Díaz tiene agua para la huerta en los primeros meses secos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Mida el área del techo.</li><li>Instale canales y un filtro sencillo.</li><li>Use tanques tapados.</li><li>Limpie canales y tanques con frecuencia.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Tanques destapados que crían zancudos.</li><li>No limpiar el techo.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Mire hoy qué techo de su finca podría recoger agua.</p></div>"
      }
    ]
  },
  "riego": {
    "titulo": "Elegir un sistema de riego",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">No hay un riego mejor para todos. Depende del agua disponible, del cultivo, del terreno y del presupuesto.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con poca agua, Esteban eligió goteo para su huerta: gasta menos agua que la aspersión.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Sepa cuánta agua tiene.</li><li>Defina qué va a regar y cuánto necesita.</li><li>Compare costos de instalación y funcionamiento.</li><li>Pida asesoría técnica.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar riego sin agua suficiente.</li><li>No contar el costo de la energía o el combustible.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Defina qué parte de su finca regaría primero.</p></div>"
      }
    ]
  },
  "motobomba": {
    "titulo": "¿Comprar una motobomba?",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una motobomba ayuda, pero cuesta comprarla, mantenerla y alimentarla de combustible o energía.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La asociación compró una motobomba y la turna entre fincas. Cada uno paga el combustible que usa.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "alquiler"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Defina para qué y cuántos días al año la usaría.</li><li>Pregunte caudal y consumo.</li><li>Sume mantenimiento y combustible.</li><li>Evalúe comprarla en grupo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar la más grande sin necesitarla.</li><li>Olvidar el combustible.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuántos días al año usaría una motobomba.</p></div>"
      }
    ]
  },
  "maquina": {
    "titulo": "Cuándo conviene comprar maquinaria y cuándo alquilarla",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Comprar una máquina da independencia, pero también trae mantenimiento y desgaste. Si se usa poco, alquilarla o compartirla puede ser mejor.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Varios asociados necesitaban una motobomba solo en verano. En vez de que cada uno comprara una, evaluaron comprar una entre todos y turnarla.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "alquiler"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Cuente cuántos días al año la usaría de verdad.</li><li>Pregunte el precio de compra y de alquiler.</li><li>Sume el mantenimiento y el combustible.</li><li>Compare el costo al año de cada opción.</li><li>Considere comprarla en grupo con la asociación.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar por antojo una máquina que se usa poco.</li><li>Olvidar el mantenimiento y los repuestos.</li><li>Endeudarse a largo plazo por un equipo de uso ocasional.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la cuenta con la máquina que más ha pensado comprar.</p></div>"
      }
    ]
  },
  "suelo": {
    "titulo": "Analice el suelo antes de abonar",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Abonar sin saber qué le falta al suelo es como tomar remedios sin diagnóstico.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con el análisis de suelo, don Héctor dejó de comprar un abono que no necesitaba y compró cal, que sí le faltaba.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte dónde hacer un análisis de suelo.</li><li>Tome la muestra como le indiquen.</li><li>Pida que le expliquen los resultados.</li><li>Abone según lo que falte.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Abonar «por si acaso».</li><li>Tomar mal la muestra.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Averigüe dónde puede hacer un análisis de suelo.</p></div>"
      }
    ]
  },
  "compost": {
    "titulo": "Abono orgánico y compostaje",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El estiércol, las hojas y los residuos de cocina se pueden convertir en abono que mejora el suelo y ahorra plata.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con el estiércol del corral, Rosa hace compost para su huerta y ya casi no compra abono.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Elija un lugar con sombra.</li><li>Mezcle material verde y seco con estiércol.</li><li>Mantenga húmedo y voltee cada semana.</li><li>Use cuando esté oscuro y sin olor.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Usar estiércol fresco directo en las plantas.</li><li>Dejarlo secar o encharcar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Separe hoy un lugar para su compostera.</p></div>"
      }
    ]
  },
  "coberturas": {
    "titulo": "Conservar el suelo: coberturas y curvas",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El suelo desnudo se seca y se lava con la lluvia. Cubrirlo y sembrar en curvas lo protege.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>En su lote en pendiente, Jairo sembró en curvas de nivel y dejó rastrojo encima. Ya no se le lava la tierra.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Evite dejar el suelo desnudo.</li><li>Deje rastrojo o siembre coberturas.</li><li>En pendiente, siembre en curvas.</li><li>No queme.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Quemar para limpiar.</li><li>Arar a favor de la pendiente.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Mire hoy qué parte de su finca tiene suelo desnudo.</p></div>"
      }
    ]
  },
  "pasturas": {
    "titulo": "Mejorar las pasturas",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El pasto es la comida más barata del ganado. Mejorarlo rinde más que comprar suplementos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al resembrar con un pasto adaptado y dejar descansar los potreros, don Luis tuvo más comida en verano.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Identifique qué pasto tiene y cómo está.</li><li>Pregunte qué pastos se adaptan a su zona.</li><li>Controle malezas.</li><li>Combine con rotación.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Sobrepastorear.</li><li>Sembrar pastos que no se adaptan.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Identifique el pasto principal de cada potrero.</p></div>"
      }
    ]
  },
  "potreros": {
    "titulo": "Cómo organizar los potreros para aprovechar el pasto",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un potrero que nunca descansa se agota. El pastoreo rotacional le da tiempo al pasto para volver a crecer.</p><div class=\"ba-key\"><span>Idea clave</span><p>Varios potreros con descanso suelen dar más comida que uno solo pastoreado todo el año.</p></div><h3>Cómo funciona</h3><p>El terreno se divide en potreros. Mientras uno se pastorea, los demás descansan. Los animales rotan, y cada potrero tiene días de ocupación y días de descanso, que dependen del tipo de pasto y de la época del año.</p><h3>Qué gana la finca</h3><ul class=\"list\"><li>Mejor aprovechamiento del forraje.</li><li>Más control de malezas, plagas y enfermedades.</li><li>El abono de los animales queda mejor repartido.</li></ul><h3>Antes de dividir</h3><ul class=\"list\"><li>Analice el suelo y vea de dónde va a salir el agua para cada potrero.</li><li>Mire la topografía, los caminos y las distancias.</li><li>Cuente sus animales y su presupuesto, y cotice cercas y bebederos.</li><li>Conozca su pasto: de él dependen los días de ocupación y de descanso.</li></ul><div class=\"ba-tip\"><p><b>Consejo de la finca.</b> Empiece pequeño: divida un solo potrero con cerca eléctrica y observe cuánto tarda el pasto en recuperarse. Anótelo en la libreta.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué pasa con los potreros que no se están pastoreando?",
            "opciones": [
              "Descansan y el pasto se recupera",
              "Se queman",
              "Se abandonan"
            ],
            "correcta": 0,
            "explica": "El descanso es la clave del sistema."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Dibuje el mapa de su finca con las fuentes de agua.</li><li>Elija un potrero para empezar a dividir.</li><li>Anote los días de ocupación y de descanso.</li></ul></div>"
      }
    ]
  },
  "ensilaje": {
    "titulo": "Ensilaje y heno: guardar comida para el verano",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El ensilaje (forraje fermentado y guardado sin aire) y el heno (forraje seco) son reservas para cuando no hay pasto.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La asociación hizo silo de maíz en bolsas en la temporada de lluvias. En verano, las vacas mantuvieron la leche.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Calcule cuánta comida necesita para el verano.</li><li>Siembre o reserve forraje en lluvias.</li><li>Aprenda a hacer silo en bolsa o heno con un técnico.</li><li>Guarde protegido del sol y la lluvia.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacer silo con aire: se daña.</li><li>Empezar cuando ya llegó el verano.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuántos días de comida guardada necesitaría en verano.</p></div>"
      }
    ]
  },
  "sales": {
    "titulo": "Sal mineralizada y bloques nutricionales",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los minerales son clave para la reproducción y la producción. La sal mineralizada adecuada para la zona marca la diferencia.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con la asesoría del veterinario, la familia Gómez cambió a una sal adecuada y mejoró la preñez de sus vacas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pregunte al veterinario qué sal necesita su ganado.</li><li>Use productos con registro ICA.</li><li>Mantenga saleros bajo techo.</li><li>Revise el consumo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Usar sal común en vez de mineralizada.</li><li>Dejar saleros a la lluvia.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise hoy el estado de sus saleros.</p></div>"
      }
    ]
  },
  "corral": {
    "titulo": "Buenas Prácticas Ganaderas: lo que pide el ICA",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 6 minutos",
    "imagen": "2738",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las Buenas Prácticas Ganaderas (BPG) cuidan a los animales, a quien los trabaja, a quien consume la leche y al ambiente.</p><div class=\"ba-key\"><span>Idea clave</span><p>Aunque su finca no busque todavía la certificación, los requisitos de BPG son una buena guía para trabajar mejor y vender mejor.</p></div><h3>La norma</h3><p>En Colombia, la Resolución 67449 de 2020 del ICA fija los requisitos para certificar en BPG los predios productores de leche de bovinos, búfalos, ovejas y cabras.</p><h3>Los grandes temas</h3><ul class=\"list\"><li><b>Sanidad animal:</b> plan sanitario de un veterinario, predio libre de brucelosis y tuberculosis, control de mastitis y aislamiento de animales enfermos.</li><li><b>Identificación y bioseguridad:</b> cada animal identificado, control de visitantes y vehículos, y cuarentena de al menos 21 días para los que llegan.</li><li><b>Bienestar animal:</b> buen alojamiento, comida y agua suficientes, y manejo sin estrés innecesario.</li><li><b>Medicamentos:</b> solo productos con registro ICA, respetando los tiempos de retiro, y registro de cada tratamiento.</li><li><b>Agua y alimento:</b> agua de calidad y alimentos con registro, bien almacenados.</li><li><b>Instalaciones y personal:</b> ordeño higiénico, manejo de residuos, control de plagas y personas capacitadas.</li></ul>"
      },
      {
        "tipo": "lista",
        "clave": "bpg",
        "titulo": "Autodiagnóstico BPG de su finca",
        "nota": "Marque lo que ya cumple. Su avance queda guardado solo en este dispositivo.",
        "items": [
          "Plan sanitario hecho por un médico veterinario.",
          "Cada animal identificado y con su registro.",
          "Animales que llegan, en cuarentena de al menos 21 días.",
          "Solo medicamentos con registro ICA, respetando los tiempos de retiro.",
          "Registro de cada tratamiento.",
          "Agua de buena calidad, con análisis periódico si usa tanques.",
          "Alimentos y sales con registro, guardados en lugar seco y seguro.",
          "Corrales y manejo sin golpes ni estrés innecesario.",
          "Ordeño y tanque de frío limpios, con control de plagas y residuos.",
          "Quien cuida los animales tiene capacitación básica en BPG."
        ]
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Cuántos días de cuarentena se piden para un animal que llega a la finca?",
            "opciones": [
              "3 días",
              "Al menos 21 días",
              "No hace falta"
            ],
            "correcta": 1,
            "explica": "La cuarentena evita que entren enfermedades al hato."
          },
          {
            "pregunta": "¿Qué es el tiempo de retiro de un medicamento?",
            "opciones": [
              "El tiempo en que no se debe vender la leche o la carne del animal tratado",
              "El día en que vence el frasco",
              "Cuánto dura el efecto"
            ],
            "correcta": 0,
            "explica": "Respetarlo protege la salud de quien consume."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Haga el autodiagnóstico y elija dos puntos para mejorar este mes.</li><li>Pida a un veterinario que le ayude con el plan sanitario.</li><li>Empiece la libreta de tratamientos.</li></ul></div>"
      }
    ]
  },
  "bienestar": {
    "titulo": "Bienestar animal y sombra",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El calor y el maltrato estresan a los animales y bajan la producción. Sombra, agua y buen trato ayudan.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al sembrar árboles en el potrero y dejar de gritar en el ordeño, doña Ana notó vacas más tranquilas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Asegure sombra en los potreros.</li><li>Agua limpia siempre disponible.</li><li>Maneje sin golpes ni gritos.</li><li>Revise que no haya heridas.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Animales al sol todo el día.</li><li>Usar palos o perros para arrear.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise hoy si todos sus potreros tienen sombra y agua.</p></div>"
      }
    ]
  },
  "vacunas": {
    "titulo": "Plan de vacunación con el veterinario",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un plan de vacunación y desparasitación evita pérdidas. Algunas vacunas son obligatorias según el ICA.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Gracias a su plan con el veterinario, el hato de don Pablo pasó el año sin pérdidas por enfermedad.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pida al veterinario un plan anual.</li><li>Cumpla los ciclos oficiales de vacunación.</li><li>Registre cada vacuna.</li><li>Guarde las vacunas en frío.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Vacunar sin registrar.</li><li>Romper la cadena de frío.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise si su hato tiene las vacunas al día.</p></div>"
      }
    ]
  },
  "reproduccion": {
    "titulo": "Reproducción: registros y partos",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una vaca que demora en preñarse cuesta plata. Con registros se detectan los problemas a tiempo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al anotar celos y servicios, Luis vio que una vaca llevaba un año sin preñarse y consultó al veterinario.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote celos, servicios y partos.</li><li>Calcule fechas probables de parto.</li><li>Consulte si una vaca tarda en preñarse.</li><li>Prepare comida para el posparto.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>No anotar los servicios.</li><li>Esperar demasiado para consultar.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Anote la fecha del último parto de cada vaca.</p></div>"
      }
    ]
  },
  "calidad": {
    "titulo": "Leche de calidad: ordeño limpio",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La leche limpia y fría se conserva más y puede pagarse mejor. El ordeño higiénico previene la mastitis.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al lavar manos y pezones y usar cantinas limpias, la leche de la asociación mejoró en calidad.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Lave manos y pezones antes de ordeñar.</li><li>Deseche los primeros chorros.</li><li>Use cantinas limpias.</li><li>Enfríe la leche lo antes posible.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Ordeñar con manos sucias.</li><li>Dejar la leche al sol.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise hoy su rutina de ordeño con esta lista.</p></div>"
      }
    ]
  },
  "instalaciones": {
    "titulo": "Instalaciones sencillas para el ganado",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Unas instalaciones bien pensadas ahorran tiempo y evitan accidentes.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con un embudo de manejo sencillo, vacunar el hato pasó de un día a una mañana.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Revise el estado del corral.</li><li>Ubique bebederos y saleros donde lleguen todos.</li><li>Use materiales de la zona cuando se pueda.</li><li>Repare a tiempo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Corrales con clavos y huecos.</li><li>Construir sin planear el flujo de los animales.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Dibuje cómo mejoraría su corral.</p></div>"
      }
    ]
  },
  "patio": {
    "titulo": "Huerta y animales de patio",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La huerta y los animales de patio dan comida diaria y pueden dejar ingresos extra con poca inversión.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con 20 gallinas, la familia Rojas tiene huevos para la casa y vende el resto en la vereda.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Empiece con pocos animales y bien cuidados.</li><li>Use residuos de cocina y de la finca.</li><li>Lleve cuentas aparte.</li><li>Venda lo que sobre.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Tener más animales de los que puede alimentar.</li><li>No vacunar las aves.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Planee una huerta pequeña junto a la casa.</p></div>"
      }
    ]
  },
  "bpa": {
    "titulo": "Buenas Prácticas Agrícolas en los cultivos",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las Buenas Prácticas Agrícolas buscan alimentos inocuos, trabajadores protegidos y menor impacto ambiental.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al registrar las aplicaciones y respetar los tiempos de carencia, la asociación pudo venderle a un comprador más exigente.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Registre cada aplicación de productos.</li><li>Respete los tiempos antes de cosechar.</li><li>Proteja a quien aplica.</li><li>Maneje bien los envases vacíos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Cosechar recién fumigado.</li><li>Botar envases al agua.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Empiece hoy un registro de aplicaciones en su cultivo.</p></div>"
      }
    ]
  },
  "agroquimicos": {
    "titulo": "Manejo seguro de agroquímicos",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los venenos mal usados enferman a las personas y contaminan el agua. Usarlos bien es cuestión de vida.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Desde que usa guantes, tapabocas y botas, don Jesús no ha vuelto a tener mareos al fumigar.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Lea la etiqueta y respete la dosis.</li><li>Use guantes, tapabocas, gafas y botas.</li><li>Guárdelos bajo llave, lejos de niños y comida.</li><li>Lave el equipo lejos del agua.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Fumigar sin protección.</li><li>Guardar venenos en envases de comida.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Revise hoy dónde guarda los agroquímicos.</p></div>"
      }
    ]
  },
  "solar": {
    "titulo": "Energía solar en la finca",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los paneles solares pueden bombear agua, alimentar cercas eléctricas o dar luz donde no llega la red. Conviene cuando el uso es constante.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con un pequeño sistema solar, la familia Díaz bombea agua del pozo sin gastar combustible.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "payback"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Defina para qué la necesita.</li><li>Pida cotizaciones con garantía.</li><li>Calcule el ahorro frente a combustible o energía.</li><li>Calcule en cuánto tiempo se paga.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar sin saber el consumo.</li><li>No mantener ni limpiar los paneles.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Anote cuánto gasta al mes en combustible o energía para bombear agua.</p></div>"
      }
    ]
  },
  "equipos": {
    "titulo": "Mantenimiento de equipos",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un equipo bien mantenido dura más y no falla cuando más se necesita.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Álvaro anota en una hoja cuándo cambió el aceite de su guadañadora. Lleva cinco años sin daños grandes.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Lea el manual del equipo.</li><li>Haga una hoja de mantenimiento.</li><li>Limpie después de usar.</li><li>Guarde bajo techo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Usar hasta que se dañe.</li><li>Prestar sin acordar cuidados.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga hoy la hoja de mantenimiento de un equipo.</p></div>"
      }
    ]
  },
  "reinvertir": {
    "titulo": "Cuándo conviene reinvertir las ganancias en la finca",
    "tema": "Ahorro e inversión para el campo",
    "nivel": "Avanzado",
    "lectura": "lectura de 5 minutos",
    "imagen": "2945",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Reinvertir es sembrar parte de lo que se ganó para ganar más después. Funciona si primero están cubiertas la casa, las deudas urgentes y la emergencia.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con la venta de la cosecha, Esteban dudaba entre comprar una guadañadora o ampliar el lote de yuca. Hizo las cuentas de las dos y eligió la que se pagaba más rápido.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "payback"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Asegure primero la comida, las deudas urgentes y la emergencia.</li><li>Haga una lista de las mejoras posibles.</li><li>Calcule cuánto cuesta y cuánto dejaría de más cada una.</li><li>Elija la que se recupere más rápido y tenga menos riesgo.</li><li>Hágalo por etapas, sin endeudarse de más.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Reinvertir la plata de la casa.</li><li>Comprar equipos que se usan pocos días al año.</li><li>No anotar el resultado de la inversión.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba tres mejoras que quisiera hacer y calcule en cuánto tiempo se pagaría cada una.</p></div>"
      }
    ]
  },
  "bosque": {
    "titulo": "Árboles que producen: una finca más sostenible",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 5 minutos",
    "imagen": "2929",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un árbol en el potrero da sombra, alimento y agua al suelo. La ganadería sostenible lo convierte en parte de la producción.</p><div class=\"ba-key\"><span>Idea clave</span><p>Los árboles no le quitan espacio al ganado: le dan sombra, comida y protegen el agua y el suelo.</p></div><h3>Qué es un sistema silvopastoril</h3><p>Es combinar árboles, arbustos y pastos en el mismo potrero. Se acompaña de cercas vivas, de la conservación del monte y del cuidado de las fuentes de agua.</p><h3>Qué gana la finca</h3><ul class=\"list\"><li>Sombra que reduce el calor de los animales.</li><li>Forraje adicional de árboles y arbustos.</li><li>Suelo más protegido y con más humedad.</li><li>Menos dependencia de insumos comprados.</li></ul><h3>Cómo empezar en pequeño</h3><ul class=\"list\"><li>Siembre cercas vivas en lugar de solo postes.</li><li>Deje crecer los árboles que nacen solos en el potrero.</li><li>Aísle el monte y los nacederos para que el ganado no entre.</li></ul><div class=\"ba-links\"><a target=\"_blank\" class=\"rel\" href=\"https://asoagroturi.com/diagnostico#d-ambiental\">Lo que dice el diagnóstico de La Elvira<span aria-hidden=\"true\">→</span></a></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué es una cerca viva?",
            "opciones": [
              "Una cerca hecha con árboles o arbustos sembrados",
              "Una cerca eléctrica",
              "Una cerca recién pintada"
            ],
            "correcta": 0,
            "explica": "Además de dividir, da sombra y forraje."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Cuente cuántos árboles tiene hoy en sus potreros.</li><li>Elija un lindero para sembrar una cerca viva.</li><li>Identifique las zonas de agua que conviene aislar.</li></ul></div>"
      }
    ]
  },
  "repaso4": {
    "titulo": "Repaso del mes 4: su plan de mejora",
    "tema": "Mejorar y tecnificar mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2764",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Este mes recorrió el agua, el suelo, el pasto y los animales. Hoy arma su plan de mejora.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>El plan de Luz: proteger el jagüey, dividir dos potreros y hacer silo en las próximas lluvias.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba sus tres mejoras prioritarias.</li><li>Póngales costo.</li><li>Ordénelas en etapas.</li><li>Ponga una fecha a la primera.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Planear y no empezar.</li><li>Empezar por lo más caro.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba hoy su plan de mejora en tres pasos.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Por dónde conviene empezar a mejorar?",
            "opciones": [
              "Por lo que más limita la producción y cuesta menos",
              "Por la máquina más cara",
              "Por lo que hizo el vecino"
            ],
            "correcta": 0,
            "explica": "Primero lo que más rinde con menos plata."
          }
        ]
      }
    ]
  }
};
