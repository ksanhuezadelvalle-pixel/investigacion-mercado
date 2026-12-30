// Contenido del curso. {100} se convierte en un monto en la moneda elegida.
// Tarjetas: i idea · mito verdadero/falso · sort clasificar · q pregunta · calc calculadora · w escribir. La misión (m) siempre va al final.
const MUNDOS = [
{ n:'Entiende tu plata', premio:'gafas', pn:'Lentes para ver claro', libros:'La psicología del dinero · Hábitos atómicos · Los secretos de la mente millonaria', l:[
 { n:'Tu saldo te engaña', c:[
  {t:'i',h:'Lo que ves en el banco no es todo tuyo',p:'<p>Llega tu ingreso y ves <b>{1000}</b>. Parece harto.</p><p>Pero una parte ya tiene dueño: arriendo, luz, súper y cuotas. Si eso suma {800}, tuyos de verdad son <b>{200}</b>.</p>'},
  {t:'i',h:'La cuenta que lo ordena todo',p:'<p>Son tres pasos:</p><p><b>Lo que tengo</b><br>− <b>lo que falta pagar</b><br>÷ <b>los días hasta tu próximo ingreso</b></p><p>Con {200} para 20 días, son {10} al día. Esa es la idea del número grande que ves en “Hoy”.</p>'},
  {t:'sort',h:'¿Ya tiene dueño o es libre?',cats:['Tiene dueño','Libre'],it:[['La cuenta de la luz que vence el viernes',0,'La vas a pagar sí o sí. Réstala desde ya.'],['La cuota de algo que compraste hace 3 meses',0,'Lo compraste antes, pero lo pagas con la plata de ahora.'],['Lo que queda después de pagar y guardar',1,'Esto sí lo puedes gastar tranquila, sin culpa.'],['El súper que pagarás el próximo mes',0,'Todavía no sale de tu cuenta, pero ya lo debes.']]},
  {t:'q',q:'Tienes {300}. Debes pagar {200} esta semana y faltan 10 días para tu próximo ingreso. ¿Cuánto puedes gastar al día?',o:['{30}','{10}','{300}'],r:1,w:'{300} menos {200} son {100}. En 10 días, {10} diarios.'}],
  m:['Abre “Hoy” y revisa si falta anotar un pago que venga pronto.',2]},
 { n:'Paga sin tener que acordarte', c:[
  {t:'i',h:'Tenías la plata, pero se te pasó la fecha',p:'<p>Podías pagar los {60} de la tarjeta. Solo se te olvidó. Resultado: intereses, llamadas de cobranza y un mal rato.</p><p>Prometer “el próximo mes me acuerdo” no lo arregla. Lo arregla un <b>pago automático</b>, o una alarma dos días antes.</p>'},
  {t:'i',h:'Ponle precio a los olvidos',p:'<p>Una suscripción que no usas: {8} al mes, <b>{96} al año</b>.</p><p>Un cobro por atraso de {10} cada dos meses: <b>{60} al año</b>.</p><p>Son {156} y no disfrutaste nada. Con TDAH pasa más seguido, así que conviene que lo recuerde el celular y no tú.</p>'},
  {t:'sort',h:'¿Depende de tu memoria o funciona solo?',cats:['De mi memoria','Funciona solo'],it:[['“Este mes sí me voy a acordar de pagar”',0,'Hasta que tengas una semana complicada.'],['Pago automático de la luz',1,'Pasa aunque estés en otra.'],['Borrar la tarjeta guardada en la tienda online',1,'Tener que ir a buscarla te da tiempo para pensar.'],['“Voy a gastar menos y ya”',0,'¿En qué? ¿Cuánto? Sin eso, dura hasta el martes.'],['Alarma dos días antes de cada vencimiento',1,'Te avisa cuando todavía alcanzas a pagar.']]},
  {t:'q',q:'Siempre se te pasa la cuenta del agua. ¿Qué arreglo dura más?',o:['Anotarla en un papel','Enojarme conmigo','Activar el pago automático'],r:2,w:'Lo haces una vez y deja de ser un problema. Solo cuida que haya saldo ese día.'}],
  m:['Elige UNA cuenta que se te olvida y actívale pago automático o una alarma.',5]},
 { n:'¿Por qué compraste eso?', c:[
  {t:'i',h:'Son las 10 de la noche y compraste otra vez',p:'<p>No necesitabas nada. Estabas cansada, aburrida o querías un premio después de un día pesado.</p><p>Casi nadie compra solo por el producto. Muchas veces compramos para <b>sentirnos mejor</b> un rato. Saber cuándo te pasa ya es la mitad de la solución.</p>'},
  {t:'i',h:'Cambia el momento, no tu personalidad',p:'<p>¿Compras de noche en la cama? El celular se carga <b>fuera de la pieza</b>.</p><p>¿Pides delivery cuando llegas muerta? Ten <b>dos comidas listas</b> en el congelador.</p><p>¿Compras por culpa con los niños? Prueba con <b>una hora contigo</b>: es gratis y la recuerdan más.</p>'},
  {t:'w',h:'Encuentra tu momento peligroso',p:'Piensa en tu última compra que no usaste.',f:[['gat','Suelo comprar de más cuando…','Ej.: los niños ya se durmieron'],['gatplan','La próxima vez voy a…','Ej.: dejarlo en el carrito hasta mañana']]},
  {t:'sort',h:'¿Qué había detrás de esta compra?',cats:['Una necesidad','Una emoción'],it:[['Zapatos, porque se rompieron los únicos del colegio',0,'Hacían falta.'],['Un tercer termo, porque estaba en oferta',1,'La emoción de ganar una oferta.'],['Delivery, el día que discutiste con alguien',1,'Era consuelo. Se entiende, y conviene darse cuenta.'],['Remedios para la fiebre',0,'Eso no se discute.']]},
  {t:'q',q:'Descubriste que compras de más los domingos en la noche. ¿Qué haces?',o:['Prometer que nunca más','Dejar todo en el carrito y decidir el lunes','Cerrar todas mis cuentas'],r:1,w:'El lunes, con la cabeza fresca, la mitad de las cosas deja de parecer urgente.'}],
  m:['Revisa tus últimas 5 compras y marca cuáles fueron por emoción. Solo mira.',4]}]},

{ n:'Del deseo a la meta', premio:'gorra', pn:'Gorra de explorador', libros:'Piense y hágase rico', l:[
 { n:'De “quiero viajar” a cuánto al mes', c:[
  {t:'i',h:'“Quiero viajar” no se puede pagar',p:'<p>“Un viaje de <b>{900}</b> en <b>septiembre</b>” sí. Si faltan 9 meses, son <b>{100} al mes</b>.</p><p>De golpe dejó de ser un sueño: ahora sabes si te alcanza, si hay que buscar algo más barato o si conviene ir en noviembre.</p>'},
  {t:'sort',h:'¿Deseo o meta?',cats:['Deseo','Meta'],it:[['Quiero ser rico',0,'¿Cuánto es rico? ¿Cuándo?'],['Juntar {600} para el 30 de junio',1,'Número y fecha. Listo.'],['Ahorrar más',0,'Si ahorras una moneda, ¿ya cumpliste?'],['Pagar la tarjeta en 5 meses, {80} al mes',1,'Se puede revisar cada mes.']]},
  {t:'calc',id:'meta',h:'Arma tu primera meta',p:'Elige algo que puedas lograr en 3 meses o menos. Las metas cortas dan victoria rápida.'},
  {t:'q',q:'Tu meta sale a {200} al mes y solo te sobran {100}. ¿Qué haces?',o:['La abandono, no sirvo para esto','Alargo el plazo o achico el monto','Pido un préstamo para cumplirla'],r:1,w:'La meta se ajusta a tu vida. Ajustar no es fracasar.'}],
  m:['Crea tu primera meta en “Mi dinero”, con monto y fecha.',3]},
 { n:'Decide antes de que llegue la plata', c:[
  {t:'i',h:'El día que entra la plata, todo parece posible',p:'<p>Compras algo, pagas, prestas, sales a comer. Al tercer día no sabes qué pasó.</p><p>La solución es decidir <b>antes</b>, cuando la cuenta todavía está vacía: “<b>Si</b> entra la plata, <b>entonces</b> primero paso {50} a mi ahorro”.</p>'},
  {t:'i',h:'Tres reglas que puedes copiar',p:'<p><b>Si</b> algo cuesta más de {50}, <b>entonces</b> espero un día.</p><p><b>Si</b> me piden plata prestada, <b>entonces</b> digo “déjame revisar y te aviso”.</p><p><b>Si</b> me llega un pago extra, <b>entonces</b> guardo la mitad.</p>'},
  {t:'w',h:'Arma el tuyo',p:'Usa una señal que ya exista en tu vida.',f:[['si','Si…','Ej.: llega mi sueldo'],['entonces','entonces…','Ej.: transfiero {50} a mi ahorro']]},
  {t:'q',q:'¿Cuál es el mejor plan si-entonces?',o:['Si tengo ganas, ordeno mis cuentas','Si es domingo y tomo café, reviso mis gastos 10 min','Si gasto mucho, entonces me porto mejor'],r:1,w:'Señal clara y acción pequeña. “Ganas” no es una señal confiable.'}],
  m:['Pon una alarma con tu si-entonces como título.',2]},
 { n:'Hablar de plata sin pelear', c:[
  {t:'i',h:'La conversación que todos evitan',p:'<p>Quién paga el colegio. Cuánto pone cada uno en Navidad. La plata que prestaste y no vuelve.</p><p>Si no se habla, alguien termina pagando de más y con rabia. Y casi siempre es <b>quien no quiso incomodar</b>.</p>'},
  {t:'i',h:'Hecho, número y pedido',p:'<p>“<b>En marzo empieza el colegio</b>. Uniformes y útiles son <b>{180}</b>. <b>¿Puedes poner la mitad antes del 20?</b>”</p><p>Sin reproches, sin “siempre” ni “nunca”. Un hecho, un número y algo que la otra persona pueda responder con sí o no.</p>'},
  {t:'sort',h:'¿Ayuda o enciende la pelea?',cats:['Enciende','Ayuda'],it:[['“Tú nunca pones nada”',0,'Ahora van a discutir el “nunca”, no la plata.'],['“La cuenta fue {90}. Te tocan {45}”',1,'Claro y fácil de comprobar.'],['Mandarlo por escrito, con la boleta',1,'Queda registro y nadie depende de la memoria.'],['Conversarlo a las 11 de la noche, con cansancio',0,'Mejor mañana, con hora acordada.']]},
  {t:'w',h:'¿Con quién tienes algo pendiente?',p:'Pareja, ex, hermana, socia, amiga. También puede ser quien te acompañe a ordenar tus cuentas.',f:[['aliado','Voy a hablar con…','Nombre']]},
  {t:'q',q:'Tu hermana te debe {80} hace meses. ¿Qué le escribes?',o:['Nada, me da vergüenza','“Hola, ¿me puedes devolver los {80} este viernes, o en dos partes?”','“Con razón nadie te presta plata”'],r:1,w:'Monto, fecha y una salida fácil. No es pesado: es claro.'}],
  m:['Escribe el mensaje con hecho, número y pedido. Mándalo cuando estés lista.',5]}]},

{ n:'Que te quede algo tuyo', premio:'corbata', pn:'Corbatín de negocios', libros:'Padre rico, padre pobre · El millonario de la puerta de al lado', l:[
 { n:'¿Te da plata o te la quita?', c:[
  {t:'i',h:'El auto de {6000} no cuesta {6000}',p:'<p>Cuota {180}, bencina {90}, seguro {35}. Son <b>{305} todos los meses</b>, sin contar arreglos ni permiso de circulación.</p><p>Quizás lo necesitas y vale cada peso. El error es mirar solo la cuota.</p>'},
  {t:'sort',h:'¿Te quita o te da plata cada mes?',cats:['Me quita','Me da'],it:[['Auto para pasear, comprado a crédito',0,'Cuota, bencina, seguro y además pierde valor.'],['Depósito que paga intereses',1,'Poco, pero entra.'],['Pieza que arriendas y deja ganancia después de gastos',1,'Entra más de lo que sale.'],['La casa donde vives',0,'Te da techo y puede subir de precio, pero cada mes hay que ponerle plata.'],['Celular de último modelo en 24 cuotas',0,'Salvo que trabajes con él y te genere más de lo que cuesta.'],['Fondo que reparte o acumula ganancias',1,'Trabaja mientras duermes, con altos y bajos.']]},
  {t:'i',h:'En simple: activo y pasivo',p:'<p>Robert Kiyosaki, el de <i>Padre rico, padre pobre</i>, llama <b>activo</b> a lo que pone plata en tu bolsillo y <b>pasivo</b> a lo que la saca.</p><p>No todo pasivo es malo. Úsalo como pregunta antes de comprar: <b>¿cuánto me va a costar cada mes?</b></p>'},
  {t:'q',q:'Compras un horno por {300} para vender queques. Después de ingredientes y luz te quedan {60} al mes. ¿Qué es?',o:['Un gasto, como todo electrodoméstico','Algo que te da plata: en 5 meses se pagó solo','Depende del color'],r:1,w:'{300} dividido en {60} son 5 meses. Desde el sexto, es ganancia.'}],
  m:['Elige una cosa tuya y suma cuánto te cuesta al mes, con todo incluido.',3]},
 { n:'Ganas más y no te sobra', c:[
  {t:'i',h:'Te subieron {150} y no te sobra nada',p:'<p>Plan de celular mejor: {20}. Más delivery: {60}. Una cuota nueva: {70}. Suma <b>{150}</b>.</p><p>No hiciste nada loco. Tus gastos crecieron calladitos hasta el tamaño de tu ingreso. Le pasa a casi todo el mundo.</p>'},
  {t:'rata',h:'Mira el recorrido de la plata',p:'Toca cada persona. Todas ganan {1000}.'},
  {t:'i',h:'Mitad para ti, mitad para tu futuro',p:'<p>Cuando te entre más plata, guarda <b>la mitad de lo nuevo</b> antes de acostumbrarte a gastarla.</p><p>De {150} extra, {75} se van al ahorro y {75} los disfrutas. Vives mejor y además avanzas.</p>'},
  {t:'q',q:'Te suben el sueldo en {100}. ¿Qué te saca de la rueda?',o:['Cambiar el auto, total ahora puedo','Guardarlo todo y sufrir','Automatizar {50} a ahorro y disfrutar {50}'],r:2,w:'Avanzas y lo disfrutas. Un plan que duele se abandona.'}],
  m:['Piensa en tu último aumento o ingreso extra. ¿A dónde se fue? Anótalo.',2]},
 { n:'Cuánto tienes de verdad', c:[
  {t:'i',h:'¿Quién está mejor?',p:'<p>Camila anda en auto nuevo y tiene el último celular. Sus cosas valen {3000} y debe <b>{9000}</b>.</p><p>Rosa anda en micro. No debe nada y tiene <b>{2000}</b> guardados.</p><p>Camila está {6000} bajo cero. Rosa va ganando por {8000}, y nadie lo nota.</p>'},
  {t:'calc',id:'patrimonio',h:'Tu patrimonio neto',p:'Lo que tienes menos lo que debes. Puede dar negativo. Es solo tu punto de partida.'},
  {t:'i',h:'“Endéudate para invertir”: cuidado',p:'<p>Lo vas a ver en videos y cursos. Funciona hasta que sale mal: pierdes la inversión y <b>la cuota sigue llegando</b>.</p><p>Si recién partes, invierte solo plata tuya y que no necesites pronto.</p>'},
  {t:'q',q:'Ana gana {2500}, tiene {4000} y debe {10000}. Beto gana {700}, tiene {3000} y no debe nada. ¿Quién tiene más?',o:['Ana, porque gana más','Beto','Los dos igual'],r:1,w:'Beto tiene {3000}. Ana tiene {4000} menos {10000}: está {6000} bajo cero.'}],
  m:['Pon en el calendario repetir este cálculo en 3 meses.',1]}]},

{ n:'El detective de gastos', premio:'lupa', pn:'Lupa de detective', libros:'La bolsa o la vida · Te enseñaré a ser rico', l:[
 { n:'¿A dónde se fue la plata?', c:[
  {t:'i',h:'La plata no desaparece, sale de a poquito',p:'<p>Un café de {4}, tres veces por semana, son cerca de <b>{52} al mes</b>. Dos taxis de {6} a la semana, otros <b>{52}</b>.</p><p>No recortes nada todavía. Primero descubre a dónde se va. Después eliges qué vale la pena.</p>'},
  {t:'calc',id:'mes',h:'Tu mes en 7 números',p:'A ojo está bien. Un número aproximado hoy vale más que uno perfecto nunca.'},
  {t:'q',q:'La foto dice que gastas más de lo que ganas. ¿Primer paso?',o:['Cerrar la app y no pensar en eso','Eliminar todos los gustos desde hoy','Mirar el gasto más grande que pueda cambiar'],r:2,w:'Un cambio en algo grande rinde más que diez sacrificios chiquitos.'}],
  m:['Anota tus últimos 5 gastos en “Hoy”. Basta escribir “almuerzo 5 lucas”.',5]},
 { n:'¿Cuántas horas de vida cuesta?', c:[
  {t:'i',h:'El celular de {400} cuesta 80 horas',p:'<p>Si por cada hora te quedan {5} después de traslado y gastos, son <b>dos semanas completas</b> de trabajo.</p><p>Quizás igual lo quieres. Pero ahora sabes lo que estás cambiando.</p>'},
  {t:'calc',id:'vida',h:'Calcula tu hora real',p:'Pon el precio de algo que quieras comprar.'},
  {t:'i',h:'Si hoy no tienes sueldo, también sirve',p:'<p>Piensa cuánto demoras en juntar esa plata. Si guardas {50} al mes, algo de {200} son <b>4 meses de ahorro</b>.</p><p>La pregunta es la misma: “¿lo cambio por esto?”. Si la respuesta es un sí feliz, cómpralo sin culpa.</p>'},
  {t:'q',q:'Tu hora real vale {5}. Unas zapatillas cuestan {100}. ¿Cuánto cuestan de verdad?',o:['20 horas de tu vida','5 horas de tu vida','2 días de descanso'],r:0,w:'{100} dividido en {5} por hora son 20 horas. Ahora decide tú si valen eso.'}],
  m:['Anota tu hora real en las notas del celular. Úsala en la próxima compra.',1]},
 { n:'Presupuesto para gente que odia los presupuestos', c:[
  {t:'i',h:'Tres cajones y nada más',p:'<p>De cada {1000}: <b>{500}</b> para lo necesario, <b>{300}</b> para gustos y <b>{200}</b> para ahorro y deudas. Es una guía, no una ley.</p><p>Si hoy lo necesario se lleva {750}, ese es tu punto de partida. Mueve un poco cada mes.</p>'},
  {t:'calc',id:'cajones',h:'Reparte tu ingreso',p:'Mueve los porcentajes hasta algo que sí puedas vivir.'},
  {t:'sort',h:'¿Necesidad o gusto?',cats:['Necesidad','Gusto'],it:[['Arriendo',0,'Techo primero.'],['Tercer servicio de streaming',1,'Y está bien, si cabe en tu cajón.'],['Remedios y terapia',0,'Tu salud sostiene todo lo demás.'],['Pedir comida porque te dio lata cocinar',1,'Truco: ten 2 comidas fáciles congeladas para esos días.'],['Pasaje al trabajo',0,'Sin eso no hay ingreso.']]},
  {t:'q',q:'¿Qué forma le conviene más a una mente inquieta?',o:['Anotar cada peso en 42 categorías','Una cuenta para pagos fijos y otra para gastar libre','No mirar y confiar'],r:1,w:'Dos cuentas hacen el presupuesto por ti. Si la de gasto está en cero, ya tienes tu respuesta.'}],
  m:['Averigua si tu banco permite abrir una segunda cuenta gratis.',4]}]},

{ n:'Págate primero', premio:'frasco', pn:'Frasco de ahorros', libros:'El hombre más rico de Babilonia · El millonario automático', l:[
 { n:'Guarda antes de gastar', c:[
  {t:'i',h:'Si esperas a que sobre, no sobra',p:'<p>Casi todos hacen esto: gastan y guardan lo que quede. Suele quedar cero.</p><p>Dalo vuelta: entra la plata, <b>separas tu ahorro</b> y vives con el resto. La misma plata, otro orden y otro final.</p>'},
  {t:'i',h:'¿Y si 10% es mucho?',p:'<p>De {900}, el 10% son {90}. Si te ahoga, parte con 2%: <b>{18}</b>.</p><p>En un año son {216}. No te cambia la vida, pero ya eres alguien que ahorra, y subir de 2% a 4% es mucho más fácil que partir.</p>'},
  {t:'calc',id:'pagate',h:'¿Con cuánto empiezas?',p:'Si 10% te ahoga, parte con 1%. Lo primero es instalar el hábito.'},
  {t:'q',q:'¿Cuándo conviene ahorrar?',o:['A fin de mes, con lo que sobre','Cuando gane más','El mismo día que entra la plata'],r:2,w:'Antes de que se mezcle con el resto. Lo que no ves, no lo gastas.'}],
  m:['Transfiere hoy una cantidad ridículamente pequeña a tu ahorro. Lo que sea.',2]},
 { n:'Ahorra sin acordarte', c:[
  {t:'i',h:'{20} que nunca viste',p:'<p>Programas {20} automáticos para el día en que te pagan. No lo decides, no lo sientes, no se te olvida.</p><p>En un año hay <b>{240}</b> esperándote. Si lo hubieras tenido que recordar 12 veces, ¿cuántas habrías cumplido?</p>'},
  {t:'orden',h:'Ordena tu día de pago',p:'Toca los pasos en el orden en que deberían pasar.',it:['Entra el sueldo','Sale el ahorro automático','Se pagan cuentas y deudas','Lo que queda pasa a tu cuenta de gasto','Gastas eso tranquilo']},
  {t:'i',h:'¿Tu ingreso cambia o a veces se atrasa?',p:'<p>Entonces no programes una fecha fija: separa un <b>porcentaje cada vez que te llega plata</b>. De {300}, un 5% son {15}. De {800}, son {40}.</p><p>En los meses buenos guardas más, y eso te sostiene en los flojos.</p>'},
  {t:'q',q:'¿Qué día programas la transferencia?',o:['El día que cobras o el siguiente','El último día del mes','Cuando me acuerde'],r:0,w:'Pegada al ingreso. Deja un día de margen por si el depósito se atrasa.'}],
  m:['Programa una transferencia automática, aunque sea mínima.',5]},
 { n:'El colchón que te deja dormir', c:[
  {t:'i',h:'Se rompió el refrigerador: {250}',p:'<p><b>Con colchón:</b> te da rabia, lo pagas y sigues.</p><p><b>Sin colchón:</b> son 12 cuotas con interés y otro mes apretado.</p><p>Parte por medio mes de gastos esenciales. Después, de a poco, llega a entre 3 y 6 meses.</p>'},
  {t:'calc',id:'fondo',h:'Tu número de tranquilidad',p:'Solo gastos esenciales: techo, comida, cuentas, salud, transporte.'},
  {t:'sort',h:'¿Es emergencia?',cats:['No','Sí'],it:[['Oferta 60% que termina hoy',0,'Eso es urgencia fabricada.'],['Se rompió el refrigerador',1,'Necesario e inesperado.'],['Navidad',0,'Llega todos los años. Eso es un gasto planificado.'],['Urgencia médica',1,'Para eso está.'],['Entradas a un concierto',0,'Sale del cajón de gustos.']]},
  {t:'q',q:'¿Dónde guardas el fondo?',o:['En acciones, para que crezca','En una cuenta aparte, segura y de retiro rápido','En la misma cuenta con la que compro'],r:1,w:'Su trabajo es estar disponible, no crecer mucho. Aparte, para no tocarlo sin querer.'}],
  m:['Ponle nombre a tu cuenta de ahorro: “Tranquilidad” o el que quieras.',2]}]},

{ n:'Domar el impulso', premio:'audifonos', pn:'Audífonos anti ruido', libros:'Pensar rápido, pensar despacio · Hábitos atómicos · Te enseñaré a ser rico', l:[
 { n:'La pausa que ahorra', c:[
  {t:'i',h:'La caja llegó y ya no te importa',p:'<p>Lo elegiste con ganas, lo esperaste… y quedó en el clóset con etiqueta. La mejor parte era <b>buscarlo</b>.</p><p>No te prohíbas mirar. Solo pon una pausa entre <b>querer</b> y <b>pagar</b>.</p>'},
  {t:'i',h:'La regla del congelador',p:'<p>Manda el deseo a una lista con fecha.</p><p>Barato: espera <b>24 horas</b>. Caro para ti: <b>7 días</b>. Muy caro: <b>30 días</b>.</p><p>Si después de la espera lo sigues queriendo y cabe, cómpralo sin culpa.</p>'},
  {t:'hielo',h:'Tu congelador de compras',p:'Mete algo que quieras comprar ahora. Después lo encuentras en “Aprender”, dentro de “Mi Luca y mis ideas”.'},
  {t:'q',q:'Son las 2 a. m. y tienes un carrito lleno. ¿Qué haces?',o:['Lo paso al congelador y cierro la página','Compro: en cuotas ni se nota','Compro la mitad para portarme bien'],r:0,w:'El carrito sigue ahí mañana. Con sueño, el freno funciona peor.'}],
  m:['Borra tu tarjeta guardada de una tienda online.',3]},
 { n:'Trampas de vendedor', c:[
  {t:'i',h:'¿Por qué casi todo termina en 990?',p:'<p>$19.990 se siente como “diecinueve y algo”. Son <b>20 lucas</b>.</p><p>Las tiendas saben que miras rápido y decides con el primer número. Redondea siempre hacia arriba y el truco se cae.</p>'},
  {t:'sort',h:'Caza el truco',cats:['Ancla','Urgencia falsa'],it:[['Antes {200}, ahora {90}',0,'El {200} está ahí para que {90} parezca poco. Pregunta: ¿pagaría {90} si nunca hubiera visto el otro precio?'],['Quedan 2 y 14 personas lo están mirando',1,'Te apura para que no compares.'],['El plan carísimo al lado del “recomendado”',0,'Hace que el del medio parezca razonable.'],['Contador: tu oferta vence en 09:59',1,'Recarga la página y muchas veces vuelve a empezar.']]},
  {t:'i',h:'Otros tres clásicos',p:'<p><b>Cuota chiquita:</b> “solo {15} al mes”. Multiplica siempre por el total de meses.</p><p><b>Envío gratis desde…</b>: agregas algo de {20} para ahorrar {5}.</p><p><b>Prueba gratis:</b> cuenta con que se te olvide cancelar.</p>'},
  {t:'q',q:'“Llévatelo por {25} en 24 cuotas”. ¿Cuánto cuesta?',o:['{250}','{600}','{25}'],r:1,w:'{25} × 24 = {600}. El precio real siempre es el total.'}],
  m:['Busca una prueba gratis o suscripción olvidada y cancélala.',5]},
 { n:'Gastar sin culpa', c:[
  {t:'i',h:'Recorta lo que no extrañarías',p:'<p>Pagas {25} al mes en cosas que te dan igual y te niegas el café con tu amiga, que cuesta {6}. Está al revés.</p><p>Corta <b>sin pena</b> lo que no echarías de menos y gasta <b>feliz</b> en lo que de verdad disfrutas.</p>'},
  {t:'w',h:'Tu lista personal',p:'Lo que te importa a ti, no lo que “debería” importarte.',f:[['amo','Gasto feliz en…','Ej.: conciertos, café con amigos'],['dagual','Me da igual y puedo recortar…','Ej.: ropa de marca, taxis']]},
  {t:'i',h:'Tu plata para tonteras',p:'<p>Fija un monto semanal para gastar en <b>lo que sea</b>, sin explicar nada. Ponlo en una cuenta o tarjeta aparte.</p><p>Semanal es mejor que mensual: si te lo gastas el lunes, esperas días y no semanas.</p>'},
  {t:'q',q:'Te pasaste esta semana. ¿Y ahora?',o:['Tiro el plan, ya lo arruiné','Me castigo un mes sin gustos','Miro qué pasó y sigo la próxima semana'],r:2,w:'Una semana mala es un dato. Volver rápido es la habilidad que importa.'}],
  m:['Define tu monto semanal libre y escríbelo en tu celular.',2]}]},

{ n:'Salir de las deudas', premio:'capa', pn:'Capa de superhéroe', libros:'La transformación total de su dinero', l:[
 { n:'Cómo te come una deuda', c:[
  {t:'i',h:'Pagaste {20} y la deuda bajó {5}',p:'<p>Debes {500} al 3% mensual. Este mes, <b>{15} son puro interés</b>. De tus {20}, solo {5} bajaron la deuda.</p><p>Por eso pagas y pagas y parece que no se mueve. Si pones {60}, bajan {45}: nueve veces más rápido ese mes.</p>'},
  {t:'calc',id:'minimo',h:'Pagar poco o pagar un poco más',p:'Mira tu estado de cuenta para encontrar la tasa mensual.'},
  {t:'i',h:'¿Hay deuda buena?',p:'<p>Una deuda puede tener sentido si compra algo que <b>vale más o produce más</b> de lo que cuesta, con una cuota que aguantas incluso en un mes malo.</p><p>Deuda cara para consumo, casi nunca.</p>'},
  {t:'q',q:'¿Qué miras primero al pedir un crédito?',o:['Lo baja que es la cuota','El costo total que terminaré pagando','Si aprueban en 5 minutos'],r:1,w:'Una cuota baja puede esconder muchos más meses de interés. Pide el costo total por escrito.'}],
  m:['Busca la tasa de interés de tu deuda más cara. Solo encuéntrala.',5]},
 { n:'¿Qué deuda pago primero?', c:[
  {t:'i',h:'Tres deudas y {50} extra: ¿a cuál?',p:'<p>No los repartas. Paga la cuota de todas y manda <b>los {50} a una sola</b>.</p><p><b>Bola de nieve:</b> a la más chica. La terminas pronto y te animas.</p><p><b>Avalancha:</b> a la de interés más alto. Pagas menos en total.</p>'},
  {t:'calc',id:'deudas',h:'Compara con tus deudas',p:'Usa las de ejemplo o pon las tuyas. Deja en cero las que no uses.'},
  {t:'i',h:'¿Cuál te conviene?',p:'<p>La avalancha ahorra más. Pero a mucha gente <b>tachar una deuda entera</b> le da energía para seguir.</p><p>Compara las dos en la calculadora anterior. Si la diferencia es chica, elige la que sí vas a terminar.</p>'},
  {t:'q',q:'Terminaste de pagar la deuda chica, que te costaba {40} al mes. ¿Qué haces con esos {40}?',o:['Los sumo al pago de la siguiente deuda','Los gasto, me lo merezco para siempre','Saco una tarjeta nueva'],r:0,w:'Así crece la bola. Celebra una vez con algo chico y sigue rodando.'}],
  m:['Agrega tus deudas en “Mi dinero”, en “Ahorros y deudas”: a quién, cuánto y tasa.',8]},
 { n:'Si la deuda te supera', c:[
  {t:'i',h:'Hablar temprano sale más barato',p:'<p>Si no vas a poder pagar, <b>llama antes</b> de atrasarte. Pide bajar la tasa, alargar el plazo o un convenio.</p><p>Esconder los sobres no detiene los intereses. Una llamada incómoda de 15 minutos, a veces sí.</p>'},
  {t:'guion',h:'Tu guion para llamar',p:'Léelo tal cual. No hay que improvisar.',x:'Hola, soy cliente y quiero ponerme al día. Con mi situación actual puedo pagar ____ al mes. ¿Qué alternativas tienen para bajar la tasa o reorganizar la deuda? ¿Me pueden enviar la propuesta por escrito, con el costo total, antes de aceptar?'},
  {t:'mito',h:'¿Señal segura o señal de peligro?',vf:['Peligro','Segura'],it:[['Te piden pagar por adelantado para “liberar” un préstamo.',0,'Estafa típica. Un prestamista serio no pide eso.'],['La entidad figura en el registro de la CMF.',1,'Es lo primero que hay que verificar.'],['Pagar una tarjeta con otra, todos los meses.',0,'Es la señal de que toca renegociar o pedir ayuda.']]},
  {t:'q',q:'¿Cuándo pides ayuda?',o:['Cuando me embarguen','Nunca, qué vergüenza','Cuando los mínimos ya no me caben en el mes'],r:2,w:'En Chile, la Superir tiene una renegociación gratuita y sin abogado si tienes 2 o más deudas vencidas por más de 90 días que sumen más de 80 UF (hay más requisitos). Hazlo antes de que te notifiquen una demanda. Y si la angustia es grande, cuéntale también a alguien de confianza o a un profesional.'}],
  m:['Guarda el guion en tus notas, lo uses o no.',1]}]},

{ n:'Plantar plata', premio:'brote', pn:'Brote de inversor', libros:'El inversor inteligente · El pequeño libro para invertir con sentido común · Un paseo aleatorio por Wall Street', l:[
 { n:'Cuando la plata trabaja sola', c:[
  {t:'i',h:'{50} al mes, dos finales',p:'<p>En 10 años pones {6000} y tendrías cerca de <b>{7700}</b>.</p><p>En 30 años pones {18000} y tendrías cerca de <b>{40800}</b>. Más de la mitad no la pusiste tú: son <b>ganancias que generan ganancias</b>.</p><p>Es un ejemplo con 5% anual. La realidad sube y baja.</p>'},
  {t:'calc',id:'compuesto',h:'Juega con el tiempo',p:'Sube los años y mira qué parte crece más. La tasa es un supuesto, no una promesa.'},
  {t:'i',h:'La regla del 72',p:'<p>Divide <b>72</b> por la tasa anual y sabrás en cuántos años se duplica tu plata, más o menos.</p><p>Al 6%: 12 años. Al 8%: 9 años. Una deuda al 36%: se duplica en contra tuya en unos 2 años.</p>'},
  {t:'q',q:'Al 9% anual, ¿en cuánto se duplica tu plata?',o:['Unos 8 años','Unos 18 años','Un año'],r:0,w:'72 ÷ 9 = 8.'}],
  m:['Cambia los años en la calculadora: 10, 20 y 30. Cuéntale a alguien la diferencia.',3]},
 { n:'Por qué el súper sale más caro', c:[
  {t:'i',h:'El mismo carrito, más caro',p:'<p>Hoy llenas el carro del súper con {100}. Si los precios suben 4,8%, en un año el mismo carro cuesta casi <b>{105}</b>.</p><p>Eso es la <b>inflación</b>. La plata guardada en un cajón no baja en número, pero compra cada vez menos.</p>'},
  {t:'calc',id:'inflacion',h:'¿Cuánto comprará en el futuro?',p:'En Chile rondaba 4,8% anual en noviembre de 2026.'},
  {t:'orden',h:'Ordena de menos a más riesgo',p:'Toca desde lo más estable a lo más movido.',it:['Cuenta de ahorro o depósito','Fondo de bonos','Fondo de muchas acciones','Acciones de una sola empresa','Criptomoneda recién creada']},
  {t:'q',q:'Necesitas la plata en 6 meses para un tratamiento. ¿Dónde va?',o:['En acciones, seis meses alcanzan','En algo seguro y de retiro fácil','En lo que recomendó un influencer'],r:1,w:'Menos de 3 a 5 años: seguridad primero. La bolsa puede caer justo cuando la necesitas.'}],
  m:['Entra a “Invertir”, abre “Cómo está el mercado” y compara la inflación con lo que paga un depósito.',2]},
 { n:'Una empresa o quinientas', c:[
  {t:'i',h:'¿Una empresa o quinientas?',p:'<p>Pones {100} en una sola empresa y quiebra: puedes perderlo todo.</p><p>Pones {100} en un <b>fondo índice</b> con 500 empresas y quiebra una: casi no lo notas. Pagas poca comisión y no tienes que adivinar cuál será la ganadora.</p>'},
  {t:'i',h:'Ni los expertos le ganaron',p:'<p>El inversionista Warren Buffett apostó que un fondo simple, con 500 empresas, le ganaría a fondos elegidos por expertos. Duró 10 años, de 2008 a 2017.</p><div class="duelo"><p style="--w:100%"><span>Fondo índice</span><b>+125,8%</b></p><p style="--w:69.7%"><span>El mejor de los otros cinco</span><b>+87,7%</b></p></div><p>Las comisiones altas se comen la ganancia.</p>'},
  {t:'i',h:'Mirar todos los días sale caro',p:'<p>Lunes: subiste {5}, qué emoción. Martes: bajaste {8}, qué susto. Si decides con susto, vendes barato y compras caro.</p><p>Programa el aporte y mira <b>pocas veces al año</b>. Comprar y vender a diario se parece demasiado a un casino.</p>'},
  {t:'mito',h:'¿Verdadero o falso?',it:[['Un fondo índice nunca baja.',0,'Baja, y a veces mucho: en 2008 el S&P 500 cayó cerca de 37%. Por eso es para plazos largos.'],['Una comisión anual de 2% es poquita cosa.',0,'Si el mercado da 7%, te quita cerca de un tercio de la ganancia cada año.'],['Antes de invertir conviene pagar deudas caras y tener un colchón.',1,'Pagar una deuda al 30% es como ganar 30% seguro.']]},
  {t:'q',q:'Tu fondo cayó 20% y es plata para 20 años más. ¿Qué haces?',o:['Vendo todo antes de que baje más','Pido un crédito para comprar más','Sigo con mi aporte automático'],r:2,w:'Si el fondo es diversificado y el plazo sigue siendo largo, vender en pánico convierte una baja en una pérdida.'}],
  m:['Entra a “Invertir”, abre “Opciones para mirar” y lee qué puede salir mal en un fondo amplio. No compres nada.',5]},
 { n:'Caza estafas', c:[
  {t:'i',h:'Si es seguro, alto y rápido, es mentira',p:'<p>Toda inversión cambia riesgo por ganancia. Quien te promete <b>mucho</b>, <b>rápido</b> y <b>sin riesgo</b> te está mintiendo en al menos una.</p><p>La prisa es su herramienta principal. La tuya es la pausa.</p>'},
  {t:'mito',h:'¿Estafa o razonable?',vf:['Estafa','Razonable'],it:[['Gana 10% mensual garantizado con nuestro robot de trading.',0,'10% mensual equivale a más de 200% al año. Nadie puede garantizar eso.'],['Fondo regulado, 0,3% de comisión, avisa que puedes perder.',1,'Te cuenta los costos y los riesgos. Así se ve algo serio.'],['Entras con {200} y recuperas invitando a 3 amigos.',0,'Pirámide: la plata viene de los nuevos, no de un negocio.'],['Un famoso recomienda una cripto en un video y hay que entrar hoy.',0,'Puede ser un video falso y la urgencia te delata el truco.']]},
  {t:'i',h:'Tus 3 filtros',p:'<p><b>1.</b> ¿Está en el registro de la CMF?</p><p><b>2.</b> ¿Puedo explicar en una frase de dónde sale la ganancia?</p><p><b>3.</b> ¿Esperé 7 días y se lo mostré a alguien?</p><p>Un “no” y te retiras.</p>'},
  {t:'q',q:'Un amigo ya “ganó” y te muestra el retiro. ¿Qué prueba eso?',o:['Que es seguro','Poco: las estafas pagan al principio para atraer más gente','Que tengo que apurarme'],r:1,w:'Así funcionan los esquemas Ponzi. Tu amigo puede estar de buena fe y ser la carnada.'}],
  m:['Guarda cmfchile.cl en favoritos y busca ahí una empresa que te haya ofrecido invertir.',3]}]},

{ n:'Invertir en Chile', premio:'bufanda', pn:'Bufanda de inversor local', libros:'El inversor inteligente · El camino simple hacia la riqueza', l:[
 { n:'¿Dónde pongo mis primeros ahorros?', c:[
  {t:'i',h:'Tienes {500}: ¿qué opciones hay?',p:'<p><b>Depósito a plazo:</b> se los prestas al banco y sabes cuánto te devuelve y cuándo.</p><p><b>Fondo mutuo de liquidez:</b> los retiras en pocos días.</p><p><b>ETF:</b> una canasta de empresas que se compra en la bolsa. Sube y baja.</p><p><b>Acción:</b> un pedacito de una sola empresa. Lo más movido.</p>'},
  {t:'i',h:'¿Y si el banco quiebra?',p:'<p>El Estado garantiza depósitos a plazo de personas: hasta <b>200 UF por banco</b> y <b>400 UF en total</b> al año.</p><p>Esa garantía <b>no cubre</b> fondos mutuos, ETF ni acciones. En esos casos los instrumentos son tuyos, pero su valor puede bajar.</p>'},
  {t:'sort',h:'¿Para qué plazo?',cats:['Menos de 1 año','Más de 10 años'],it:[['Fondo mutuo de liquidez',0,'Se mueve poco y se rescata rápido.'],['ETF de acciones globales',1,'Puede caer fuerte, necesita tiempo.'],['Depósito a plazo a 90 días',0,'Sabes la fecha y el monto.'],['ETF que copia el IPSA',1,'En 2025 subió 57% y en 2026 quedó casi en cero. Así de movido.']]},
  {t:'q',q:'El depósito te paga 4,6% al año y la inflación es 4,8%. ¿Qué pasó con tu plata?',o:['Creció 4,6% de verdad','Casi empató con los precios','Perdí la mitad'],r:1,w:'Tienes más pesos, pero compras más o menos lo mismo. Sirve para guardar, no para hacer crecer.'}],
  m:['Compara en la web de tu banco la tasa a 30 días con la de otro banco.',5]},
 { n:'Plata que te suma el Estado', c:[
  {t:'i',h:'Guardas {100} y te suman {15}',p:'<p>Eso hace el <b>APV régimen A</b>: el Estado agrega 15% a lo que ahorras para tu pensión, con un tope de 6 UTM al año. Suele convenir si pagas poco impuesto o nada.</p><p>El <b>régimen B</b> te descuenta impuestos. Suele convenir con sueldos altos.</p>'},
  {t:'i',h:'Pero es plata de largo plazo',p:'<p>Si retiras antes de pensionarte pierdes la bonificación (A) o pagas un impuesto con recargo (B).</p><p>Por eso el APV va <b>después</b> de tu fondo de emergencia, nunca en su lugar.</p>'},
  {t:'i',h:'Lo que cambia en 2027',p:'<p>Si vendes con ganancia ciertas acciones y fondos, antes pagabas <b>10%</b> de impuesto. Desde el <b>1 de enero de 2027</b>, la Ley 21.850 lo baja a cero si cumplen el artículo 107.</p><p>Los dividendos siguen pagando. Confirma cada caso en el SII.</p>'},
  {t:'q',q:'Ahorras {600} al año en APV régimen A. ¿Cuánto pone el Estado?',o:['{6}','{90}','{300}'],r:1,w:'15% de {600} son {90}. Está bajo el tope.'}],
  m:['Si tienes sueldo, mira si pagas “impuesto único”. Si no, busca en tu AFP qué ofrece para APV o Cuenta 2.',4]},
 { n:'Tu plan por cajas', c:[
  {t:'i',h:'Cada plata tiene una fecha',p:'<p>No preguntes “¿en qué invierto?”. Pregunta <b>“¿cuándo la voy a usar?”</b></p><p><b>Caja 1</b>, menos de 1 año: liquidez.<br><b>Caja 2</b>, 1 a 5 años: renta fija, ojalá en UF.<br><b>Caja 3</b>, más de 5 años: mezcla con acciones globales.</p>'},
  {t:'i',h:'Núcleo y satélite',p:'<p><b>Núcleo</b>, 90% o más: fondos amplios y baratos, con aporte automático.</p><p><b>Satélite</b>, 10% como máximo: acciones que tú estudias. Ahí va la entretención, con un límite que no te puede hundir.</p><p>Tu cerebro busca novedad. Dale un patio de juegos con reja.</p>'},
  {t:'orden',h:'El orden de las jugadas',p:'Toca desde la primera.',it:['Que me sobre plata cada mes','Mini fondo de emergencia','Eliminar deudas caras','Fondo de 3 a 6 meses','Invertir por cajas']},
  {t:'q',q:'Debes {500} en la tarjeta al 3% mensual y te sobran {100}. ¿Dónde rinden más?',o:['Un ETF que subió 20%','Un depósito a plazo','Pagando la tarjeta'],r:2,w:'Dejas de pagar cerca de 43% al año, seguro. Ninguna inversión sana te promete eso.'}],
  m:['Entra a “Invertir”, abre “Mi mezcla ideal” y elige cuándo usarás la plata.',3]},
 { n:'Antes de comprar una acción', c:[
  {t:'i',h:'¿Comprarías un almacén sin ver sus cuentas?',p:'<p>Preguntarías cuánto vende, cuánto debe y por qué lo venden. Con una acción es igual: estás comprando <b>un pedazo de un negocio</b>.</p><p>Y paga menos de lo que crees que vale, porque te puedes equivocar.</p>'},
  {t:'i',h:'Cinco preguntas',p:'<p><b>1.</b> ¿Cómo gana plata?</p><p><b>2.</b> ¿Ganó plata en los últimos 5 años?</p><p><b>3.</b> ¿Cuánto debe comparado con lo que gana?</p><p><b>4.</b> ¿Cuántos años de utilidad pago al precio de hoy? (precio/utilidad)</p><p><b>5.</b> ¿Qué me haría vender?</p>'},
  {t:'mito',h:'¿Buena razón para comprar?',vf:['Mala','Buena'],it:[['Subió 40% el mes pasado.',0,'Eso ya pasó. No te dice cuánto vale hoy.'],['Entiendo el negocio, debe poco y el precio me parece razonable.',1,'Es un análisis. Igual puedes equivocarte, por eso el límite.'],['Reparte 12% de dividendo, regalado.',0,'Un dividendo muy alto a veces significa que el precio cayó por problemas o que fue un pago extraordinario.']]},
  {t:'q',q:'Tienes {1000} para invertir. ¿Cuánto pones como máximo en una sola acción que estudiaste?',o:['{50}, dentro de mi satélite','{1000}, si estoy muy convencido','{500} y {500} en dos acciones'],r:0,w:'Un 5% te deja aprender con plata real sin arriesgar el plan.'}],
  m:['Llena una ficha en “Invertir”, dentro de “Guía para invertir en Chile”. Sin comprar.',10]}]},

{ n:'Ganar más', premio:'maletin', pn:'Maletín de emprendedor', libros:'El cuadrante del flujo de dinero · 100 € startup', l:[
 { n:'No dependas de una sola entrada', c:[
  {t:'i',h:'¿Qué pasa con tu plata si te enfermas un mes?',p:'<p><b>Con contrato:</b> la licencia te cubre en parte.<br><b>Por tu cuenta:</b> si no trabajas, no entra.<br><b>Con un negocio que otros atienden:</b> sigue entrando.<br><b>Con inversiones:</b> también.</p><p>No hay una forma mala. Lo riesgoso es depender de <b>una sola</b>.</p>'},
  {t:'multi',h:'¿Quién es quién?',cats:['Con contrato','Por su cuenta','Negocio','Inversión'],it:[['Diseñadora freelance que, si se enferma, no factura',1,'Ella es el negocio.'],['Enfermero con contrato',0,'Vende su tiempo a cambio de estabilidad.'],['Tiene 3 lavanderías con encargados',2,'El sistema funciona sin él.'],['Recibe ganancias de un fondo',3,'La plata hace el trabajo.']]},
  {t:'i',h:'Hay un punto en que recortar no alcanza',p:'<p>Si entran {600} y lo básico cuesta {580}, puedes dejar todos los cafés del mundo y no se arregla.</p><p>Ahí el problema es <b>cuánto entra</b>. Recortar tiene un mínimo. Ganar más, no tiene techo.</p>'},
  {t:'q',q:'Quieres sumar una segunda entrada de plata. ¿Cómo partes?',o:['Dejo todo y me lanzo','Pruebo algo chico sin soltar lo que ya entra','Pido un crédito grande para partir en serio'],r:1,w:'Si resulta, crece. Si no, perdiste poco y aprendiste.'}],
  m:['Anota de cuántas partes te llega plata hoy y cuál te gustaría sumar.',2]},
 { n:'¿Por qué te pagarían?', c:[
  {t:'i',h:'Lo que a ti te sale fácil, a otro le cuesta',p:'<p>¿Te piden que organices el cumpleaños, que arregles el computador, que ayudes con las tareas? Eso ya es una pista.</p><p>Nadie te paga por saber mucho. Te pagan por <b>sacarles un problema de encima</b>.</p>'},
  {t:'w',h:'Tu mezcla',p:'No tienes que ser experto. Piensa en qué te piden ayuda.',f:[['hab1','Soy bueno o buena en…','Ej.: explicar cosas'],['hab2','Me obsesiona…','Ej.: las plantas'],['hab3','Alguien pagaría por…','Ej.: asesorar balcones por videollamada']]},
  {t:'i',h:'Pedir un aumento sin improvisar',p:'<p><b>1.</b> Anota 3 logros con número.</p><p><b>2.</b> Averigua cuánto se paga por tu cargo.</p><p><b>3.</b> Pide una cifra concreta y luego <b>quédate en silencio</b>.</p><p>Si dicen que no: “¿Qué tendría que pasar para revisarlo en 3 meses?”</p>'},
  {t:'q',q:'¿Cuál argumento convence más?',o:['“Bajé los reclamos de 30 a 12 al mes”','“Necesito más plata, todo está caro”','“Llevo mucho tiempo aquí”'],r:0,w:'Habla del valor que generas, con un número que se puede comprobar.'}],
  m:['Escribe un logro tuyo del último año que tenga un número.',4]},
 { n:'Prueba una idea en 7 días', c:[
  {t:'i',h:'Tres semanas eligiendo el logo, cero ventas',p:'<p>Nombre, colores, Instagram, tarjetas… y nadie ha comprado.</p><p>Hazlo al revés: ofrécelo hoy a <b>5 personas con precio</b>. Si alguien paga, hay negocio. Si nadie paga, te ahorraste meses.</p>'},
  {t:'calc',id:'negocio',h:'¿Deja plata de verdad?',p:'Vender mucho con margen cero es mucho trabajo gratis.'},
  {t:'orden',h:'El orden correcto',p:'Toca del primero al último.',it:['Hablar con 5 posibles clientes','Ofrecerlo con un precio','Lograr la primera venta','Entregar y pedir opinión','Recién ahí, logo y página']},
  {t:'q',q:'5 amigos dicen “¡qué buena idea!”. ¿Está validada?',o:['Sí, a todos les gustó','Sí, si además me dan likes','No, falta que alguien pague'],r:2,w:'El elogio es gratis. El pago es información.'}],
  m:['Pregúntale a una persona: “¿Qué es lo que más te complica con…?” y escucha.',5]}]},

{ n:'Tranquilidad a largo plazo', premio:'corona', pn:'Corona de tu propio reino', libros:'La bolsa o la vida · El camino simple hacia la riqueza · La psicología del dinero', l:[
 { n:'¿Cuánto es suficiente?', c:[
  {t:'i',h:'¿Cuánto necesitarías para trabajar solo si quieres?',p:'<p>Una guía conocida: <b>25 veces lo que gastas en un año</b>. Si gastas {800} al mes, son {240000}.</p><p>Asusta, lo sé. No es una tarea para mañana: es una brújula. Viene de datos históricos de Estados Unidos, así que tómala como aproximación.</p>'},
  {t:'calc',id:'libertad',h:'Calcula el tuyo',p:'Es una brújula, no una garantía. En otros países o a plazos más largos conviene apuntar más alto.'},
  {t:'i',h:'Las estaciones del camino',p:'<p>El número final asusta, así que celebra las paradas:</p><p><b>Una semana</b> de gastos guardada · <b>un mes</b> · <b>cero deudas caras</b> · <b>seis meses</b> · <b>un año</b>.</p><p>Con cada una puedes decir “no” a más cosas.</p>'},
  {t:'q',q:'Gastas {1000} al mes. ¿Tu número aproximado?',o:['{25000}','{300000}','{1000000}'],r:1,w:'{1000} × 12 = {12000} al año. Por 25 son {300000}. Si bajas tu gasto, baja la meta y además ahorras más.'}],
  m:['Entra a “Mi plan” y mira cuál es tu próxima parada.',1]},
 { n:'Que un mal día no te deje en cero', c:[
  {t:'i',h:'Te robaron el celular. ¿Y ahora?',p:'<p>El teléfono es lo de menos: ahí están tu banco, tu correo y tus claves.</p><p><b>1.</b> Llama al banco y bloquea todo.<br><b>2.</b> Pide a tu compañía bloquear el número.<br><b>3.</b> Cambia la clave del correo desde otro equipo.</p><p>Ten esos teléfonos anotados <b>fuera del celular</b>.</p>'},
  {t:'sort',h:'¿Vale la pena asegurarlo?',cats:['Mejor ahorrar','Asegurar'],it:[['Tu salud',1,'Una cuenta médica puede arruinarte.'],['La pantalla del celular',0,'Molesta, no te arruina. Para eso está tu fondo.'],['Daños a terceros con tu auto',1,'Poco probable, carísimo. Muchas veces es obligatorio.'],['Tu vida, si alguien depende de tu sueldo',1,'Si nadie depende de ti, quizás no la necesitas.'],['Garantía extendida del microondas',0,'Suele costar más de lo que vale.']]},
  {t:'i',h:'Una carpeta que te salva',p:'<p>Contratos, seguros, claves de recuperación y teléfonos del banco. Que alguien de confianza sepa <b>dónde está</b>.</p><p>Y si vendes por tu cuenta, separa una parte de cada pago para <b>impuestos</b> el mismo día. Esa plata no es tuya.</p>'},
  {t:'q',q:'La regla para decidir un seguro:',o:['Asegurar todo, por si acaso','No asegurar nada, es botar plata','Asegurar lo que me arruinaría y ahorrar para lo demás'],r:2,w:'Seguro para lo catastrófico. Fondo de emergencia para lo molesto.'}],
  m:['Anota en papel el teléfono de emergencia de tu banco y de tu compañía.',3]},
 { n:'La cita con tu plata', c:[
  {t:'i',h:'20 minutos al mes',p:'<p>No necesitas estar pendiente todos los días. Una vez al mes miras, corriges <b>una cosa</b> y sigues con tu vida.</p><p>Hazlo rico: café, música y un premio al final. Si es aburrido, no lo vas a repetir.</p>'},
  {t:'orden',h:'Los 20 minutos',p:'Toca los pasos en orden.',it:['Poner temporizador y música','Mirar saldos y deudas','Revisar el congelador y cancelar algo','Elegir UN ajuste para el mes','Premio']},
  {t:'w',h:'Agenda la primera',p:'Elige un día fácil de recordar.',f:[['cita','Mi cita será…','Ej.: primer domingo del mes, 11:00'],['premio','Mi premio será…','Ej.: helado']]},
  {t:'i',h:'Cuando se te olvide (va a pasar)',p:'<p>Vas a soltar el sistema una semana, un mes o tres. Es normal y no borra lo que avanzaste.</p><p>Regla de regreso: <b>no te pongas al día con todo</b>. Mira el saldo, haz una sola cosa y listo. Ya volviste.</p>'},
  {t:'q',q:'Llevas 2 meses sin mirar tus cuentas. ¿Qué haces?',o:['Abro el saldo y hago una sola cosa','Reconstruyo los 2 meses completos','Empiezo de cero en enero'],r:0,w:'Volver pequeño y volver hoy. Con eso el sistema sigue contigo.'}],
  m:['Crea el evento mensual repetido en tu calendario.',3]}]},

{ n:'Vende lo que sabes hacer', premio:'megafono', pn:'Megáfono de vendedor', libros:'La imaginación del marketing (Levitt) · Competing Against Luck (Christensen) · Estrategia competitiva (Porter)', l:[
 { n:'Nadie compra una torta', c:[
  {t:'i',h:'No compran la torta',p:'<p>Una mamá no compra bizcocho con manjar. Compra <b>que el cumpleaños salga lindo</b> sin cocinar hasta las 2 de la mañana.</p><p>Si vendes “torta de 20 personas”, compites por precio. Si vendes “tu único trabajo es soplar las velas”, compites por alivio.</p>'},
  {t:'i',h:'¿Contra quién compites?',p:'<p>La torta no compite solo con otras pasteleras. Compite con <b>la del súper</b>, con <b>hacerla ella misma</b> y con <b>no hacer fiesta</b>.</p><p>Cuando sabes contra qué compites, sabes qué decir: “más rica que la del súper y sin ensuciar tu cocina”.</p>'},
  {t:'sort',h:'¿Producto o resultado?',cats:['Producto','Resultado'],it:[['Clases de inglés online',0,'Dice qué es, no qué cambia.'],['Pasar tu entrevista en inglés en 6 semanas',1,'Persona, cambio y plazo.'],['Planilla de gastos',0,'¿Y para qué la querría?'],['Saber en 2 minutos si llegas a fin de mes',1,'Ese es el alivio que compran.']]},
  {t:'q',q:'¿Contra quién compite un paseador de perros?',o:['Solo contra otros paseadores','También contra “lo paseo yo, apurado y con culpa”','Contra las tiendas de mascotas'],r:1,w:'La alternativa más fuerte suele ser que la persona lo resuelva sola o no haga nada.'}],
  m:['Pregúntale a alguien que te compró algo: “¿Qué te hizo buscarlo justo ese día?”',5]},
 { n:'“Vendo de todo” no vende', c:[
  {t:'i',h:'“Vendo de todo” no se recuerda',p:'<p>“Hago tortas” se olvida. “<b>Tortas sin lactosa para cumpleaños infantiles</b>” se recuerda, y te recomiendan en el grupo de WhatsApp del curso.</p><p>Elegir a alguien significa dejar a otros afuera. Da miedo, y es lo que hace que te busquen.</p>'},
  {t:'i',h:'No compitas por ser más barata',p:'<p>Siempre aparece alguien que cobra menos, y terminas trabajando gratis.</p><p>Hay otras dos formas de ganar: <b>hacer algo distinto</b> que importe, o <b>dedicarte a un grupo</b> y conocerlo mejor que nadie.</p>'},
  {t:'mito',h:'¿Buena diferencia?',vf:['Débil','Fuerte'],it:[['“Calidad y buen servicio”',0,'Todos lo dicen, nadie lo puede comprobar.'],['“Arreglo tu notebook en 24 horas o no pagas”',1,'Concreta, comprobable y le quita riesgo.'],['“Soy el más barato”',0,'Dura hasta que llegue otro más barato.']]},
  {t:'q',q:'¿Con quién partes?',o:['Con todos, para no perder ventas','Con quienes tienen más seguidores','Con un grupo pequeño que tiene el problema con urgencia y puede pagarlo'],r:2,w:'Un grupo chico y con urgencia te enseña rápido y se recomienda entre sí.'}],
  m:['Abre el Estudio de oferta, en “Aprender” y “Casos, clases y juego”. Completa cliente y problema.',6]},
 { n:'¿Cuánto cobro?', c:[
  {t:'i',h:'Cobraste {10} y perdiste plata',p:'<p>Ingredientes {6}, envío {3} y dos horas tuyas. Te quedó <b>{1}</b> por toda la tarde.</p><p>El costo te dice bajo cuánto <b>no</b> vender. Lo que resuelves te dice hasta cuánto pueden pagarte. Y tu tiempo también es costo.</p>'},
  {t:'i',h:'Tres opciones',p:'<p>Ofrecer <b>básica, completa y premium</b> cambia la pregunta de “¿compro?” a “¿cuál compro?”.</p><p>Hazlo honesto: las tres deben ser buenas y la diferencia, clara. Una opción falsa para empujar a otra rompe la confianza.</p>'},
  {t:'calc',id:'negocio',h:'Mira el margen antes del descuento',p:'Baja el precio 20% y fíjate cuánto cae la ganancia.'},
  {t:'q',q:'Vendes en {20} y ganas {8}. Das 20% de descuento. ¿Cuánto cae tu ganancia?',o:['20%','50%','8%'],r:1,w:'El precio baja {4}, a {16}. Tu ganancia pasa de {8} a {4}: la mitad.'}],
  m:['Escribe tres versiones de tu servicio con precio.',8]},
 { n:'El mensaje que te responden', c:[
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
