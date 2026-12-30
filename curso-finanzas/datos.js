// Almacén: cada documento es {clave:{v,u}}. Gana el cambio más nuevo por clave; v:null = borrado.
// Copia local inmediata + base privada (data/users/<id>/...) cuando está disponible.
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plata=n=>{n=Math.round(+n||0);return (n<0?'−':'')+'$'+Math.abs(n).toLocaleString('es-CL')};
const corto=n=>Math.abs(n)>=1e6?(n<0?'−':'')+'$'+(Math.abs(n)/1e6).toLocaleString('es-CL',{maximumFractionDigits:1})+' M':plata(n);
const dec=(n,d=1)=>(+n).toLocaleString('es-CL',{maximumFractionDigits:d});
const tx=s=>s.replace(/\{(\d+)\}/g,(_,n)=>plata(n*1000));
const aNum=s=>+String(s).replace(/\D/g,'')||0, aPct=s=>+String(s).replace(',','.').replace(/[^\d.-]/g,'')||0;
const dosd=n=>String(n).padStart(2,'0'), fechaISO=(d=new Date())=>`${d.getFullYear()}-${dosd(d.getMonth()+1)}-${dosd(d.getDate())}`, mesISO=(d=new Date())=>fechaISO(d).slice(0,7);
const deISO=s=>new Date(+s.slice(0,4),+s.slice(5,7)-1,+(s.slice(8,10)||1));
const verFecha=(s,o={day:'numeric',month:'long'})=>/^\d{4}-\d\d/.test(s||'')?deISO(s).toLocaleDateString('es-CL',o):String(s||'');
const mesMas=(m,n)=>{const d=deISO(m);d.setMonth(d.getMonth()+n);return mesISO(d)};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const DB={docs:{},ref:null,listo:false,sucio:{},ocupado:{},t:{},
 doc(n){if(!this.docs[n]){let d={};try{d=JSON.parse(localStorage.getItem('pse:'+n))||{}}catch{}this.docs[n]=d}return this.docs[n]},
 get(n,k,def){const e=this.doc(n)[k];return e&&e.v!=null?e.v:def},
 lista(n,pre){return Object.entries(this.doc(n)).filter(([k,e])=>k.startsWith(pre+'-')&&e.v!=null).map(([k,e])=>({id:k,...(typeof e.v==='object'?e.v:{v:e.v})}))},
 set(n,k,v){this.doc(n)[k]={v:v===undefined?null:v,u:Date.now()};this.local(n);this.sube(n)},
 local(n){try{localStorage.setItem('pse:'+n,JSON.stringify(this.docs[n]))}catch{}},
 mezcla(n,r){const l=this.doc(n);let cambio=false,falta=false;for(const k in r)if(r[k]&&(!l[k]||r[k].u>l[k].u)){l[k]=r[k];cambio=true}for(const k in l)if(!r[k]||l[k].u>r[k].u)falta=true;if(cambio)this.local(n);return{cambio,falta}},
 sube(n){this.sucio[n]=1;if(!this.listo)return;clearTimeout(this.t[n]);this.t[n]=setTimeout(()=>this.envia(n),900)},
 async envia(n){if(this.ocupado[n]||!this.sucio[n])return;this.ocupado[n]=1;this.sucio[n]=0;let ok=true;
  try{await this.ref.doc(n).set({k:JSON.parse(JSON.stringify(this.docs[n]))});nube('Guardado en tu cuenta. Solo tú lo ves.')}catch(e){ok=false;this.sucio[n]=1;nube('Guardado en este navegador. Reintentando con tu cuenta.')}
  this.ocupado[n]=0;if(this.sucio[n])this.t[n]=setTimeout(()=>this.envia(n),ok?900:15000)}
};
const nube=t=>{$('#nube').textContent=t};
const PUB={noticias:[],mercado:null,radar:null,senales:null,universo:null,estado:'carga'};
async function traePublico(alCambiar){try{const r=await fetch('publico.json',{cache:'no-cache'});if(!r.ok)throw 0;Object.assign(PUB,await r.json(),{estado:'ok',hora:Date.now()})}catch{if(PUB.estado!=='ok')PUB.estado='sin'}alCambiar('pub')}
async function conecta(alCambiar){
 const c=window.claude;if(!c?.use){await traePublico(alCambiar);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(PUB.hora||0)>36e5)traePublico(alCambiar)});return}
 const [db,user]=await Promise.all([c.use('db'),c.use('user')]);
 if(!db){PUB.estado='sin';alCambiar('pub');return}
 const falla=()=>{if(PUB.estado==='carga'){PUB.estado='sin';alCambiar('pub')}};
 db.collection('noticias').orderBy('fecha','desc').limit(14).onSnapshot(s=>{if(!s.docs.length&&s.metadata?.fromCache)return;PUB.noticias=s.docs.map(d=>d.data());PUB.estado='ok';alCambiar('pub')},falla);
 for(const n of['mercado','radar','senales','universo'])db.doc(n+'/actual').onSnapshot(s=>{if(s.exists){PUB[n]=s.data();alCambiar('pub')}},()=>{});
 setTimeout(falla,10000);
 const id=user&&await user.id();if(!id)return;
 DB.ref=db.collection('data/users/'+id);
 DB.ref.onSnapshot(s=>{
  let cambio=false;const vistos={};
  s.docs.forEach(d=>{vistos[d.id]=1;const r=DB.mezcla(d.id,d.data().k||{});cambio=cambio||r.cambio;if(r.falta)DB.sucio[d.id]=1});
  if(!s.metadata?.fromCache){DB.listo=true;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('pse:')){const n=k.slice(4);DB.doc(n);if(!vistos[n])DB.sucio[n]=1}}}catch{}
   for(const n in DB.sucio)if(DB.sucio[n])DB.sube(n);nube('Guardado en tu cuenta. Solo tú lo ves.')}
  if(cambio)alCambiar('mio')},()=>nube('Guardado en este navegador. Tu cuenta no respondió.'));
}

const CAT={casa:['Casa','n'],cuentas:['Cuentas','n'],comida:['Comida','n'],transporte:['Transporte','n'],salud:['Salud','n'],educacion:['Cursos y libros','n'],familia:['Familia','n'],deliv:['Delivery y salidas','g'],subs:['Suscripciones','g'],ropa:['Ropa y compras','g'],gustos:['Gustos','g'],otros:['Otros','g'],vacas:['Vacaciones','g'],dia:['Total del día','x']};
const PALABRAS={vacas:'vacacion vacaciones viaje hotel hostal cabana airbnb camping playa',casa:'arriendo dividendo gasto comun mueble ferreteria',cuentas:'luz agua gas internet celular plan telefono cuenta',comida:'super supermercado feria pan verdura lider jumbo unimarc tottus almuerzo colacion comida',transporte:'bencina metro micro bip uber taxi didi cabify peaje tag estacionamiento pasaje',salud:'farmacia remedio doctor medico dentista isapre terapia psicologo examen',educacion:'curso universidad colegio libro mensualidad',familia:'hijo jardin mama papa perro gato veterinario',deliv:'rappi pedidosya delivery restaurant cafe bar pizza sushi completo cerveza helado hamburguesa mcdonalds golosina dulce papas parque paseo',subs:'netflix spotify suscripcion hbo disney prime icloud gimnasio gym',ropa:'ropa zapatillas polera shein falabella mercadolibre aliexpress temu',gustos:'cine juego concierto regalo steam entrada'};
const plano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function adivina(t){const w=plano(t).split(/[^a-z]+/);for(const c in PALABRAS)if(w.some(x=>x.length>2&&PALABRAS[c].split(' ').some(p=>x===p||x===p+'s')))return c;return 'otros'}
// "Fui al parque y gasté en helados" se guarda como "Helados".
function limpiaNombre(s){const v=s.match(/(?:^|\s)(?:gast[eé]|compr[eé]|pagu[eé])\s+(?:en\s+|de\s+)?(?:(?:el|la|los|las|un|una|unos|unas)\s+)?(\S.*)$/i);let x=(v?v[1]:s.replace(/^\s*(?:fui|fuimos|salimos|sal[ií])\s+(?:al?|a la|con)\s+/i,'')).replace(/\s+(?:en|de|por|y)$/i,'').trim();if(x===x.toUpperCase())x=x.toLowerCase();return x?x[0].toUpperCase()+x.slice(1):''}
// "almuerzo 5 lucas", "+ sueldo 900.000", "uber 4500 ayer"
function leeRapido(s){
 const p=plano(s),m=p.match(/(\d[\d.,]*)\s*(lucas?|k|mil|palos?|millon(?:es)?)?\b/);if(!m)return null;
 let raw=m[1].replace(/[.,]$/,''),n=/^\d+[.,]\d{1,2}$/.test(raw)?+raw.replace(',','.'):+raw.replace(/[.,]/g,'');
 const u=m[2]||'';if(/palo|millon/.test(u))n*=1e6;else if(u||n<100)n*=1000;if(!(n>0))return null;
 const d=new Date();if(/\bayer\b/.test(p))d.setDate(d.getDate()-1);
 const i=p.indexOf(m[0]);let nom=(s.slice(0,i)+' '+s.slice(i+m[0].length)).replace(/\bayer\b|\bhoy\b|[+$]/gi,'').replace(/\s+/g,' ').trim();
 const ing=/^\s*\+/.test(s)||/\b(sueldo|me pagaron|ingreso|venta|boleta|devolucion)\b/.test(p);
 const lim=limpiaNombre(nom),ca=adivina(lim);return{t:ing?'i':'g',n:lim||(ing?'Ingreso':'Gasto'),m:Math.round(n),c:ing?'':ca==='otros'?adivina(nom):ca,d:fechaISO(d),h:Date.now()}}

const CARA=1.2; // % mensual desde el que una deuda se considera cara
function cuentas(mes=mesPlan()){
 const suma=a=>a.reduce((s,x)=>s+(+x.m||0),0),movs=movsDe(mes),fijos=conReales(DB.lista('dinero','fijo'),mes),deudas=DB.lista('dinero','deu'),act=DB.lista('dinero','act'),metas=DB.lista('dinero','meta');
 const ing=suma(fijos.filter(f=>f.t==='i'))+suma(movs.filter(x=>x.t==='i')),fg=fijos.filter(f=>f.t==='g'&&!f.est),est=fijos.filter(f=>f.t==='g'&&f.est),fij=suma(fg),cuotas=deudas.reduce((s,d)=>s+(d.s>0||cuoPag(mes,d.id)?+d.p||0:0),0),gm=movs.filter(x=>x.t==='g'),vari=suma(gm),ahorro=+DB.get('dinero','conf-ahorro',0);
 const prev=suma(movsDe(mesMas(mes,-1)).filter(x=>x.t==='g')),real={};gm.forEach(x=>{const c=CAT[x.c]?x.c:'otros';real[c]=(real[c]||0)+x.m});const pasado=mes<mesPlan(),day={...real};if(!pasado)est.forEach(x=>{day[x.c]=Math.max(real[x.c]||0,x.m)});
 // El total del día no tiene categoría: primero ocupa lo que quedaba del presupuesto.
 if(!pasado&&est.length&&day.dia){const cupo=est.reduce((a,x)=>a+day[x.c]-(real[x.c]||0),0);day.dia=Math.max(0,day.dia-cupo);if(!day.dia)delete day.dia}
 const varRef=pasado?vari:Math.max(est.length?0:prev,Object.values(day).reduce((a,x)=>a+x,0));
 const hoy=new Date(),dias=mes===mesISO()?new Date(hoy.getFullYear(),hoy.getMonth()+1,0).getDate()-hoy.getDate()+1:1;
 const libre=ing-fij-cuotas-ahorro-vari,margen=ing-fij-cuotas-varRef;
 const nec=suma(fg.filter(f=>(CAT[f.c]||CAT.otros)[1]==='n'))+Object.entries(day).filter(([k])=>CAT[k][1]==='n').reduce((a,x)=>a+x[1],0),esencial=nec+cuotas;
 const liq=suma(act.filter(a=>a.k==='liq'&&!BOLSAS.includes(a.n))),bolsas=suma(act.filter(a=>a.k==='liq'&&BOLSAS.includes(a.n))),inv=suma(act.filter(a=>a.k==='inv')),bien=suma(act.filter(a=>a.k==='cosa')),debe=deudas.reduce((s,d)=>s+(+d.s||0),0);
 const cat={...day},catR={...real};fg.forEach(x=>{const c=CAT[x.c]?x.c:'otros';cat[c]=(cat[c]||0)+x.m;catR[c]=(catR[c]||0)+x.m});
 return{movs,fijos,deudas,act,metas,ing,fij,cuotas,vari,varRef,ahorro,libre,dias,margen,esencial,liq,inv,bien,debe,neto:liq+bolsas+inv+bien-debe,cat,catR,est,real,gasto:fij+cuotas+varRef,caras:deudas.filter(d=>d.s>0&&d.r>=CARA)}}

function jugadas(c){
 const mini=c.esencial/2,mm=mesesMeta(),full=c.esencial*mm,cap=Math.max(c.margen,0),meses=f=>cap>0?`Con los ${plata(cap)} que te sobran al mes, tardas cerca de ${Math.ceil(f/cap)} ${Math.ceil(f/cap)===1?'mes':'meses'}.`:'Primero necesitas que te sobre algo al mes.';
 const cara=[...c.caras].sort((a,b)=>b.r-a.r)[0];
 const l=[['Sacar la foto',c.ing>0&&!faltaForm(c),'Anota tus ingresos y gastos fijos. Aproximado sirve.','#dinero'],
 ['Que sobre plata',c.margen>0,c.ing?`Hoy te faltan ${plata(-c.margen)} al mes. Busca el gasto más grande que puedas cambiar, o un ingreso extra.`:'Se calcula cuando tengas la foto.','#dinero-gastos'],
 ['Mini fondo de emergencia',c.esencial>0&&c.liq>=mini,`Junta ${plata(mini)}, medio mes de gastos esenciales. ${meses(mini-c.liq)}`,'#dinero-deudas'],
 ['Eliminar deudas caras',c.ing>0&&!c.caras.length,cara?`Paga los mínimos y manda todo lo extra a “${cara.n}”: cobra ${dec(cara.r,2)}% al mes.`:'Agrega tus deudas para saber cuál va primero.','#dinero-deudas'],
 [`Fondo de ${mm} meses`,c.esencial>0&&c.liq>=full,`Tu número es ${plata(full)}. ${meses(full-c.liq)}`,'#dinero-deudas'],
 ['Invertir por plazo',c.inv>0,'Elige cuándo usarás la plata y parte con un aporte automático pequeño.','#invertir'],
 ['Hacer crecer los activos',c.inv>0&&c.gasto>0&&c.inv>=c.gasto*12,`Siguiente estación: un año de gastos invertido, ${plata(c.gasto*12)}.`,'#futuro']];
 const ahora=l.findIndex(x=>!x[1]);return{l,ahora}}
