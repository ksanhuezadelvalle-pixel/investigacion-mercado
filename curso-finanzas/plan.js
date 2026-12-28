// Plan: diagnóstico, estrategia mes a mes, palancas y rutas para construir activos.
const conf=(k,d)=>DB.get('dinero','conf-'+k,d);
const mesesMeta=()=>Math.min(9,(conf('tipo','fijo')==='variable'?6:3)+(+conf('dep',0)>0?1:0));
const PROT=[['salud','Tengo cobertura de salud y sé cómo usarla'],['vida','Si alguien depende de mí, tengo un seguro de vida (o nadie depende)'],['clave','Mi banco y correo tienen verificación en dos pasos'],['papel','Alguien de confianza sabe dónde están mis papeles']];
const lim=(x)=>Math.max(0,Math.min(100,Math.round(x)));
function diagnostico(){
 const c=cuentas(),hay=c.ing>0&&!faltaForm(c),mm=mesesMeta(),col=c.esencial?c.liq/c.esencial:0,mr=c.margen/Math.max(1,c.ing),dr=c.cuotas/Math.max(1,c.ing),cr=(c.cat.casa||0)/Math.max(1,c.ing),ir=c.inv/Math.max(1,c.gasto*12),pr=PROT.filter(p=>conf('prot-'+p[0])).length;
 const L0=MUNDOS.flatMap((m,i)=>m.l.map((_,l)=>hecha(i,l)));
 const a=[
 ['Flujo mensual',lim(mr/.2*100),`${dec(mr*100,0)}% de tu ingreso queda libre`,'Referencia: 20% o más','#dinero'],
 ['Colchón',lim(col/mm*100),`${dec(col)} meses de gastos esenciales`,`Tu referencia: ${mm} meses`,'#dinero'],
 ['Deudas',lim(100-dr/.4*100-(c.caras.length?25:0)),c.debe?`Las cuotas se llevan ${dec(dr*100,0)}% del ingreso${c.caras.length?', con deuda cara':''}`:'Sin deudas registradas','Referencia: bajo 15% y sin deuda cara','#dinero'],
 ['Vivienda',lim(100-(cr-.25)/.25*100),`${dec(cr*100,0)}% del ingreso`,'Referencia: hasta 30%','#dinero'],
 ['Activos que crecen',lim(ir*100),`${dec(ir*12)} meses de gastos invertidos`,'Primera estación: 12 meses','#invertir'],
 ['Protección',pr*25,`${pr} de 4 resguardos`,'Referencia: los 4','#plan'],
 ['Conocimiento',lim(L0.filter(Boolean).length/L0.length*50+dominio()*.5),`${L0.filter(Boolean).length} lecciones, ${dec(dominio(),0)}% recordado`,'Sube con lecciones y repasos','#curso']];
 const w=[22,18,22,8,14,6,10],p=hay?Math.round(a.reduce((s,x,i)=>s+x[1]*w[i],0)/100):null;
 const etapa=!hay?0:c.margen<=0||c.caras.length&&col<.5?0:c.caras.length||col<mm/2?1:col<mm||c.inv<=0?2:3;
 return{c,hay,a,p,etapa,mm}}
const ETAPA=[['Apagar incendios','Dejar de perder plata cada mes'],['Estabilizar','Sacar deuda cara y armar colchón'],['Construir','Completar el fondo y empezar a invertir'],['Crecer','Hacer que tus activos trabajen']];

// Motor de estrategia. Pesos de hoy, ingresos y gastos constantes, inversión 4% anual real, plata quieta 0%.
function simula({plan,extra=0,rec=0,N=60}){
 const c=cuentas(),mini=c.esencial/2,full=c.esencial*mesesMeta(),ri=Math.pow(1.04,1/12)-1;
 let liq=c.liq,inv=c.inv,meta=0;const ds=c.deudas.filter(d=>d.s>0).map(d=>({...d})),mt=plan?c.metas.reduce((s,m)=>s+Math.max(0,m.o-m.a),0):0,base=c.ing-c.fij-c.varRef,filas=[],ev=[],neto=[],vio={};let interes=0;
 const debe=()=>ds.reduce((s,d)=>s+d.s,0),caras=()=>ds.filter(d=>d.s>.5&&d.r>=CARA).sort((a,b)=>b.r-a.r),marca=(k,m,t)=>{if(!vio[k]){vio[k]=1;ev.push([m,t])}};
 if(liq>=mini)vio.mini=1;if(liq>=full)vio.full=1;if(inv>0)vio.inv=1;const n0=liq+inv+c.bien-debe();if(n0>0)vio.cero=1;if(inv>=c.gasto*12)vio.ano=1;neto.push(n0);
 for(let m=1;m<=N;m++){const f={m,fondo:0,deuda:0,meta:0,inv:0,uso:0};let disp=base+extra+rec;inv*=1+ri;
  for(const d of ds)if(d.s>.5){const x=d.s*d.r/100;interes+=x;d.s+=x;const q=Math.min(+d.p||0,d.s);d.s-=q;disp-=q}
  if(disp<0){liq+=disp;disp=0;if(liq<0){let h=ds.find(d=>d.id==='hoyo');if(!h)ds.push(h={id:'hoyo',n:'Déficit mensual',s:0,r:3,p:0});h.s-=liq;liq=0}}
  if(!plan)liq+=disp;else{
   const da=(tope,k)=>{const q=Math.min(disp,Math.max(0,tope));disp-=q;f[k]+=q;return q};
   liq+=da(mini-liq,'fondo');
   if(caras().length&&liq>mini){f.uso=Math.min(liq-mini,caras().reduce((s,d)=>s+d.s,0));liq-=f.uso;disp+=f.uso}
   for(const d of caras())d.s-=da(d.s,'deuda');
   liq+=da(full-liq,'fondo');
   if(meta<mt){const q=Math.min(disp*.3,mt-meta);disp-=q;f.meta=q;meta+=q}
   f.inv=disp;inv+=disp}
  ds.forEach(d=>{if(d.s<=.5&&!d.ok){d.ok=1;d.s=0;marca('d'+d.id,m,`Terminas de pagar “${d.n}” y liberas ${plata(d.p)} al mes`)}});
  const n=liq+inv+meta+c.bien-debe();neto.push(n);
  if(liq>=mini&&mini>0)marca('mini',m,`Mini fondo listo: ${plata(mini)}`);if(liq>=full-1&&full>0)marca('full',m,`Fondo completo: ${plata(full)}`);
  if(plan&&f.inv>0)marca('inv',m,`Primer aporte a inversión: ${plata(f.inv)}`);if(plan&&mt&&meta>=mt-1)marca('meta',m,'Tus metas quedan financiadas');
  if(n>0)marca('cero',m,'Tu patrimonio pasa a positivo');if(inv>=c.gasto*12&&c.gasto)marca('ano',m,'Un año de gastos invertido');
  filas.push(f)}
 return{neto,filas,ev,interes,inv,liq,debe:debe()}}

function hallazgos(d){const c=d.c,h=[];
 const int=c.deudas.reduce((s,x)=>s+x.s*x.r/100,0);
 if(c.margen<0)h.push([100,`Cada mes te faltan ${plata(-c.margen)}`,`En un año son ${plata(-c.margen*12)} que se vuelven deuda. Nada más importa hasta cerrar este hoyo.`,'Elige un recorte grande y un ingreso extra. Usa las palancas de más abajo hasta que el número pase a positivo.']);
 if(c.caras.length)h.push([90,`Pagas cerca de ${plata(int)} al mes solo en intereses`,`Es el ${dec(int/Math.max(1,c.ing)*100)}% de tu ingreso y no te compra nada.`,`Congela las compras con “${[...c.caras].sort((a,b)=>b.r-a.r)[0].n}” y manda ahí todo lo extra.`]);
 if(c.liq<c.esencial/2)h.push([80,'Un imprevisto hoy se convierte en deuda',`Tienes ${plata(c.liq)} disponibles y un mes esencial cuesta ${plata(c.esencial)}.`,`Primera parada: ${plata(c.esencial/2)}, en una cuenta aparte.`]);
 const cr=(c.cat.casa||0)/Math.max(1,c.ing);if(cr>.35)h.push([60,`Tu vivienda usa ${dec(cr*100,0)}% del ingreso`,'Sobre 35% deja poco espacio para todo lo demás.','Opciones reales: compartir, renegociar al renovar o subir ingresos. Cambiarte solo si el ahorro paga la mudanza en menos de 6 meses.']);
 const g=Object.entries(c.cat).filter(([k])=>CAT[k][1]==='g').sort((a,b)=>b[1]-a[1])[0];if(g&&g[1]>c.ing*.05){const q=g[1]*.25,r=Math.pow(1.04,1/12)-1,f=q*(Math.pow(1+r,60)-1)/r;h.push([40,`${CAT[g[0]][0]} es tu gusto más grande: ${plata(g[1])}`,`Bajarlo un cuarto libera ${plata(q)} al mes. Invertido 5 años a 4% real serían ${plata(f)}.`,'Si lo disfrutas de verdad, déjalo y recorta otro. Aquí mandas tú.'])}
 if(c.liq>c.esencial*(d.mm+3)&&c.esencial)h.push([50,'Tienes plata quieta de más',`Sobre tu fondo de ${d.mm} meses hay ${plata(c.liq-c.esencial*d.mm)} perdiendo contra la inflación.`,'Decide cuándo la usarás y elige la mezcla en “Invertir”.']);
 if(c.margen>0&&!c.caras.length&&c.liq>=c.esencial*d.mm&&!c.inv)h.push([70,'Ya puedes invertir y todavía no partes',`Tu base está lista y te sobran ${plata(c.margen)} al mes.`,'Programa un aporte automático pequeño a un fondo amplio. Aprende con monto chico.']);
 if(!c.ahorro&&c.margen>0)h.push([45,'Tu ahorro depende de que te acuerdes',`Te sobran ${plata(c.margen)} y no hay monto automático definido.`,'Define tu ahorro en “Dinero” y programa la transferencia el día de pago.']);
 return h.sort((a,b)=>b[0]-a[0]).slice(0,3)}

function lineas(g,tip,ser,ejeX){const W=g.clientWidth||320,H=320,T=24,B=28,all=ser.flatMap(s=>s.v),n=ser[0].v.length-1,mx=Math.max(...all,1),mn=Math.min(...all,0),X=i=>8+i/n*(W-16),Y=z=>T+(mx-z)/(mx-mn||1)*(H-T-B);
 g.setAttribute('viewBox',`0 0 ${W} ${H}`);const ys=[mx,(mx+mn)/2,mn].filter((y,i,a)=>a.indexOf(y)===i);
 g.innerHTML=ys.map(y=>`<path d="M8 ${Y(y)}H${W-8}" stroke="var(--linea)"/><text x="8" y="${Y(y)-5}">${corto(y)}</text>`).join('')+(mn<0?`<path d="M8 ${Y(0)}H${W-8}" stroke="var(--ink)"/>`:'')+ser.map(s=>`<path d="${s.v.map((z,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(z).toFixed(1)).join('')}" fill="none" stroke="${s.c}" stroke-width="${s.d?2:3.5}" ${s.d?'stroke-dasharray="6 5"':''}/>`).join('')+ejeX.map(([i,t],k)=>`<text x="${X(i)}" y="${H-8}" text-anchor="${k?k===ejeX.length-1?'end':'middle':'start'}">${t}</text>`).join('')+'<path class="cr" stroke="var(--ink)"/>';
 g.onpointermove=g.onpointerdown=e=>{const r=g.getBoundingClientRect(),i=Math.max(0,Math.min(n,Math.round((e.clientX-r.left-8)/(W-16)*n)));$('.cr',g).setAttribute('d',`M${X(i)} ${T}V${H-B}`);tip.hidden=false;tip.innerHTML=ser.map(s=>`<b>${plata(s.v[i])}</b> ${s.n}`).join('<br>')+`<br>${i?'mes '+i:'hoy'}`;tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,X(i)+(i>n/2?-tip.offsetWidth-12:12)))+'px'};g.onpointerleave=()=>{tip.hidden=true;$('.cr',g).setAttribute('d','')}}

const escalera=e=>`<svg viewBox="0 0 400 300" role="img" aria-label="Etapa ${e+1} de 4: ${ETAPA[e][0]}">${[0,1,2,3].map(i=>`<path d="M${i*100} ${250-i*52}h100V300H${i*100}z" fill="${i===e?'var(--acc)':i<e?'var(--ok)':'var(--c2)'}"/><path d="M${i*100} ${250-i*52}h100v9h-100z" fill="#ffffff55"/><text x="${i*100+50}" y="288" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="24" fill="${i===e?'var(--bg)':i<e?'var(--bg)':'#231133'}">${i+1}</text>`).join('')}<g transform="translate(${e*100-4} ${133-e*52}) scale(.5)">${luca(pone(),e>1).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></svg>`;

// Rutas: nombre, plazo, capital mínimo, horas/semana, riesgo, qué es, pasos, señal para seguir, qué la mata
const RUTAS=[
['Vender lo que no usas','corto',0,3,'Muy bajo','Convierte cosas quietas en tu mini fondo.',['Junta 10 cosas en 30 minutos','Busca el precio de venta real, no el soñado','Publica 5 hoy con foto clara','Transfiere lo ganado el mismo día'],'Vendiste 3 cosas en 2 semanas.','Dejar la plata en la cuenta de gastos.'],
['Servicio con lo que ya sabes','corto',0,6,'Bajo','Tu primer activo es tu habilidad: diseño, clases, arreglos, planillas, cuidado.',['Escribe una oferta: a quién, qué resuelve, precio','Ofrécelo a 10 personas con nombre y apellido','Cobra la mitad por adelantado','Pide opinión y sube el precio al tercer cliente','Si es habitual, inicia actividades en el SII y guarda para impuestos'],'2 clientes pagan en 30 días.','Cobrar por hora para siempre. Pasa a cobrar por resultado.'],
['Subir tu sueldo','corto',0,2,'Bajo','La palanca con mejor relación entre esfuerzo y plata.',['Anota 3 logros con número','Averigua cuánto pagan por tu cargo en 3 avisos','Ensaya con el Tutor','Pide reunión y una cifra','Si es no, postula a 2 trabajos por semana'],'Tienes una respuesta con fecha.','Negociar desde la necesidad y no desde el valor.'],
['Arrendar algo que ya tienes','mediano',0,2,'Bajo a medio','Estacionamiento, pieza, bodega, herramientas, cámara.',['Haz la lista de lo que otros arriendan','Compara 5 precios','Define reglas, garantía y contrato simple','Prueba un mes'],'Deja ganancia después de gastos y desgaste.','No revisar tu contrato de arriendo o el reglamento del edificio.'],
['Producto digital','mediano',50000,6,'Medio','Plantillas, guías o cursos: se hacen una vez y se venden muchas.',['Elige un problema que ya te preguntan','Vende una preventa a 5 personas','Crea la versión mínima en 2 semanas','Mejora con sus comentarios','Automatiza el cobro y la entrega'],'5 desconocidos compraron.','Crear 3 meses en silencio sin vender.'],
['Tienda online con prueba pequeña','mediano',200000,10,'Alto','Vender productos por internet. El margen se decide antes de la publicidad.',['Calcula la ganancia por venta con envío, comisión, devoluciones y publicidad','Prueba un producto con tope de pérdida','Mide cuánto cuesta conseguir cada venta','Recompra stock solo con ventas reales'],'Ganas por venta después de publicidad durante 30 días.','Subir publicidad para tapar un margen negativo.'],
['Portafolio indexado automático','largo',20000,1,'Medio, con caídas fuertes','El activo más pasivo: miles de empresas trabajando.',['Ten listo el mini fondo y cero deuda cara','Elige plazo y mezcla en “Invertir”','Revisa comisión y folleto','Programa el aporte el día de pago','Ajusta la mezcla una vez al año'],'12 meses seguidos de aporte.','Vender en la primera caída.'],
['APV','largo',20000,1,'Según el fondo','Pensión con ayuda del Estado.',['Revisa si pagas impuesto único','Compara régimen A y B','Compara comisión de 3 administradoras','Automatiza un monto que no necesitarás'],'Un año sin retirar.','Usarlo como fondo de emergencia.'],
['Propiedad para arriendo','largo',20000000,4,'Alto, con deuda','Puede dar renta y valor, pero concentra todo en un solo lugar.',['Estudia la clase maestra de propiedades','Calcula el flujo con vacancia, gastos y mantención','Junta pie y además un fondo separado','Compara 10 propiedades antes de ofertar'],'El arriendo cubre el dividendo y los gastos con margen.','Comprar esperando solo que suba de precio.']];
const PZ={corto:'Menos de 3 meses',mediano:'3 a 12 meses',largo:'Más de 1 año'};

V.plan=()=>{const d=diagnostico(),c=d.c,h=d.hay?hallazgos(d):[],mis=DB.lista('dinero','ruta');
 if(!d.hay)return `<section class="hero band"><div class="portada"><div><h1>Tu estrategia parte con una foto</h1><p>Con tu ingreso y tus gastos fijos puedo darte un diagnóstico, prioridades y un calendario mes a mes.</p><a class="boton pri" href="${c.ing?'#dinero':'#hoy'}">Completar mis datos</a></div>${luca(pone(),0)}</div></section>${rutasHTML(mis)}`;
 const prev=mesMas(mesISO(),-1),cp=cuentas(prev),hayPrev=cp.movs.length>0,dif=hayPrev?Object.keys(CAT).map(k=>[k,(c.catR[k]||0)-(cp.catR[k]||0)]).filter(x=>Math.abs(x[1])>=1000).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4):[];
 return `<section class="hero band"><div class="portada"><div><p style="margin:0">Etapa ${d.etapa+1} de 4</p><h1>${ETAPA[d.etapa][0]}</h1><p>${ETAPA[d.etapa][1]}.</p><p class="num">${d.p}<span style="font-size:.4em"> de 100</span></p><p>Tu salud financiera de hoy. Mide avance, no tu valor.</p></div>${escalera(d.etapa)}</div></section>
 <section class="band"><h2>Tus prioridades, en orden</h2>${h.length?`<ol class="prio">${h.map(x=>`<li><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p><p><b>Qué hacer:</b> ${esc(x[3])}</p></li>`).join('')}</ol>`:'<p>No aparece nada urgente. Sigue con el calendario y busca crecer.</p>'}<div class="fila"><a class="boton" href="#tutor">Conversarlo con el Tutor</a><button data-a="informe">Copiar mi informe</button></div></section>
 <section class="band soft"><h2>Tu diagnóstico por área</h2>${d.a.map(x=>`<div class="area"><a href="${x[4]}"><b>${x[0]}</b></a><div class="medidor" role="img" aria-label="${x[1]} de 100"><i style="--w:${x[1]}%"></i></div><b>${x[1]}</b><small>${x[2]}. ${x[3]}.</small></div>`).join('')}
 <div class="cols" style="margin-top:28px"><div><h3>Ajusta el diagnóstico a tu vida</h3><div class="campos"><label>Mi ingreso es<select id="cf_tipo" data-c="perfil" data-k="tipo"><option value="fijo" ${conf('tipo')!=='variable'?'selected':''}>Estable</option><option value="variable" ${conf('tipo')==='variable'?'selected':''}>Variable</option></select></label><label>Personas que dependen de mí<input id="cf_dep" data-c="perfil" data-k="dep" inputmode="numeric" value="${esc(conf('dep',0))}"></label></div></div><div><h3>Resguardos</h3>${PROT.map(p=>`<label class="fila chk"><input type="checkbox" id="pt_${p[0]}" data-c="perfil" data-k="prot-${p[0]}" ${conf('prot-'+p[0])?'checked':''}><span>${p[1]}</span></label>`).join('')}</div></div></section>
 <section class="band"><h2>Tu estrategia de los próximos 5 años</h2><p>Mueve las palancas y mira qué cambia. Esto reparte cada peso que te sobra: primero mini fondo, luego deudas caras, fondo completo, metas e inversión.</p>
 <div class="cols"><label>Recorto al mes: <output id="o_rec"></output><input type="range" id="lv_rec" data-i="palanca" min="0" max="500000" step="10000" value="${+conf('rec',0)}"></label><label>Gano extra al mes: <output id="o_ext"></output><input type="range" id="lv_ext" data-i="palanca" min="0" max="1000000" step="10000" value="${+conf('ext',0)}"></label></div>
 <div id="estr" aria-live="off"></div><div class="graf"><svg id="gp" role="img" aria-label="Patrimonio con plan y siguiendo igual"></svg><div class="tip" id="tp" hidden></div></div><ul class="ley"><li><i style="--c:var(--azul)"></i>Con el plan</li><li><i style="--c:var(--sub);height:3px;vertical-align:4px"></i>Siguiendo igual</li></ul>
 <p class="sub" style="margin-top:12px">Supuestos: ingresos y gastos constantes, en pesos de hoy; inversión a 4% anual sobre inflación; plata quieta sin ganancia. “Siguiendo igual” paga solo las cuotas y deja el resto en la cuenta. La vida real se mueve: actualiza tus datos cada mes. <a href="#futuro">Ver proyección a 45 años</a></p></section>
 <section class="band soft"><div class="cols"><div><h2>Calendario de hitos</h2><ol class="hitos" id="hitos"></ol></div><div><h2>A dónde va cada peso</h2><div class="scroll"><table id="reparto"></table></div></div></div></section>
 ${hayPrev?`<section class="band"><h2>Este mes comparado con ${verFecha(prev,{month:'long'})}</h2><p>El mes actual aún puede cambiar.</p>${dif.map(x=>`<div class="entre" style="border-bottom:1px solid var(--linea);padding:10px 0"><span>${CAT[x[0]][0]}</span><b>${x[1]>0?'Subió':'Bajó'} ${plata(Math.abs(x[1]))}</b></div>`).join('')||'<p>Sin cambios importantes.</p>'}</section>`:''}
 ${rutasHTML(mis)}`};
let fz='todos';
const rutasHTML=mis=>`<section class="band ${mis?.length?'soft':''}" id="rutas"><h2>Construye activos</h2><p>Nueve rutas para ganar más o hacer crecer lo que tienes. Elige una sola a la vez.</p><p><a class="boton" href="#estudio">Abrir el Estudio de oferta</a></p>
 ${mis.map(m=>{const r=RUTAS[m.r],n=(m.h||[]).length;return `<div class="activa"><div class="entre"><h3>${r[0]}</h3><button class="x" data-a="dejaruta" data-id="${m.id}">Dejar</button></div><div class="medidor"><i style="--w:${n/r[6].length*100}%"></i></div>${r[6].map((p,i)=>`<label class="fila chk"><input type="checkbox" id="rt_${m.id}_${i}" data-c="pasoruta" data-id="${m.id}" data-i2="${i}" ${(m.h||[]).includes(i)?'checked':''}><span>${p}</span></label>`).join('')}<p><b>Sigue si:</b> ${r[7]}</p></div>`}).join('')}
 <div class="fila" role="group" aria-label="Filtrar por plazo">${[['todos','Todas'],...Object.entries(PZ)].map(([k,n])=>`<button class="mini ${fz===k?'pri':''}" data-a="filtra" data-k="${k}">${n}</button>`).join('')}</div>
 ${RUTAS.map((r,i)=>fz!=='todos'&&r[1]!==fz?'':`<details><summary>${r[0]} <small>· ${PZ[r[1]].toLowerCase()} · ${r[2]?'desde '+corto(r[2]):'sin capital'}</small></summary><p>${r[5]}</p><p><b>Tiempo:</b> ${r[3]} ${r[3]===1?'hora':'horas'} por semana. <b>Riesgo:</b> ${r[4]}.</p><ol>${r[6].map(p=>`<li>${p}</li>`).join('')}</ol><p><b>Lo que la mata:</b> ${r[8]}</p>${mis.some(m=>m.r===i)?'':`<button class="pri" data-a="tomaruta" data-i="${i}" style="margin-bottom:16px">Tomar esta ruta</button>`}</details>`).join('')}<p class="sub" style="margin-top:12px">Capital y horas son estimaciones para orientarte.</p></section>`;
const quieto=f=>{const y=scrollY;f();render();scrollTo(0,y)};
A.filtra=e=>quieto(()=>{fz=e.dataset.k});
A.tomaruta=e=>{const hay=DB.lista('dinero','ruta').length;DB.set('dinero','ruta-'+nid(),{r:+e.dataset.i,h:[]});render();$('#rutas').scrollIntoView();aviso(hay?'Ya tenías otra ruta. Termina una antes de sumar más.':'Ruta activada. Haz solo el primer paso.')};
A.dejaruta=e=>{const id=e.dataset.id,v=DB.get('dinero',id);quieto(()=>DB.set('dinero',id,null));aviso('Ruta quitada',()=>quieto(()=>DB.set('dinero',id,v)))};
C.pasoruta=e=>{const v=DB.get('dinero',e.dataset.id),i=+e.dataset.i2,h=new Set(v.h||[]);e.checked?h.add(i):h.delete(i);quieto(()=>DB.set('dinero',e.dataset.id,{...v,h:[...h]}));if(e.checked)monedas()};
C.perfil=e=>quieto(()=>DB.set('dinero','conf-'+e.dataset.k,e.type==='checkbox'?e.checked||null:e.dataset.k==='dep'?aNum(e.value):e.value));
const mesDe=m=>verFecha(mesMas(mesISO(),m),{month:'long',year:'numeric'});
function pintaPlan(){const g=$('#gp');if(!g)return;const rec=+$('#lv_rec').value,extra=+$('#lv_ext').value;$('#o_rec').textContent=plata(rec);$('#o_ext').textContent=plata(extra);
 const p=simula({plan:true,rec,extra}),q=simula({plan:false}),c=cuentas(),disp=c.margen+rec+extra,df=p.neto[60]-q.neto[60];
 $('#estr').innerHTML=disp<=0?`<div class="fb"><p><b>Todavía faltan ${plata(-disp)} al mes.</b> Con un déficit no hay reparto posible. Sube una palanca hasta cruzar cero.</p></div>`:`<div class="inds" style="margin:20px 0"><div><small>Para repartir cada mes</small><b class="n2">${plata(disp)}</b></div><div><small>Patrimonio en 5 años</small><b class="n2">${corto(p.neto[60])}</b></div><div><small>Diferencia contra seguir igual</small><b class="n2">${df>=0?'+':''}${corto(df)}</b></div><div><small>Intereses que evitas</small><b class="n2">${corto(Math.max(0,q.interes-p.interes))}</b></div></div>`;
 lineas(g,$('#tp'),[{n:'con el plan',c:'var(--azul)',v:p.neto},{n:'siguiendo igual',c:'var(--sub)',v:q.neto,d:1}],[[0,'hoy'],[12,'año 1'],[24,'2'],[36,'3'],[48,'4'],[60,'año 5']]);
 $('#hitos').innerHTML=p.ev.map(e=>`<li><small>${mesDe(e[0])}</small><b>${esc(e[1])}</b></li>`).join('')||'<li>Los hitos aparecen cuando te sobre algo cada mes.</li>';
 $('#reparto').innerHTML=`<thead><tr><th>Mes</th><th class="r">Fondo</th><th class="r">Deuda extra</th><th class="r">Metas</th><th class="r">Invertir</th></tr></thead><tbody>${p.filas.slice(0,12).map(f=>`<tr><td>${verFecha(mesMas(mesISO(),f.m),{month:'short',year:'2-digit'})}</td>${['fondo','deuda','meta','inv'].map(k=>`<td class="r">${f[k]>1?corto(f[k]):'–'}</td>`).join('')}</tr>`).join('')}</tbody>`;
 const u=p.filas[0].uso;if(u>1)$('#hitos').insertAdjacentHTML('afterbegin',`<li><small>${mesDe(1)}</small><b>Usa ${plata(u)} de tu disponible para bajar deuda cara y conserva tu mini fondo</b></li>`)}
function resumen(){const d=diagnostico(),c=d.c;if(!d.hay)return'Aún no registra ingresos y gastos.';const p=simula({plan:true,rec:+conf('rec',0),extra:+conf('ext',0)});
 return [`Su objetivo principal: ${nortes().map(n=>n[1]).join(', luego ')||'sin definir'}.`,`Etapa: ${ETAPA[d.etapa][0]}. Puntaje ${d.p}/100.`,...d.a.map(x=>`${x[0]}: ${x[1]}/100. ${x[2]}. ${x[3]}.`),`Ingreso ${plata(c.ing)}; fijos ${plata(c.fij)}; cuotas ${plata(c.cuotas)}; día a día ${plata(c.varRef)}; margen ${plata(c.margen)}.`,`Disponible ${plata(c.liq)}; invertido ${plata(c.inv)}; debe ${plata(c.debe)}; patrimonio ${plata(c.neto)}.`,`Gastos por categoría: ${Object.entries(c.cat).map(([k,v])=>CAT[k][0]+' '+plata(v)).join(', ')}.`,c.deudas.length?`Deudas: ${c.deudas.map(x=>`${x.n} ${plata(x.s)} al ${dec(x.r,2)}% mensual, cuota ${plata(x.p)}`).join('; ')}.`:'',c.metas.length?`Metas: ${c.metas.map(m=>`${m.n} ${plata(m.a)} de ${plata(m.o)}${m.f?' para '+m.f:''}`).join('; ')}.`:'',`Hitos del plan: ${p.ev.map(e=>mesDe(e[0])+': '+e[1]).join('; ')||'ninguno aún'}.`].filter(Boolean).join('\n')}
A.informe=()=>copia('MI INFORME FINANCIERO, '+verFecha(fechaISO(),{day:'numeric',month:'long',year:'numeric'})+'\n\n'+resumen()+'\n\nPrioridades:\n'+hallazgos(diagnostico()).map((h,i)=>`${i+1}. ${h[1]}. ${h[3]}`).join('\n'));
