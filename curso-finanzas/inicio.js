const NAV=[['hoy','Hoy'],['dinero','Mi dinero'],['invertir','Invertir'],['curso','Aprender']];
let vista='hoy';
function render(){if(vista==='leccion')return;if(['hoy','dinero'].includes(vista))marcaInicio();$('#app').innerHTML=V[vista]();enfoca();$('.pie').hidden=vista!=='hoy'||!!parte;
 if(vista==='dinero'&&$('#sal-deudas'))activaCalc('deudas',$('#app'));
 if(vista==='invertir')pintaMezcla();
 if(vista==='plan')pintaPlan();
 if(vista==='dinero')pintaServ();
 if(vista==='estudio')pintaEstudio();
 if(vista==='futuro'){pintaFuturo();['libertad','minimo','inflacion'].forEach(i=>activaCalc(i,$('#app')))}}
function ruta(p=0){const h=location.hash.slice(1),m=h.match(/^leccion-(\d+)-(\d+)$/);if(m&&MUNDOS[m[1]-1]?.l[m[2]-1]){vista='leccion';abre(m[1]-1,m[2]-1,p)}else{L=null;const antes=vista;parte='';const q=h.match(/^(caso|clase)-(\d+)$/);if(q&&q[1]==='caso'&&CASOS[q[2]-1]){CS={i:q[2]-1,p:0};vista='caso'}else if(q&&q[1]==='clase'&&CLASES[q[2]-1]){CL=q[2]-1;vista='clase'}else{const s=h.match(/^([a-z]+)-([a-z]+)$/);if(s&&PARTES[s[1]]?.f[s[2]]){vista=s[1];parte=s[2]}else vista=['caso','clase'].includes(h)||!V[h]?'hoy':h}if(vista==='repaso')RP=null;if(vista==='dinero'&&antes!=='dinero')mesVer=mesPlan();render();scrollTo(0,0)}
 const a=['leccion','juego','repaso','caso','clase','tutor','estudio'].includes(vista)?'curso':vista==='tengo'?'invertir':['futuro','plan'].includes(vista)?'dinero':vista;$('#nav').innerHTML=NAV.map(([k,n])=>`<a href="#${k}" ${k===a?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>${n}</a>`).join('');$('.pie').hidden=vista!=='hoy'||!!parte;$('#idea').hidden=!['leccion','clase'].includes(vista)}
addEventListener('hashchange',()=>ruta());
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b)});
document.addEventListener('submit',e=>{const f=e.target.dataset.f;if(f){e.preventDefault();F[f]?.(e.target)}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='edicion'){edicion=+t.value;render();return}if(t.dataset.c)C[t.dataset.c](t)});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.i==='tengom')pintaTengo();
 if(t.dataset.i==='estudio'){const k=t.id.slice(3);DB.set('estudio',k,t.id.startsWith('es_')?t.value:aNum(t.value));pintaEstudio()}
 if(t.dataset.i==='palanca'){DB.set('dinero',t.id==='lv_rec'?'conf-rec':'conf-ext',+t.value);pintaPlan()}
 if(t.dataset.i==='futuro'){DB.set('curso','f-'+t.id,t.dataset.tipo==='$'?aNum(t.value):aPct(t.value));pintaFuturo()}});
document.addEventListener('focusout',e=>{const t=e.target;if(t.dataset?.tipo==='$'&&t.value)t.value=aNum(t.value).toLocaleString('es-CL')});
document.addEventListener('keydown',e=>{if(vista!=='leccion'||!L||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||$('#dlg').open)return;if(e.key==='ArrowRight')A.sigue();if(e.key==='ArrowLeft'&&L.p)A.atras()});
$('#idea').onclick=()=>{$('#dlg').innerHTML='<form><h2>¿Qué se te ocurrió?</h2><p>Lo guardo aquí y tú sigues con lo tuyo.</p><textarea id="ideat" rows="3" required aria-label="Idea"></textarea><div class="fila"><button class="pri">Estacionar</button><button type="button" data-a="cierra">Cancelar</button></div></form>';$('#dlg form').onsubmit=e=>{e.preventDefault();DB.set('curso','park-'+nid(),$('#ideat').value.trim());$('#dlg').close();if(vista!=='leccion')render();aviso('Estacionada. La verás en “Aprender”.')};$('#dlg').showModal()};
const ro=new ResizeObserver(()=>{if(vista==='futuro')pintaFuturo();if(vista==='plan')pintaPlan()});ro.observe(document.body);
// Tras un cambio remoto se repinta solo si no estás escribiendo.
let pend=false;const refresca=()=>{const a=document.activeElement;if(['leccion','repaso','caso','clase'].includes(vista)||TB.ab||$('#dlg').open||/INPUT|TEXTAREA|SELECT/.test(a?.tagName)){pend=true;return}pend=false;const y=scrollY;render();scrollTo(0,y)};
document.addEventListener('focusout',()=>setTimeout(()=>{if(pend)refresca()},300));
const hot=window.claude?.hot;
function arranca(d={}){ruta(d.p||0);if(d.J){J=d.J;if(vista==='juego')render()}for(const[k,v]of Object.entries(d.b||{})){const e=document.getElementById(k);if(e&&!e.value)e.value=v}
 conecta(refresca).catch(()=>{PUB.estado='sin';refresca()});window.claude?.use?.('sample').then(x=>{IA=x;if(vista==='tutor')refresca()}).catch(()=>{});window.claude?.use?.('tts').then(t=>{TTS=t}).catch(()=>{})}
hot?.snapshot?.(()=>({p:L?.p||0,J,b:Object.fromEntries(['rap','p_ing','p_casa','p_cta','p_aho'].map(i=>[i,document.getElementById(i)?.value]).filter(x=>x[1]))}));
if(hot?.ready)hot.ready(d=>arranca(d||{}));else arranca(hot?.data||{});
