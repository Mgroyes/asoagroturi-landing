import { Mes } from '../modelos';

/** Índice de la escuela: 6 meses de 30 lecciones. */
export const MESES: Mes[] = [
  {
    "id": "m1",
    "n": 1,
    "nombre": "Mi plata en orden",
    "desc": "Ingresos, gastos, presupuesto y metas de la familia.",
    "lecciones": [
      {
        "slug": "porton",
        "titulo": "Cómo organizar la plata de la casa y hacer un presupuesto",
        "busca": "como organizar la plata de la casa y hacer un presupuesto mi plata y mi familia toda finca empieza en el porton, y toda decision de plata empieza en saber cuanto entra y cuanto sale."
      },
      {
        "slug": "ingresos",
        "titulo": "Anote todo lo que entra a la casa",
        "busca": "anote todo lo que entra a la casa mi plata y mi familia muchas familias calculan sus ingresos «a ojo». anotarlos durante un mes muestra la realidad y evita sorpresas."
      },
      {
        "slug": "fijosvar",
        "titulo": "Gastos fijos y gastos variables",
        "busca": "gastos fijos y gastos variables mi plata y mi familia los gastos fijos se repiten cada mes: servicios, cuotas, colegio. los variables cambian: salidas, regalos, arreglos."
      },
      {
        "slug": "cocina",
        "titulo": "Cómo reducir los gastos hormiga y gastar bien",
        "busca": "como reducir los gastos hormiga y gastar bien mi plata y mi familia en la cocina se ve si la plata rinde. gastar bien no es dejar de vivir: es gastar en lo que de verdad importa."
      },
      {
        "slug": "impulso",
        "titulo": "Cómo evitar las compras por impulso",
        "busca": "como evitar las compras por impulso mi plata y mi familia las compras por impulso son las que se hacen sin pensar: porque estaba en promocion, porque el vendedor insistio o porque habia plata en el bolsillo."
      },
      {
        "slug": "variable",
        "titulo": "Cómo organizar la plata cuando los ingresos cambian cada mes",
        "busca": "como organizar la plata cuando los ingresos cambian cada mes mi plata y mi familia en el campo hay meses de vacas gordas y meses de vacas flacas. el truco es no vivir al ritmo de la venta, sino de un promedio."
      },
      {
        "slug": "separar",
        "titulo": "Separe la plata de la casa y la de la finca",
        "busca": "separe la plata de la casa y la de la finca mi plata y mi familia cuando todo sale del mismo bolsillo, no se sabe si la finca da plata o si la casa la esta manteniendo."
      },
      {
        "slug": "reparto",
        "titulo": "Cómo repartir la plata después de vender la cosecha o el ganado",
        "busca": "como repartir la plata despues de vender la cosecha o el ganado mi plata y mi familia el dia de la venta es el dia mas peligroso para la plata: todo parece alcanzar. repartirla apenas llega evita que se escurra."
      },
      {
        "slug": "mercado",
        "titulo": "El mercado del mes: comprar mejor",
        "busca": "el mercado del mes: comprar mejor mi plata y mi familia la comida es uno de los gastos mas grandes de la casa. comprar con plan puede ahorrar bastante cada mes."
      },
      {
        "slug": "servicios",
        "titulo": "Baje la factura de luz y agua",
        "busca": "baje la factura de luz y agua mi plata y mi familia los servicios son gastos fijos, pero se pueden reducir con habitos sencillos."
      },
      {
        "slug": "metas",
        "titulo": "Metas de la familia: soñar con números",
        "busca": "metas de la familia: sonar con numeros mi plata y mi familia una meta es un sueno con numero y fecha: «arreglar el techo, $800.000, en diciembre»."
      },
      {
        "slug": "hijos",
        "titulo": "Cómo enseñar a los hijos a cuidar el dinero",
        "busca": "como ensenar a los hijos a cuidar el dinero mi plata y mi familia los ninos aprenden mas de lo que ven que de lo que se les dice. si ven que en la casa se planea, aprenden a planear."
      },
      {
        "slug": "equipo",
        "titulo": "Cómo organizar las finanzas familiares en equipo",
        "busca": "como organizar las finanzas familiares en equipo mujeres, jovenes y familias cuando todos saben cuanto entra y en que se va, es mas facil ponerse de acuerdo y menos probable pelear por plata."
      },
      {
        "slug": "pareja",
        "titulo": "Hablar de plata en pareja sin pelear",
        "busca": "hablar de plata en pareja sin pelear mi plata y mi familia muchas peleas en la casa son por plata. hablar con calma y con numeros ayuda a ponerse de acuerdo."
      },
      {
        "slug": "temporadas",
        "titulo": "Gastos de temporada: colegio, diciembre y fiestas",
        "busca": "gastos de temporada: colegio, diciembre y fiestas mi plata y mi familia los utiles en enero, las fiestas y diciembre no son sorpresa: llegan cada ano. si se ahorran por partes, no hay que endeudarse."
      },
      {
        "slug": "fiestas",
        "titulo": "Celebrar sin endeudarse",
        "busca": "celebrar sin endeudarse mi plata y mi familia celebrar es importante, pero una fiesta no deberia costar meses de deudas."
      },
      {
        "slug": "salud",
        "titulo": "Salud y plata: prevenir sale más barato",
        "busca": "salud y plata: prevenir sale mas barato mi plata y mi familia una enfermedad puede acabar con los ahorros. tener la afiliacion al dia y prevenir reduce ese riesgo."
      },
      {
        "slug": "transporte",
        "titulo": "¿Cuánto le cuesta ir al pueblo?",
        "busca": "¿cuanto le cuesta ir al pueblo? mi plata y mi familia cada viaje al pueblo cuesta pasaje o combustible, y a veces se gasta de mas estando alla."
      },
      {
        "slug": "datos",
        "titulo": "El celular y los datos: gastar con inteligencia",
        "busca": "el celular y los datos: gastar con inteligencia mi plata y mi familia el celular es una herramienta de trabajo, pero las recargas pequenas y seguidas salen caras."
      },
      {
        "slug": "celular",
        "titulo": "Cómo llevar las cuentas de la finca desde el celular",
        "busca": "como llevar las cuentas de la finca desde el celular tecnologia sencilla no hace falta un computador ni un programa caro. con el celular se pueden anotar gastos, ventas y produccion, y sumar al final del mes."
      },
      {
        "slug": "libretacasa",
        "titulo": "La libreta de la casa: el repaso semanal",
        "busca": "la libreta de la casa: el repaso semanal mi plata y mi familia anotar sirve si se revisa. un repaso semanal corto evita llegar a fin de mes sin saber que paso."
      },
      {
        "slug": "cierremes",
        "titulo": "Cierre del mes: plan contra realidad",
        "busca": "cierre del mes: plan contra realidad mi plata y mi familia al final del mes se ve si el presupuesto funciono. las diferencias ensenan donde ajustar."
      },
      {
        "slug": "prioridades",
        "titulo": "Cuando la plata no alcanza: qué pagar primero",
        "busca": "cuando la plata no alcanza: que pagar primero mi plata y mi familia en los meses flacos no alcanza para todo. tener un orden de prioridades evita decisiones de afan."
      },
      {
        "slug": "extras",
        "titulo": "Ingresos extra con lo que sabe hacer",
        "busca": "ingresos extra con lo que sabe hacer mi plata y mi familia tener mas de una fuente de ingreso protege a la familia cuando la principal falla."
      },
      {
        "slug": "ayudas",
        "titulo": "Subsidios y ayudas: úselos con plan",
        "busca": "subsidios y ayudas: uselos con plan mi plata y mi familia los subsidios y transferencias son un apoyo, no un premio para gastar de una. planearlos multiplica su efecto."
      },
      {
        "slug": "documentos",
        "titulo": "Papeles al día: cédula, RUT y documentos de la finca",
        "busca": "papeles al dia: cedula, rut y documentos de la finca mi plata y mi familia muchas oportunidades se pierden porque falta un papel. tenerlos ordenados ahorra tiempo y plata."
      },
      {
        "slug": "despensa",
        "titulo": "La despensa del verano",
        "busca": "la despensa del verano mi plata y mi familia en verano la plata entra menos. una despensa planeada evita endeudarse por comida."
      },
      {
        "slug": "estres",
        "titulo": "Plata y bienestar: cuando la plata quita el sueño",
        "busca": "plata y bienestar: cuando la plata quita el sueno mi plata y mi familia las preocupaciones de plata afectan el sueno, el genio y la salud. ordenar las cuentas y hablar ayuda a recuperar la calma."
      },
      {
        "slug": "anual",
        "titulo": "Su presupuesto del año por temporadas",
        "busca": "su presupuesto del ano por temporadas mi plata y mi familia en el campo el ano tiene temporadas. un presupuesto anual muestra cuando guardar y cuando se va a necesitar."
      },
      {
        "slug": "repaso1",
        "titulo": "Repaso del mes 1: su plan financiero familiar",
        "busca": "repaso del mes 1: su plan financiero familiar mi plata y mi familia este mes aprendio a anotar, separar, repartir y planear. hoy lo junta en un plan sencillo."
      }
    ]
  },
  {
    "id": "m2",
    "n": 2,
    "nombre": "Ahorro, crédito y bancos",
    "desc": "Ahorrar, entender el crédito, salir de deudas y cuidarse de estafas.",
    "lecciones": [
      {
        "slug": "casa",
        "titulo": "Cómo empezar a ahorrar y armar su fondo de emergencia",
        "busca": "como empezar a ahorrar y armar su fondo de emergencia ahorro e inversion para el campo una casa firme no se cae con el primer aguacero. con la plata pasa igual: el ahorro es lo que nos sostiene cuando llega un imprevisto."
      },
      {
        "slug": "cuenta",
        "titulo": "Abrir una cuenta de ahorros: qué preguntar",
        "busca": "abrir una cuenta de ahorros: que preguntar ahorro e inversion para el campo una cuenta de ahorros guarda la plata con seguridad, pero no todas cobran lo mismo."
      },
      {
        "slug": "automatico",
        "titulo": "Ahorro automático: que el ahorro llegue solo",
        "busca": "ahorro automatico: que el ahorro llegue solo ahorro e inversion para el campo si se ahorra lo que sobra, casi nunca sobra. el ahorro automatico se separa primero."
      },
      {
        "slug": "pocoingreso",
        "titulo": "Ahorrar cuando los ingresos son bajos",
        "busca": "ahorrar cuando los ingresos son bajos ahorro e inversion para el campo con ingresos bajos, ahorrar parece imposible. pero el habito de guardar aunque sea poco cambia la forma de manejar la plata."
      },
      {
        "slug": "buenatemp",
        "titulo": "Ahorrar en la buena temporada",
        "busca": "ahorrar en la buena temporada ahorro e inversion para el campo la buena temporada tienta a gastar. es justo el momento de guardar para cuando no haya."
      },
      {
        "slug": "natillera",
        "titulo": "Natilleras y fondos comunitarios: ventajas y riesgos",
        "busca": "natilleras y fondos comunitarios: ventajas y riesgos ahorro e inversion para el campo las natilleras y los fondos de ahorro comunitario ayudan a ahorrar en grupo, pero sin reglas pueden terminar en perdidas."
      },
      {
        "slug": "trampas",
        "titulo": "Cómo reconocer una inversión que puede hacerle perder la plata",
        "busca": "como reconocer una inversion que puede hacerle perder la plata ahorro e inversion para el campo cuando alguien promete ganar mucho, rapido y sin riesgo, casi siempre hay trampa. las piramides pagan a los primeros con la plata de los que llegan despues, hasta que se caen."
      },
      {
        "slug": "techo",
        "titulo": "Seguros: un techo para los imprevistos",
        "busca": "seguros: un techo para los imprevistos ahorro e inversion para el campo el techo no evita la lluvia, pero evita que la casa se moje. un seguro no evita el problema, pero evita que el problema acabe con la plata de la familia."
      },
      {
        "slug": "seguroagro",
        "titulo": "Seguro agropecuario: proteger la cosecha y los animales",
        "busca": "seguro agropecuario: proteger la cosecha y los animales ahorro e inversion para el campo el seguro agropecuario protege contra perdidas por clima y otros riesgos. en colombia existe el incentivo al seguro agropecuario, que puede cubrir buena parte de la prima para pequenos productores."
      },
      {
        "slug": "granero",
        "titulo": "Qué es un crédito y cuándo conviene pedirlo",
        "busca": "que es un credito y cuando conviene pedirlo creditos, deudas y bancos en el granero se guarda lo que se va a sembrar. un buen credito es semilla; uno malo se come la cosecha."
      },
      {
        "slug": "intereses",
        "titulo": "Cómo entender los intereses y comparar dos créditos",
        "busca": "como entender los intereses y comparar dos creditos creditos, deudas y bancos el interes es lo que se paga por usar plata ajena. entre mas alta la tasa y mas largo el plazo, mas se paga en total."
      },
      {
        "slug": "tasas",
        "titulo": "Tasa mensual y tasa anual: no las confunda",
        "busca": "tasa mensual y tasa anual: no las confunda creditos, deudas y bancos los creditos expresan la tasa de distintas formas. confundirlas lleva a pensar que un prestamo es barato cuando no lo es."
      },
      {
        "slug": "ocultos",
        "titulo": "Costos ocultos de un crédito",
        "busca": "costos ocultos de un credito creditos, deudas y bancos la tasa no es lo unico que se paga. seguros, estudios de credito y comisiones suben el costo total."
      },
      {
        "slug": "minimo",
        "titulo": "Qué pasa cuando solo paga la cuota mínima de la tarjeta",
        "busca": "que pasa cuando solo paga la cuota minima de la tarjeta creditos, deudas y bancos la tarjeta de credito es util si se usa bien, pero el pago minimo es una trampa comoda: casi todo se va en intereses."
      },
      {
        "slug": "tarjeta",
        "titulo": "La tarjeta de crédito bien usada",
        "busca": "la tarjeta de credito bien usada creditos, deudas y bancos la tarjeta puede ser util: compras seguras, emergencias, historial. el problema es usarla para vivir por encima de lo que se gana."
      },
      {
        "slug": "fiador",
        "titulo": "Qué debe saber antes de ser fiador o codeudor",
        "busca": "que debe saber antes de ser fiador o codeudor creditos, deudas y bancos ser fiador no es un favor pequeno: si la otra persona no paga, la deuda pasa a ser suya y puede afectar su historial."
      },
      {
        "slug": "nopago",
        "titulo": "Qué hacer cuando no puede pagar una cuota",
        "busca": "que hacer cuando no puede pagar una cuota creditos, deudas y bancos una sequia o una enfermedad pueden dejar sin plata para la cuota. lo peor es no decir nada: los intereses de mora y los reportes crecen."
      },
      {
        "slug": "gotagota",
        "titulo": "Cómo evitar los préstamos informales abusivos y las estafas",
        "busca": "como evitar los prestamos informales abusivos y las estafas creditos, deudas y bancos los prestamos informales llegan rapido, sin papeles, pero cobran intereses altisimos y pueden poner en riesgo a la familia. por internet, ademas, abundan las estafas."
      },
      {
        "slug": "noventa",
        "titulo": "Plan para salir de deudas en 90 días",
        "busca": "plan para salir de deudas en 90 dias creditos, deudas y bancos salir de deudas necesita un plan con metas cortas. noventa dias bastan para ver avances reales."
      },
      {
        "slug": "historial",
        "titulo": "Su historial de crédito: la hoja de vida financiera",
        "busca": "su historial de credito: la hoja de vida financiera creditos, deudas y bancos las entidades consultan su comportamiento de pago antes de prestarle. un buen historial consigue mejores condiciones."
      },
      {
        "slug": "solicitud",
        "titulo": "Crédito para producir: prepare la solicitud",
        "busca": "credito para producir: prepare la solicitud creditos, deudas y bancos las entidades quieren saber para que es la plata y como se va a pagar. ir preparado ayuda."
      },
      {
        "slug": "garantias",
        "titulo": "Garantías: qué se arriesga al pedir prestado",
        "busca": "garantias: que se arriesga al pedir prestado creditos, deudas y bancos una garantia es lo que respalda el prestamo si no se paga. puede ser la tierra, un bien o una persona."
      },
      {
        "slug": "cooperativa",
        "titulo": "Microcrédito y cooperativas",
        "busca": "microcredito y cooperativas creditos, deudas y bancos las cooperativas y entidades de microcredito prestan montos pequenos con requisitos mas sencillos que un banco grande."
      },
      {
        "slug": "pagos",
        "titulo": "Pagos digitales sin riesgo",
        "busca": "pagos digitales sin riesgo tecnologia sencilla pagar y cobrar con el celular ahorra viajes, pero hay que hacerlo con cuidado."
      },
      {
        "slug": "cerca",
        "titulo": "Cómo proteger sus cuentas y evitar estafas",
        "busca": "como proteger sus cuentas y evitar estafas tecnologia sencilla asi como la cerca protege el potrero, unos habitos sencillos protegen su plata de los ladrones de ahora, que no saltan cercas sino que llaman o escriben."
      },
      {
        "slug": "whatsapp",
        "titulo": "Estafas por WhatsApp y redes sociales",
        "busca": "estafas por whatsapp y redes sociales tecnologia sencilla las estafas por mensajes son cada vez mas comunes: «mama, cambie de numero», «gano un premio», ofertas imposibles."
      },
      {
        "slug": "cultivo",
        "titulo": "Cómo invertir sin arriesgar la plata de la casa",
        "busca": "como invertir sin arriesgar la plata de la casa ahorro e inversion para el campo la semilla guardada no da cosecha. la plata ahorrada tampoco crece si no se siembra bien."
      },
      {
        "slug": "cdt",
        "titulo": "CDT y opciones de bajo riesgo",
        "busca": "cdt y opciones de bajo riesgo ahorro e inversion para el campo un cdt es un deposito a termino: usted deja la plata un tiempo fijo y la entidad le paga un interes pactado."
      },
      {
        "slug": "vejez",
        "titulo": "Ahorrar para la vejez en el campo",
        "busca": "ahorrar para la vejez en el campo ahorro e inversion para el campo muchos campesinos no cotizan pension. existen alternativas como beps, un ahorro voluntario de colpensiones para personas con ingresos bajos, en el que el estado suma un subsidio al cumplir la edad de retiro."
      },
      {
        "slug": "repaso2",
        "titulo": "Repaso del mes 2: su plan de ahorro y deudas",
        "busca": "repaso del mes 2: su plan de ahorro y deudas ahorro e inversion para el campo este mes aprendio a ahorrar, a entender el credito y a protegerse. hoy lo junta en un plan."
      }
    ]
  },
  {
    "id": "m3",
    "n": 3,
    "nombre": "Las cuentas de mi finca",
    "desc": "Costos, ganancias, precios, registros y plan financiero de la finca.",
    "lecciones": [
      {
        "slug": "libreta",
        "titulo": "Cómo llevar las cuentas de la finca en un cuaderno",
        "busca": "como llevar las cuentas de la finca en un cuaderno las cuentas de mi finca bajo el palo de mango, con la libreta en la mano: asi empieza una finca que sabe si gana o pierde."
      },
      {
        "slug": "inventario",
        "titulo": "Inventario de la finca: lo que tiene",
        "busca": "inventario de la finca: lo que tiene las cuentas de mi finca antes de planear hay que saber con que se cuenta. el inventario es la foto de la finca."
      },
      {
        "slug": "fijosfinca",
        "titulo": "Costos fijos y variables de la finca",
        "busca": "costos fijos y variables de la finca las cuentas de mi finca los costos fijos se pagan aunque no se produzca (arriendos, cuotas). los variables suben con la produccion (sal, insumos, jornales por cosecha)."
      },
      {
        "slug": "trabajo",
        "titulo": "El trabajo de la familia también cuesta",
        "busca": "el trabajo de la familia tambien cuesta las cuentas de mi finca muchas fincas parecen dar ganancia porque no se cuenta el trabajo de la familia. ponerle valor muestra la realidad."
      },
      {
        "slug": "hectarea",
        "titulo": "¿Cuánto cuesta sembrar una hectárea?",
        "busca": "¿cuanto cuesta sembrar una hectarea? las cuentas de mi finca saber cuanto cuesta sembrar ayuda a decidir que cultivo conviene y cuanto pedir prestado."
      },
      {
        "slug": "cosecha",
        "titulo": "Cómo saber si una cosecha dejó ganancias",
        "busca": "como saber si una cosecha dejo ganancias las cuentas de mi finca muchas veces la plata de la venta se ve grande, pero cuando se restan la semilla, los jornales y el transporte, queda poco o nada."
      },
      {
        "slug": "alimentacion",
        "titulo": "¿Cuánto cuesta alimentar al ganado?",
        "busca": "¿cuanto cuesta alimentar al ganado? las cuentas de mi finca la alimentacion suele ser el mayor costo de la ganaderia, y en verano se dispara."
      },
      {
        "slug": "insumos",
        "titulo": "Semillas, abonos y jornales en orden",
        "busca": "semillas, abonos y jornales en orden las cuentas de mi finca comprar insumos al ultimo momento sale caro. planearlos permite comparar y comprar en grupo."
      },
      {
        "slug": "equilibrio",
        "titulo": "Cuánto debe vender para cubrir sus gastos",
        "busca": "cuanto debe vender para cubrir sus gastos las cuentas de mi finca hay gastos que se pagan venda o no venda (los fijos) y gastos que suben con cada unidad producida (los variables). con eso se sabe cuanto vender para no perder."
      },
      {
        "slug": "precio",
        "titulo": "Cómo poner el precio de venta de sus productos",
        "busca": "como poner el precio de venta de sus productos las cuentas de mi finca un buen precio cubre los costos, deja ganancia y es aceptado por los compradores. si falta cualquiera de las tres, el negocio cojea."
      },
      {
        "slug": "ventas",
        "titulo": "Registre cada venta de animales y cosechas",
        "busca": "registre cada venta de animales y cosechas las cuentas de mi finca anotar cada venta permite ver que comprador paga mejor y como cambian los precios en el ano."
      },
      {
        "slug": "leche",
        "titulo": "Registro diario de la leche",
        "busca": "registro diario de la leche las cuentas de mi finca saber cuanto da cada vaca ayuda a decidir cuales conservar, cuales vender y como alimentarlas."
      },
      {
        "slug": "hato",
        "titulo": "Registros sanitarios y reproductivos",
        "busca": "registros sanitarios y reproductivos las cuentas de mi finca los registros del hato ayudan a prevenir enfermedades, planear partos y cumplir las buenas practicas."
      },
      {
        "slug": "mantenimiento",
        "titulo": "Planee los gastos de mantenimiento",
        "busca": "planee los gastos de mantenimiento las cuentas de mi finca el mantenimiento evita gastos grandes despues. planearlo reparte el costo en el ano."
      },
      {
        "slug": "sequia",
        "titulo": "Cómo organizar la plata en época de sequía",
        "busca": "como organizar la plata en epoca de sequia las cuentas de mi finca la sequia golpea dos veces: baja la leche y la cosecha, y sube lo que hay que comprar para los animales. prepararse antes hace la diferencia."
      },
      {
        "slug": "comparar",
        "titulo": "Compare la rentabilidad de dos actividades",
        "busca": "compare la rentabilidad de dos actividades las cuentas de mi finca para decidir que producir, compare lo que deja cada actividad por la misma plata y tiempo invertidos."
      },
      {
        "slug": "desgaste",
        "titulo": "Los equipos se gastan: guarde para reponerlos",
        "busca": "los equipos se gastan: guarde para reponerlos las cuentas de mi finca una guadanadora o una bomba no duran para siempre. si cada ano guarda una parte de su valor, podra reponerlas."
      },
      {
        "slug": "flujo",
        "titulo": "Flujo de caja: cuándo entra y cuándo sale",
        "busca": "flujo de caja: cuando entra y cuando sale las cuentas de mi finca una finca puede ser rentable y aun asi quedarse sin plata en ciertos meses. el flujo de caja muestra cuando pasa."
      },
      {
        "slug": "calendario",
        "titulo": "Calendario de compras y ventas del año",
        "busca": "calendario de compras y ventas del ano las cuentas de mi finca los precios cambian en el ano. un calendario ayuda a comprar insumos cuando estan mas baratos y vender cuando pagan mejor."
      },
      {
        "slug": "perdidas",
        "titulo": "Pérdidas: lo que se va sin que se note",
        "busca": "perdidas: lo que se va sin que se note las cuentas de mi finca las perdidas son plata que se produjo y no se vendio. medirlas es el primer paso para reducirlas."
      },
      {
        "slug": "asocuentas",
        "titulo": "Las cuentas de una asociación campesina",
        "busca": "las cuentas de una asociacion campesina las cuentas de mi finca en una asociacion la plata es de todos. llevar cuentas claras genera confianza y abre puertas con aliados."
      },
      {
        "slug": "rendir",
        "titulo": "Rendir cuentas en la asociación",
        "busca": "rendir cuentas en la asociacion las cuentas de mi finca rendir cuentas es contar a todos que entro, que salio y que se logro. no es desconfianza: es transparencia."
      },
      {
        "slug": "hojacalc",
        "titulo": "Una hoja de cálculo para la finca",
        "busca": "una hoja de calculo para la finca tecnologia sencilla una hoja de calculo en el celular o el computador suma, resta y organiza los datos de la finca automaticamente."
      },
      {
        "slug": "indicadores",
        "titulo": "Indicadores básicos de la finca",
        "busca": "indicadores basicos de la finca las cuentas de mi finca unos pocos numeros muestran si la finca mejora: litros por vaca al dia, kilos por hectarea, costo por litro."
      },
      {
        "slug": "negociar",
        "titulo": "Negociar un precio justo con el comprador",
        "busca": "negociar un precio justo con el comprador las cuentas de mi finca quien conoce sus costos negocia mejor. saber el precio del mercado y lo que vale su producto le da fuerza."
      },
      {
        "slug": "comercial",
        "titulo": "Costos de transporte y comercialización",
        "busca": "costos de transporte y comercializacion las cuentas de mi finca lo que cuesta llevar el producto al comprador puede comerse la ganancia. hay que contarlo."
      },
      {
        "slug": "impuestos",
        "titulo": "RUT e impuestos: lo básico para productores",
        "busca": "rut e impuestos: lo basico para productores las cuentas de mi finca el rut es el registro ante la dian. muchos compradores y programas lo piden. tenerlo no siempre significa pagar impuestos."
      },
      {
        "slug": "soportes",
        "titulo": "Guarde recibos y facturas",
        "busca": "guarde recibos y facturas las cuentas de mi finca un recibo demuestra lo que pago o vendio. sirven para reclamar, pedir creditos y rendir cuentas."
      },
      {
        "slug": "planfinca",
        "titulo": "Plan financiero de la finca a un año",
        "busca": "plan financiero de la finca a un ano las cuentas de mi finca un plan anual junta lo que espera producir, gastar, invertir y ahorrar. es la brujula de la finca."
      },
      {
        "slug": "repaso3",
        "titulo": "Repaso del mes 3: las cuentas de su finca",
        "busca": "repaso del mes 3: las cuentas de su finca las cuentas de mi finca este mes aprendio a medir su finca. hoy junta sus numeros principales."
      }
    ]
  },
  {
    "id": "m4",
    "n": 4,
    "nombre": "Una finca que rinde",
    "desc": "Agua, suelo, pasturas, animales y mejoras por etapas.",
    "lecciones": [
      {
        "slug": "prioridad",
        "titulo": "Qué mejorar primero en la finca cuando hay poca plata",
        "busca": "que mejorar primero en la finca cuando hay poca plata mejorar y tecnificar mi finca la finca siempre pide algo: agua, cercas, pasto, corral. con poca plata, la clave es empezar por lo que mas limita la produccion y cuesta menos."
      },
      {
        "slug": "diagnostico",
        "titulo": "Diagnóstico de su finca en un recorrido",
        "busca": "diagnostico de su finca en un recorrido mejorar y tecnificar mi finca un recorrido ordenado muestra que funciona y que falla. es el punto de partida de cualquier mejora."
      },
      {
        "slug": "etapas",
        "titulo": "Plan de inversión por etapas",
        "busca": "plan de inversion por etapas mejorar y tecnificar mi finca tecnificar no se hace de una vez. un plan por etapas permite avanzar con la plata que hay."
      },
      {
        "slug": "fuentes",
        "titulo": "Inventario de agua de la finca",
        "busca": "inventario de agua de la finca mejorar y tecnificar mi finca antes de invertir en riego hay que saber cuanta agua hay, en que epoca y de que calidad."
      },
      {
        "slug": "jaguey",
        "titulo": "Cómo mejorar el agua y la comida para el verano",
        "busca": "como mejorar el agua y la comida para el verano mejorar y tecnificar mi finca en la elvira el jaguey marca el ritmo del ano. prepararse para el verano empieza cuando todavia llueve."
      },
      {
        "slug": "lluvia",
        "titulo": "Cosechar agua lluvia",
        "busca": "cosechar agua lluvia mejorar y tecnificar mi finca el agua de los techos se puede recoger con canales y guardarla en tanques para usar en verano."
      },
      {
        "slug": "riego",
        "titulo": "Elegir un sistema de riego",
        "busca": "elegir un sistema de riego mejorar y tecnificar mi finca no hay un riego mejor para todos. depende del agua disponible, del cultivo, del terreno y del presupuesto."
      },
      {
        "slug": "motobomba",
        "titulo": "¿Comprar una motobomba?",
        "busca": "¿comprar una motobomba? mejorar y tecnificar mi finca una motobomba ayuda, pero cuesta comprarla, mantenerla y alimentarla de combustible o energia."
      },
      {
        "slug": "maquina",
        "titulo": "Cuándo conviene comprar maquinaria y cuándo alquilarla",
        "busca": "cuando conviene comprar maquinaria y cuando alquilarla mejorar y tecnificar mi finca comprar una maquina da independencia, pero tambien trae mantenimiento y desgaste. si se usa poco, alquilarla o compartirla puede ser mejor."
      },
      {
        "slug": "suelo",
        "titulo": "Analice el suelo antes de abonar",
        "busca": "analice el suelo antes de abonar mejorar y tecnificar mi finca abonar sin saber que le falta al suelo es como tomar remedios sin diagnostico."
      },
      {
        "slug": "compost",
        "titulo": "Abono orgánico y compostaje",
        "busca": "abono organico y compostaje mejorar y tecnificar mi finca el estiercol, las hojas y los residuos de cocina se pueden convertir en abono que mejora el suelo y ahorra plata."
      },
      {
        "slug": "coberturas",
        "titulo": "Conservar el suelo: coberturas y curvas",
        "busca": "conservar el suelo: coberturas y curvas mejorar y tecnificar mi finca el suelo desnudo se seca y se lava con la lluvia. cubrirlo y sembrar en curvas lo protege."
      },
      {
        "slug": "pasturas",
        "titulo": "Mejorar las pasturas",
        "busca": "mejorar las pasturas mejorar y tecnificar mi finca el pasto es la comida mas barata del ganado. mejorarlo rinde mas que comprar suplementos."
      },
      {
        "slug": "potreros",
        "titulo": "Cómo organizar los potreros para aprovechar el pasto",
        "busca": "como organizar los potreros para aprovechar el pasto mejorar y tecnificar mi finca un potrero que nunca descansa se agota. el pastoreo rotacional le da tiempo al pasto para volver a crecer."
      },
      {
        "slug": "ensilaje",
        "titulo": "Ensilaje y heno: guardar comida para el verano",
        "busca": "ensilaje y heno: guardar comida para el verano mejorar y tecnificar mi finca el ensilaje (forraje fermentado y guardado sin aire) y el heno (forraje seco) son reservas para cuando no hay pasto."
      },
      {
        "slug": "sales",
        "titulo": "Sal mineralizada y bloques nutricionales",
        "busca": "sal mineralizada y bloques nutricionales mejorar y tecnificar mi finca los minerales son clave para la reproduccion y la produccion. la sal mineralizada adecuada para la zona marca la diferencia."
      },
      {
        "slug": "corral",
        "titulo": "Buenas Prácticas Ganaderas: lo que pide el ICA",
        "busca": "buenas practicas ganaderas: lo que pide el ica mejorar y tecnificar mi finca las buenas practicas ganaderas (bpg) cuidan a los animales, a quien los trabaja, a quien consume la leche y al ambiente."
      },
      {
        "slug": "bienestar",
        "titulo": "Bienestar animal y sombra",
        "busca": "bienestar animal y sombra mejorar y tecnificar mi finca el calor y el maltrato estresan a los animales y bajan la produccion. sombra, agua y buen trato ayudan."
      },
      {
        "slug": "vacunas",
        "titulo": "Plan de vacunación con el veterinario",
        "busca": "plan de vacunacion con el veterinario mejorar y tecnificar mi finca un plan de vacunacion y desparasitacion evita perdidas. algunas vacunas son obligatorias segun el ica."
      },
      {
        "slug": "reproduccion",
        "titulo": "Reproducción: registros y partos",
        "busca": "reproduccion: registros y partos mejorar y tecnificar mi finca una vaca que demora en prenarse cuesta plata. con registros se detectan los problemas a tiempo."
      },
      {
        "slug": "calidad",
        "titulo": "Leche de calidad: ordeño limpio",
        "busca": "leche de calidad: ordeno limpio mejorar y tecnificar mi finca la leche limpia y fria se conserva mas y puede pagarse mejor. el ordeno higienico previene la mastitis."
      },
      {
        "slug": "instalaciones",
        "titulo": "Instalaciones sencillas para el ganado",
        "busca": "instalaciones sencillas para el ganado mejorar y tecnificar mi finca unas instalaciones bien pensadas ahorran tiempo y evitan accidentes."
      },
      {
        "slug": "patio",
        "titulo": "Huerta y animales de patio",
        "busca": "huerta y animales de patio mejorar y tecnificar mi finca la huerta y los animales de patio dan comida diaria y pueden dejar ingresos extra con poca inversion."
      },
      {
        "slug": "bpa",
        "titulo": "Buenas Prácticas Agrícolas en los cultivos",
        "busca": "buenas practicas agricolas en los cultivos mejorar y tecnificar mi finca las buenas practicas agricolas buscan alimentos inocuos, trabajadores protegidos y menor impacto ambiental."
      },
      {
        "slug": "agroquimicos",
        "titulo": "Manejo seguro de agroquímicos",
        "busca": "manejo seguro de agroquimicos mejorar y tecnificar mi finca los venenos mal usados enferman a las personas y contaminan el agua. usarlos bien es cuestion de vida."
      },
      {
        "slug": "solar",
        "titulo": "Energía solar en la finca",
        "busca": "energia solar en la finca mejorar y tecnificar mi finca los paneles solares pueden bombear agua, alimentar cercas electricas o dar luz donde no llega la red. conviene cuando el uso es constante."
      },
      {
        "slug": "equipos",
        "titulo": "Mantenimiento de equipos",
        "busca": "mantenimiento de equipos mejorar y tecnificar mi finca un equipo bien mantenido dura mas y no falla cuando mas se necesita."
      },
      {
        "slug": "reinvertir",
        "titulo": "Cuándo conviene reinvertir las ganancias en la finca",
        "busca": "cuando conviene reinvertir las ganancias en la finca ahorro e inversion para el campo reinvertir es sembrar parte de lo que se gano para ganar mas despues. funciona si primero estan cubiertas la casa, las deudas urgentes y la emergencia."
      },
      {
        "slug": "bosque",
        "titulo": "Árboles que producen: una finca más sostenible",
        "busca": "arboles que producen: una finca mas sostenible mejorar y tecnificar mi finca un arbol en el potrero da sombra, alimento y agua al suelo. la ganaderia sostenible lo convierte en parte de la produccion."
      },
      {
        "slug": "repaso4",
        "titulo": "Repaso del mes 4: su plan de mejora",
        "busca": "repaso del mes 4: su plan de mejora mejorar y tecnificar mi finca este mes recorrio el agua, el suelo, el pasto y los animales. hoy arma su plan de mejora."
      }
    ]
  },
  {
    "id": "m5",
    "n": 5,
    "nombre": "Emprender y vender mejor",
    "desc": "De la idea al negocio: transformar, presentar y vender directo.",
    "lecciones": [
      {
        "slug": "idea",
        "titulo": "Cómo convertir una idea en un pequeño negocio rural",
        "busca": "como convertir una idea en un pequeno negocio rural emprender y vender mejor una buena idea no basta. hay que saber quien va a comprar, a que precio, cuanto cuesta producir y cuanta plata se necesita para empezar."
      },
      {
        "slug": "oportunidades",
        "titulo": "Oportunidades de negocio en su comunidad",
        "busca": "oportunidades de negocio en su comunidad emprender y vender mejor las mejores ideas suelen estar cerca: lo que la gente compra en el pueblo y podria conseguir en la vereda."
      },
      {
        "slug": "cliente",
        "titulo": "Conozca a su cliente",
        "busca": "conozca a su cliente emprender y vender mejor vender es mas facil cuando se sabe a quien y que espera: precio, calidad, cantidad, entrega."
      },
      {
        "slug": "presupuestonegocio",
        "titulo": "Presupuesto para empezar un negocio",
        "busca": "presupuesto para empezar un negocio emprender y vender mejor antes de empezar, sume todo lo que necesita: equipos, primeros insumos, permisos y plata para funcionar mientras llegan las ventas."
      },
      {
        "slug": "queso",
        "titulo": "Vender la leche o transformarla: cómo saber si conviene",
        "busca": "vender la leche o transformarla: como saber si conviene emprender y vender mejor transformar la leche, la yuca o las frutas puede dejar mas plata en la finca. pero hay que contar los insumos, el trabajo, los equipos, el empaque y los requisitos sanitarios."
      },
      {
        "slug": "transformar",
        "titulo": "Transformar yuca, maíz y frutas",
        "busca": "transformar yuca, maiz y frutas emprender y vender mejor transformar productos agrega valor y aprovecha lo que no se vende fresco."
      },
      {
        "slug": "sanitario",
        "titulo": "Requisitos sanitarios: lo básico",
        "busca": "requisitos sanitarios: lo basico emprender y vender mejor vender alimentos exige cuidar la higiene y, segun el producto y el canal, cumplir requisitos sanitarios. informese en el invima y en la secretaria de salud."
      },
      {
        "slug": "empaque",
        "titulo": "Presentación y empaque",
        "busca": "presentacion y empaque emprender y vender mejor la primera impresion cuenta. un empaque limpio, con nombre y fecha, genera confianza."
      },
      {
        "slug": "marca",
        "titulo": "Un nombre y una marca para su producto",
        "busca": "un nombre y una marca para su producto emprender y vender mejor una marca no es solo un logo: es el nombre, la historia y la calidad que la gente reconoce."
      },
      {
        "slug": "preciotransf",
        "titulo": "Precio de un producto transformado",
        "busca": "precio de un producto transformado emprender y vender mejor en un producto transformado hay mas costos que en el fresco. todos deben entrar en el precio."
      },
      {
        "slug": "mercados",
        "titulo": "Vender directo: mercados campesinos",
        "busca": "vender directo: mercados campesinos emprender y vender mejor los mercados campesinos y las ferias permiten vender directo al consumidor y conocer que busca."
      },
      {
        "slug": "redes",
        "titulo": "Cómo vender directo y por redes sociales",
        "busca": "como vender directo y por redes sociales emprender y vender mejor vender directo al consumidor deja mas plata en la finca. el celular ayuda a mostrar los productos y a recibir pedidos."
      },
      {
        "slug": "wabusiness",
        "titulo": "WhatsApp Business para vender",
        "busca": "whatsapp business para vender tecnologia sencilla whatsapp business es gratis y permite mostrar un catalogo, responder rapido y organizar pedidos."
      },
      {
        "slug": "fotos",
        "titulo": "Fotos que venden",
        "busca": "fotos que venden emprender y vender mejor una buena foto vende mas que mil palabras. no necesita una camara cara: basta el celular."
      },
      {
        "slug": "atencion",
        "titulo": "Atender bien al cliente",
        "busca": "atender bien al cliente emprender y vender mejor un cliente bien atendido vuelve y recomienda. uno mal atendido se va y cuenta."
      },
      {
        "slug": "grupo",
        "titulo": "Cómo comprar insumos y vender en grupo",
        "busca": "como comprar insumos y vender en grupo emprender y vender mejor un productor solo compra caro y vende barato. en grupo, la asociacion puede negociar mejores precios y llegar a compradores mas grandes."
      },
      {
        "slug": "asoempresa",
        "titulo": "La asociación como empresa",
        "busca": "la asociacion como empresa emprender y vender mejor una asociacion puede vender volumenes que un productor solo no alcanza, si se organiza como empresa."
      },
      {
        "slug": "compradores",
        "titulo": "Negociar con compradores grandes",
        "busca": "negociar con compradores grandes emprender y vender mejor los compradores grandes pagan por volumen y regularidad, pero exigen calidad, papeles y a veces pagan a plazo."
      },
      {
        "slug": "contratos",
        "titulo": "Acuerdos y contratos de compra",
        "busca": "acuerdos y contratos de compra emprender y vender mejor un acuerdo escrito deja claros precio, cantidad, calidad, entrega y pago. evita malentendidos."
      },
      {
        "slug": "turismo",
        "titulo": "Turismo rural: primeros pasos",
        "busca": "turismo rural: primeros pasos emprender y vender mejor lo cotidiano para la familia puede ser una experiencia para el visitante. el turismo rural diversifica ingresos."
      },
      {
        "slug": "visitantes",
        "titulo": "Recibir visitantes: servicio y seguridad",
        "busca": "recibir visitantes: servicio y seguridad emprender y vender mejor recibir visitantes exige cuidar su seguridad y comodidad. una buena experiencia trae mas visitas."
      },
      {
        "slug": "cuentasnegocio",
        "titulo": "Las cuentas del emprendimiento",
        "busca": "las cuentas del emprendimiento emprender y vender mejor el negocio necesita sus propias cuentas para saber si va bien."
      },
      {
        "slug": "inventarioprod",
        "titulo": "Inventario de productos",
        "busca": "inventario de productos tecnologia sencilla un inventario evita vender lo que no tiene o que se dane lo que sobra."
      },
      {
        "slug": "reinvnegocio",
        "titulo": "Reinvertir las ganancias del negocio",
        "busca": "reinvertir las ganancias del negocio emprender y vender mejor si se gasta toda la ganancia, el negocio no crece. si se reinvierte toda, la familia no ve el beneficio. hay que equilibrar."
      },
      {
        "slug": "rentable",
        "titulo": "¿La nueva actividad será rentable?",
        "busca": "¿la nueva actividad sera rentable? emprender y vender mejor antes de empezar algo nuevo, haga una cuenta sencilla de lo que espera vender, gastar y ganar."
      },
      {
        "slug": "diversificar",
        "titulo": "Diversificar sin descuidar lo principal",
        "busca": "diversificar sin descuidar lo principal emprender y vender mejor tener varias actividades protege de las malas temporadas, pero demasiadas pueden descuidar todas."
      },
      {
        "slug": "ferias",
        "titulo": "Ferias y ruedas de negocio",
        "busca": "ferias y ruedas de negocio emprender y vender mejor las ferias y ruedas de negocio reunen compradores, proveedores y entidades. ir preparado multiplica las oportunidades."
      },
      {
        "slug": "errores",
        "titulo": "Errores comunes del emprendedor rural",
        "busca": "errores comunes del emprendedor rural emprender y vender mejor muchos negocios fallan por errores que se pueden prevenir: no calcular, mezclar plata, fiar sin control."
      },
      {
        "slug": "crecer",
        "titulo": "Crecer por etapas",
        "busca": "crecer por etapas emprender y vender mejor crecer muy rapido puede romper un negocio. es mejor crecer por etapas, con las ventas asegurando cada paso."
      },
      {
        "slug": "repaso5",
        "titulo": "Repaso del mes 5: su plan de negocio en una hoja",
        "busca": "repaso del mes 5: su plan de negocio en una hoja emprender y vender mejor este mes aprendio a convertir ideas en negocios. hoy arma su plan en una sola hoja."
      }
    ]
  },
  {
    "id": "m6",
    "n": 6,
    "nombre": "Crecer juntos y con futuro",
    "desc": "Mujeres, jóvenes, asociación, tecnología y sostenibilidad.",
    "lecciones": [
      {
        "slug": "mujer",
        "titulo": "El papel de la mujer en la economía campesina",
        "busca": "el papel de la mujer en la economia campesina mujeres, jovenes y familias ordenar, cuidar los animales pequenos, transformar la leche, cocinar para los jornaleros, criar: buena parte del trabajo de la finca lo hacen las mujeres, y muchas veces no se cuenta."
      },
      {
        "slug": "autonomia",
        "titulo": "Autonomía económica de las mujeres",
        "busca": "autonomia economica de las mujeres mujeres, jovenes y familias cuando las mujeres tienen ingresos propios y participan en las decisiones, mejora el bienestar de toda la familia."
      },
      {
        "slug": "emprendemujer",
        "titulo": "Emprendimientos de mujeres rurales",
        "busca": "emprendimientos de mujeres rurales mujeres, jovenes y familias muchas mujeres rurales tienen saberes que pueden convertirse en negocios con poca inversion."
      },
      {
        "slug": "jovenes",
        "titulo": "Jóvenes rurales: estudiar, trabajar y emprender sin irse del campo",
        "busca": "jovenes rurales: estudiar, trabajar y emprender sin irse del campo mujeres, jovenes y familias muchos jovenes se van porque no ven futuro en la finca. pero el campo necesita sus ideas: tecnologia, ventas por internet, transformacion, turismo."
      },
      {
        "slug": "habilidad",
        "titulo": "Convertir una habilidad en ingreso",
        "busca": "convertir una habilidad en ingreso mujeres, jovenes y familias las habilidades tambien son capital. ofrecerlas como servicio genera ingresos sin gran inversion."
      },
      {
        "slug": "relevo",
        "titulo": "Cómo preparar el relevo generacional en la finca",
        "busca": "como preparar el relevo generacional en la finca mujeres, jovenes y familias el relevo no se improvisa: se prepara durante anos, ensenando y entregando responsabilidades poco a poco."
      },
      {
        "slug": "adolescentes",
        "titulo": "Adolescentes y su primer dinero",
        "busca": "adolescentes y su primer dinero mujeres, jovenes y familias la adolescencia es buen momento para aprender a manejar plata propia: ganar, ahorrar y decidir."
      },
      {
        "slug": "liderazgo",
        "titulo": "Liderazgo en la asociación",
        "busca": "liderazgo en la asociacion mujeres, jovenes y familias una asociacion fuerte necesita lideres que escuchen, informen y cumplan, y que formen a otros."
      },
      {
        "slug": "reuniones",
        "titulo": "Reuniones que funcionan",
        "busca": "reuniones que funcionan mujeres, jovenes y familias las reuniones largas y sin resultados cansan. con agenda y acta, se avanza."
      },
      {
        "slug": "decisiones",
        "titulo": "Tomar decisiones en grupo",
        "busca": "tomar decisiones en grupo mujeres, jovenes y familias en una asociacion las decisiones son de todos. un metodo claro evita conflictos."
      },
      {
        "slug": "conflictos",
        "titulo": "Resolver conflictos",
        "busca": "resolver conflictos mujeres, jovenes y familias los conflictos son normales. lo importante es resolverlos antes de que crezcan."
      },
      {
        "slug": "alianzas",
        "titulo": "Alianzas con entidades",
        "busca": "alianzas con entidades mujeres, jovenes y familias las alianzas traen formacion, recursos y mercados. una asociacion organizada es un aliado atractivo."
      },
      {
        "slug": "proyecto",
        "titulo": "Formular un proyecto sencillo",
        "busca": "formular un proyecto sencillo mujeres, jovenes y familias para conseguir apoyo hay que presentar un proyecto claro: que problema resuelve, como y cuanto cuesta."
      },
      {
        "slug": "convocatorias",
        "titulo": "Convocatorias: cómo prepararse",
        "busca": "convocatorias: como prepararse mujeres, jovenes y familias muchas convocatorias se pierden por falta de un documento o por llegar tarde."
      },
      {
        "slug": "clima",
        "titulo": "Cómo usar aplicaciones del clima para planear",
        "busca": "como usar aplicaciones del clima para planear tecnologia sencilla las aplicaciones del clima y los boletines oficiales dan pistas sobre lluvias y temporadas secas. no son perfectos, pero ayudan a planear."
      },
      {
        "slug": "ia",
        "titulo": "Cómo usar la inteligencia artificial para tareas sencillas del negocio",
        "busca": "como usar la inteligencia artificial para tareas sencillas del negocio tecnologia sencilla las herramientas de inteligencia artificial pueden ayudar a redactar un mensaje para clientes, ordenar una lista de gastos o explicar un termino. son ayudantes, no reemplazan su criterio."
      },
      {
        "slug": "sinlujos",
        "titulo": "Cómo introducir tecnología sin hacer gastos innecesarios",
        "busca": "como introducir tecnologia sin hacer gastos innecesarios tecnologia sencilla hay mucha tecnologia disponible, pero no toda sirve para cada finca. antes de comprar, preguntese que problema resuelve."
      },
      {
        "slug": "pedidos",
        "titulo": "Organizar pedidos y clientes en el celular",
        "busca": "organizar pedidos y clientes en el celular tecnologia sencilla con muchos clientes, la memoria falla. una lista en el celular organiza pedidos, entregas y pagos."
      },
      {
        "slug": "internet",
        "titulo": "Aprovechar internet en el campo",
        "busca": "aprovechar internet en el campo tecnologia sencilla internet abre cursos gratuitos, mercados y tramites en linea. usarlo bien ahorra tiempo y plata."
      },
      {
        "slug": "climafinca",
        "titulo": "Cambio climático: adaptar la finca",
        "busca": "cambio climatico: adaptar la finca mejorar y tecnificar mi finca el clima esta cambiando: sequias mas largas y lluvias mas fuertes. adaptarse es cuestion de supervivencia productiva."
      },
      {
        "slug": "aguatodos",
        "titulo": "Cuidar el agua de todos",
        "busca": "cuidar el agua de todos mejorar y tecnificar mi finca el agua que se cuida en una finca beneficia a todas. protegerla es un trabajo colectivo."
      },
      {
        "slug": "biodiversidad",
        "titulo": "Abejas, aves y árboles: aliados de la finca",
        "busca": "abejas, aves y arboles: aliados de la finca mejorar y tecnificar mi finca las abejas polinizan, las aves controlan plagas y los arboles dan sombra y agua. cuidarlos mejora la produccion."
      },
      {
        "slug": "residuos",
        "titulo": "Residuos y reciclaje en la finca",
        "busca": "residuos y reciclaje en la finca mejorar y tecnificar mi finca los residuos mal manejados contaminan el agua y el suelo. separarlos permite reutilizar y vender algunos."
      },
      {
        "slug": "circular",
        "titulo": "Economía circular: que nada se pierda",
        "busca": "economia circular: que nada se pierda mejorar y tecnificar mi finca en una finca circular, el estiercol abona, los residuos alimentan animales y nada se desperdicia."
      },
      {
        "slug": "medir",
        "titulo": "Medir la sostenibilidad de su finca",
        "busca": "medir la sostenibilidad de su finca mejorar y tecnificar mi finca una finca sostenible deja ganancia, produce bien, cuida la naturaleza, es justa con su gente y esta organizada. medirlo ayuda a mejorar."
      },
      {
        "slug": "proyectovida",
        "titulo": "Su proyecto de vida en el territorio",
        "busca": "su proyecto de vida en el territorio mujeres, jovenes y familias un proyecto de vida da rumbo. pensarlo en el territorio ayuda a ver oportunidades sin irse."
      },
      {
        "slug": "tresanos",
        "titulo": "Plan de crecimiento a tres años",
        "busca": "plan de crecimiento a tres anos mujeres, jovenes y familias un plan a tres anos une todo lo aprendido: metas de produccion, inversiones por etapas y metas familiares."
      },
      {
        "slug": "responsabilidades",
        "titulo": "Repartir responsabilidades en la familia",
        "busca": "repartir responsabilidades en la familia mujeres, jovenes y familias cuando cada uno sabe que le toca, el trabajo rinde mas y hay menos conflictos."
      },
      {
        "slug": "logros",
        "titulo": "Celebrar logros y aprender de los errores",
        "busca": "celebrar logros y aprender de los errores mujeres, jovenes y familias reconocer los avances motiva. revisar los errores sin culpas ensena."
      },
      {
        "slug": "repaso6",
        "titulo": "Gran repaso: su finca después de seis meses",
        "busca": "gran repaso: su finca despues de seis meses mujeres, jovenes y familias seis meses de lecciones diarias. hoy compara como estaba su finca al empezar y como esta ahora."
      }
    ]
  }
];
