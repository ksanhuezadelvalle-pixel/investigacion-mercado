// Contenido fijo: categorías, reglas de comercios, ejercicios y alimentos.
const CATS=['Vivienda','Supermercado','Restaurantes','Transporte','Cuentas y suscripciones','Salud','Compras','Entretenimiento','Otros','Ingreso','Entre mis cuentas'];
const NOGASTO=['Ingreso','Entre mis cuentas'];
const COL=['#c3aeff','#ff8a66','#ffd166','#7fd8e8','#ff9ec7','#a5e3b5','#8f7ae0','#f3c9a0','#d6d0e6'];
const REGLAS=[
['Entre mis cuentas',/pago (de )?(tarjeta|tc\b)|traspaso (a|de|entre) (mi|cuenta|propi)|cuenta propia|pago tarj|abono tarjeta/],
['Vivienda',/arriendo|dividendo|gastos? comun|alquiler|renta\b|hipotec/],
['Supermercado',/lider|jumbo|unimarc|santa isabel|tottus|acuenta|supermerc|walmart|soriana|exito|carrefour|almacen|minimarket/],
['Restaurantes',/restaur|rappi|uber ?eats|pedidos ?ya|cafe|coffee|starbucks|mcdonald|burger|pizza|sushi|didi ?food|panaderia/],
['Transporte',/uber|cabify|didi|copec|shell|petrobras|aramco|metro\b|\bbip\b|peaje|autopista|estacionam|bencina|gasolin|parking/],
['Cuentas y suscripciones',/netflix|spotify|disney|hbo|youtube|google|apple\.com|icloud|entel|movistar|claro|wom\b|\bvtr\b|enel|aguas|metrogas|internet|seguro|openai|claude/],
['Salud',/farmac|cruz verde|salcobrand|ahumada|clinica|doctor|dental|isapre|fonasa|laboratorio/],
['Entretenimiento',/cine|steam|playstation|xbox|ticket|puntoticket|teatro|bar\b/],
['Compras',/falabella|ripley|paris\b|mercado ?libre|mercadopago|amazon|aliexpress|shein|temu|zara|h&m|ikea|sodimac|easy\b/]];

// k: tipo de carga (c=cuerpo, m=mancuernas, b=barra). s: segundos en vez de repeticiones.
const EX={
goblet:{n:'Sentadilla con mancuerna al pecho',lo:10,hi:15,k:'m',t:'Baja en 3 segundos, talones apoyados.'},
sentbar:{n:'Sentadilla con barra',lo:8,hi:12,k:'b',t:'Sin soporte de seguridad, usa un peso que puedas dejar solo.'},
flex:{n:'Flexiones de brazos',lo:6,hi:12,k:'c',t:'Si no llegas a 6, apoya las manos en una mesa firme.'},
remodb:{n:'Remo con mancuerna',lo:8,hi:15,k:'m',t:'Espalda recta, lleva el codo hacia la cadera.'},
remobar:{n:'Remo con barra',lo:8,hi:12,k:'b',t:'Inclina el tronco y mantén la espalda recta.'},
domi:{n:'Dominadas',lo:3,hi:8,k:'c',t:'¿Aún no salen? Sube con ayuda de una silla y baja en 5 segundos.'},
press:{n:'Press de hombros con mancuernas',lo:8,hi:12,k:'m',t:'Aprieta el abdomen y no arquees la espalda.'},
plancha:{n:'Plancha',lo:20,hi:45,k:'c',s:1,t:'Cuerpo en línea recta, sin hundir la cadera.'},
rumano:{n:'Peso muerto rumano con mancuernas',lo:10,hi:15,k:'m',t:'Lleva la cadera atrás, con las rodillas apenas flectadas.'},
rumbar:{n:'Peso muerto rumano con barra',lo:8,hi:12,k:'b',t:'La barra baja pegada a las piernas.'},
zanc:{n:'Zancada hacia atrás, por pierna',lo:8,hi:12,k:'m',t:'Apóyate en una pared si pierdes el equilibrio.'},
piso:{n:'Press de pecho en el suelo',lo:10,hi:15,k:'m',t:'Pausa un segundo con los codos en el suelo.'},
curl:{n:'Curl de bíceps',lo:10,hi:15,k:'m',t:'Codos quietos junto al cuerpo.'},
puente:{n:'Puente de glúteos',lo:12,hi:20,k:'c',t:'Aprieta arriba durante 2 segundos.'}};
const SES={
a:{n:'Fuerza A',d:'Unos 40 minutos. Descansa 60 a 90 segundos entre series.'},
b:{n:'Fuerza B',d:'Unos 40 minutos. Descansa 60 a 90 segundos entre series.'},
z:{n:'Trotadora suave',d:'Ritmo en que todavía puedas conversar.',p:['5 min de caminata suave','25 min de caminata rápida, con inclinación de 1 a 3 %','5 min bajando el ritmo'],min:35},
i:{n:'Trotadora por intervalos',d:'El tramo rápido es exigente, pero controlado.',p:['5 min de caminata suave','8 veces: 1 min de trote y 90 s de caminata','5 min bajando el ritmo'],min:30}};
const PLAN={3:['a','z','b'],4:['a','z','b','i'],5:['a','z','b','i','a']};

// [kcal, proteína] por 100 g, valores aproximados; tercero: qué evita. c carne, p pescado, h huevo, l lácteos, g gluten, n frutos secos o maní
const FOOD={'avena':[380,13,'g'],'leche descremada':[35,3.4,'l'],'plátano':[89,1.1,''],'huevo':[143,12.6,'h'],'pan integral':[250,10,'g'],'palta':[160,2,''],'yogur griego natural':[73,10,'l'],'frutos rojos':[50,.8,''],'nueces':[654,15,'n'],'pechuga de pollo cocida':[165,31,'c'],'arroz cocido':[130,2.7,''],'ensalada':[20,1.2,''],'aceite de oliva':[884,0,''],'lentejas cocidas':[116,9,''],'atún al agua':[116,26,'p'],'papa cocida':[87,1.9,''],'carne magra cocida':[200,28,'c'],'quínoa cocida':[120,4.4,''],'salmón cocido':[206,22,'p'],'verduras salteadas':[50,2,''],'fideos integrales cocidos':[149,6,'g'],'tofu firme':[144,15,''],'manzana':[52,.3,''],'garbanzos cocidos':[164,8.9,''],'mantequilla de maní':[588,25,'n']};
const MEALS={
Desayuno:[['Huevos con pan y palta',{'huevo':150,'pan integral':70,'palta':50}],['Avena con yogur y fruta',{'avena':50,'yogur griego natural':200,'frutos rojos':100}],['Avena con leche y maní',{'avena':60,'leche descremada':250,'mantequilla de maní':20,'plátano':80}],['Tofu revuelto con palta y papa',{'tofu firme':180,'palta':50,'papa cocida':120}]],
Almuerzo:[['Pollo con arroz y ensalada',{'pechuga de pollo cocida':170,'arroz cocido':180,'ensalada':150,'aceite de oliva':10}],['Lentejas con arroz y ensalada',{'lentejas cocidas':300,'arroz cocido':120,'ensalada':150,'aceite de oliva':10}],['Carne magra con papas',{'carne magra cocida':150,'papa cocida':250,'ensalada':150,'aceite de oliva':8}],['Atún con quínoa',{'atún al agua':160,'quínoa cocida':200,'ensalada':150,'aceite de oliva':12}]],
Colación:[['Yogur con nueces',{'yogur griego natural':200,'nueces':15}],['Manzana con garbanzos tostados',{'manzana':150,'garbanzos cocidos':80}],['Pan con huevo',{'pan integral':40,'huevo':100}]],
Cena:[['Salmón con papas y verduras',{'salmón cocido':140,'papa cocida':180,'verduras salteadas':200}],['Tortilla de verduras con pan',{'huevo':180,'verduras salteadas':200,'pan integral':50}],['Fideos con pollo',{'fideos integrales cocidos':180,'pechuga de pollo cocida':130,'verduras salteadas':150}],['Tofu salteado con arroz',{'tofu firme':200,'arroz cocido':150,'verduras salteadas':200}]]};
