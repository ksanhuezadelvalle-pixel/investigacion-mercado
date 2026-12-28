// Contenido del curso. {100} se convierte en un monto en la moneda elegida.
// Tarjetas: i idea · mito verdadero/falso · sort clasificar · q pregunta · calc calculadora · w escribir. La misión (m) siempre va al final.
const MUNDOS = [
{ n:'Tu cabeza y la plata', premio:'gafas', pn:'Lentes para ver claro', libros:'La psicología del dinero · Hábitos atómicos · Los secretos de la mente millonaria', l:[
 { n:'No eres malo para la plata', c:[
  {t:'i',h:'Manejar plata es más conducta que matemática',p:'<p>Ronald Read fue mecánico y conserje en Vermont. Al morir, en 2014, dejó cerca de <b>8 millones de dólares</b>.</p><p>No heredó ni ganó la lotería. Gastó menos de lo que ganaba, compró acciones de empresas sólidas y esperó décadas.</p>'},
  {t:'i',h:'¿Y los que saben mucho?',p:'<p>Morgan Housel abre <i>La psicología del dinero</i> con ese conserje y, al lado, un ejecutivo con estudios de élite que se endeudó hasta quebrar.</p><p>La diferencia fue el comportamiento. Buena noticia: el comportamiento se <b>diseña</b>.</p>'},
  {t:'mito',h:'¿Verdadero o falso?',it:[['Para ordenar mis finanzas tengo que ser bueno en matemática.',0,'Con sumar, restar y una calculadora te alcanza. Este curso trae las calculadoras.'],['Dos personas con el mismo sueldo pueden terminar muy distinto.',1,'Sí. Importa cuánto queda y qué haces con eso, no solo cuánto entra.'],['Si nadie me enseñó, ya es tarde.',0,'Hoy es el momento más temprano que te queda. Sirve.']]},
  {t:'q',q:'¿Qué hizo rico al conserje?',o:['Acertó una inversión secreta','Constancia durante muchísimo tiempo','Un sueldo altísimo'],r:1,w:'Aburrido, repetido y largo. Esa es casi toda la receta.'}],
  m:['Abre la app de tu banco y mira tu saldo. Solo mirar. No arregles nada.',1]},
 { n:'Sistema gana a fuerza de voluntad', c:[
  {t:'i',h:'Tu cerebro funciona con interés, no con importancia',p:'<p>Con TDAH, lo urgente y lo entretenido arrancan solos. Lo importante pero aburrido (pagar cuentas, revisar la tarjeta) se queda en “después”.</p><p>No es flojera. Por eso el plan de este curso <b>no depende de acordarte</b>.</p>'},
  {t:'i',h:'El “impuesto TDAH”',p:'<p>Así le dicen a la plata que se va por olvidos: multas, intereses por atraso, suscripciones que no usas, comida que se vence, cosas que compras dos veces.</p><p>En un estudio de 2019, adultos con TDAH reportaron más compras impulsivas, más deudas y menos cuentas de ahorro que el grupo de comparación. No estás solo en esto.</p>'},
  {t:'sort',h:'¿Fuerza de voluntad o sistema?',cats:['Voluntad','Sistema'],it:[['“Este mes sí me voy a acordar de pagar”',0,'Depende de tu memoria.'],['Pago automático de la luz',1,'Pasa aunque estés distraído.'],['Borrar la tarjeta guardada en la tienda online',1,'Agrega fricción justo donde te ayuda.'],['“Voy a gastar menos y ya”',0,'Sin un mecanismo, dura hasta el martes.'],['Alarma el día de pago con el nombre de la tarea',1,'El recordatorio vive fuera de tu cabeza.']]},
  {t:'q',q:'James Clear propone hacer fácil lo bueno y difícil lo malo. ¿Cuál es el mejor ejemplo?',o:['Prometer que no abrirás la app de compras','Sentirte culpable cada vez que gastas','Sacar la app de compras del celular'],r:2,w:'Cambiar el entorno funciona aunque ese día tengas cero pilas.'}],
  m:['Desinstala o saca de la pantalla principal UNA app donde compras por impulso.',2]},
 { n:'Las frases que heredaste', c:[
  {t:'i',h:'Tienes un guion de dinero y no lo escribiste tú',p:'<p>“La plata no crece en los árboles”. “Los ricos son mala gente”. “El dinero es para gastarlo”.</p><p>T. Harv Eker dice que esas frases de la infancia funcionan como un <b>termostato</b>: te devuelven siempre a lo conocido.</p>'},
  {t:'i',h:'Cómo se cambia una frase',p:'<p>Pensar positivo no llena la cuenta. Sirve para algo más modesto: que dejes de esquivar el tema.</p><p>Cambia la frase por otra <b>creíble</b>. No “soy millonario”, sino “estoy aprendiendo a manejar mi plata”.</p>'},
  {t:'w',h:'Tu frase vieja y tu frase nueva',p:'Escribe lo primero que salga. Nadie lo corrige.',f:[['fr_vieja','En mi casa se decía que la plata…','Ej.: siempre falta'],['fr_nueva','Prefiero pensar que…','Ej.: puedo aprender a que me sobre un poco']]},
  {t:'q',q:'¿Cuál frase nueva te sirve más?',o:['“Reviso mi plata 10 minutos por semana”','“El universo me dará abundancia”','“Nunca más compraré nada innecesario”'],r:0,w:'Es creíble y dice qué hacer. Las otras dependen de la magia o de la perfección.'}],
  m:['Pon tu frase nueva como nombre de una alarma semanal.',2]}]},

{ n:'Del deseo a la meta', premio:'gorra', pn:'Gorra de explorador', libros:'Piense y hágase rico', l:[
 { n:'“Quiero plata” no es una meta', c:[
  {t:'i',h:'Ponle número, fecha y motivo',p:'<p>Napoleon Hill publicó <i>Piense y hágase rico</i> en 1937. Su consejo más útil: define <b>la cantidad exacta</b>, <b>la fecha</b> y <b>qué darás a cambio</b>.</p><p>Escríbelo, haz un plan y empieza aunque no estés listo.</p>'},
  {t:'sort',h:'¿Deseo o meta?',cats:['Deseo','Meta'],it:[['Quiero ser rico',0,'¿Cuánto es rico? ¿Cuándo?'],['Juntar {600} para el 30 de junio',1,'Número y fecha. Listo.'],['Ahorrar más',0,'Si ahorras una moneda, ¿ya cumpliste?'],['Pagar la tarjeta en 5 meses, {80} al mes',1,'Se puede revisar cada mes.']]},
  {t:'calc',id:'meta',h:'Arma tu primera meta',p:'Elige algo que puedas lograr en 3 meses o menos. Las metas cortas dan victoria rápida.'},
  {t:'q',q:'Tu meta sale a {200} al mes y solo te sobran {100}. ¿Qué haces?',o:['La abandono, no sirvo para esto','Alargo el plazo o achico el monto','Pido un préstamo para cumplirla'],r:1,w:'La meta se ajusta a tu vida. Ajustar no es fracasar.'}],
  m:['Escribe tu meta en un papel y pégala donde la veas a diario.',3]},
 { n:'El truco “si pasa X, hago Y”', c:[
  {t:'i',h:'Decide antes, no durante',p:'<p>Hill hablaba de planes concretos y decisiones rápidas. La psicología moderna tiene una versión probada: los <b>planes si-entonces</b>.</p><p>“<b>Si</b> me depositan el sueldo, <b>entonces</b> transfiero el ahorro antes de abrir cualquier otra app”.</p>'},
  {t:'i',h:'Por qué ayuda con TDAH',p:'<p>Decidir en el momento gasta energía y abre la puerta al impulso. Con un si-entonces la decisión <b>ya está tomada</b>: solo hay que reconocer la señal.</p>'},
  {t:'w',h:'Arma el tuyo',p:'Usa una señal que ya exista en tu vida.',f:[['si','Si…','Ej.: llega mi sueldo'],['entonces','entonces…','Ej.: transfiero {50} a mi ahorro']]},
  {t:'q',q:'¿Cuál es el mejor plan si-entonces?',o:['Si tengo ganas, ordeno mis cuentas','Si es domingo y tomo café, reviso mis gastos 10 min','Si gasto mucho, entonces me porto mejor'],r:1,w:'Señal clara y acción pequeña. “Ganas” no es una señal confiable.'}],
  m:['Pon una alarma con tu si-entonces como título.',2]},
 { n:'No lo hagas solo', c:[
  {t:'i',h:'Tu grupo de apoyo',p:'<p>Hill lo llamó <b>mente maestra</b>: personas que se reúnen para empujarse hacia una meta.</p><p>La versión TDAH es el <b>body doubling</b>: hacer lo aburrido con alguien al lado o en videollamada. Ni siquiera tienen que hablar.</p>'},
  {t:'i',h:'Lee a Hill con pinzas',p:'<p>Hill decía que Andrew Carnegie le encargó su investigación. David Nasaw, biógrafo de Carnegie, no encontró <b>ninguna evidencia</b> de que se conocieran.</p><p>Y “piensa y se manifestará” no es un plan. Quédate con metas, persistencia y grupo. Deja lo mágico.</p>'},
  {t:'mito',h:'¿Con qué te quedas?',it:[['Visualizar mucho reemplaza a hacer cuentas.',0,'Visualizar puede motivar. Las cuentas te dicen si se puede.'],['Tener a alguien que me acompañe aumenta la chance de que lo haga.',1,'La compañía le da estructura y un poco de presión amable.'],['Un libro famoso puede traer buenas ideas y afirmaciones falsas a la vez.',1,'Exacto. Leer con criterio es parte de tu educación financiera.']]},
  {t:'w',h:'¿Quién será tu compañía?',p:'Una persona amable que no te juzgue.',f:[['aliado','Mi aliado o aliada','Nombre']]},
  {t:'q',q:'¿Qué le pides a tu aliado?',o:['Que me preste plata','Que me rete si fallo','20 minutos juntos al mes, cada uno con sus cuentas'],r:2,w:'Compañía corta, fija y sin juicio.'}],
  m:['Mándale: “¿Me acompañas 20 min al mes a ordenar mis cuentas?”',2]}]},

{ n:'Padre rico y la carrera de la rata', premio:'corbata', pn:'Corbatín de negocios', libros:'Padre rico, padre pobre · El millonario de la puerta de al lado', l:[
 { n:'Activo o pasivo', c:[
  {t:'i',h:'¿Mete o saca plata de tu bolsillo?',p:'<p>Es la idea central de Robert Kiyosaki:</p><p><b>Activo</b>: pone dinero en tu bolsillo.<br><b>Pasivo</b>: saca dinero de tu bolsillo.</p><p>Compra activos primero. Los lujos, después y con lo que ellos generen.</p>'},
  {t:'sort',h:'Clasifica rápido, según Kiyosaki',cats:['Pasivo','Activo'],it:[['Auto para pasear, comprado a crédito',0,'Cuota, bencina, seguro y además pierde valor.'],['Depósito que paga intereses',1,'Poco, pero entra.'],['Pieza que arriendas y deja ganancia después de gastos',1,'Entra más de lo que sale.'],['La casa donde vives',0,'Es su idea más polémica: te da techo y puede valer más, pero cada mes saca plata.'],['Celular de último modelo en 24 cuotas',0,'Salvo que trabajes con él y te genere más de lo que cuesta.'],['Fondo que reparte o acumula ganancias',1,'Trabaja mientras duermes, con altos y bajos.']]},
  {t:'i',h:'Un matiz importante',p:'<p>Un contador llamaría <b>activo</b> a todo lo que tienes y vale algo, incluida tu casa.</p><p>Usa la versión de Kiyosaki como <b>pregunta antes de comprar</b>, no como definición de examen.</p>'},
  {t:'q',q:'Compras una moto por {1500}. Haces repartos y, tras gastos y cuota, te quedan {200} al mes. ¿Qué es para Kiyosaki?',o:['Un pasivo, porque todo vehículo lo es','Un activo, porque deja plata en tu bolsillo','Nada, porque la compré a crédito'],r:1,w:'No importa el objeto, importa hacia dónde va la plata.'}],
  m:['Mira a tu alrededor y nombra 1 activo y 3 pasivos tuyos.',2]},
 { n:'La carrera de la rata', c:[
  {t:'i',h:'Ganas más, gastas más, corres igual',p:'<p>Suben el sueldo. Sube el arriendo, el auto, el plan del celular. A fin de mes, cero otra vez.</p><p>Eso es la <b>carrera de la rata</b>. Lo que la alimenta es la <b>inflación de estilo de vida</b>.</p>'},
  {t:'rata',h:'Mira el recorrido de la plata',p:'Toca cada persona. Todas ganan {1000}.'},
  {t:'i',h:'La regla del 50% del aumento',p:'<p>Cuando te suban el sueldo, manda <b>la mitad del aumento</b> a tu futuro antes de acostumbrarte a gastarla.</p><p>La otra mitad, disfrútala sin culpa.</p>'},
  {t:'q',q:'Te suben el sueldo en {100}. ¿Qué te saca de la rueda?',o:['Cambiar el auto, total ahora puedo','Guardarlo todo y sufrir','Automatizar {50} a ahorro y disfrutar {50}'],r:2,w:'Avanzas y lo disfrutas. Un plan que duele se abandona.'}],
  m:['Piensa en tu último aumento o ingreso extra. ¿A dónde se fue? Anótalo.',2]},
 { n:'Rico por fuera, rico de verdad', c:[
  {t:'i',h:'La riqueza es lo que no se ve',p:'<p>Stanley y Danko estudiaron a millonarios de Estados Unidos. Muchos vivían en barrios comunes y con autos comunes.</p><p>El auto de lujo del vecino te dice cuánto <b>gastó</b>, no cuánto <b>tiene</b>.</p>'},
  {t:'calc',id:'patrimonio',h:'Tu patrimonio neto',p:'Lo que tienes menos lo que debes. Puede dar negativo. Es solo tu punto de partida.'},
  {t:'i',h:'Lee a Kiyosaki con pinzas',p:'<p>Se discute si el “padre rico” existió como persona real. Además, Kiyosaki habla con entusiasmo de endeudarse para invertir, algo que <b>puede arruinar a un principiante</b>.</p><p>Quédate con activos, flujo de caja y educación. Deja la deuda agresiva.</p>'},
  {t:'q',q:'¿Quién tiene más patrimonio?',o:['Ana: gana {5000}, debe {30000}, tiene {10000}','Beto: gana {900}, no debe nada, tiene {8000}','Los dos igual'],r:1,w:'Beto tiene {8000}. Ana tiene {10000} menos {30000}: está {20000} bajo cero, aunque se vea próspera.'}],
  m:['Pon en el calendario repetir este cálculo en 3 meses.',1]}]},

{ n:'El detective de gastos', premio:'lupa', pn:'Lupa de detective', libros:'La bolsa o la vida · Te enseñaré a ser rico', l:[
 { n:'La foto de tu mes', c:[
  {t:'i',h:'Primero la foto, después la dieta',p:'<p>No recortes nada todavía. Nadie puede ordenar una pieza a oscuras.</p><p>Vicki Robin lo resume así: registra sin <b>vergüenza ni culpa</b>. Eres detective, no juez.</p>'},
  {t:'calc',id:'mes',h:'Tu mes en 7 números',p:'A ojo está bien. Un número aproximado hoy vale más que uno perfecto nunca.'},
  {t:'q',q:'La foto dice que gastas más de lo que ganas. ¿Primer paso?',o:['Cerrar la app y no pensar en eso','Eliminar todos los gustos desde hoy','Mirar el gasto más grande que pueda cambiar'],r:2,w:'Un cambio en algo grande rinde más que diez sacrificios chiquitos.'}],
  m:['Abre “Mi dinero” y registra tus últimos 5 gastos. Basta escribir “almuerzo 5 lucas”.',5]},
 { n:'¿Cuántas horas de vida cuesta?', c:[
  {t:'i',h:'No pagas con plata, pagas con vida',p:'<p>La idea más potente de <i>La bolsa o la vida</i>: el dinero es algo por lo que cambias tu <b>energía vital</b>.</p><p>Cuenta tus horas reales, con traslado incluido, y resta lo que gastas para poder trabajar.</p>'},
  {t:'calc',id:'vida',h:'Calcula tu hora real',p:'Pon el precio de algo que quieras comprar.'},
  {t:'i',h:'La pregunta mágica',p:'<p>Antes de pagar: “¿Cambiaría <b>estas horas</b> de mi vida por esto?”</p><p>A veces la respuesta es un sí enorme. Perfecto, cómpralo contento.</p>'},
  {t:'q',q:'Tu hora real vale {5}. Unas zapatillas cuestan {100}. ¿Cuánto cuestan de verdad?',o:['20 horas de tu vida','5 horas de tu vida','2 días de descanso'],r:0,w:'{100} dividido en {5} por hora son 20 horas. Ahora decide tú si valen eso.'}],
  m:['Anota tu hora real en las notas del celular. Úsala en la próxima compra.',1]},
 { n:'Presupuesto para gente que odia los presupuestos', c:[
  {t:'i',h:'Tres cajones y nada más',p:'<p>Elizabeth Warren y Amelia Warren Tyagi popularizaron el <b>50/30/20</b>:</p><p><b>50%</b> necesidades · <b>30%</b> gustos · <b>20%</b> ahorro y deudas.</p><p>Si hoy tu realidad es 75/20/5, ese es tu inicio. Mueve un punto a la vez.</p>'},
  {t:'calc',id:'cajones',h:'Reparte tu ingreso',p:'Mueve los porcentajes hasta algo que sí puedas vivir.'},
  {t:'sort',h:'¿Necesidad o gusto?',cats:['Necesidad','Gusto'],it:[['Arriendo',0,'Techo primero.'],['Tercer servicio de streaming',1,'Y está bien, si cabe en tu cajón.'],['Remedios y terapia',0,'Tu salud sostiene todo lo demás.'],['Pedir comida porque te dio lata cocinar',1,'Truco: ten 2 comidas fáciles congeladas para esos días.'],['Pasaje al trabajo',0,'Sin eso no hay ingreso.']]},
  {t:'q',q:'¿Qué forma le conviene más a una mente inquieta?',o:['Anotar cada peso en 42 categorías','Una cuenta para pagos fijos y otra para gastar libre','No mirar y confiar'],r:1,w:'Dos cuentas hacen el presupuesto por ti. Si la de gasto está en cero, ya tienes tu respuesta.'}],
  m:['Averigua si tu banco permite abrir una segunda cuenta gratis.',4]}]},

{ n:'Págate primero', premio:'frasco', pn:'Frasco de ahorros', libros:'El hombre más rico de Babilonia · El millonario automático', l:[
 { n:'La moneda de Babilonia', c:[
  {t:'i',h:'Una parte de todo lo que ganas es tuya',p:'<p>En el clásico de George Clason, Arkad pasa de escriba pobre al más rico de Babilonia con una regla: <b>guarda al menos una de cada diez monedas</b>.</p><p>Primero te pagas tú. Después, a todos los demás.</p>'},
  {t:'i',h:'El orden cambia todo',p:'<p>Casi todos hacen: ingreso − gastos = ahorro. Suele dar cero.</p><p>Dalo vuelta: <b>ingreso − ahorro = lo que puedes gastar</b>.</p>'},
  {t:'calc',id:'pagate',h:'¿Con cuánto empiezas?',p:'Si 10% te ahoga, parte con 1%. Lo primero es instalar el hábito.'},
  {t:'q',q:'¿Cuándo conviene ahorrar?',o:['A fin de mes, con lo que sobre','Cuando gane más','El mismo día que entra la plata'],r:2,w:'Antes de que se mezcle con el resto. Lo que no ves, no lo gastas.'}],
  m:['Transfiere hoy una cantidad ridículamente pequeña a tu ahorro. Lo que sea.',2]},
 { n:'Que lo haga un robot', c:[
  {t:'i',h:'Decide una vez, ahorra cien veces',p:'<p>David Bach dice que un plan que exige disciplina va a fallar, así que hazlo <b>automático</b>.</p><p>Thaler y Benartzi lo probaron: trabajadores que aceptaron subir su ahorro automáticamente con cada aumento pasaron de guardar <b>3,5% a 13,6%</b> de su sueldo en 40 meses.</p>'},
  {t:'orden',h:'Ordena tu día de pago',p:'Toca los pasos en el orden en que deberían pasar.',it:['Entra el sueldo','Sale el ahorro automático','Se pagan cuentas y deudas','Lo que queda pasa a tu cuenta de gasto','Gastas eso tranquilo']},
  {t:'i',h:'Si tus ingresos cambian cada mes',p:'<p>Automatiza un <b>porcentaje</b>, no un monto: cada vez que cobras, separas el mismo %.</p><p>En meses buenos guarda extra. Ese colchón te paga el sueldo en los meses flojos.</p>'},
  {t:'q',q:'¿Qué día programas la transferencia?',o:['El día que cobras o el siguiente','El último día del mes','Cuando me acuerde'],r:0,w:'Pegada al ingreso. Deja un día de margen por si el depósito se atrasa.'}],
  m:['Programa una transferencia automática, aunque sea mínima.',5]},
 { n:'El colchón que te deja dormir', c:[
  {t:'i',h:'Fondo de emergencia',p:'<p>Es plata para lo que <b>va a pasar</b> aunque no sepas cuándo: muela, auto, despido.</p><p>Sin colchón, cada sorpresa se vuelve deuda. Paso 1: un mini fondo de medio mes. Paso 2: de 3 a 6 meses de gastos esenciales.</p>'},
  {t:'calc',id:'fondo',h:'Tu número de tranquilidad',p:'Solo gastos esenciales: techo, comida, cuentas, salud, transporte.'},
  {t:'sort',h:'¿Es emergencia?',cats:['No','Sí'],it:[['Oferta 60% que termina hoy',0,'Eso es urgencia fabricada.'],['Se rompió el refrigerador',1,'Necesario e inesperado.'],['Navidad',0,'Llega todos los años. Eso es un gasto planificado.'],['Urgencia médica',1,'Para eso está.'],['Entradas a un concierto',0,'Sale del cajón de gustos.']]},
  {t:'q',q:'¿Dónde guardas el fondo?',o:['En acciones, para que crezca','En una cuenta aparte, segura y de retiro rápido','En la misma cuenta con la que compro'],r:1,w:'Su trabajo es estar disponible, no crecer mucho. Aparte, para no tocarlo sin querer.'}],
  m:['Ponle nombre a tu cuenta de ahorro: “Tranquilidad” o el que quieras.',2]}]},

{ n:'Domar el impulso', premio:'audifonos', pn:'Audífonos anti ruido', libros:'Pensar rápido, pensar despacio · Hábitos atómicos · Te enseñaré a ser rico', l:[
 { n:'La pausa que ahorra', c:[
  {t:'i',h:'Lo rico es querer, no tener',p:'<p>¿Te pasa que la caja llega y ya no te importa? Gran parte de la emoción está en <b>la búsqueda</b>.</p><p>Entonces no prohíbas la búsqueda. Pon una pausa entre <b>querer</b> y <b>pagar</b>.</p>'},
  {t:'i',h:'La regla del congelador',p:'<p>Manda el deseo a una lista con fecha.</p><p>Barato: espera <b>24 horas</b>. Caro para ti: <b>7 días</b>. Muy caro: <b>30 días</b>.</p><p>Si después de la espera lo sigues queriendo y cabe, cómpralo sin culpa.</p>'},
  {t:'hielo',h:'Tu congelador de compras',p:'Mete algo que quieras comprar ahora. También lo verás en “Mi plan”.'},
  {t:'q',q:'Son las 2 a. m. y tienes un carrito lleno. ¿Qué haces?',o:['Lo paso al congelador y cierro la página','Compro: en cuotas ni se nota','Compro la mitad para portarme bien'],r:0,w:'El carrito sigue ahí mañana. Cansado, el freno funciona peor.'}],
  m:['Borra tu tarjeta guardada de una tienda online.',3]},
 { n:'Trampas de vendedor', c:[
  {t:'i',h:'Tu cerebro rápido compra, el lento paga',p:'<p>Daniel Kahneman describe dos modos: el <b>rápido</b>, automático y emocional, y el <b>lento</b>, que piensa y se cansa.</p><p>Las tiendas le hablan al rápido. Si reconoces el truco, despiertas al lento.</p>'},
  {t:'sort',h:'Caza el truco',cats:['Ancla','Urgencia falsa'],it:[['Antes {200}, ahora {90}',0,'El {200} está ahí para que {90} parezca poco. Pregunta: ¿pagaría {90} si nunca hubiera visto el otro precio?'],['Quedan 2 y 14 personas lo están mirando',1,'Te apura para que no compares.'],['El plan carísimo al lado del “recomendado”',0,'Hace que el del medio parezca razonable.'],['Contador: tu oferta vence en 09:59',1,'Recarga la página y muchas veces vuelve a empezar.']]},
  {t:'i',h:'Otros tres clásicos',p:'<p><b>Cuota chiquita:</b> “solo {15} al mes”. Multiplica siempre por el total de meses.</p><p><b>Envío gratis desde…</b>: agregas algo de {20} para ahorrar {5}.</p><p><b>Prueba gratis:</b> cuenta con que se te olvide cancelar.</p>'},
  {t:'q',q:'“Llévatelo por {25} en 24 cuotas”. ¿Cuánto cuesta?',o:['{250}','{600}','{25}'],r:1,w:'{25} × 24 = {600}. El precio real siempre es el total.'}],
  m:['Busca una prueba gratis o suscripción olvidada y cancélala.',5]},
 { n:'Gastar sin culpa', c:[
  {t:'i',h:'Gasta mucho en lo que amas, nada en lo que no',p:'<p>Ramit Sethi propone recortar <b>sin piedad</b> lo que te da igual para gastar <b>feliz</b> en lo que de verdad disfrutas.</p><p>Un plan sin gustos dura lo mismo que una dieta de lechuga.</p>'},
  {t:'w',h:'Tu lista personal',p:'Lo que te importa a ti, no lo que “debería” importarte.',f:[['amo','Gasto feliz en…','Ej.: conciertos, café con amigos'],['dagual','Me da igual y puedo recortar…','Ej.: ropa de marca, taxis']]},
  {t:'i',h:'Tu plata para tonteras',p:'<p>Fija un monto semanal para gastar en <b>lo que sea</b>, sin explicar nada. Ponlo en una cuenta o tarjeta aparte.</p><p>Semanal es mejor que mensual: si te lo gastas el lunes, esperas días y no semanas.</p>'},
  {t:'q',q:'Te pasaste esta semana. ¿Y ahora?',o:['Tiro el plan, ya lo arruiné','Me castigo un mes sin gustos','Miro qué pasó y sigo la próxima semana'],r:2,w:'Una semana mala es un dato. Volver rápido es la habilidad que importa.'}],
  m:['Define tu monto semanal libre y escríbelo en tu celular.',2]}]},

{ n:'Salir de las deudas', premio:'capa', pn:'Capa de superhéroe', libros:'La transformación total de su dinero', l:[
 { n:'Cómo te come una deuda', c:[
  {t:'i',h:'El interés trabaja 24/7',p:'<p>Cuando inviertes, el interés trabaja para ti. Cuando debes, <b>trabaja contra ti</b>.</p><p>El pago mínimo está pensado para que la deuda dure. Casi todo se va en intereses.</p>'},
  {t:'calc',id:'minimo',h:'Pagar poco o pagar un poco más',p:'Mira tu estado de cuenta para encontrar la tasa mensual.'},
  {t:'i',h:'¿Hay deuda buena?',p:'<p>Una deuda puede tener sentido si compra algo que <b>vale más o produce más</b> de lo que cuesta, con una cuota que aguantas incluso en un mes malo.</p><p>Deuda cara para consumo, casi nunca.</p>'},
  {t:'q',q:'¿Qué miras primero al pedir un crédito?',o:['Lo baja que es la cuota','El costo total que terminaré pagando','Si aprueban en 5 minutos'],r:1,w:'Una cuota baja puede esconder muchos más meses de interés. Pide el costo total por escrito.'}],
  m:['Busca la tasa de interés de tu deuda más cara. Solo encuéntrala.',5]},
 { n:'Bola de nieve o avalancha', c:[
  {t:'i',h:'Dos formas de atacar',p:'<p>En ambas pagas el mínimo de todas y mandas <b>todo lo extra a una sola</b>.</p><p><b>Bola de nieve</b> (Dave Ramsey): primero la más chica. Victorias rápidas.</p><p><b>Avalancha</b>: primero la de tasa más alta. Pagas menos intereses.</p>'},
  {t:'calc',id:'deudas',h:'Compara con tus deudas',p:'Usa las de ejemplo o pon las tuyas. Deja en cero las que no uses.'},
  {t:'i',h:'¿Cuál eliges?',p:'<p>La matemática prefiere la avalancha. Mucha gente con TDAH prefiere la bola de nieve porque <b>tachar una deuda entera</b> da energía para seguir.</p><p>Si la diferencia es pequeña, elige la que sí vas a terminar.</p>'},
  {t:'q',q:'Terminaste de pagar la deuda chica, que te costaba {40} al mes. ¿Qué haces con esos {40}?',o:['Los sumo al pago de la siguiente deuda','Los gasto, me lo merezco para siempre','Saco una tarjeta nueva'],r:0,w:'Así crece la bola. Celebra una vez con algo chico y sigue rodando.'}],
  m:['Agrega todas tus deudas en “Mi dinero”: a quién, cuánto y tasa.',8]},
 { n:'Si la deuda te supera', c:[
  {t:'i',h:'Hablar temprano sale más barato',p:'<p>Si no vas a poder pagar, <b>llama antes</b> de atrasarte. Pide bajar la tasa, alargar el plazo o un convenio.</p><p>Esconder los sobres no detiene los intereses. Una llamada incómoda de 15 minutos, a veces sí.</p>'},
  {t:'guion',h:'Tu guion para llamar',p:'Léelo tal cual. No hay que improvisar.',x:'Hola, soy cliente y quiero ponerme al día. Con mi situación actual puedo pagar ____ al mes. ¿Qué alternativas tienen para bajar la tasa o reorganizar la deuda? ¿Me pueden enviar la propuesta por escrito, con el costo total, antes de aceptar?'},
  {t:'mito',h:'¿Señal segura o señal de peligro?',vf:['Peligro','Segura'],it:[['Te piden pagar por adelantado para “liberar” un préstamo.',0,'Estafa típica. Un prestamista serio no pide eso.'],['La entidad figura en el registro de la CMF.',1,'Es lo primero que hay que verificar.'],['Pagar una tarjeta con otra, todos los meses.',0,'Es la señal de que toca renegociar o pedir ayuda.']]},
  {t:'q',q:'¿Cuándo pides ayuda?',o:['Cuando me embarguen','Nunca, qué vergüenza','Cuando los mínimos ya no me caben en el mes'],r:2,w:'En Chile, la Superir tiene una renegociación gratuita y sin abogado si tienes 2 o más deudas vencidas por más de 90 días que sumen más de 80 UF (hay más requisitos). Hazlo antes de que te notifiquen una demanda. Y si la angustia es grande, cuéntale también a alguien de confianza o a un profesional.'}],
  m:['Guarda el guion en tus notas, lo uses o no.',1]}]},

{ n:'Plantar plata', premio:'brote', pn:'Brote de inversor', libros:'El inversor inteligente · El pequeño libro para invertir con sentido común · Un paseo aleatorio por Wall Street', l:[
 { n:'La máquina del interés compuesto', c:[
  {t:'i',h:'Ganancias que generan ganancias',p:'<p>Pones {100} y ganas 10%: tienes {110}. El segundo año ganas sobre {110}, no sobre {100}.</p><p>Al inicio aburre. Después se dispara. Housel destaca que <b>más del 95%</b> de la fortuna de Warren Buffett llegó después de sus 65 años.</p>'},
  {t:'calc',id:'compuesto',h:'Juega con el tiempo',p:'Sube los años y mira qué parte crece más. La tasa es un supuesto, no una promesa.'},
  {t:'i',h:'La regla del 72',p:'<p>Divide <b>72</b> por la tasa anual y sabrás en cuántos años se duplica tu plata, más o menos.</p><p>Al 6%: 12 años. Al 8%: 9 años. Una deuda al 36%: se duplica en contra tuya en unos 2 años.</p>'},
  {t:'q',q:'Al 9% anual, ¿en cuánto se duplica tu plata?',o:['Unos 8 años','Unos 18 años','Un año'],r:0,w:'72 ÷ 9 = 8.'}],
  m:['Cambia los años en la calculadora: 10, 20 y 30. Cuéntale a alguien la diferencia.',3]},
 { n:'El ladrón invisible y el riesgo', c:[
  {t:'i',h:'Guardar bajo el colchón también pierde',p:'<p>La <b>inflación</b> sube los precios. Con los mismos billetes compras menos.</p><p>Por eso el fondo de emergencia va en algo seguro, y la plata que no necesitas en años puede ir a algo que intente ganarle a la inflación.</p>'},
  {t:'calc',id:'inflacion',h:'¿Cuánto comprará en el futuro?',p:'En Chile rondaba 4,8% anual en noviembre de 2026.'},
  {t:'orden',h:'Ordena de menos a más riesgo',p:'Toca desde lo más estable a lo más movido.',it:['Cuenta de ahorro o depósito','Fondo de bonos','Fondo de muchas acciones','Acciones de una sola empresa','Criptomoneda recién creada']},
  {t:'q',q:'Necesitas la plata en 6 meses para un tratamiento. ¿Dónde va?',o:['En acciones, seis meses alcanzan','En algo seguro y de retiro fácil','En lo que recomendó un influencer'],r:1,w:'Menos de 3 a 5 años: seguridad primero. La bolsa puede caer justo cuando la necesitas.'}],
  m:['Entra a “Invertir” y compara la inflación con lo que paga un depósito a plazo.',2]},
 { n:'La canasta completa', c:[
  {t:'i',h:'No busques la aguja, compra el pajar',p:'<p>John Bogle creó el primer fondo índice para el público. Un <b>fondo índice</b> compra un pedacito de cientos de empresas a la vez, con bajo costo.</p><p>Si una quiebra, casi no lo notas.</p>'},
  {t:'i',h:'La apuesta de Buffett',p:'<p>Entre 2008 y 2017, Warren Buffett apostó a que un fondo del S&P 500 le ganaría a un grupo de fondos elegidos por expertos.</p><div class="duelo"><p style="--w:100%"><span>Fondo índice</span><b>+125,8%</b></p><p style="--w:69.7%"><span>El mejor de los otros cinco</span><b>+87,7%</b></p></div><p>Las comisiones altas se comen la ganancia.</p>'},
  {t:'i',h:'El señor Mercado está loco',p:'<p>Benjamin Graham imaginó un socio que cada día te ofrece un precio distinto según su humor. No tienes que hacerle caso.</p><p>Para TDAH, una regla de oro: invierte <b>automático</b> y mira <b>pocas veces al año</b>. Hacer trading a diario se parece demasiado a un casino.</p>'},
  {t:'mito',h:'¿Verdadero o falso?',it:[['Un fondo índice nunca baja.',0,'Baja, y a veces mucho: en 2008 el S&P 500 cayó cerca de 37%. Por eso es para plazos largos.'],['Una comisión anual de 2% es poquita cosa.',0,'Si el mercado da 7%, te quita cerca de un tercio de la ganancia cada año.'],['Antes de invertir conviene pagar deudas caras y tener un colchón.',1,'Pagar una deuda al 30% es como ganar 30% seguro.']]},
  {t:'q',q:'Tu fondo cayó 20% y es plata para 20 años más. ¿Qué haces?',o:['Vendo todo antes de que baje más','Pido un crédito para comprar más','Sigo con mi aporte automático'],r:2,w:'Si el fondo es diversificado y el plazo sigue siendo largo, vender en pánico convierte una baja en una pérdida.'}],
  m:['Abre “Invertir”, elige un ETF de la tabla y busca su folleto. Solo investigar, no comprar.',10]},
 { n:'Caza estafas', c:[
  {t:'i',h:'Si es seguro, alto y rápido, es mentira',p:'<p>Toda inversión cambia riesgo por ganancia. Quien te promete <b>mucho</b>, <b>rápido</b> y <b>sin riesgo</b> te está mintiendo en al menos una.</p><p>La prisa es su herramienta principal. La tuya es la pausa.</p>'},
  {t:'mito',h:'¿Estafa o razonable?',vf:['Estafa','Razonable'],it:[['Gana 10% mensual garantizado con nuestro robot de trading.',0,'10% mensual equivale a más de 200% al año. Nadie puede garantizar eso.'],['Fondo regulado, 0,3% de comisión, avisa que puedes perder.',1,'Te cuenta los costos y los riesgos. Así se ve algo serio.'],['Entras con {200} y recuperas invitando a 3 amigos.',0,'Pirámide: la plata viene de los nuevos, no de un negocio.'],['Un famoso recomienda una cripto en un video y hay que entrar hoy.',0,'Puede ser un video falso y la urgencia te delata el truco.']]},
  {t:'i',h:'Tus 3 filtros',p:'<p><b>1.</b> ¿Está en el registro de la CMF?</p><p><b>2.</b> ¿Puedo explicar en una frase de dónde sale la ganancia?</p><p><b>3.</b> ¿Esperé 7 días y se lo mostré a alguien?</p><p>Un “no” y te retiras.</p>'},
  {t:'q',q:'Un amigo ya “ganó” y te muestra el retiro. ¿Qué prueba eso?',o:['Que es seguro','Poco: las estafas pagan al principio para atraer más gente','Que tengo que apurarme'],r:1,w:'Así funcionan los esquemas Ponzi. Tu amigo puede estar de buena fe y ser la carnada.'}],
  m:['Guarda cmfchile.cl en favoritos y busca ahí una empresa que te haya ofrecido invertir.',3]}]},

{ n:'Invertir en Chile', premio:'bufanda', pn:'Bufanda de inversor local', libros:'El inversor inteligente · El camino simple hacia la riqueza', l:[
 { n:'Qué hay en la vitrina', c:[
  {t:'i',h:'De lo tranquilo a lo movido',p:'<p><b>Depósito a plazo</b>: le prestas al banco por un plazo y sabes cuánto recibes.</p><p><b>Fondo mutuo de liquidez</b>: rescatas en pocos días, rinde parecido.</p><p><b>ETF</b>: una canasta que se compra en la Bolsa de Santiago.</p><p><b>Acción</b>: un pedazo de una sola empresa.</p>'},
  {t:'i',h:'¿Y si el banco quiebra?',p:'<p>El Estado garantiza depósitos a plazo de personas: hasta <b>200 UF por banco</b> y <b>400 UF en total</b> al año.</p><p>Esa garantía <b>no cubre</b> fondos mutuos, ETF ni acciones. En esos casos los instrumentos son tuyos, pero su valor puede bajar.</p>'},
  {t:'sort',h:'¿Para qué plazo?',cats:['Menos de 1 año','Más de 10 años'],it:[['Fondo mutuo de liquidez',0,'Se mueve poco y se rescata rápido.'],['ETF de acciones globales',1,'Puede caer fuerte, necesita tiempo.'],['Depósito a plazo a 90 días',0,'Sabes la fecha y el monto.'],['ETF que copia el IPSA',1,'En 2025 subió 57% y en 2026 quedó casi en cero. Así de movido.']]},
  {t:'q',q:'El depósito te paga 4,6% al año y la inflación es 4,8%. ¿Qué pasó con tu plata?',o:['Creció 4,6% de verdad','Casi empató con los precios','Perdí la mitad'],r:1,w:'Tienes más pesos, pero compras más o menos lo mismo. Sirve para guardar, no para hacer crecer.'}],
  m:['Compara en la web de tu banco la tasa a 30 días con la de otro banco.',5]},
 { n:'Impuestos a tu favor', c:[
  {t:'i',h:'APV: el Estado te suma',p:'<p>El <b>ahorro previsional voluntario</b> tiene dos regímenes:</p><p><b>A</b>: te bonifican 15% de lo que ahorras, con tope de 6 UTM al año. Suele convenir si pagas poco impuesto.</p><p><b>B</b>: descuentas el aporte de tu renta. Suele convenir en sueldos altos.</p>'},
  {t:'i',h:'Pero es plata de largo plazo',p:'<p>Si retiras antes de pensionarte pierdes la bonificación (A) o pagas un impuesto con recargo (B).</p><p>Por eso el APV va <b>después</b> de tu fondo de emergencia, nunca en su lugar.</p>'},
  {t:'i',h:'El cambio de 2027',p:'<p>Hasta el 31 de diciembre de 2026, la ganancia al vender ciertas acciones y fondos con presencia bursátil paga <b>10%</b>.</p><p>La Ley 21.850 elimina ese impuesto desde el <b>1 de enero de 2027</b>, si el instrumento cumple el artículo 107. Los dividendos siguen pagando impuestos. Verifica cada caso en el SII.</p>'},
  {t:'q',q:'Ahorras {600} al año en APV régimen A. ¿Cuánto pone el Estado?',o:['{6}','{90}','{300}'],r:1,w:'15% de {600} son {90}. Está bajo el tope.'}],
  m:['Mira en tu liquidación de sueldo si pagas “impuesto único”. Te orienta entre A y B.',3]},
 { n:'Tu plan por cajas', c:[
  {t:'i',h:'Cada plata tiene una fecha',p:'<p>No preguntes “¿en qué invierto?”. Pregunta <b>“¿cuándo la voy a usar?”</b></p><p><b>Caja 1</b>, menos de 1 año: liquidez.<br><b>Caja 2</b>, 1 a 5 años: renta fija, ojalá en UF.<br><b>Caja 3</b>, más de 5 años: mezcla con acciones globales.</p>'},
  {t:'i',h:'Núcleo y satélite',p:'<p><b>Núcleo</b>, 90% o más: fondos amplios y baratos, con aporte automático.</p><p><b>Satélite</b>, 10% como máximo: acciones que tú estudias. Ahí va la entretención, con un límite que no te puede hundir.</p><p>Tu cerebro busca novedad. Dale un patio de juegos con reja.</p>'},
  {t:'orden',h:'El orden de las jugadas',p:'Toca desde la primera.',it:['Que me sobre plata cada mes','Mini fondo de emergencia','Eliminar deudas caras','Fondo de 3 a 6 meses','Invertir por cajas']},
  {t:'q',q:'Debes {500} en la tarjeta al 3% mensual y te sobran {100}. ¿Dónde rinden más?',o:['Un ETF que subió 20%','Un depósito a plazo','Pagando la tarjeta'],r:2,w:'Dejas de pagar cerca de 43% al año, seguro. Ninguna inversión sana te promete eso.'}],
  m:['Abre “Invertir”, elige tu plazo y mira tu mezcla modelo.',3]},
 { n:'Estudiar una acción', c:[
  {t:'i',h:'Compras un negocio, no un gráfico',p:'<p>Graham pedía <b>margen de seguridad</b>: pagar bastante menos de lo que crees que vale, porque te puedes equivocar.</p><p>Antes de comprar tienes que explicar en dos frases cómo gana plata la empresa.</p>'},
  {t:'i',h:'Cinco preguntas',p:'<p><b>1.</b> ¿Cómo gana plata?</p><p><b>2.</b> ¿Ganó plata en los últimos 5 años?</p><p><b>3.</b> ¿Cuánto debe comparado con lo que gana?</p><p><b>4.</b> ¿Cuántos años de utilidad pago al precio de hoy? (precio/utilidad)</p><p><b>5.</b> ¿Qué me haría vender?</p>'},
  {t:'mito',h:'¿Buena razón para comprar?',vf:['Mala','Buena'],it:[['Subió 40% el mes pasado.',0,'Eso ya pasó. No te dice cuánto vale hoy.'],['Entiendo el negocio, debe poco y el precio me parece razonable.',1,'Es un análisis. Igual puedes equivocarte, por eso el límite.'],['Reparte 12% de dividendo, regalado.',0,'Un dividendo muy alto a veces significa que el precio cayó por problemas o que fue un pago extraordinario.']]},
  {t:'q',q:'Tienes {1000} para invertir. ¿Cuánto pones como máximo en una sola acción que estudiaste?',o:['{50}, dentro de mi satélite','{1000}, si estoy muy convencido','{500} y {500} en dos acciones'],r:0,w:'Un 5% te deja aprender con plata real sin arriesgar el plan.'}],
  m:['Llena una ficha de acción en “Invertir”, sin comprar.',10]}]},

{ n:'Ganar más', premio:'maletin', pn:'Maletín de emprendedor', libros:'El cuadrante del flujo de dinero · 100 € startup', l:[
 { n:'Las cuatro formas de ganar', c:[
  {t:'i',h:'El cuadrante de Kiyosaki',p:'<p><b>Empleado</b>: te pagan por tu tiempo.<br><b>Autoempleado</b>: tú eres el negocio.<br><b>Dueño</b>: un sistema trabaja sin ti.<br><b>Inversionista</b>: tu plata trabaja.</p><p>No hay uno “malo”. Un buen empleo puede financiar todo lo demás.</p>'},
  {t:'multi',h:'¿Quién es quién?',cats:['Empleado','Autoempleado','Dueño','Inversionista'],it:[['Diseñadora freelance que, si se enferma, no factura',1,'Ella es el negocio.'],['Enfermero con contrato',0,'Vende su tiempo a cambio de estabilidad.'],['Tiene 3 lavanderías con encargados',2,'El sistema funciona sin él.'],['Recibe ganancias de un fondo',3,'La plata hace el trabajo.']]},
  {t:'i',h:'Recortar tiene piso, ganar no tiene techo',p:'<p>Solo puedes recortar hasta cierto punto. Si tu sueldo apenas cubre lo básico, el problema no es tu café: es el <b>ingreso</b>.</p>'},
  {t:'q',q:'¿Cuál es un primer paso sensato hacia otro cuadrante?',o:['Renunciar mañana y emprender','Probar algo pequeño sin dejar mi ingreso','Endeudarme para comprar una franquicia'],r:1,w:'Prueba barata, con red. Si funciona, crece.'}],
  m:['Decide en qué cuadrante estás hoy y cuál te gustaría probar.',2]},
 { n:'Tu habilidad vale más', c:[
  {t:'i',h:'El activo número uno eres tú',p:'<p>Kiyosaki insiste en aprender <b>ventas y comunicación</b>. Hill hablaba de <b>conocimiento especializado</b>: saber general no paga, saber organizado y aplicado, sí.</p><p>Si tu curiosidad salta entre temas, combina dos. La mezcla rara es tu ventaja.</p>'},
  {t:'w',h:'Tu mezcla',p:'No tienes que ser experto. Piensa en qué te piden ayuda.',f:[['hab1','Soy bueno o buena en…','Ej.: explicar cosas'],['hab2','Me obsesiona…','Ej.: las plantas'],['hab3','Alguien pagaría por…','Ej.: asesorar balcones por videollamada']]},
  {t:'i',h:'Pedir un aumento sin improvisar',p:'<p><b>1.</b> Anota 3 logros con número.</p><p><b>2.</b> Averigua cuánto se paga por tu cargo.</p><p><b>3.</b> Pide una cifra concreta y luego <b>quédate en silencio</b>.</p><p>Si dicen que no: “¿Qué tendría que pasar para revisarlo en 3 meses?”</p>'},
  {t:'q',q:'¿Cuál argumento convence más?',o:['“Bajé los reclamos de 30 a 12 al mes”','“Necesito más plata, todo está caro”','“Llevo mucho tiempo aquí”'],r:0,w:'Habla del valor que generas, con un número que se puede comprobar.'}],
  m:['Escribe un logro tuyo del último año que tenga un número.',4]},
 { n:'Prueba una idea en 7 días', c:[
  {t:'i',h:'Vende antes de construir',p:'<p>Chris Guillebeau estudió negocios que partieron con muy poco. Patrón común: resolver algo concreto para alguien <b>dispuesto a pagar</b>, y salir rápido.</p><p>Ojo con la trampa TDAH: tres semanas eligiendo el logo y ninguna venta.</p>'},
  {t:'calc',id:'negocio',h:'¿Deja plata de verdad?',p:'Vender mucho con margen cero es mucho trabajo gratis.'},
  {t:'orden',h:'El orden correcto',p:'Toca del primero al último.',it:['Hablar con 5 posibles clientes','Ofrecerlo con un precio','Lograr la primera venta','Entregar y pedir opinión','Recién ahí, logo y página']},
  {t:'q',q:'5 amigos dicen “¡qué buena idea!”. ¿Está validada?',o:['Sí, a todos les gustó','Sí, si además me dan likes','No, falta que alguien pague'],r:2,w:'El elogio es gratis. El pago es información.'}],
  m:['Pregúntale a una persona: “¿Qué es lo que más te complica con…?” y escucha.',5]}]},

{ n:'Libertad y piloto automático', premio:'corona', pn:'Corona de tu propio reino', libros:'La bolsa o la vida · El camino simple hacia la riqueza · La psicología del dinero', l:[
 { n:'Tu número de libertad', c:[
  {t:'i',h:'¿Cuánto es suficiente?',p:'<p>Libertad financiera: tus inversiones pagan tus gastos y trabajar pasa a ser <b>opcional</b>.</p><p>Una guía popular es juntar <b>25 veces tu gasto anual</b>. Viene de la llamada regla del 4%, estudiada con datos históricos de Estados Unidos para jubilaciones de 30 años.</p>'},
  {t:'calc',id:'libertad',h:'Calcula el tuyo',p:'Es una brújula, no una garantía. En otros países o a plazos más largos conviene apuntar más alto.'},
  {t:'i',h:'Las estaciones del camino',p:'<p>El número final asusta, así que celebra las paradas:</p><p><b>Una semana</b> de gastos guardada · <b>un mes</b> · <b>cero deudas caras</b> · <b>seis meses</b> · <b>un año</b>.</p><p>Con cada una puedes decir “no” a más cosas.</p>'},
  {t:'q',q:'Gastas {1000} al mes. ¿Tu número aproximado?',o:['{25000}','{300000}','{1000000}'],r:1,w:'{1000} × 12 = {12000} al año. Por 25 son {300000}. Si bajas tu gasto, baja la meta y además ahorras más.'}],
  m:['Marca en “Mi plan” cuál es tu próxima estación.',1]},
 { n:'Que un golpe no te devuelva a cero', c:[
  {t:'i',h:'Hacerse rico y seguir siéndolo son cosas distintas',p:'<p>Housel recalca que lo segundo exige <b>sobrevivir</b>: margen de error, poca deuda y un poco de paranoia.</p><p>Proteger también es avanzar.</p>'},
  {t:'sort',h:'¿Vale la pena asegurarlo?',cats:['Mejor ahorrar','Asegurar'],it:[['Tu salud',1,'Una cuenta médica puede arruinarte.'],['La pantalla del celular',0,'Molesta, no te arruina. Para eso está tu fondo.'],['Daños a terceros con tu auto',1,'Poco probable, carísimo. Muchas veces es obligatorio.'],['Tu vida, si alguien depende de tu sueldo',1,'Si nadie depende de ti, quizás no la necesitas.'],['Garantía extendida del microondas',0,'Suele costar más de lo que vale.']]},
  {t:'i',h:'Impuestos y papeles, versión corta',p:'<p>Si ganas por tu cuenta, separa una parte de cada pago para <b>impuestos</b> el mismo día. Esa plata no es tuya.</p><p>Ten una carpeta con contratos, seguros y claves de recuperación, y que alguien de confianza sepa <b>dónde está</b>.</p>'},
  {t:'q',q:'La regla para decidir un seguro:',o:['Asegurar todo, por si acaso','No asegurar nada, es botar plata','Asegurar lo que me arruinaría y ahorrar para lo demás'],r:2,w:'Seguro para lo catastrófico. Fondo de emergencia para lo molesto.'}],
  m:['Crea una carpeta “Papeles importantes” y mete el primer documento.',5]},
 { n:'La cita con tu plata', c:[
  {t:'i',h:'20 minutos al mes mantienen todo vivo',p:'<p>Tu sistema ya hace casi todo. Solo necesita una revisión corta y fija.</p><p>Hazla agradable: buen café, música, tu aliado al lado y un premio al final.</p>'},
  {t:'orden',h:'Los 20 minutos',p:'Toca los pasos en orden.',it:['Poner temporizador y música','Mirar saldos y deudas','Revisar el congelador y cancelar algo','Elegir UN ajuste para el mes','Premio']},
  {t:'w',h:'Agenda la primera',p:'Elige un día fácil de recordar.',f:[['cita','Mi cita será…','Ej.: primer domingo del mes, 11:00'],['premio','Mi premio será…','Ej.: helado']]},
  {t:'i',h:'Cuando se te olvide (va a pasar)',p:'<p>Vas a soltar el sistema una semana, un mes o tres. Es normal y no borra lo que avanzaste.</p><p>Regla de regreso: <b>no te pongas al día con todo</b>. Mira el saldo, haz una sola cosa y listo. Ya volviste.</p>'},
  {t:'q',q:'Llevas 2 meses sin mirar tus cuentas. ¿Qué haces?',o:['Abro el saldo y hago una sola cosa','Reconstruyo los 2 meses completos','Empiezo de cero en enero'],r:0,w:'Volver pequeño y volver hoy. Con eso el sistema sigue contigo.'}],
  m:['Crea el evento mensual repetido en tu calendario.',3]}]},

{ n:'Marketing para ganar más', premio:'megafono', pn:'Megáfono de vendedor', libros:'La imaginación del marketing (Levitt) · Competing Against Luck (Christensen) · Estrategia competitiva (Porter)', l:[
 { n:'Nadie quiere un taladro', c:[
  {t:'i',h:'Compran el agujero en la pared',p:'<p>Theodore Levitt, profesor de Harvard, popularizó esta idea: la gente no quiere un taladro de un cuarto de pulgada, quiere <b>un agujero de un cuarto de pulgada</b>.</p><p>Tu servicio es el taladro. ¿Cuál es el agujero?</p>'},
  {t:'i',h:'El trabajo por hacer',p:'<p>Clayton Christensen contaba el caso de una cadena que vendía muchos batidos en la mañana. Los compradores los <b>“contrataban”</b> para un viaje largo y aburrido en auto.</p><p>Su competencia no era otro batido: era un plátano, una dona o el aburrimiento.</p>'},
  {t:'sort',h:'¿Producto o resultado?',cats:['Producto','Resultado'],it:[['Clases de inglés online',0,'Dice qué es, no qué cambia.'],['Pasar tu entrevista en inglés en 6 semanas',1,'Persona, cambio y plazo.'],['Planilla de gastos',0,'¿Y para qué la querría?'],['Saber en 2 minutos si llegas a fin de mes',1,'Ese es el alivio que compran.']]},
  {t:'q',q:'¿Contra quién compite un paseador de perros?',o:['Solo contra otros paseadores','También contra “lo paseo yo, apurado y con culpa”','Contra las tiendas de mascotas'],r:1,w:'La alternativa más fuerte suele ser que la persona lo resuelva sola o no haga nada.'}],
  m:['Pregúntale a alguien: “¿Qué te hizo buscar una solución justo ese día?”',5]},
 { n:'Ser para alguien', c:[
  {t:'i',h:'Elegir es dejar gente afuera',p:'<p>Michael Porter, también de Harvard, insiste en que la estrategia consiste en <b>elegir qué no hacer</b>.</p><p>“Hago diseño para todos” se olvida. “Menús para cafeterías que abren este mes” se recuerda y se recomienda.</p>'},
  {t:'i',h:'Tres formas de ganar',p:'<p>Porter describe: <b>costo</b> más bajo, <b>diferencia</b> valiosa o <b>foco</b> en un grupo.</p><p>Si partes solo, competir por ser el más barato es casi siempre una trampa. Parte por foco y diferencia.</p>'},
  {t:'mito',h:'¿Buena diferencia?',vf:['Débil','Fuerte'],it:[['“Calidad y buen servicio”',0,'Todos lo dicen, nadie lo puede comprobar.'],['“Arreglo tu notebook en 24 horas o no pagas”',1,'Concreta, comprobable y le quita riesgo.'],['“Soy el más barato”',0,'Dura hasta que llegue otro más barato.']]},
  {t:'q',q:'¿Con quién partes?',o:['Con todos, para no perder ventas','Con quienes tienen más seguidores','Con un grupo pequeño que tiene el problema con urgencia y puede pagarlo'],r:2,w:'Un grupo chico y con urgencia te enseña rápido y se recomienda entre sí.'}],
  m:['Completa la primera parte del Estudio de oferta: cliente y problema.',6]},
 { n:'Precio: lo que vale el cambio', c:[
  {t:'i',h:'El costo es el piso, el valor es el techo',p:'<p>El costo te dice bajo cuánto <b>no</b> puedes vender. El valor para el cliente te dice hasta dónde podría pagar.</p><p>Si tu ayuda le ahorra {200} al mes, cobrar {60} una vez es barato, aunque te tome dos horas.</p>'},
  {t:'i',h:'Tres opciones',p:'<p>Ofrecer <b>básica, completa y premium</b> cambia la pregunta de “¿compro?” a “¿cuál compro?”.</p><p>Hazlo honesto: las tres deben ser buenas y la diferencia, clara. Una opción falsa para empujar a otra rompe la confianza.</p>'},
  {t:'calc',id:'negocio',h:'Mira el margen antes del descuento',p:'Baja el precio 20% y fíjate cuánto cae la ganancia.'},
  {t:'q',q:'Vendes en {20} y ganas {8}. Das 20% de descuento. ¿Cuánto cae tu ganancia?',o:['20%','50%','8%'],r:1,w:'El precio baja {4}, a {16}. Tu ganancia pasa de {8} a {4}: la mitad.'}],
  m:['Escribe tres versiones de tu servicio con precio.',8]},
 { n:'Que te crean y respondan', c:[
  {t:'i',h:'Problema, cambio, prueba, paso',p:'<p>Un mensaje que funciona cabe en cuatro frases:</p><p><b>1.</b> El problema con sus palabras.<br><b>2.</b> El cambio que logras.<br><b>3.</b> Una prueba verdadera.<br><b>4.</b> Un solo paso siguiente.</p>'},
  {t:'orden',h:'Ordena este mensaje',p:'Toca en el orden correcto.',it:['¿El domingo se te va cocinando?','Te dejo 5 almuerzos listos','Mira los de esta semana, foto real','Responde “menú” y te lo envío']},
  {t:'i',h:'Mide el embudo, no los likes',p:'<p>Cuenta tres cosas: <b>cuántos hablaron contigo</b>, <b>cuántos mostraron interés</b> y <b>cuántos pagaron</b>.</p><p>Arregla el paso donde más se pierde gente. Meterle publicidad a un embudo roto solo lo rompe más caro.</p>'},
  {t:'q',q:'De 20 personas, 12 se interesan y 0 pagan. ¿Qué revisas?',o:['Confianza, claridad y riesgo de la oferta','El color del logo','Hablarle a más gente igual'],r:0,w:'El interés existe. Algo frena el pago: pregúntales directamente qué fue.'}],
  m:['Envía tu mensaje de 4 frases a 3 personas que podrían necesitarlo.',10]}]}
];

const LIBROS = [
['Piense y hágase rico','Napoleon Hill','1937','Meta con número y fecha, persistencia, grupo de apoyo.','Muchas de sus historias no se han podido comprobar.',2],
['Padre rico, padre pobre','Robert Kiyosaki y Sharon Lechter','1997','Compra cosas que pongan dinero en tu bolsillo.','Muy liviano con el riesgo de endeudarse.',3],
['El hombre más rico de Babilonia','George S. Clason','1926','Guarda una de cada diez monedas antes de gastar.','Son parábolas: la idea es sólida, los detalles son de otra época.',5],
['La psicología del dinero','Morgan Housel','2020','El comportamiento y el tiempo pesan más que la inteligencia.','Da principios, no pasos.',1],
['Hábitos atómicos','James Clear','2018','Haz fácil lo bueno y difícil lo malo.','No es de finanzas, pero hace posible todo lo demás.',1],
['Los secretos de la mente millonaria','T. Harv Eker','2005','Revisa las frases sobre dinero que heredaste.','Generaliza mucho sobre “ricos” y “pobres”.',1],
['El millonario de la puerta de al lado','Thomas Stanley y William Danko','1996','La riqueza real casi no se nota.','Datos de Estados Unidos en los 90; estudia solo a quienes les fue bien.',3],
['La bolsa o la vida','Vicki Robin y Joe Dominguez','1992','Cada compra cuesta horas de tu vida.','Su registro de gastos completo es exigente: usa la versión corta.',4],
['Te enseñaré a ser rico','Ramit Sethi','2009','Automatiza y gasta feliz en lo que amas.','Cuentas y productos pensados para Estados Unidos.',6],
['All Your Worth','Elizabeth Warren y Amelia Warren Tyagi','2005','El reparto 50/30/20.','Con ingresos bajos, el 50% no alcanza: ajusta.',4],
['El millonario automático','David Bach','2003','Decide una vez y que el banco lo repita.','Sus cálculos usan rentabilidades optimistas.',5],
['Pensar rápido, pensar despacio','Daniel Kahneman','2011','Reconoce los atajos mentales que te hacen gastar.','Largo y denso. Algunos estudios que cita no se han replicado.',6],
['La transformación total de su dinero','Dave Ramsey','2003','Bola de nieve: tacha primero la deuda chica.','Es estricto, y no siempre es lo más barato en intereses.',7],
['El inversor inteligente','Benjamin Graham','1949','El señor Mercado: no le compres sus emociones.','Difícil para empezar. Déjalo para después.',8],
['El pequeño libro para invertir con sentido común','John C. Bogle','2007','Compra todo el mercado a bajo costo.','El autor fundó Vanguard, que vende esos fondos.',8],
['Un paseo aleatorio por Wall Street','Burton Malkiel','1973','Adivinar el mercado casi nunca funciona.','Parte técnica: puedes saltarla.',8],
['El cuadrante del flujo de dinero','Robert Kiyosaki','1998','Cuatro formas de generar ingresos.','Mira en menos a los empleados sin mucha razón.',10],
['100 € startup','Chris Guillebeau','2012','Vende pequeño y rápido antes de construir.','Cuenta sobre todo casos exitosos.',10],
['El camino simple hacia la riqueza','JL Collins','2016','Gasta menos de lo que ganas, invierte simple, evita deudas.','Enfocado en Estados Unidos.',11],
['La imaginación del marketing','Theodore Levitt','1983','La gente compra resultados, no productos.','Ejemplos de otra época; la idea sigue vigente.',12],
['Competing Against Luck','Clayton Christensen y otros','2016','Descubre el trabajo para el que te contratan.','Los casos se eligen porque calzan con la teoría.',12],
['Estrategia competitiva','Michael Porter','1980','Elige dónde competir y qué no hacer.','Denso y pensado para empresas grandes.',12]
];

const GLOSARIO = [
['APV','Ahorro previsional voluntario, con beneficio tributario.'],['CMF','Comisión para el Mercado Financiero: el regulador chileno.'],['IPSA','Índice con las principales acciones de la Bolsa de Santiago.'],['TPM','Tasa de política monetaria: la fija el Banco Central y mueve las demás tasas.'],['UF','Unidad que sube con la inflación.'],['UTM','Unidad tributaria mensual, usada en impuestos y topes.'],
['Activo','Algo que tienes y vale. Para Kiyosaki, algo que además te pone plata en el bolsillo.'],['Acción','Un pedacito de una empresa.'],['Ahorro automático','Transferencia programada que se hace sola.'],['Bono','Le prestas plata a un gobierno o empresa y te paga intereses.'],['Comisión','Lo que te cobran por administrar o mover tu plata.'],['Diversificar','Repartir para que un solo golpe no te hunda.'],['ETF','Fondo que se compra y vende en la bolsa como una acción.'],['Flujo de caja','Lo que entra menos lo que sale cada mes.'],['Fondo de emergencia','Plata separada para imprevistos.'],['Fondo índice','Fondo que copia a todo un mercado, con bajo costo.'],['Inflación','Subida general de precios. Tu plata compra menos.'],['Interés compuesto','Ganar intereses sobre los intereses.'],['Liquidez','Qué tan rápido puedes convertir algo en efectivo sin perder.'],['Margen','Lo que te queda de cada venta después de los costos.'],['Pago mínimo','Lo menos que puedes pagar de una tarjeta. Alarga la deuda.'],['Pasivo','Lo que debes. Para Kiyosaki, lo que te saca plata del bolsillo.'],['Patrimonio neto','Lo que tienes menos lo que debes.'],['Rentabilidad','Cuánto ganó o perdió una inversión, en porcentaje.'],['Riesgo','Posibilidad de perder o de no llegar a la meta.'],['Tasa de interés','El precio de pedir plata prestada, o lo que te pagan por prestarla.']
];
