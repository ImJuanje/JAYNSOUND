/* ==========================================================================
   JAYN SOUND — CONFIGURACIÓN CENTRAL
   --------------------------------------------------------------------------
   Todo lo que cambiará con frecuencia vive aquí. No hace falta tocar
   index.html ni main.js para actualizar redes, sesiones, fotos o presskit.

   Regla: un campo vacío ("") significa "todavía no existe". La web lo
   mostrará como "próximamente" y NUNCA como un enlace roto o falso.
   ========================================================================== */

window.JAYN_CONFIG = {

  /* ---------- MARCA ---------- */
  brand: {
    name: "JAYN SOUND",
    short: "JAYN",
    artist: "Juanje Cuartero",
    tagline: "ONE NIGHT. EVERY SOUND.",
    country: "España"
  },

  /* ---------- CONTACTO DE BOOKING ----------
     TODO: añade tu correo real. Se usa como alternativa si falla el envío
     del formulario y se muestra en la sección Booking. */
  contact: {
    bookingEmail: "",      // ej. "booking@tudominio.com"
    phone: ""              // ej. "+34 600 000 000" (opcional)
  },

  /* ---------- REDES SOCIALES ----------
     TODO: pega las URLs reales (https://...). Vacío = enlace desactivado. */
  social: {
    instagram: "",
    tiktok: "",
    soundcloud: ""
  },

  /* ---------- PÁGINAS LEGALES (cuando estén preparadas) ---------- */
  legal: {
    privacy: "",           // ej. "/privacidad.html"
    cookies: "",           // ej. "/cookies.html"
    legalNotice: ""        // ej. "/aviso-legal.html"
  },

  /* ---------- IMÁGENES PRINCIPALES ----------
     Vacío = se usa la composición abstracta provisional (SVG/CSS).
     Cuando tengas fotos propias: súbelas a /assets/images/ y pon la ruta.
     Formato recomendado: WebP/AVIF, hero 1920x1080 (+ versión móvil si quieres). */
  images: {
    hero: "",              // ej. "assets/images/hero.webp"
    about: "",  // la foto va fija en index.html  // ej. "assets/images/about.webp"  (retrato 4:5)
    aboutAlt: "Juanje Cuartero, JAYN SOUND"
  },

  /* ---------- SESIONES (SoundCloud) ----------
     Para activar una sesión: rellena `soundcloudUrl` con la URL pública real
     de la pista/set (https://soundcloud.com/usuario/nombre). La web insertará
     el reproductor automáticamente. `cover` es opcional (ruta a imagen 1:1). */
  sessions: [
    {
      id: "001",
      title: "JAYN SOUND #001",
      genre: "REGGAETON & URBAN",
      description: "Reggaetón clásico y actual, urbano y canciones que forman parte de la cultura musical.",
      cover: "",
      soundcloudUrl: ""
    },
    {
      id: "002",
      title: "JAYN SOUND #002",
      genre: "COMMERCIAL & ELECTROLATINO",
      description: "Melodías, energía y ritmos comerciales para conectar con todo el público.",
      cover: "",
      soundcloudUrl: ""
    },
    {
      id: "003",
      title: "JAYN SOUND #003",
      genre: "REMEMBER & MAKINA",
      description: "Clásicos remember y makina española para cerrar con energía y nostalgia.",
      cover: "",
      soundcloudUrl: ""
    }
  ],

  /* ---------- DJ EDITS & MASHUPS ----------
     Misma estructura que las sesiones: { title, description, soundcloudUrl }.
     Vacío = se muestra un espacio reservado. */
  edits: [],

  /* ---------- GALERÍA "BEHIND THE DECKS" ----------
     6 huecos editoriales (slot 1 a 6). Para rellenar uno añade un objeto:
       { slot: 1, type: "image", src: "assets/images/cabina-01.webp",
         alt: "Descripción", width: 1600, height: 1000 }
       { slot: 2, type: "video", src: "assets/images/clip-01.mp4",
         poster: "assets/images/clip-01.webp", alt: "Descripción" }
     Los huecos sin contenido muestran un placeholder. Slots y formato:
       1 = horizontal grande (cabina)   2 = vertical (vídeo vertical)
       3 = cuadrado (detalle)           4 = horizontal (público/evento)
       5 = vertical (preparación)       6 = horizontal ancho (actuación)  */
  gallery: [
    { type: "image", src: "assets/presskit/jayn-cabina.jpg", alt: "JAYN SOUND pinchando ante el público" },
    { type: "video", src: "assets/presskit/villanueva.mp4", poster: "assets/presskit/villanueva.jpg", alt: "Villanueva de la Jara" },
    { type: "video", src: "assets/presskit/cabina.mp4", poster: "assets/presskit/cabina.jpg", alt: "En cabina" },
    { type: "video", src: "assets/presskit/sala.mp4", poster: "assets/presskit/sala.jpg", alt: "Sesión en sala" },
    { type: "video", src: "assets/presskit/calle.mp4", poster: "assets/presskit/calle.jpg", alt: "Sesión en la calle" }
  ],

  /* ---------- PRESSKIT ----------
     Cuando exista el PDF: cópialo a /assets/presskit/ y pon la ruta en `pdf`.
     Hasta entonces el botón aparece desactivado ("próximamente"). */
  presskit: {
    pdf: "",               // ej. "assets/presskit/jayn-sound-presskit.pdf"
    resources: {
      logo: "assets/presskit/jayn-sound-logos.zip",            // ej. "assets/presskit/jayn-sound-logos.zip"
      photos: "assets/presskit/jayn-sound-fotos.zip",          // ej. "assets/presskit/jayn-sound-fotos.zip"
      booking: ""          // ej. "assets/presskit/jayn-sound-booking.pdf"
    }
  }
};
