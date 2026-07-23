# REMA Music Business — Sitio Web Oficial

Sitio web premium para REMA Music, agencia de representación y contratación de
grupos de música regional mexicana. Construido con HTML5, CSS3 y JavaScript
puro (sin frameworks, sin WordPress, sin Wix), 100% responsivo, optimizado
para SEO y listo para producción.

---

## 1. Estructura del proyecto

```
rema-music/
├── index.html                 → Página principal (todo el sitio es de una sola página con secciones)
├── robots.txt                 → Indicaciones para buscadores
├── sitemap.xml                → Mapa del sitio para Google
├── site.webmanifest           → Metadatos de icono/PWA
├── README.md                  → Este archivo
├── css/
│   └── style.css              → Todos los estilos del sitio (comentado por secciones)
├── js/
│   └── main.js                → Toda la interactividad (comentado por secciones)
└── assets/
    ├── images/
    │   ├── logo.png            → Logo original en alta resolución
    │   ├── logo-nav.png         → Logo optimizado para el menú/footer
    │   ├── favicon-16.png, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
    │   ├── og-image.jpg         → Imagen para compartir en redes sociales
    │   ├── hero-poster.jpg      → Imagen de respaldo del video del hero
    │   ├── gallery-1-poster.jpg / gallery-2-poster.jpg → Miniaturas de los videos de galería
    │   └── artistas/            → (Debes crear esta carpeta) fotos de cada artista
    └── videos/
        ├── hero-bg.mp4          → Video de fondo del Hero (comprimido, ~1.3MB)
        ├── gallery-1.mp4        → Video de galería 1 (comprimido, ~2.2MB)
        └── gallery-2.mp4        → Video de galería 2 (comprimido, ~2MB)
```

> Los tres videos que enviaste ya están incluidos, comprimidos y optimizados
> para carga web (el original pesaba más de 100MB; ahora cada uno pesa entre
> 1 y 2.5MB sin perder calidad visible). Se usan así:
> - El video de fondo del Hero (`hero-bg.mp4`) se reproduce en automático, en
>   silencio y en bucle.
> - Los otros dos videos aparecen en la sección **Galería** como clips que el
>   usuario puede reproducir.

---

## 2. Dónde colocar tus imágenes y videos reales

### Fotos de los artistas (Edición Regia, 3 del Norte, Grupo Crucial)
✅ Ya están integradas las fotos y logos reales que enviaste, en
`assets/images/artistas/`:
- `edicion-regia.jpg` + `edicion-regia-logo.jpg`
- `3-del-norte.jpg` (tu foto de estudio con blazer plateado, sin decoración
  de temporada) + `3-del-norte-logo.jpg` (logo dorado)
- `grupo-crucial.jpg` (tu foto profesional de estudio, pared de concreto) +
  `grupo-crucial-logo.jpg`

Además, en `assets/images/galeria/` y `assets/videos/` agregué contenido
extra que enviaste para que la sección Galería tenga más variedad:
- `galeria/edicion-regia-2.jpg` — foto en vivo con tuba y acordeón
- `galeria/grupo-crucial-2.jpg` — segunda sesión de fotos
- `galeria/3-del-norte-2.jpg` — foto de estudio con blazer negro
- `videos/gallery-3.mp4`, `videos/gallery-4.mp4`, `videos/gallery-5.mp4` —
  tres videos adicionales, comprimidos para carga rápida

Si más adelante quieres actualizar cualquier foto, solo reemplaza el archivo
correspondiente manteniendo el mismo nombre, o cambia la ruta `src` en el
bloque `<div class="artist-media">` (tarjetas de artistas) o
`<div class="gallery-grid">` (galería) de `index.html`.

**Recomendación de tamaño:** fotos horizontales de al menos 900×600px,
formato `.jpg` optimizado (puedes usar [squoosh.app](https://squoosh.app) para
comprimirlas sin perder calidad).

### Más fotos y videos para la Galería
1. Coloca tus archivos en `assets/images/galeria/` (imágenes) o
   `assets/videos/` (video).
2. En `index.html`, dentro de `<div class="gallery-grid">`, copia un bloque
   `.gallery-item` existente y cambia `src` y `data-src` a tu nuevo archivo.
3. Usa la clase `span-2` en un elemento si quieres que ocupe un espacio más
   grande dentro de la cuadrícula (efecto mosaico, como ya se ve con los
   videos actuales).

### Video del Hero (fondo de la página de inicio)
Ya está configurado con uno de tus videos. Si quieres reemplazarlo por otro
más adelante:
1. Comprime tu nuevo video (recomendado: resolución 1080px de ancho máximo,
   10–15 segundos, sin audio, formato `.mp4` H.264). Puedes usar
   [HandBrake](https://handbrake.fr/) (gratis) o pedirle a Claude que te ayude.
2. Reemplaza el archivo en `assets/videos/hero-bg.mp4` (mismo nombre) o
   actualiza la ruta en `index.html` dentro de `<div class="hero-media">`.

---

## 3. Datos que debes personalizar antes de publicar

Busca y reemplaza estos valores de ejemplo por los datos reales de tu empresa:

| Dato | Dónde está | Valor actual |
|---|---|---|
| Número de WhatsApp | `js/main.js` → `CONFIG.whatsappNumber` | ✅ `528112852926` (ya configurado) |
| Número de WhatsApp (botón flotante y footer) | `index.html` (buscar `wa.me/528112852926`) | ✅ ya configurado |
| Teléfono visible | `index.html` (buscar `+52 81 1285 2926`) | ✅ ya configurado |
| Correo de contacto | `index.html` (buscar `contacto@remamusic.com.mx`) | ⚠️ sigue de ejemplo, actualízalo |
| Redes sociales | `index.html` (sección `<footer>`, clase `.social-row`) | ⚠️ Instagram/Facebook/TikTok de ejemplo |
| Dominio real | `index.html` (metaetiquetas `og:url`, `canonical`), `sitemap.xml`, `robots.txt` | ⚠️ `www.remamusic.com.mx` de ejemplo |
| Enlaces de "Escuchar" por artista | `js/main.js` → `CONFIG.listenLinks` | ⚠️ vacíos (agrega tu link de Spotify/YouTube) |

**Importante sobre el número de WhatsApp:** debe llevar el código de país sin
signos ni espacios. Para México con celular: `52` + `1` (si aplica en tu
plataforma) + el número a 10 dígitos. El formato usado en este proyecto
(`528100000000`) es el estándar que acepta `wa.me`. Verifica que tu número
abra correctamente probando la URL `https://wa.me/TU_NUMERO` en el navegador.

---

## 4. Cómo publicar el sitio gratis

### Opción A — GitHub Pages (recomendado si no tienes cuenta en otra plataforma)
1. Crea una cuenta gratuita en [github.com](https://github.com) si no tienes una.
2. Crea un repositorio nuevo, por ejemplo `rema-music`.
3. Sube todos los archivos de esta carpeta al repositorio (puedes arrastrar
   los archivos desde la interfaz web de GitHub, o usar Git desde tu
   computadora).
4. Dentro del repositorio, ve a **Settings → Pages**.
5. En "Build and deployment", selecciona **Deploy from a branch**, rama
   `main`, carpeta `/ (root)`. Guarda.
6. En 1–2 minutos tu sitio estará disponible en:
   `https://tu-usuario.github.io/rema-music/`

### Opción B — Cloudflare Pages (más rápido y con CDN global gratis)
1. Crea una cuenta gratuita en [pages.cloudflare.com](https://pages.cloudflare.com).
2. Sube el proyecto a un repositorio de GitHub (igual que en la Opción A) o
   usa "Direct Upload" para subir la carpeta directamente sin GitHub.
3. En Cloudflare Pages, clic en **Create a project** → conecta tu repositorio
   (o sube el ZIP con "Direct Upload").
4. Configuración de build: deja todo en blanco (no hay build, es HTML estático).
   - Build command: *(vacío)*
   - Build output directory: `/`
5. Clic en **Save and Deploy**. En segundos tendrás una URL tipo
   `https://rema-music.pages.dev`.

---

## 5. Cómo conectar tu dominio propio (ej. remamusic.com.mx)

### Si usas GitHub Pages
1. Compra tu dominio en algún proveedor (GoDaddy, Namecheap, etc.).
2. En el repositorio, ve a **Settings → Pages → Custom domain** y escribe tu
   dominio (ej. `www.remamusic.com.mx`).
3. En el panel DNS de tu proveedor de dominio, crea:
   - Un registro **CNAME** apuntando `www` hacia `tu-usuario.github.io`
   - Si quieres usar el dominio raíz (sin `www`), agrega registros **A**
     apuntando a las IPs de GitHub Pages: `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Espera de algunos minutos a 24 horas para que el DNS se propague.
5. Activa "Enforce HTTPS" en la misma pantalla de GitHub Pages.

### Si usas Cloudflare Pages
1. En tu proyecto de Cloudflare Pages, ve a **Custom domains → Set up a
   custom domain**.
2. Escribe tu dominio y sigue las instrucciones (si tu dominio ya usa
   Cloudflare como DNS, la conexión es automática en segundos).
3. Cloudflare gestiona el certificado SSL gratis automáticamente.

En ambos casos, actualiza en tu código las referencias a
`https://www.remamusic.com.mx` (en `index.html`, `sitemap.xml` y
`robots.txt`) por tu dominio real si es diferente.

---

## 6. Cómo editar la página en el futuro

No necesitas ningún programa especial de pago:

- **Editor recomendado:** [Visual Studio Code](https://code.visualstudio.com/)
  (gratis). Abre la carpeta `rema-music` completa con "File → Open Folder".
- **Textos:** todo el texto visible está directamente en `index.html`. Búscalo
  con `Ctrl+F` (o `Cmd+F` en Mac) y edítalo directamente.
- **Colores:** todos los colores están centralizados al inicio de
  `css/style.css`, dentro de `:root { ... }`. Cambia ahí el dorado, negro o
  gris y se actualiza en todo el sitio automáticamente.
- **Textos legales/redes/teléfono:** ver tabla de la sección 3 de este README.
- **Para previsualizar cambios localmente:** simplemente haz doble clic en
  `index.html` para abrirlo en tu navegador, o usa la extensión "Live Server"
  de VS Code para recargar automáticamente al guardar.
- **Para publicar tus cambios:** si usas GitHub Pages o Cloudflare Pages
  conectado a GitHub, solo necesitas subir ("commit" y "push") los archivos
  modificados y el sitio se actualiza solo en 1–2 minutos.
- **¿No sabes programar?** Puedes pedirle a Claude en cualquier momento que
  haga cambios específicos por ti (agregar un artista, cambiar un color,
  actualizar un texto, etc.) mostrándole este mismo proyecto.

---

## 7. Checklist antes de salir a producción

- [x] Reemplazar el número de WhatsApp de ejemplo en `js/main.js` e `index.html` (ya está `8112852926`)
- [x] Agregar fotos reales de los 3 artistas en `assets/images/artistas/`
- [ ] Reemplazar el correo de contacto real
- [ ] Actualizar enlaces reales de redes sociales (Instagram, Facebook, TikTok)
- [ ] Agregar enlaces de Spotify/YouTube en `CONFIG.listenLinks` (js/main.js)
- [ ] Actualizar el dominio real en las metaetiquetas SEO de `index.html`,
      `sitemap.xml` y `robots.txt`
- [ ] Verificar el formulario de cotización enviando una prueba real por WhatsApp
- [ ] Probar el sitio en un celular real (no solo en la computadora)
- [ ] Dar de alta el sitio en [Google Search Console](https://search.google.com/search-console)
      y enviar el `sitemap.xml` para indexación más rápida

---

## 8. Notas técnicas

- El sitio no usa ningún framework ni dependencia externa aparte de la
  tipografía de Google Fonts (Bebas Neue + Inter), por lo que la carga es
  muy rápida.
- Todas las animaciones respetan `prefers-reduced-motion` para
  accesibilidad.
- El formulario de cotización no envía datos a ningún servidor: arma un
  mensaje de WhatsApp con toda la información y lo abre directamente,
  cumpliendo con lo solicitado, sin necesidad de backend ni base de datos.
- Los videos ya están comprimidos y con `preload` optimizado para no afectar
  la velocidad de carga.
