# profesion-IA

Test interactivo y autocontenido que ayuda a una persona hispanohablante a evaluar qué tan expuesta está su profesión (u oficio) a la inteligencia artificial.

**Demo local:** abre `index.html` en cualquier navegador. No necesita internet, servidor ni instalación.

---

## Qué hace

- **Portada minimalista** con una sola pregunta: *¿La IA va a romper tu profesión?*, un **fondo animado** propio (lienzo 2D con luz, trama de puntos y órbitas) y un botón opcional de **sonido**.
- **7 pasos, menos de 2 minutos:**
  1. Profesión u oficio (37 profesiones en 7 grupos + opción «Mi profesión no está en la lista»).
  2. **Manos, cuerpo o presencia** (`M`).
  3. **Pago en crisis** (`P`).
  4. **Demanda futura** (`D`).
  5. **Puerta de entrada:** cuánto del día es trabajo de información repetitivo.
  6. **Etapa profesional** (estudiante, primer empleo, experiencia, senior).
  7. **Ancla personal** (manos, trato, responsabilidad, contexto o ninguna).
- Para las profesiones del catálogo, los filtros 2–4 llegan con una **lectura sugerida editable** (marcada como «Sugerido»).
- **Resultado:**
  - Índice de resistencia de 0 a 100 con medidor animado.
  - Zonas: `<40` Exposición alta · `40–59` Zona gris · `60–79` Resistencia con matices · `80–100` Alta resistencia (o «Alta resistencia, pero dividida» si la profesión tiene una parte muy expuesta y otra que resiste).
  - Desglose de los tres filtros.
  - Nivel de exposición de la «puerta de entrada» (1 a 4), independiente del índice.
  - Lectura de la profesión: *lo que la IA ya puede morder*, *lo que se queda* y *tu próximo movimiento*.
  - Plan de 3 movimientos, advertencia sobre la «trampa de las carreras seguras» y nota metodológica.
- **Compartir:** abre WhatsApp con el resumen ya redactado para que cada persona lo envíe a **su propio chat** («Mensaje a ti mismo») o al número que prefiera. El número es **opcional**: si se escribe, se usa solo en el dispositivo para construir el enlace `wa.me`; si se deja vacío, se elige el chat dentro de WhatsApp. También permite copiar el resumen. No hay backend, registro, analítica ni envío automático.

### Fondo animado y sonido

- **Fondo de portada:** `00-landing-bg.js` dibuja en `<canvas>` manchas de luz que respiran, una trama de puntos con pulsos lentos (que siguen apenas al puntero en escritorio) y anillos concéntricos con un punto orbitando. No usa imágenes ni peticiones: todo es dibujo procedural en un solo archivo.
- **Sonido:** `00-sound.js` sintetiza con Web Audio un ambiente suave (pad en Re mayor con campanadas y eco) y avisos breves al avanzar, elegir, copiar o ver el resultado. **Está desactivado por defecto** y solo despierta con un clic o toque en el botón de ondas (presente en portada, test y resultado); la preferencia se guarda en `localStorage` (`profesionIA.sound`). Si se silencia, el contexto de audio se suspende.
- **Movimiento reducido:** con `prefers-reduced-motion: reduce`, el fondo se dibuja una sola vez (composición fija) y las animaciones CSS quedan desactivadas.

### Cómo se calcula

```
Índice (0–100) = (M × 0.35 + P × 0.30 + D × 0.35) / 3 × 100
```

Cada filtro se responde de 0 a 3. La puerta de entrada se mide aparte con la pregunta de trabajo rutinario y **no** suma al índice; la etapa y el ancla solo personalizan el consejo.

> Es una herramienta educativa de autoevaluación. No predice el futuro de una carrera ni garantiza empleo. Las lecturas sugeridas por profesión son una simplificación orientativa y editable, no datos oficiales.

---

## Estructura del proyecto

```
profesion-IA/
├─ index.html              ← archivo final autocontenido (generado; no editar a mano)
├─ build.py                ← ensambla CSS + JS + plantilla en index.html
├─ .nojekyll               ← evita el procesamiento de Jekyll en GitHub Pages
├─ README.md
└─ src/
   ├─ template.html        ← estructura HTML y marcadores /*__CSS__*/ y /*__JS__*/
   ├─ css/
   │  ├─ 01-base.css       ← tokens, botones, botón de sonido
   │  ├─ 01-landing.css    ← portada minimalista y su fondo animado
   │  ├─ 02-test.css       ← flujo del test
   │  └─ 03-result.css     ← resultado, compartir, destino de WhatsApp, responsive
   └─ js/
      ├─ 00-landing-bg.js       ← fondo animado en canvas (portada)
      ├─ 00-sound.js            ← sonido sintetizado (Web Audio) y botón de silencio
      ├─ 01-data.js             ← pesos, opciones, zonas, textos y planes
      ├─ 02-catalog-a.js        ← grupos + 19 profesiones
      ├─ 03-catalog-b.js        ← 18 profesiones restantes
      ├─ 04-app-core.js         ← estado, pasos, validación y navegación
      └─ 05-result.js           ← cálculo, render del resultado, WhatsApp y copiar
```

### Editar y reconstruir

1. Edita los archivos de `src/` (no `index.html`).
2. Ejecuta:

   ```powershell
   python build.py
   ```

   Requiere Python 3. No hay dependencias externas.
3. Se regenera `index.html`. El orden de carga de JS es el orden alfabético de `src/js/`: `00-landing-bg` → `00-sound` → `01-data` → `02-catalog-a` → `03-catalog-b` → `04-app-core` → `05-result`.

### Añadir o ajustar una profesión

Cada entrada del catálogo vive en `src/js/02-catalog-a.js` o `src/js/03-catalog-b.js`:

```js
{
  id: 'identificador-unico', group: 'negocios', name: 'Nombre visible',
  aliases: ['palabras', 'para', 'buscar'],
  m: 0, p: 1, d: 2,          // valores sugeridos de 0 a 3
  split: false,               // true → «Alta resistencia, pero dividida» si el índice ≥ 80
  auto: 'Lo que la IA ya puede morder.',
  stay: 'Lo que se queda.',
  move: 'Tu próximo movimiento.',
  matiz: 'Opcional: matiz que aparece en el resultado.'
}
```

Los grupos disponibles están en `GROUPS` (`02-catalog-a.js`).

---

## Publicar en GitHub Pages

Recomendado: un repositorio por proyecto, con Pages sirviendo la rama `main` en la raíz (`/`).

1. Crea un repositorio en GitHub, por ejemplo `profesion-IA`.
2. Sube el contenido de esta carpeta a la rama `main` (incluido `.nojekyll`).
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Elige **Branch: `main`** y carpeta **`/ (root)`**. Guarda.
5. En 1–2 minutos la URL será:

   ```
   https://<tu-usuario>.github.io/profesion-IA/
   ```

   Cada vez que hagas `push` a `main`, Pages publica la versión nueva.

**Nota:** el botón de WhatsApp agrega automáticamente la URL del test al resumen cuando la página se sirve por `http` o `https` (en GitHub Pages sí). En local con `file://` no la agrega.

### Si usas un dominio propio o una URL distinta

No hay rutas absolutas ni CDN: el archivo funciona en la raíz de un dominio, en una subcarpeta (`/profesion-IA/`) o dentro de una carpeta de otro sitio. El enlace que se comparte se calcula a partir de la ruta actual.

---

## Distribución por WhatsApp

La página está pensada para tráfico móvil desde WhatsApp:

1. Comparte el enlace de GitHub Pages en un estado, grupo o chat.
2. Quien lo abre ve la portada y pulsa **Hacer el test**.
3. Al terminar, en la tarjeta **«Llévatelo a tu propio WhatsApp»** puede escribir su número (opcional) o dejar el campo vacío, y pulsa el botón verde.
   - Con número: el botón cambia a **«Enviar a +…»** y abre directo el chat de ese número con el resumen cargado.
   - Sin número: el botón dice **«Recibir mi resultado en mi WhatsApp»** y abre WhatsApp para elegir el chat.
4. WhatsApp se abre con el resumen escrito. La persona elige **su propio chat** o **«Mensaje a ti mismo»**, o el número indicado, y pulsa enviar: el resultado queda guardado en su conversación.
5. No hay registro, correo ni backend. Todo el cálculo y la construcción del enlace ocurren en el dispositivo; el número escrito no se guarda ni se envía a ningún servidor.

El campo de número incluye selector de país (detección automática por idioma/zona horaria y opción «Otro país»), validación de 8 a 15 dígitos y ejemplos para formatos especiales como Argentina o números internacionales. El botón también funciona en navegadores integrados (WhatsApp, Instagram, etc.): `wa.me` abre la app de WhatsApp con el texto precargado.

---

## Accesibilidad y compatibilidad

- HTML semántico, foco visible, navegación por teclado, `aria-label` en medidores y progreso, enlace «Saltar al contenido», opción de movimiento reducido (`prefers-reduced-motion`).
- El sonido está apagado por defecto, los botones de ondas exponen `aria-pressed` y etiqueta dinámica, y el audio solo se crea tras un gesto explícito de la persona.
- Diseño mobile-first probado en anchos de 320, 360, 390, 768, 1024 y 1440 px.
- Un solo archivo HTML con CSS, JS, icono, texturas y audio sintetizado en línea. Sin fuentes externas, CDN, cookies ni peticiones de red; `localStorage` solo recuerda la preferencia de sonido.
- Navegadores modernos (Chrome, Edge, Safari, Firefox y WebViews recientes).

---

## Créditos y alcance

- Proyecto independiente con fines educativos. No está afiliado a ninguna plataforma ni marca.
- No menciona ni atribuye el contenido a personas o creadores de video externos.
- El catálogo y sus lecturas sugeridas son orientativos y deben tomarse como punto de partida para reflexionar, no como un diagnóstico laboral.
