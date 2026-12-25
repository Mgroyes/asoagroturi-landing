import { Leccion } from '../modelos';

/** Mes 3 · Las cuentas de mi finca */
export const LECCIONES: Record<string, Leccion> = {
  "libreta": {
    "titulo": "Cómo llevar las cuentas de la finca en un cuaderno",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 6 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Bajo el palo de mango, con la libreta en la mano: así empieza una finca que sabe si gana o pierde.</p><div class=\"ba-key\"><span>Idea clave</span><p>La memoria no es para guardar números. Anote cada movimiento el día que pasa.</p></div><h3>Separe la plata de la casa y la de la finca</h3><p>Aunque sea en dos columnas de la misma libreta. Si todo se mezcla, nunca sabrá si la finca da o si la casa está sosteniendo a la finca.</p><h3>Qué anotar</h3><ul class=\"list\"><li>Lo que entra: ventas de leche, animales y cosecha.</li><li>Lo que sale: insumos, sal, vacunas, jornales, transporte, arreglos.</li><li>Lo que la finca tiene y lo que debe.</li><li>Nacimientos, tratamientos y ventas de animales.</li></ul><div class=\"ba-table\" role=\"table\" aria-label=\"Ejemplo de libreta\"><div role=\"row\" class=\"h\"><span role=\"columnheader\">Fecha</span><span role=\"columnheader\">Concepto</span><span role=\"columnheader\">Entra</span><span role=\"columnheader\">Sale</span></div><div role=\"row\"><span>2 oct.</span><span>Venta de leche · semana</span><span>$ —</span><span></span></div><div role=\"row\"><span>5 oct.</span><span>Sal mineralizada</span><span></span><span>$ —</span></div><div role=\"row\"><span>9 oct.</span><span>Vacuna · lote 1</span><span></span><span>$ —</span></div></div><h3>¿Cuánto le cuesta producir?</h3><p>Saber el costo de cada litro o de cada kilo es la base para negociar precios, decidir qué producir y saber si una inversión vale la pena.</p>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "costo"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "Si en el mes gastó $1.800.000 y vendió 1.200 litros, ¿cuánto le costó cada litro?",
            "opciones": [
              "$1.500",
              "$1.200",
              "$2.000"
            ],
            "correcta": 0,
            "explica": "$1.800.000 ÷ 1.200 litros = $1.500 por litro."
          },
          {
            "pregunta": "¿Por qué separar la plata de la casa y la de la finca?",
            "opciones": [
              "Para saber si la finca de verdad deja ganancia",
              "Para pagar menos impuestos",
              "No hace falta separarla"
            ],
            "correcta": 0,
            "explica": "Si se mezcla, no se sabe qué produce la finca."
          }
        ]
      },
      {
        "tipo": "texto",
        "html": "<div class=\"ba-do\"><b>Póngalo en práctica esta semana</b><ul class=\"list\"><li>Use una libreta solo para la finca, o una hoja en el celular.</li><li>Anote cada movimiento el mismo día.</li><li>Al final del mes calcule su costo por litro o por kilo.</li></ul></div>"
      }
    ]
  },
  "inventario": {
    "titulo": "Inventario de la finca: lo que tiene",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Antes de planear hay que saber con qué se cuenta. El inventario es la foto de la finca.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al hacer el inventario, don Ramiro encontró herramientas que no usaba y que podía vender o prestar a la asociación.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Liste animales por tipo y edad.</li><li>Liste equipos y herramientas con su estado.</li><li>Anote cultivos y áreas.</li><li>Póngale un valor aproximado a cada cosa.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacerlo una vez y no actualizarlo.</li><li>Olvidar lo que está prestado.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga hoy la lista de sus animales por tipo y edad.</p></div>"
      }
    ]
  },
  "fijosfinca": {
    "titulo": "Costos fijos y variables de la finca",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los costos fijos se pagan aunque no se produzca (arriendos, cuotas). Los variables suben con la producción (sal, insumos, jornales por cosecha).</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al separar sus costos, Claudia vio que un mes con poca leche igual tenía que pagar $600.000 fijos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga dos listas: fijos y variables.</li><li>Calcule cuánto suma cada una al mes.</li><li>Mire qué variables suben más.</li><li>Úselas para el punto de equilibrio.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Mezclar gastos de la casa.</li><li>Olvidar costos que llegan cada seis meses.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Clasifique los costos de su finca del último mes.</p></div>"
      }
    ]
  },
  "trabajo": {
    "titulo": "El trabajo de la familia también cuesta",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchas fincas parecen dar ganancia porque no se cuenta el trabajo de la familia. Ponerle valor muestra la realidad.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al valorar las horas de ordeño de su esposa, Luis vio que la leche apenas cubría los costos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote cuántos días trabaja cada miembro de la familia.</li><li>Valórelos al precio del jornal de la zona.</li><li>Inclúyalo en los costos.</li><li>Compare el resultado con y sin ese valor.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pensar que el trabajo propio es gratis.</li><li>No reconocer el trabajo de mujeres y jóvenes.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Cuente cuántos jornales puso su familia en la finca esta semana.</p></div>"
      }
    ]
  },
  "hectarea": {
    "titulo": "¿Cuánto cuesta sembrar una hectárea?",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Saber cuánto cuesta sembrar ayuda a decidir qué cultivo conviene y cuánto pedir prestado.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Antes de sembrar maíz, Jairo sumó preparación, semilla, abono, jornales y transporte. Así supo cuánto necesitaba vender.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Liste cada labor: preparación, siembra, abono, control, cosecha.</li><li>Ponga el costo de insumos y jornales en cada una.</li><li>Sume todo.</li><li>Compárelo con lo que espera vender.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Olvidar el transporte y la cosecha.</li><li>Sembrar sin saber el precio de venta.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la lista de labores de su próximo cultivo.</p></div>"
      }
    ]
  },
  "cosecha": {
    "titulo": "Cómo saber si una cosecha dejó ganancias",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 5 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Muchas veces la plata de la venta se ve grande, pero cuando se restan la semilla, los jornales y el transporte, queda poco o nada.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Jairo vendió el maíz por $6 millones y sintió que le había ido bien. Al sumar semilla, preparación, abono, jornales y transporte, le quedaron $900.000.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "cosecha"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Anote cada gasto desde la preparación hasta la venta.</li><li>No olvide los jornales, aunque sean de la familia.</li><li>Sume todo y réstelo de la venta.</li><li>Calcule cuánto le queda por cada $100 vendidos.</li><li>Compare con la cosecha anterior.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Contar solo la semilla y el abono.</li><li>No valorar el trabajo propio y de la familia.</li><li>Mezclar la plata de la cosecha con la de la casa.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Para su próxima siembra, empiece hoy una hoja con todos los gastos.</p></div>"
      }
    ]
  },
  "alimentacion": {
    "titulo": "¿Cuánto cuesta alimentar al ganado?",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La alimentación suele ser el mayor costo de la ganadería, y en verano se dispara.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al sumar la sal y el forraje comprado, don Pablo vio que en verano gastaba el triple por vaca.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote cuánto compra de sal, suplementos y forraje.</li><li>Divídalo por número de animales.</li><li>Compare invierno y verano.</li><li>Busque cómo producir más comida en la finca.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar por afán en verano a cualquier precio.</li><li>No medir cuánto come cada lote.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto gastó en alimentación por animal el último mes.</p></div>"
      }
    ]
  },
  "insumos": {
    "titulo": "Semillas, abonos y jornales en orden",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Comprar insumos al último momento sale caro. Planearlos permite comparar y comprar en grupo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La asociación hizo la lista de insumos de todos para la siembra y negoció un mejor precio.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga un calendario de cuándo necesita cada insumo.</li><li>Calcule cantidades.</li><li>Cotice en varios lugares.</li><li>Anote cada compra con fecha y precio.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar sin cotizar.</li><li>Guardar insumos mal y perderlos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la lista de insumos que va a necesitar los próximos tres meses.</p></div>"
      }
    ]
  },
  "equilibrio": {
    "titulo": "Cuánto debe vender para cubrir sus gastos",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Hay gastos que se pagan venda o no venda (los fijos) y gastos que suben con cada unidad producida (los variables). Con eso se sabe cuánto vender para no perder.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Claudia hace queso. Paga $900.000 al mes de gastos fijos y cada kilo le cuesta $9.000 de leche e insumos. Si vende el kilo a $22.000, sabe cuántos kilos necesita vender para cubrir todo.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "equilibrio"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Sume los gastos fijos del mes.</li><li>Calcule el costo variable de cada unidad.</li><li>Réstelo del precio de venta.</li><li>Divida los fijos entre esa diferencia.</li><li>Todo lo que venda por encima de ese número es ganancia.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Poner precios sin saber los costos.</li><li>Olvidar gastos fijos como el transporte o los servicios.</li><li>Vender por debajo del costo para salir rápido.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule su punto de equilibrio con los datos del último mes.</p></div>"
      }
    ]
  },
  "precio": {
    "titulo": "Cómo poner el precio de venta de sus productos",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un buen precio cubre los costos, deja ganancia y es aceptado por los compradores. Si falta cualquiera de las tres, el negocio cojea.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Ana vendía sus bollos al mismo precio que la vecina, sin saber cuánto le costaban. Al hacer cuentas descubrió que estaba perdiendo en cada uno.</p></div>"
      },
      {
        "tipo": "calculadora",
        "calculadora": "precio"
      },
      {
        "tipo": "texto",
        "html": "<h3>Qué hacer</h3><ol class=\"olist\"><li>Calcule cuánto le cuesta producir una unidad.</li><li>Decida qué ganancia quiere.</li><li>Compare con los precios del mercado.</li><li>Ajuste: mejore la presentación o baje costos si el precio no compite.</li><li>Revise el precio cuando suban los insumos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Copiar el precio del vecino sin saber sus costos.</li><li>No subir el precio cuando suben los insumos.</li><li>Regalar la ganancia por vender rápido.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escoja un producto y calcule su precio con la calculadora.</p></div>"
      }
    ]
  },
  "ventas": {
    "titulo": "Registre cada venta de animales y cosechas",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Anotar cada venta permite ver qué comprador paga mejor y cómo cambian los precios en el año.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al revisar sus ventas, doña Rosa vio que en junio le pagaban mejor la leche y planeó más producción para esa época.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote fecha, producto, cantidad y precio.</li><li>Anote quién compró.</li><li>Guarde el recibo o una foto.</li><li>Revise cada mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Vender sin recibo.</li><li>Olvidar ventas pequeñas.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Registre hoy su última venta con todos los datos.</p></div>"
      }
    ]
  },
  "leche": {
    "titulo": "Registro diario de la leche",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Saber cuánto da cada vaca ayuda a decidir cuáles conservar, cuáles vender y cómo alimentarlas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con el registro, don Luis vio que dos vacas daban la mitad que las demás y decidió venderlas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote los litros de cada vaca, al menos una vez por semana.</li><li>Anote los litros vendidos cada día.</li><li>Compare entre meses.</li><li>Use los datos para decidir.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Anotar solo el total.</li><li>Dejar de anotar en verano.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Empiece hoy el registro de litros por vaca.</p></div>"
      }
    ]
  },
  "hato": {
    "titulo": "Registros sanitarios y reproductivos",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los registros del hato ayudan a prevenir enfermedades, planear partos y cumplir las buenas prácticas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Gracias a su registro de partos, Ana sabe cuándo va a tener más leche y cuándo preparar la comida.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Dele a cada animal un número o nombre.</li><li>Anote vacunas y tratamientos con fecha.</li><li>Anote servicios y partos.</li><li>Revise el registro con el veterinario.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Confiar todo a la memoria.</li><li>No anotar tiempos de retiro de medicamentos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Cree hoy una hoja de registro para cada animal.</p></div>"
      }
    ]
  },
  "mantenimiento": {
    "titulo": "Planee los gastos de mantenimiento",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El mantenimiento evita gastos grandes después. Planearlo reparte el costo en el año.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al revisar la bomba cada tres meses, don Héctor evitó que se quemara en pleno verano.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Liste lo que necesita mantenimiento.</li><li>Defina cada cuánto.</li><li>Calcule el costo al año.</li><li>Guarde una parte cada mes.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a que se dañe.</li><li>No anotar las reparaciones.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la lista de mantenimientos de su finca.</p></div>"
      }
    ]
  },
  "sequia": {
    "titulo": "Cómo organizar la plata en época de sequía",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">La sequía golpea dos veces: baja la leche y la cosecha, y sube lo que hay que comprar para los animales. Prepararse antes hace la diferencia.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La familia Ortiz guardó una parte de cada venta durante las lluvias. Cuando llegó el verano, pudo comprar forraje sin vender sus mejores vacas.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Durante las lluvias, guarde una parte de cada venta.</li><li>Calcule cuánta comida y agua necesitarán los animales en el verano.</li><li>Decida a tiempo qué animales vender, antes de que pierdan peso y precio.</li><li>Recorte gastos de la casa que se puedan aplazar.</li><li>Infórmese de ayudas y campañas de la asociación y del municipio.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Esperar a que se seque el potrero para actuar.</li><li>Vender animales flacos a cualquier precio.</li><li>Endeudarse sin plan de pago para comprar comida.</li></ul></div><div class=\"ba-links\"><a target=\"_blank\" class=\"rel\" href=\"https://asoagroturi.com/sembrando-bienestar\">Campaña Sembrando Bienestar<span aria-hidden=\"true\">→</span></a></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto forraje y cuánta plata necesitaría para tres meses sin lluvia.</p></div>"
      }
    ]
  },
  "comparar": {
    "titulo": "Compare la rentabilidad de dos actividades",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Para decidir qué producir, compare lo que deja cada actividad por la misma plata y tiempo invertidos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Esteban comparó yuca y maíz en la misma área: la yuca dejaba más, pero tardaba más en dar plata.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Calcule ingresos y costos de cada actividad.</li><li>Calcule la ganancia de cada una.</li><li>Mire el tiempo que tarda en dar plata.</li><li>Considere el riesgo y el mercado.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Elegir solo por lo que hace el vecino.</li><li>Olvidar el tiempo y el riesgo.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Elija dos actividades y compare su ganancia en una hoja.</p></div>"
      }
    ]
  },
  "desgaste": {
    "titulo": "Los equipos se gastan: guarde para reponerlos",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una guadañadora o una bomba no duran para siempre. Si cada año guarda una parte de su valor, podrá reponerlas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Álvaro divide el precio de la bomba entre los años que dura y guarda esa parte cada año.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote el precio de cada equipo.</li><li>Estime cuántos años dura.</li><li>Divida: eso es lo que debe guardar al año.</li><li>Inclúyalo en sus costos.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pensar que el equipo ya está pagado y no cuesta.</li><li>Quedarse sin plata cuando se daña.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto debería guardar al año para reponer su equipo principal.</p></div>"
      }
    ]
  },
  "flujo": {
    "titulo": "Flujo de caja: cuándo entra y cuándo sale",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una finca puede ser rentable y aun así quedarse sin plata en ciertos meses. El flujo de caja muestra cuándo pasa.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La cosecha de Jairo era buena, pero los gastos llegaban tres meses antes. Con el flujo de caja planeó cómo cubrirlos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Haga una tabla con los 12 meses.</li><li>Ponga en cada mes lo que espera recibir.</li><li>Ponga lo que espera gastar.</li><li>Mire en qué meses le falta plata.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Mirar solo el total del año.</li><li>Endeudarse de afán en el mes flaco.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Haga la tabla de entradas y salidas de los próximos tres meses.</p></div>"
      }
    ]
  },
  "calendario": {
    "titulo": "Calendario de compras y ventas del año",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Los precios cambian en el año. Un calendario ayuda a comprar insumos cuando están más baratos y vender cuando pagan mejor.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La asociación hizo un calendario: compra sal antes del verano y vende novillos cuando hay más demanda.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Marque los meses de siembra y cosecha.</li><li>Marque cuándo suben y bajan los precios que usted conoce.</li><li>Planee compras y ventas.</li><li>Ajuste cada año.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comprar siempre a última hora.</li><li>Vender siempre en la peor época.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Marque en un calendario sus meses de compra y venta.</p></div>"
      }
    ]
  },
  "perdidas": {
    "titulo": "Pérdidas: lo que se va sin que se note",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Las pérdidas son plata que se produjo y no se vendió. Medirlas es el primer paso para reducirlas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al medir, la familia Ortiz vio que perdía leche por falta de frío. Con un tanque compartido redujo la pérdida.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote lo que se pierde cada semana.</li><li>Busque la causa.</li><li>Pruebe una solución sencilla.</li><li>Mida de nuevo.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Aceptar las pérdidas como normales.</li><li>No guardar bien los insumos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Anote esta semana todo lo que se pierde en su finca.</p></div>"
      }
    ]
  },
  "asocuentas": {
    "titulo": "Las cuentas de una asociación campesina",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">En una asociación la plata es de todos. Llevar cuentas claras genera confianza y abre puertas con aliados.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La tesorera de la asociación lleva el libro de caja, guarda cada soporte y presenta el informe en cada reunión.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Lleve un libro de caja con cada ingreso y gasto.</li><li>Guarde todos los soportes.</li><li>Haga informes en cada reunión.</li><li>Que al menos dos personas revisen.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Manejar la plata en efectivo sin registro.</li><li>Mezclar la plata de la asociación con la personal.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Pida en su asociación ver el último informe de cuentas.</p></div>"
      }
    ]
  },
  "rendir": {
    "titulo": "Rendir cuentas en la asociación",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Rendir cuentas es contar a todos qué entró, qué salió y qué se logró. No es desconfianza: es transparencia.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cada trimestre, la junta presenta un resumen sencillo en una hoja. Los asociados preguntan y quedan tranquilos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Prepare un resumen en una hoja.</li><li>Muestre ingresos, gastos y saldo.</li><li>Explique los logros y las dificultades.</li><li>Abra espacio para preguntas.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Informar solo cuando hay problemas.</li><li>Usar palabras que nadie entiende.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Proponga en la próxima reunión un informe trimestral sencillo.</p></div>"
      }
    ]
  },
  "hojacalc": {
    "titulo": "Una hoja de cálculo para la finca",
    "tema": "Tecnología sencilla",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2904",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Una hoja de cálculo en el celular o el computador suma, resta y organiza los datos de la finca automáticamente.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Camilo armó una hoja con ventas y gastos. Al final del mes, el resultado sale solo.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Cree columnas: fecha, concepto, categoría, entra, sale.</li><li>Use la fórmula de suma al final.</li><li>Haga una hoja por mes.</li><li>Guarde copia en la nube.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Hacerla tan complicada que nadie la usa.</li><li>No hacer copia.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Cree hoy una hoja de cálculo con cinco columnas.</p></div>"
      }
    ]
  },
  "indicadores": {
    "titulo": "Indicadores básicos de la finca",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Unos pocos números muestran si la finca mejora: litros por vaca al día, kilos por hectárea, costo por litro.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La asociación compara cada trimestre los litros por vaca de cada finca y comparte lo que hacen las que mejoran.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Elija tres indicadores.</li><li>Mídalos cada mes.</li><li>Compárelos con meses anteriores.</li><li>Compártalos en la asociación para aprender.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Medir demasiadas cosas y abandonar.</li><li>No usar los datos para decidir.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escoja hoy sus tres indicadores.</p></div>"
      }
    ]
  },
  "negociar": {
    "titulo": "Negociar un precio justo con el comprador",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Quien conoce sus costos negocia mejor. Saber el precio del mercado y lo que vale su producto le da fuerza.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Con su costo por litro en la mano, Luz pidió un mejor precio por su leche fría y limpia. Y lo consiguió.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Sepa su costo de producción.</li><li>Averigüe precios de otros compradores.</li><li>Muestre la calidad de su producto.</li><li>Negocie en grupo si es posible.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Aceptar el primer precio.</li><li>Negociar sin saber los costos.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Averigüe esta semana qué pagan otros compradores por su producto.</p></div>"
      }
    ]
  },
  "comercial": {
    "titulo": "Costos de transporte y comercialización",
    "tema": "Las cuentas de mi finca",
    "nivel": "Intermedio",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Lo que cuesta llevar el producto al comprador puede comerse la ganancia. Hay que contarlo.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Al sumar el flete, Jairo vio que le convenía vender en la vereda aunque le pagaran un poco menos.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Anote el costo de cada viaje de venta.</li><li>Sume empaques y comisiones.</li><li>Divida por lo vendido.</li><li>Compare compradores incluyendo el transporte.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Comparar solo el precio de venta.</li><li>Olvidar el tiempo del viaje.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Calcule cuánto le costó llevar su última venta al comprador.</p></div>"
      }
    ]
  },
  "impuestos": {
    "titulo": "RUT e impuestos: lo básico para productores",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">El RUT es el registro ante la DIAN. Muchos compradores y programas lo piden. Tenerlo no siempre significa pagar impuestos.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Para vender a una empresa, la asociación necesitó el RUT. Lo sacó gratis en la DIAN.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Averigüe si necesita RUT para sus ventas.</li><li>Sáquelo directamente en la DIAN: es gratis.</li><li>Pregunte allí qué obligaciones tiene según su caso.</li><li>Guarde los soportes de compras y ventas.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Pagar a terceros por un trámite gratuito.</li><li>Ignorar las obligaciones que le apliquen.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Verifique si tiene RUT y si sus datos están actualizados.</p></div>"
      }
    ]
  },
  "soportes": {
    "titulo": "Guarde recibos y facturas",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un recibo demuestra lo que pagó o vendió. Sirven para reclamar, pedir créditos y rendir cuentas.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Cuando un proveedor le cobró dos veces, doña Ana mostró el recibo y le devolvieron la plata.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Pida recibo de cada compra importante.</li><li>Entregue recibo de sus ventas.</li><li>Guárdelos por mes en un sobre.</li><li>Tómeles foto.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Botar los recibos.</li><li>Comprar sin recibo.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Prepare hoy un sobre por mes para sus recibos.</p></div>"
      }
    ]
  },
  "planfinca": {
    "titulo": "Plan financiero de la finca a un año",
    "tema": "Las cuentas de mi finca",
    "nivel": "Avanzado",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Un plan anual junta lo que espera producir, gastar, invertir y ahorrar. Es la brújula de la finca.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>La familia Ruiz hizo su plan del año: cuánta leche, cuánto maíz, qué mejora hacer y cuánto guardar.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Estime la producción del año.</li><li>Estime los costos.</li><li>Defina una inversión prioritaria.</li><li>Defina cuánto ahorrar.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Planear sin datos.</li><li>No revisar el plan.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba la meta de producción de su finca para el próximo año.</p></div>"
      }
    ]
  },
  "repaso3": {
    "titulo": "Repaso del mes 3: las cuentas de su finca",
    "tema": "Las cuentas de mi finca",
    "nivel": "Principiante",
    "lectura": "lectura de 4 minutos",
    "imagen": "2965",
    "bloques": [
      {
        "tipo": "texto",
        "html": "<p class=\"ba-lead\">Este mes aprendió a medir su finca. Hoy junta sus números principales.</p><div class=\"ba-ej\"><span>Así pasa en el campo</span><p>Don Jairo resumió: costo por litro, ganancia de la cosecha, punto de equilibrio y su plan del año.</p></div><h3>Qué hacer</h3><ol class=\"olist\"><li>Escriba su costo por litro o por kilo.</li><li>Escriba la ganancia de su última cosecha.</li><li>Escriba su punto de equilibrio.</li><li>Revise su plan del año.</li></ol><div class=\"ba-err\"><b>Errores que se deben evitar</b><ul class=\"list\"><li>Volver a llevar todo de memoria.</li><li>No compartir lo aprendido.</li></ul></div><div class=\"ba-paso\"><span>Su pequeño paso</span><p>Escriba hoy los cuatro números principales de su finca.</p></div>"
      },
      {
        "tipo": "quiz",
        "preguntas": [
          {
            "pregunta": "¿Qué muestra el costo por litro?",
            "opciones": [
              "Cuánto le cuesta producir cada litro",
              "El precio de la leche en el pueblo",
              "Cuántas vacas tiene"
            ],
            "correcta": 0,
            "explica": "Es la base para negociar y decidir."
          }
        ]
      }
    ]
  }
};
