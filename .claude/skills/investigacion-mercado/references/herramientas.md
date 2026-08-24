# Herramientas — comandos exactos

Dos caminos. Revisar primero si hay navegador automatizado disponible, porque
duplica la calidad de la investigación.

```bash
export PATH="$HOME/.local/bin:$PATH"; command -v agent-browser || which agent-browser
```

- **Si responde una ruta** → camino A (completo)
- **Si no** → camino B (solo herramientas web integradas). Funciona, pero la parte
  de comentarios queda más pobre. Decírselo al usuario al final, en la sección de
  dónde busqué.

---

# CAMINO A — Con navegador

Arrancar una sesión propia al principio y cerrarla al final:

```bash
export PATH="$HOME/.local/bin:$PATH"
export AGENT_BROWSER_SESSION="inv-$(date +%s)"
```

Al terminar toda la investigación:

```bash
agent-browser close --all
```

---

## Comentarios de YouTube

**Es la fuente más rica. Este es el procedimiento completo.**

### 1. Buscar videos sobre el problema

```bash
agent-browser open "https://www.youtube.com/results?search_query=TERMINO+DE+BUSQUEDA" >/dev/null 2>&1
sleep 3
agent-browser eval "Array.from(document.querySelectorAll('a#video-title')).slice(0,12).map(a=>a.getAttribute('href').split('&')[0]+' | '+(a.title||'').slice(0,70)).join('\n')"
```

Reemplazar espacios por `+` en el término. Elegir videos que hablen **del problema**
y que se vean con audiencia (no shorts sin comentarios).

### 2. Sacar los comentarios de un video

```bash
agent-browser open "https://www.youtube.com/watch?v=ID_DEL_VIDEO" >/dev/null 2>&1
sleep 2
agent-browser eval "document.querySelector('#comments')?.scrollIntoView(); 'ok'" >/dev/null 2>&1
sleep 4
agent-browser eval "Array.from(document.querySelectorAll('#content-text')).slice(0,25).map((e,i)=>(i+1)+'. '+e.innerText.replace(/\n/g,' ')).join('\n---\n')"
```

**Los dos `sleep` son obligatorios.** Los comentarios cargan con JavaScript después
de que la página baja hasta ellos. Sin las pausas, devuelve vacío.

### 3. Si devuelve vacío

Significa comentarios desactivados o que no alcanzaron a cargar. Reintentar una vez
con `sleep 6`. Si sigue vacío, pasar al siguiente video sin insistir.

### 4. Repetir

Hacer esto con **3 a 5 videos distintos**. Un solo video da una audiencia sesgada.
Hacerlos de uno en uno: encadenar varios en un mismo comando suele agotar el tiempo.

---

## Biblioteca de Anuncios de Meta

Es pública. La URL se arma directo:

```bash
agent-browser open "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=MX&q=TERMINO&search_type=keyword_unordered" >/dev/null 2>&1
sleep 6
agent-browser eval "document.body.innerText.split('Filtros')[1]?.slice(0,4000)"
```

- Cambiar `country=MX` por el país que corresponda (`CO`, `AR`, `CL`, `PE`, `ES`, `US`)
- Cambiar `TERMINO` por la búsqueda, con `%20` en vez de espacios

**Para ver cuántos hay:**

```bash
agent-browser eval "(document.body.innerText.match(/~?\d+[\d,]*\s+resultados?/)||['sin conteo'])[0]"
```

**Buscar por marca específica** cuando ya se identificó un competidor: poner su
nombre en `q=` y transcribir sus anuncios más viejos que sigan activos.

**Si la búsqueda por categoría devuelve puro ruido** (resultados de otros rubros),
es señal de que casi nadie anuncia esa categoría directamente. Buscar entonces por
el beneficio adyacente.

---

## Marketplaces y reseñas

Intentar primero con navegador:

```bash
agent-browser open "URL_DEL_PRODUCTO" >/dev/null 2>&1
sleep 3
agent-browser read | head -100
```

**Muchos van a bloquear** con captcha o error de acceso. MercadoLibre, Walmart y
Trustpilot bloquean seguido. No pelearse con ellos: pasar al plan B de abajo y
anotarlo como "no pude entrar".

---

## Páginas normales

```bash
agent-browser open "URL" >/dev/null 2>&1
sleep 2
agent-browser read | head -150
```

O extraer un pedazo específico:

```bash
agent-browser eval "document.querySelector('SELECTOR')?.innerText.slice(0,3000)"
```

---

# CAMINO B — Sin navegador

Se trabaja con las herramientas web integradas. Es más limitado pero da resultados.

## Leer un sitio

WebFetch con un prompt de extracción literal, no de resumen. El prompt completo
está en `entrada.md`.

## Buscar voz de la gente

WebSearch con las frases exactas que diría la gente, entre comillas:

```
"no se me para" foro
"me pasó lo mismo" [problema]
[problema] opiniones reales
[categoría] "no funciona" OR "es estafa"
[categoría] reseñas negativas
reddit [problema en inglés]
```

**Las comillas importan.** Buscar la frase literal trae páginas donde alguien la
escribió; buscar sin comillas trae artículos escritos por marcas.

## Cuando una página bloquea

1. Buscar en el buscador un fragmento del texto que se quería leer
2. Buscar artículos o agregadores que citen esas reseñas
3. Cambiar de plataforma dentro del mismo canal

## Lo que no se va a poder

Comentarios de YouTube y TikTok cargan con JavaScript y **no salen con fetch
directo**. Se compensa con foros, Quora, artículos que citen usuarios y búsquedas
de frases literales — pero es honesto decirlo en la entrega.

---

# Regla común a los dos caminos

**Todo lo que se copie, se copia textual y con su link.** Si al final no se puede
señalar de dónde salió una frase, esa frase no entra al documento.
