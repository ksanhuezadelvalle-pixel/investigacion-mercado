"""Arma publico.json (noticias y precios de la app instalada) desde los archivos exportados de la base.
Uso: python3 -I hacer-publico.py noticias.txt mercado.txt radar.txt senales.txt universo.txt
Solo contenido público: quita el nombre y se detiene si aparece algo personal."""
import json,re,sys,pathlib
def docs(f): return [json.loads(l) for l in open(f,encoding='utf-8') if l.strip().startswith('{')]
o={}
ed=[d['data'] for d in docs(sys.argv[1]) if 'data' in d]
o['noticias']=sorted(ed,key=lambda d:d['fecha'],reverse=True)[:14]
for n,f in zip(['mercado','radar','senales','universo'],sys.argv[2:6]): o[n]=[d for d in docs(f) if 'data' in d][0]['data']
o['senales'].pop('nombre',None)
if not o['noticias'] or not all(o[k].get('items') or o[k].get('ind') for k in list(o)[1:]): sys.exit('Falta contenido: no se escribió nada')
t=json.dumps(o,ensure_ascii=False,separators=(',',':'))
t=re.sub('“(Mi plata|Dinero)”','“Mi dinero”',t)
m=re.search(r'kathy|@[a-z]+\.|data/users|LUCA1',t,re.I)
if m: sys.exit('Hay algo personal, no se escribió nada: '+m[0])
pathlib.Path(__file__).with_name('publico.json').write_text(t,encoding='utf-8')
print('Listo. Ediciones:',[e['fecha'] for e in o['noticias']],'· mercado',o['mercado']['fecha'],'· señales',o['senales']['fecha'])
