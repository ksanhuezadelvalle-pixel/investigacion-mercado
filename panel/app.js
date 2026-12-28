{
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg'),dl=$('#dl');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const p2=n=>String(n).padStart(2,'0'),ymd=(d=new Date)=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fd=s=>{const d=day(s);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)};
const plain=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DEF={finanzas:{cur:'CLP',budgets:{},goal:null,pays:[],rules:[]},perfil:null};
let real={},demo=null,useDemo=false,ready=false,db=null,base='',mon=ymd().slice(0,7),draft={},pick=null,swap={},imp=null,later=false,open_='';
const S=()=>useDemo?demo:real,fin=()=>({...DEF.finanzas,...S().finanzas}),per=()=>S().perfil;
const movs=m=>S()['mov-'+m]?.items||[],sess=()=>Object.keys(S()).filter(k=>k.startsWith('ent-')).sort().flatMap(k=>S()[k].items||[]),pesos=()=>S().pesos?.items||[];
const money=n=>{try{return new Intl.NumberFormat('es-CL',{style:'currency',currency:fin().cur,currencyDisplay:'narrowSymbol',maximumFractionDigits:['CLP','COP','PYG'].includes(fin().cur)?0:2}).format(n)}catch{return'$'+Math.round(n)}};
let mt;const say=t=>{$('#msg').textContent=t;clearTimeout(mt);mt=setTimeout(()=>$('#msg').textContent='',5000)};

// Guardado: una escritura a la vez por documento.
const q={};
function save(k,v){
  v=JSON.parse(JSON.stringify(v));
  if(useDemo){demo[k]=v;render();return Promise.resolve(true)}
  if(!ready||!db){say('Todavía no puedo guardar. Revisa tu conexión y que tengas la sesión iniciada.');return Promise.resolve(false)}
  const old=real[k];real[k]=v;render();
  return q[k]=(q[k]||Promise.resolve()).then(()=>db.doc(base+'/'+k).set(v)).then(()=>true,()=>{if(real[k]===v){real[k]=old;render()}say('No se pudo guardar. Inténtalo otra vez.');return false});
}

function mkDemo(){
  const t=new Date,m=ymd().slice(0,7),D={},it=[];
  [[1,'Arriendo departamento',420000,'Vivienda'],[1,'Sueldo',-1250000,'Ingreso'],[2,'Jumbo',68400,'Supermercado'],[3,'Netflix',9990,'Cuentas y suscripciones'],[4,'Copec',30000,'Transporte'],[5,'Rappi',18900,'Restaurantes'],[7,'Farmacia Cruz Verde',14500,'Salud'],[9,'Lider',52300,'Supermercado'],[11,'Restaurante',46800,'Restaurantes'],[13,'Internet hogar',21990,'Cuentas y suscripciones'],[15,'Falabella',39990,'Compras'],[17,'Rappi',22400,'Restaurantes'],[19,'Uber',7600,'Transporte'],[21,'Unimarc',41200,'Supermercado'],[23,'Cine',12000,'Entretenimiento'],[25,'Pizza',24500,'Restaurantes']]
  .forEach(([d,n,a,c],i)=>{if(d<=t.getDate())it.push({id:'e'+i,f:m+'-'+p2(d),d:n,m:a,c,i:'ejemplo'})});
  D['mov-'+m]={items:it};const g=new Date(t.getFullYear(),t.getMonth()+8,1);
  D.finanzas={cur:'CLP',budgets:{Vivienda:420000,Supermercado:180000,Restaurantes:90000,Transporte:60000,'Cuentas y suscripciones':50000,Compras:60000},goal:{name:'Fondo de emergencia',target:1500000,saved:540000,date:ymd(g)},rules:[],pays:[{id:'a',name:'Tarjeta de crédito',amount:86000,day:new Date(t.getTime()+3*864e5).getDate(),paid:[]},{id:'b',name:'Arriendo',amount:420000,day:1,paid:[]}]};
  D.perfil={edad:32,sexo:'x',alt:170,dias:4,barra:'?',kg:'',no:[],cond:false,act:'1.45'};
  const ago=n=>ymd(new Date(t.getFullYear(),t.getMonth(),t.getDate()-n));
  D.pesos={items:[42,35,28,21,14,7,1].map((n,i)=>({f:ago(n),kg:[78,77.6,77.3,77.2,76.7,76.3,76][i]}))};
  D['ent-'+m]={items:[{id:'s1',f:ago(4),k:'a',ex:[{k:'goblet',r:[12,12,11],kg:8},{k:'flex',r:[9,8,7],kg:0}]},{id:'s2',f:ago(2),k:'z',min:35,ef:5}]};
  return D;
}

/* ---------- Finanzas ---------- */
const nextPay=p=>{const t=day(ymd());for(let i=0;i<14;i++){const y=t.getFullYear(),m=t.getMonth()+i,last=new Date(y,m+1,0).getDate(),d=new Date(y,m,Math.min(p.day,last)),k=ymd(d).slice(0,7);if((p.paid||[]).includes(k))continue;if(i===0&&d<t&&(t-d)/864e5>7)continue;return{d,k,n:Math.round((d-t)/864e5)}}return null};
function sums(m){const c={};let tot=0,inc=0;for(const x of movs(m)){if(x.c==='Ingreso')inc-=x.m;else if(x.c!=='Entre mis cuentas'){c[x.c]=(c[x.c]||0)+x.m;tot+=x.m}}return{c,tot,inc}}
function advice(){
  const f=fin(),{c,tot,inc}=sums(mon),o=[],now=ymd().slice(0,7);
  for(const p of f.pays){const n=nextPay(p);if(n&&n.n<=5)o.push(n.n<0?`${p.name} venció hace ${-n.n} día${n.n<-1?'s':''}. Si ya pagaste, márcalo.`:`${p.name} vence ${n.n?`en ${n.n} día${n.n>1?'s':''}`:'hoy'}: ${money(p.amount)}.`)}
  if(!movs(mon).length)o.push('Sube la cartola de este mes para revisar tus gastos.');
  for(const[k,b]of Object.entries(f.budgets))if(b&&c[k]>b)o.push(`Te pasaste en ${k} por ${money(c[k]-b)}.`);else if(b&&c[k]>b*.85&&mon===now&&k!=='Vivienda')o.push(`En ${k} te quedan ${money(b-c[k])} este mes.`);
  if(inc&&tot>inc)o.push(`Gastaste ${money(tot-inc)} más de lo que entró.`);
  const g=f.goal;if(g&&g.saved<g.target&&g.date){const d=day(g.date),t=new Date,ms=Math.max(1,(d.getFullYear()-t.getFullYear())*12+d.getMonth()-t.getMonth()),need=(g.target-g.saved)/ms;o.push(d<t?`La fecha de "${g.name}" ya pasó. Elige una nueva.`:`Para "${g.name}" necesitas apartar ${money(need)} al mes.${inc&&inc-tot<need?' Con lo que queda este mes no alcanza.':''}`)}
  const u=(c.Otros||0);if(tot&&u/tot>.2)o.push('Más del 20 % quedó en "Otros". Corrige esas categorías y las recordaré.');
  return o.length?o:['Todo va dentro de lo planeado.'];
}
function donut(c,tot){let a=0;const R=80,L=2*Math.PI*R,cs=CATS.filter(k=>c[k]>0),pos=cs.reduce((s,k)=>s+c[k],0);
  return `<svg class="don" viewBox="0 0 220 220" role="img" aria-label="Gasto por categoría"><circle cx="110" cy="110" r="${R}" fill="none" stroke="#6243c4" stroke-width="30"/>${cs.map(k=>{const l=c[k]/pos*L,s=`<circle cx="110" cy="110" r="${R}" fill="none" stroke="${COL[CATS.indexOf(k)]}" stroke-width="30" stroke-dasharray="${Math.max(l-2,1)} ${L}" stroke-dashoffset="${-a}" transform="rotate(-90 110 110)"/>`;a+=l;return s}).join('')}<text x="110" y="107" font-size="24">${cs.length?Math.round(Math.max(...cs.map(k=>c[k]))/pos*100)+' %':'0 %'}</text><text x="110" y="126" font-size="12">${cs.length?esc(cs.reduce((x,k)=>c[k]>c[x]?k:x)).slice(0,17):'sin gastos'}</text></svg>`}
function vFin(){
  const f=fin(),{c,tot,inc}=sums(mon),[y,m]=mon.split('-').map(Number),g=f.goal,list=[...movs(mon)].sort((a,b)=>b.f.localeCompare(a.f));
  const cs=CATS.filter(k=>!NOGASTO.includes(k)&&(c[k]||f.budgets[k])).sort((a,b)=>(c[b]||0)-(c[a]||0)),mx=Math.max(1,...cs.map(k=>c[k]||0));
  return `<div class="hero"><div class="in g"><div><div class="row"><button data-a="mes" data-v="-1" aria-label="Mes anterior">‹</button><strong>${MES[m-1]} ${y}</strong><button data-a="mes" data-v="1" aria-label="Mes siguiente">›</button></div>
  <h1 style="margin-top:18px;font-size:24px">Gastaste este mes</h1><p class="big">${money(tot)}</p><p class="m">${inc?`Entraron ${money(inc)} y ${tot>inc?'faltan':'quedan'} ${money(Math.abs(inc-tot))}`:'Sin ingresos registrados'}</p>
  <div class="row" style="margin-top:18px"><button class="p" data-a="cartola">Subir cartola</button><button data-a="presu">Presupuesto</button></div></div>${donut(c,tot)}</div></div>
  <div class="in"><div class="two"><section><h2>Qué revisar ahora</h2><div class="say"><ul>${advice().map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
  <div class="row sp"><h2>Próximos pagos</h2><button class="t" data-a="pago">Agregar</button></div>${f.pays.map(p=>[p,nextPay(p)]).filter(x=>x[1]).sort((a,b)=>a[1].n-b[1].n).map(([p,n])=>`<div class="li"><div><h3>${esc(p.name)}</h3><small class="${n.n<0?'bad':''}">${n.n<0?'Venció el ':''}${fd(ymd(n.d))}</small></div><span class="num">${money(p.amount)}</span><button data-a="pagado" data-v="${esc(p.id)}" data-k="${n.k}">Pagado</button><button class="t" data-a="pago" data-v="${esc(p.id)}">Editar</button></div>`).join('')||'<p class="m">Agrega arriendo, tarjeta o cuentas para ver cuándo vencen.</p>'}
  <div class="row sp"><h2>Meta de ahorro</h2><button class="t" data-a="meta">${g?'Editar':'Crear'}</button></div>${g?`<div><div class="row sp"><h3>${esc(g.name)}</h3><span class="num">${Math.round(g.saved/g.target*100)} %</span></div><div class="bar"><i style="width:${Math.min(100,g.saved/g.target*100)}%"></i></div><small>${money(g.saved)} de ${money(g.target)}</small></div>`:'<p class="m">Define cuánto quieres juntar y para cuándo.</p>'}</section>
  <section><h2>En qué se va</h2>${cs.map(k=>{const v=c[k]||0,b=f.budgets[k],x=b&&v>b;return`<div><div class="row sp"><h3>${k}</h3><span class="num ${x?'bad':''}">${money(v)}</span></div><div class="bar ${x?'x':''}"><i style="width:${Math.max(0,Math.min(100,v/(b||mx)*100))}%"></i></div><small>${b?(x?`${money(v-b)} sobre ${money(b)}`:`de ${money(b)}`):'Sin presupuesto'}</small></div>`}).join('')||'<p class="m">Aquí verás tus gastos por categoría.</p>'}</section></div>
  <section class="full"><div class="row sp"><h2>Movimientos</h2>${list.length?'<button class="t" data-a="borrarimp">Deshacer última carga</button>':''}</div>${list.map(x=>`<div class="li"><div><h3>${esc(x.d)}</h3><small>${fd(x.f)}</small></div><select data-a="cat" data-v="${esc(x.id)}" aria-label="Categoría de ${esc(x.d)}" style="max-width:42%">${CATS.map(k=>`<option${k===x.c?' selected':''}>${k}</option>`).join('')}</select><span class="num">${x.m<0?'+':''}${money(Math.abs(x.m))}</span></div>`).join('')||'<p class="m">No hay movimientos en este mes.</p>'}</section></div>`;
}
// "12.990", "1,234.56", "(1.000)", "-5"
function num(v){if(typeof v==='number')return v;let s=String(v??'').trim();if(!/\d/.test(s))return null;const neg=/^\(.*\)$|-/.test(s);s=s.replace(/[^\d.,]/g,'');const l=Math.max(s.lastIndexOf('.'),s.lastIndexOf(',')),dec=s.length-l-1;
  if(l>=0&&dec>0&&dec<=2)s=s.slice(0,l).replace(/[.,]/g,'')+'.'+s.slice(l+1);else s=s.replace(/[.,]/g,'');const n=parseFloat(s);return isNaN(n)?null:neg?-n:n}
function fecha(v){let y,m,d;if(typeof v==='number'){if(v<30000||v>70000)return null;const x=new Date(Date.UTC(1899,11,30)+Math.floor(v)*864e5);[y,m,d]=[x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate()]}
  else{const s=plain(v).trim();let r;if(r=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))[y,m,d]=r.slice(1).map(Number);else if(r=s.match(/^(\d{1,2})[-/. ](\d{1,2}|[a-z]{3,})\.?(?:[-/. ](\d{2,4}))?/)){d=+r[1];m=isNaN(r[2])?MES.findIndex(x=>x.startsWith(r[2].slice(0,3)))+1:+r[2];const t=new Date;y=r[3]?+r[3]:t.getFullYear()-(m>t.getMonth()+1?1:0);if(y<100)y+=2000}else return null}
  if(!(m>=1&&m<=12&&d>=1&&d<=31))return null;return y+'-'+p2(m)+'-'+p2(d)}
const mk=s=>plain(s).replace(/\d+/g,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
function cat(d,m){const r=fin().rules.find(r=>r.k===mk(d));if(r)return r.c;const s=plain(d),h=REGLAS.find(r=>r[1].test(s));if(h?.[0]==='Entre mis cuentas')return h[0];if(m<0&&!h)return'Ingreso';return h?h[0]:'Otros'}
function guess(rows){
  const H={f:/fecha|date/,d:/descrip|detalle|glosa|concepto|comercio|movimiento|lugar/,c:/cargo|debito|giro|retiro/,a:/abono|credito|deposito/,m:/monto|importe|valor/};
  let hi=rows.slice(0,60).findIndex(r=>{const s=r.map(plain);return s.some(x=>H.f.test(x))&&s.filter(x=>H.d.test(x)||H.c.test(x)||H.a.test(x)||H.m.test(x)).length>=2});
  const o={hi,f:0,d:1,m:2,c:-1,a:-1};if(hi>=0){const s=rows[hi].map(plain),u=[];for(const k of['f','d','c','a','m']){o[k]=s.findIndex((x,i)=>!u.includes(i)&&H[k].test(x));if(o[k]>=0)u.push(o[k])}if(o.c>=0&&o.a>=0)o.m=-1;else if(o.m>=0)o.c=o.a=-1;else{o.m=o.c>=0?o.c:o.a;o.c=o.a=-1}}
  const v=rows.slice(hi+1).map(r=>num(r[o.m])).filter(x=>x!=null);o.sg=v.some(x=>x<0)?'neg':'pos';return o}
function build(){const{rows,o}=imp,n={},out=[];for(const r of rows.slice(o.hi+1)){const f=fecha(r[o.f]);let m;if(!f)continue;if(o.m>=0){m=num(r[o.m]);if(m!=null&&o.sg==='neg')m=-m}else{const c=num(r[o.c]),a=num(r[o.a]);m=Math.abs(c||0)-Math.abs(a||0)}
  if(!m)continue;const d=String(r[o.d]??'').trim().replace(/\s+/g,' ')||'Sin descripción',k=f+'|'+mk(d)+'|'+d.length+'|'+m;n[k]=(n[k]||0)+1;out.push({id:k+'#'+n[k],f,d,m,c:cat(d,m)})}
  return out}
let xl;const lib=()=>xl||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>ok(XLSX);s.onerror=()=>{xl=null;no(Error('No pude cargar el lector de Excel. Revisa tu conexión.'))};document.head.append(s)});
async function readFile(file){
  if(/\.pdf$/i.test(file.name))throw Error('Todavía no leo PDF. Descarga la cartola en Excel o CSV desde el sitio de tu banco.');
  const X=await lib(),b=new Uint8Array(await file.arrayBuffer()),bin=(b[0]===0x50&&b[1]===0x4b)||(b[0]===0xd0&&b[1]===0xcf);let wb;
  if(bin)wb=X.read(b,{type:'array'});else{let s;try{s=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{s=new TextDecoder('windows-1252').decode(b)}wb=X.read(s,{type:'string',raw:true})}
  let best=null;for(const n of wb.SheetNames){const rows=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''});imp={rows,o:guess(rows)};const c=build().length;if(!best||c>best.c)best={c,rows,o:imp.o}}
  imp=best;if(!imp?.rows.length)throw Error('El archivo está vacío.')}
function prev(){const L=build(),o=imp.o,w=Math.max(...imp.rows.map(r=>r.length)),hd=imp.rows[o.hi]||[],op=(k,none)=>`<select id="i-${k}" data-map="${k}">${none?`<option value="-1">No hay</option>`:''}${Array.from({length:w},(_,i)=>`<option value="${i}"${o[k]===i?' selected':''}>${esc(hd[i]||'Columna '+(i+1))}</option>`).join('')}</select>`;
  const seen=new Set(Object.keys(real).filter(k=>k.startsWith('mov-')).flatMap(k=>real[k].items.map(x=>x.id))),nw=L.filter(x=>!seen.has(x.id));imp.nw=nw;
  dl.innerHTML=`<h2>Revisa antes de guardar</h2><p>${nw.length} movimientos nuevos${L.length-nw.length?`, ${L.length-nw.length} ya estaban`:''}. Gastos: <b>${money(nw.filter(x=>!NOGASTO.includes(x.c)).reduce((s,x)=>s+x.m,0))}</b>. Ingresos: <b>${money(nw.filter(x=>x.c==='Ingreso').reduce((s,x)=>s+Math.abs(x.m),0))}</b>.</p>
  <div class="scroll"><table><tbody>${nw.slice(0,6).map(x=>`<tr><td>${fd(x.f)}</td><td>${esc(x.d)}<br><small>${x.c}</small></td><td class="num">${x.m<0?'+':''}${money(Math.abs(x.m))}</td></tr>`).join('')}</tbody></table></div>
  <details${nw.length||L.length?'':' open'}><summary>¿Algo no calza? Corrige las columnas</summary><form class="f2" style="margin-top:12px"><label>Fecha${op('f')}</label><label>Descripción${op('d')}</label><label>Monto único${op('m',1)}</label><label>Cargos${op('c',1)}</label><label>Abonos${op('a',1)}</label><label>En monto único, los gastos son<select id="i-sg" data-map="sg"><option value="neg"${o.sg==='neg'?' selected':''}>Negativos</option><option value="pos"${o.sg==='pos'?' selected':''}>Positivos</option></select></label></form></details>
  <div class="row"><button class="p" data-a="guardarimp"${nw.length?'':' disabled'}>Guardar movimientos</button><button data-a="cerrar">Cancelar</button></div>`}

/* ---------- Entrenador ---------- */
const sesList=p=>(PLAN[p.dias]||PLAN[4]).map(k=>p.cond&&k==='i'?'z':k);
function exs(k,p){const b=p.barra;return k==='a'?[b==='pesas'?'sentbar':'goblet','flex',b==='pesas'?'remobar':b==='dominadas'?'domi':'remodb','press','plancha']:[b==='pesas'?'rumbar':'rumano','zanc',b==='dominadas'?'remodb':'curl','piso','puente']}
const lastEx=k=>{for(const s of [...sess()].reverse()){const e=s.ex?.find(e=>e.k===k&&e.r.some(Boolean));if(e)return e}};
function target(p){const w=pesos().at(-1)?.kg;if(!p||!w||!p.alt||!p.edad||p.edad<18||p.cond)return null;const bmr=10*w+6.25*p.alt-5*p.edad+(p.sexo==='h'?5:p.sexo==='m'?-161:-78),imc=w/(p.alt/100)**2,tdee=bmr*(+p.act||1.45);
  return{k:Math.round((imc<21?tdee:Math.max(bmr,tdee*.88))/50)*50,p:Math.round(1.6*(imc>30?25*(p.alt/100)**2+.25*(w-25*(p.alt/100)**2):w)/5)*5,def:imc>=21}}
const mac=o=>Object.entries(o).reduce((s,[f,g])=>[s[0]+FOOD[f][0]*g/100,s[1]+FOOD[f][1]*g/100],[0,0]);
function menu(p,t){const no=p?.no||[],n=Math.floor(day(ymd()).getTime()/864e5),L=Object.entries(MEALS).map(([k,ms])=>{const ok=ms.filter(m=>!Object.keys(m[1]).some(f=>[...FOOD[f][2]].some(x=>no.includes(x))));return{k,m:ok[(n+(swap[k]||0))%ok.length],c:ok.length}});
  const sum=L.reduce((s,x)=>s+mac(x.m[1])[0],0),f=t?Math.min(1.7,Math.max(.6,t.k/sum)):1;return L.map(x=>{const o={};for(const[a,g]of Object.entries(x.m[1]))o[a]=a==='huevo'?Math.max(1,Math.round(g*f/50))*50:Math.max(5,Math.round(g*f/5)*5);return{...x,o,q:mac(o)}})}
function wchart(){const L=pesos().slice(-16);if(L.length<2)return'<p class="m">Con dos registros verás tu avance.</p>';const a=Math.min(...L.map(x=>x.kg))-.5,b=Math.max(...L.map(x=>x.kg))+.5,t0=day(L[0].f),T=day(L.at(-1).f)-t0||1,P=L.map(x=>[12+(day(x.f)-t0)/T*296,100-(x.kg-a)/(b-a)*70]);
  return`<svg viewBox="0 0 320 130" role="img" aria-label="Evolución del peso" style="width:100%;font-size:13px"><polyline points="${P.map(p=>p.join()).join(' ')}" fill="none" stroke="var(--act)" stroke-width="3"/><circle cx="${P.at(-1)[0]}" cy="${P.at(-1)[1]}" r="5" fill="var(--hot)"/><text x="8" y="${P[0][1]-10}" fill="var(--ink)">${L[0].kg} kg</text><text x="314" y="${P.at(-1)[1]-10}" text-anchor="end" fill="var(--ink)">${L.at(-1).kg} kg</text><text x="8" y="125" fill="var(--mut)">${fd(L[0].f)}</text><text x="314" y="125" text-anchor="end" fill="var(--mut)">${fd(L.at(-1).f)}</text></svg>`}
function vEnt(){
  const p=per();if(!p)return`<div class="hero"><div class="in g"><div><h1>Armemos tu plan en casa</h1><p style="margin-block:14px 20px">Con trotadora, barra y mancuernas. Necesito algunos datos para ajustar la rutina y las porciones.</p><button class="p" data-a="perfil">Completar mis datos</button></div></div></div>`;
  const L=sesList(p),done=sess(),idx=done.length%L.length,k=pick&&SES[pick]?pick:L[idx],s=SES[k],t=target(p),M=menu(p,t),tot=M.reduce((a,x)=>[a[0]+x.q[0],a[1]+x.q[1]],[0,0]);
  const wk=(()=>{const d=day(ymd());d.setDate(d.getDate()-(d.getDay()+6)%7);return done.filter(x=>x.f>=ymd(d)).length})(),hoy=done.filter(x=>x.f===ymd());
  const body=s.p?`<ol style="margin:0;padding-left:22px">${s.p.map(x=>`<li>${x}</li>`).join('')}</ol><div class="f2"><label>Minutos hechos<input id="r-min" data-d="min" inputmode="numeric" value="${esc(draft.min??'')}" placeholder="${s.min}" style="width:100%"></label><label>Esfuerzo, 1 a 10<input id="r-ef" data-d="ef" inputmode="numeric" value="${esc(draft.ef??'')}" style="width:100%"></label></div>`
  :exs(k,p).map(e=>{const x=EX[e],l=lastEx(e),n=l?.r.filter(Boolean),u=x.s?'s':'reps',tip=!l?x.t:n.length>=3&&n.every(r=>r>=x.hi)?(x.k==='c'?'Llegaste al máximo: hazlo más lento.':'Llegaste al máximo: sube el peso o baja más lento.'):`La última vez: ${n.join(', ')} ${u}${l.kg?` con ${l.kg} kg`:''}. Busca ${x.s?'5 segundos':'una repetición'} más.`;
    return`<div class="ex"><div><h3>${x.n}</h3><small>3 series de ${x.lo} a ${x.hi} ${x.s?'segundos':'repeticiones'}. ${tip}</small></div><div class="set">${[0,1,2].map(i=>`<label>Serie ${i+1}<input id="r-${e}-${i}" data-d="${e}-${i}" inputmode="numeric" value="${esc(draft[e+'-'+i]??'')}"></label>`).join('')}${x.k==='c'?'':`<label>Kg<input id="r-${e}-kg" data-d="${e}-kg" inputmode="decimal" value="${esc(draft[e+'-kg']??l?.kg??(x.k==='m'?p.kg:''))}"></label>`}</div></div>`}).join('');
  return`<div class="hero"><div class="in"><div class="row sp"><p class="m">${hoy.length?'Hoy ya entrenaste. Lo próximo:':'Hoy te toca'}</p><button data-a="perfil">Mis datos</button></div><h1>${s.n}</h1><p style="margin-block:10px 18px">${s.d}</p>
  <div class="ch">${[...new Set([...L,k])].map(x=>`<button data-a="ses" data-v="${x}" aria-pressed="${x===k}">${SES[x].n}</button>`).join('')}</div><p class="m" style="margin-top:14px">Esta semana llevas ${wk} de ${p.dias} sesiones</p></div></div>
  <div class="in"><div class="two"><section><h2>Tu rutina</h2>${p.cond?'<p class="say">Marcaste una lesión o condición médica. Pide el visto bueno de un profesional antes de empezar; dejé la trotadora solo en ritmo suave.</p>':''}${p.barra==='?'&&!s.p?'<p class="m">Dime en “Mis datos” qué tipo de barra tienes y la sumo a la rutina.</p>':''}${body}
  <div class="row"><button class="p" data-a="guardarses">Guardar sesión</button>${hoy.length?'<button class="t" data-a="borrarses">Borrar la última de hoy</button>':''}</div><small>Detente si sientes dolor en el pecho, mareo o un dolor agudo.</small></section>
  <section><h2>Qué comer hoy</h2><p>${t?`<b>${t.k.toLocaleString('es-CL')} kcal</b> y <b>${t.p} g de proteína</b> como guía. El menú suma cerca de ${Math.round(tot[0]/10)*10} kcal y ${Math.round(tot[1])} g.`:p.edad<18||p.cond?'Menú de referencia, sin meta de calorías. Ajusta las cantidades con un nutricionista.':'Registra tu peso para ajustar las porciones.'}</p>
  ${M.map(x=>`<div class="li"><div><small>${x.k}</small><h3>${x.m[0]}</h3><small>${Object.entries(x.o).map(([f,g])=>f==='huevo'?`${g/50} huevo${g>50?'s':''}`:`${g} g ${f}`).join(', ')}</small></div>${x.c>1?`<button data-a="swap" data-v="${x.k}" aria-label="Cambiar ${x.k}">Cambiar</button>`:''}</div>`).join('')}
  <small>Calorías estimadas con la fórmula Mifflin-St Jeor${t?.def?' y un déficit moderado de hasta 12 %':''}. No reemplaza a un nutricionista.</small>
  <div class="row sp" style="margin-top:14px"><h2>Tu peso</h2><button data-a="peso">Registrar</button></div>${wchart()}</section></div></div>`;
}

/* ---------- Diálogos ---------- */
const inp=(id,l,v='',x='')=>`<label>${l}<input id="${id}" name="${id}" value="${esc(v)}" ${x}></label>`,sel=(id,l,v,o)=>`<label>${l}<select id="${id}" name="${id}">${o.map(([a,b])=>`<option value="${a}"${String(v)===a?' selected':''}>${b}</option>`).join('')}</select></label>`;
const foot=x=>`<div class="row"><button class="p" type="submit">Guardar</button><button type="button" data-a="cerrar">Cancelar</button>${x||''}</div>`;
const D={
presu:()=>{const f=fin();return`<form data-f="presu"><h2>Presupuesto mensual</h2>${sel('cur','Moneda',f.cur,[['CLP','Peso chileno'],['MXN','Peso mexicano'],['COP','Peso colombiano'],['ARS','Peso argentino'],['PEN','Sol peruano'],['USD','Dólar'],['EUR','Euro']])}<div class="f2">${CATS.filter(c=>!NOGASTO.includes(c)).map((c,i)=>inp('b-'+i,c,f.budgets[c]||'','inputmode="decimal"')).join('')}</div>${foot()}</form>`},
pago:id=>{const p=fin().pays.find(x=>x.id===id)||{};return`<form data-f="pago" data-id="${esc(p.id||'')}"><h2>Pago mensual</h2>${inp('p-n','Nombre',p.name,'required')}<div class="f2">${inp('p-a','Monto',p.amount,'inputmode="decimal" required')}${inp('p-d','Día del mes',p.day,'type="number" min="1" max="31" required')}</div>${foot(p.id?`<button type="button" class="t" data-a="borrarpago" data-v="${esc(p.id)}">Eliminar</button>`:'')}</form>`},
meta:()=>{const g=fin().goal||{};return`<form data-f="meta"><h2>Meta de ahorro</h2>${inp('g-n','¿Para qué?',g.name,'required')}<div class="f2">${inp('g-t','Cuánto necesitas',g.target,'inputmode="decimal" required')}${inp('g-s','Cuánto llevas',g.saved,'inputmode="decimal"')}</div>${inp('g-d','¿Para cuándo?',g.date,'type="date" required')}${foot()}</form>`},
peso:()=>`<form data-f="peso"><h2>Registrar peso</h2>${inp('w-k','Peso en kg','','inputmode="decimal" required')}${foot()}</form>`,
cartola:()=>`<h2>Subir cartola</h2><p>Descárgala de tu banco en <b>Excel o CSV</b>. La leo en tu dispositivo y solo guardo fecha, descripción y monto de cada movimiento.</p><input type="file" id="file" aria-label="Archivo de la cartola" accept=".xlsx,.xls,.csv,.txt,.pdf"><p id="ferr" class="bad"></p><button data-a="cerrar">Cancelar</button>`,
perfil:()=>{const p=per()&&!useDemo?per():{},w=useDemo?'':pesos().at(-1)?.kg;return`<form data-f="perfil"><h2>Mis datos</h2><div class="f2">${inp('q-e','Edad',p.edad,'type="number" min="14" max="99" required')}${inp('q-a','Estatura en cm',p.alt,'type="number" min="120" max="230" required')}${inp('q-w','Peso en kg',w,'inputmode="decimal" required')}${sel('q-s','Sexo, para estimar calorías',p.sexo||'x',[['x','Prefiero no decir'],['m','Mujer'],['h','Hombre']])}${sel('q-n','Días por semana',p.dias||'4',[['3','3 días'],['4','4 días'],['5','5 días']])}${sel('q-t','Tu día normal',p.act||'1.45',[['1.45','Casi todo sentado'],['1.6','De pie o caminando'],['1.75','Trabajo físico']])}${sel('q-b','Tu barra es',p.barra||'?',[['?','No estoy seguro'],['dominadas','De dominadas'],['pesas','Con discos de peso']])}${inp('q-k','Kg de cada mancuerna',p.kg,'inputmode="decimal"')}</div>
<fieldset><legend>No como</legend>${[['c','Carne ni pollo'],['p','Pescado'],['h','Huevo'],['l','Lácteos'],['g','Gluten'],['n','Frutos secos ni maní']].map(([a,b])=>`<label class="ck"><input type="checkbox" id="n-${a}" name="no" value="${a}"${p.no?.includes(a)?' checked':''}>${b}</label>`).join('')}</fieldset><label class="ck"><input type="checkbox" id="q-c"${p.cond?' checked':''}>Tengo una lesión, condición médica o embarazo</label>${foot()}</form>`}};
function abrir(n,a){open_=n;dl.innerHTML=D[n](a);if(!dlg.open)dlg.showModal()}
const cerrar=()=>{dlg.close()};dlg.addEventListener('close',()=>{open_='';imp=null;dl.innerHTML=''});
const own=()=>{if(useDemo){useDemo=false;render()}};

const upFin=f=>save('finanzas',{...fin(),...f});
const SUB={
async presu(v){const b={};CATS.filter(c=>!NOGASTO.includes(c)).forEach((c,i)=>{const n=num(v('b-'+i));if(n>0)b[c]=n});return upFin({cur:v('cur'),budgets:b})},
async pago(v,f){const a=num(v('p-a'));if(!(a>0))return say('Escribe un monto mayor que cero.');const id=f.dataset.id||'p'+Date.now(),old=fin().pays.find(p=>p.id===id),n={id,name:v('p-n').trim(),amount:a,day:+v('p-d'),paid:old?.paid||[]};return upFin({pays:old?fin().pays.map(p=>p.id===id?n:p):[...fin().pays,n]})},
async meta(v){const t=num(v('g-t'));if(!(t>0))return say('Escribe una meta mayor que cero.');return upFin({goal:{name:v('g-n').trim(),target:t,saved:Math.max(0,num(v('g-s'))||0),date:v('g-d')}})},
async peso(v){return addPeso(num(v('w-k')))},
async perfil(v,f){const w=num(v('q-w'));if(!(w>=30&&w<=300))return say('Revisa el peso: debe estar entre 30 y 300 kg.');own();const ok=await save('perfil',{edad:+v('q-e'),alt:+v('q-a'),sexo:v('q-s'),dias:+v('q-n'),act:v('q-t'),barra:v('q-b'),kg:num(v('q-k'))||'',no:[...f.querySelectorAll('[name=no]:checked')].map(x=>x.value),cond:$('#q-c').checked});return ok&&(pesos().at(-1)?.kg===w||addPeso(w))}};
function addPeso(w){if(!(w>=30&&w<=300))return say('Revisa el peso: debe estar entre 30 y 300 kg.');const f=ymd();return save('pesos',{items:[...pesos().filter(x=>x.f!==f),{f,kg:w}].sort((a,b)=>a.f.localeCompare(b.f))})}
dl.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;if(!SUB[f.dataset.f])return;const b=f.querySelector('[type=submit]');b.disabled=true;const ok=await SUB[f.dataset.f](n=>f.elements[n].value,f);b.disabled=false;if(ok){cerrar();say(useDemo?'Listo, solo en el ejemplo':'Guardado')}});

const ACT={
mes:v=>{const[y,m]=mon.split('-').map(Number);mon=ymd(new Date(y,m-1+ +v,1)).slice(0,7);render()},
presu:()=>abrir('presu'),pago:v=>abrir('pago',v),meta:()=>abrir('meta'),peso:()=>abrir('peso'),perfil:()=>abrir('perfil'),cerrar,
cartola:()=>{if(!ready)return say('No se puede guardar aquí. Abre la página con tu sesión iniciada.');own();abrir('cartola')},
borrarpago:async v=>{if(await upFin({pays:fin().pays.filter(p=>p.id!==v)}))cerrar()},
pagado:(v,b)=>upFin({pays:fin().pays.map(p=>p.id===v?{...p,paid:[...(p.paid||[]),b.dataset.k].slice(-14)}:p)}),
async guardarimp(v,b){b.disabled=true;const by={},id='c'+Date.now();for(const x of imp.nw)(by[x.f.slice(0,7)]||=[]).push({...x,i:id});let ok=true;for(const m in by)ok=await save('mov-'+m,{items:[...movs(m),...by[m]]})&&ok;if(ok){mon=Object.keys(by).sort().at(-1);cerrar();render();say('Cartola guardada')}else b.disabled=false},
async borrarimp(){const ks=Object.keys(S()).filter(k=>k.startsWith('mov-')),last=ks.flatMap(k=>S()[k].items.map(x=>x.i)).sort().at(-1),bak=[];for(const k of ks){const it=S()[k].items;if(it.some(x=>x.i===last)){bak.push(it.filter(x=>x.i===last).length);await save(k,{items:it.filter(x=>x.i!==last)})}}say(`Quité ${bak.reduce((a,b)=>a+b,0)} movimientos de la última carga`)},
ses:v=>{pick=v;render()},swap:v=>{swap[v]=(swap[v]||0)+1;render()},
async guardarses(){const p=per(),L=sesList(p),k=pick||L[sess().length%L.length],s={id:'s'+Date.now(),f:ymd(),k};
  if(SES[k].p){s.min=num(draft.min??SES[k].min);s.ef=num(draft.ef);if(!(s.min>0))return say('Escribe cuántos minutos hiciste.')}else{s.ex=exs(k,p).map(e=>({k:e,r:[0,1,2].map(i=>num(draft[e+'-'+i])||0),kg:EX[e].k==='c'?0:num(draft[e+'-kg']??lastEx(e)?.kg??(EX[e].k==='m'?p.kg:''))||0})).filter(e=>e.r.some(Boolean));if(!s.ex.length)return say('Anota al menos una serie antes de guardar.')}
  const d='ent-'+s.f.slice(0,7),od=draft,op=pick;draft={};pick=null;if(await save(d,{items:[...(S()[d]?.items||[]),s]}))say('Sesión guardada');else{draft=od;pick=op;render()}},
borrarses(){const d='ent-'+ymd().slice(0,7),it=S()[d]?.items||[];save(d,{items:it.slice(0,-1)})}};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b)ACT[b.dataset.a](b.dataset.v,b)});
$('#mine').onclick=()=>{own();say('Empieza por subir tu cartola o completar tus datos de entrenamiento')};
document.addEventListener('change',async e=>{const t=e.target;
  if(t.dataset.a==='cat'){const k='mov-'+mon,x=movs(mon).find(x=>x.id===t.value||x.id===t.dataset.v);if(!x)return;const c=t.value,r=mk(x.d);t.blur();if(await save(k,{items:movs(mon).map(y=>mk(y.d)===r&&Math.sign(y.m)===Math.sign(x.m)?{...y,c}:y)}))if(r)await upFin({rules:[...fin().rules.filter(y=>y.k!==r),{k:r,c}]});say('Lo recordaré para la próxima cartola')}
  else if(t.id==='file'&&t.files[0]){$('#ferr').textContent='Leyendo…';try{await readFile(t.files[0]);if(open_==='cartola')prev()}catch(x){const q=$('#ferr');if(q)q.textContent=x.message||'No pude leer ese archivo.'}}
  else if(t.dataset.map&&imp){const k=t.dataset.map;imp.o[k]=k==='sg'?t.value:+t.value;if(k==='m'&&imp.o.m>=0)imp.o.c=imp.o.a=-1;if((k==='c'||k==='a')&&+t.value>=0)imp.o.m=-1;prev();dl.querySelector('details').open=true}});
app.addEventListener('input',e=>{const k=e.target.dataset.d;if(k)draft[k]=e.target.value});

function render(){
  if(app.contains(document.activeElement)&&document.activeElement.matches('input')){later=true;return}later=false;
  const h=location.hash==='#entrenador'?'#entrenador':'#finanzas';document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#ej').hidden=!useDemo;$('#ejt').textContent=db?'Estás viendo datos de ejemplo. Nada de esto es tuyo ni se guarda.':'Datos de ejemplo. Aquí no se puede guardar: abre la página con tu sesión iniciada.';$('#mine').hidden=!ready;
  const at=document.activeElement?.dataset,A=at?.a,V=at?.v;app.innerHTML=h==='#entrenador'?vEnt():vFin();
  if(A)[...app.querySelectorAll('[data-a]')].find(b=>b.dataset.a===A&&b.dataset.v===V)?.focus({preventScroll:true});
}
app.addEventListener('focusout',()=>setTimeout(()=>later&&render()));
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

const fall=()=>{if(!ready&&!useDemo){demo=mkDemo();useDemo=true;render()}};
async function start(h){
  h=h||{};draft=h.draft||{};pick=h.pick||null;if(h.mon)mon=h.mon;
  const back=()=>{if(h.dlg&&D[h.dlg]&&h.dlg!=='cartola'){abrir(h.dlg,h.id);for(const i in h.vals){const e=document.getElementById(i);if(e)e.type==='checkbox'?e.checked=h.vals[i]:e.value=h.vals[i]}}h={}};
  const tm=setTimeout(fall,10000);
  try{const[d,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);const id=u&&await u.id();if(!d||!id)throw 0;db=d;base='data/users/'+id;
    d.collection(base).onSnapshot(s=>{if(s.metadata?.fromCache&&!ready)return;clearTimeout(tm);const n={};s.docs.forEach(x=>n[x.id]=x.data());const first=!ready;real=n;ready=true;
      if(first){const empty=!Object.keys(n).length;if(empty&&!h.own){demo=demo||mkDemo();useDemo=true}else useDemo=false}render();if(first)back()},()=>{clearTimeout(tm);if(ready)say('Se perdió la conexión con tus datos guardados.');else fall()})
  }catch{clearTimeout(tm);db=null;fall()}
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({draft,pick,mon,own:ready&&!useDemo,dlg:open_,id:dl.querySelector('form')?.dataset.id,vals:Object.fromEntries([...dl.querySelectorAll('form input,form select')].filter(e=>e.type!=='file').map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]))}));
hot?.ready?hot.ready(start):start(hot?.data);
}
