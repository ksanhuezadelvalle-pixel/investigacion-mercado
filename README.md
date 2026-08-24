# Investigación de mercado para tus anuncios

Le das el link de tu producto — o le cuentas qué vendes si aún no tienes sitio — y
recibes un documento con tu **investigación de mercado** y **5 avatares** de tus
clientes reales.

No son buyer personas genéricas de "hombres de 25 a 45". Son personas concretas,
con las frases textuales que escribieron en comentarios, reseñas y foros.

---

## Qué necesitas

- Una cuenta de **Claude Pro** ($20 USD al mes, en claude.ai)
- Saber qué vendes. Nada más

No hay que instalar nada.

---

## Cómo se usa

**1.** Entra a **claude.ai/code** y conecta este repositorio.

**2.** Escribe esto y nada más:

```
/investigacion-mercado
```

**3.** Él te va preguntando. Empieza con una sola:

> **¿Qué vendes y cómo te compran hoy?**

Le respondes como puedas — pegándole el link de tu tienda, o simplemente
diciéndole *"vendo faldas por WhatsApp en Guadalajara a 450 pesos"*. Con eso él se
acomoda solo y te va guiando.

**4.** Antes de ponerse a trabajar te va a decir qué entendió, para que lo
corrijas si algo está mal. Ahí le dices que sí y arranca.

Tarda entre **15 y 25 minutos** porque está leyendo comentarios y reseñas de
verdad, uno por uno. Te va avisando cómo va.

---

## Si vendes por WhatsApp, lee esto

**Ya tienes la mejor investigación de mercado que existe y está en tu celular.**

Cuando te la pida, pégale:
- **5 conversaciones de clientes que sí te compraron**
- **3 de personas que preguntaron y no compraron**

Puedes tapar los nombres. Esas tres últimas valen más que todo lo demás: ahí está
exactamente por qué estás perdiendo ventas hoy.

---

## Qué te va a entregar

**Qué encontré** — qué está pasando en tu mercado, en cinco líneas.

**Lo que más dice la gente** — los temas que más se repitieron, con las citas
textuales pegadas para que tú saques tus propias conclusiones.

**Tus 5 avatares** — cada uno con:

- Quién es exactamente, sin ambigüedades
- Las frases textuales de personas reales
- Cómo lo reconoces y por qué compra
- Qué le duele y qué quiere que pase
- **Un insight que tu competencia no está usando**
- **Su vocabulario:** las palabras que usa y las que lo espantan
- **3 variaciones**, para que tus anuncios sean específicos y no genéricos

**Dónde busqué** — qué revisó y qué no pudo abrir. Sin maquillaje.

---

## Preguntas

**¿Sirve para cualquier producto?**
Sí. Físico, digital o servicio. Mientras haya gente hablando de ese problema en
internet, funciona.

**¿Y si mi producto es muy de nicho?**
Busca gente hablando del **problema**, no de tu marca. Casi siempre hay. Si no
encuentra suficiente, te lo dice en vez de inventarlo.

**¿Por qué se tarda tanto?**
Porque está leyendo comentarios reales uno por uno. Si tardara dos minutos sería
porque se los inventó.

**¿Qué pasa si no encuentra para 5 avatares?**
Te entrega 3 o 4 y te explica por qué. **Nunca inventa uno para rellenar** — un
avatar inventado es peor que uno faltante, porque no tendrías cómo saber que está
mal.

**¿Puedo correrlo otra vez?**
Las veces que quieras. Un documento por producto.

**¿Y si quiero los anuncios?**
Cuando termine, pídeselo: *"toma el avatar 2 y conviértelo en anuncios."*

---

## Si algo falla

Escribe en la comunidad qué te salió y en qué paso. Casi siempre es el link o la
conexión del repositorio.

---
---

## Nota técnica

El skill detecta solo si tienes `agent-browser` instalado. Si lo tienes, saca
comentarios de YouTube y datos de la Biblioteca de Anuncios de Meta, que es la
parte más rica. Si no, trabaja con búsqueda web y foros — funciona igual, con
menos volumen de comentarios, y te lo dice en la sección "dónde busqué".

Estructura:

```
.claude/skills/investigacion-mercado/
├── SKILL.md                  el flujo y las reglas
├── references/
│   ├── entrada.md            con link · sin sitio · solo una idea
│   ├── busqueda.md           dónde y cómo buscar, canal por canal
│   ├── herramientas.md       comandos exactos
│   ├── avatares.md           cómo se arma cada avatar
│   └── entrega.md            el documento final
└── plantillas/
    └── investigacion-EN-BLANCO.md
```
