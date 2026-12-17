/* ==========================================================================
   JAYN SOUND — main.js
   JavaScript vanilla, sin dependencias. Lee los datos de js/config.js.
   Índice: 1 Utilidades · 2 Header/menú · 3 Animaciones · 4 Datos de config
           5 Sesiones · 6 Galería · 7 Presskit · 8 Formulario Netlify
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.JAYN_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Crea un elemento de forma segura (textContent, nunca innerHTML). */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  /** Solo acepta URLs http(s) o rutas relativas; evita javascript: y similares. */
  function safeUrl(u) {
    if (!u || typeof u !== "string") return "";
    u = u.trim();
    return /^(https?:\/\/|\/|\.\/|\.\.\/|[\w-]+[\/.])/i.test(u) && !/^\s*javascript:/i.test(u) ? u : "";
  }
  function isSoundCloud(u) { return /^https:\/\/(www\.)?soundcloud\.com\/.+/i.test(u || ""); }

  /* ---------------------------------------------------------------- 2. HEADER / MENÚ */
  var header = $(".site-header");
  var toggle = $(".menu-toggle");
  var nav = $("#main-nav");

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  window.matchMedia("(min-width: 900px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  // Enlace activo según la sección visible
  var navLinks = $$("a[data-nav]:not(.btn)");
  var sectionMap = {};
  navLinks.forEach(function (a) { sectionMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
        var a = sectionMap[en.target.id];
        if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionMap).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------------------------------------------------------------- 3. ANIMACIONES DE ENTRADA */
  $$(".split").forEach(function (h) {
    $$(".line", h).forEach(function (l, i) { l.style.setProperty("--i", i); });
  });
  // Escalonado ligero dentro de cada contenedor
  [".hero-inner", ".about-copy", ".styles", ".sessions", ".booking-copy", ".press-grid > div"].forEach(function (sel) {
    $$(sel).forEach(function (wrap) {
      $$(".reveal", wrap).forEach(function (n, i) { n.style.setProperty("--d", (i * 0.08).toFixed(2) + "s"); });
    });
  });

  var animTargets = $$(".reveal, .split");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    animTargets.forEach(function (n) { io.observe(n); });
    window.__jaynObserve = function (n) { io.observe(n); };
  } else {
    animTargets.forEach(function (n) { n.classList.add("is-in"); });
    window.__jaynObserve = function (n) { n.classList.add("is-in"); };
  }

  /* ---------------------------------------------------------------- 4. DATOS DE CONFIG */
  $("#year").textContent = new Date().getFullYear();

  // Imágenes principales (hero / sobre JAYN). Vacío = composición provisional.
  function mountImage(src, alt, parent, cls) {
    var url = safeUrl(src);
    if (!url) return false;
    var img = el("img", { src: url, alt: alt || "", decoding: "async", class: cls || "" });
    img.addEventListener("error", function () { img.remove(); parent.classList.remove("has-photo"); });
    img.addEventListener("load", function () { parent.classList.add("has-photo"); });
    parent.appendChild(img);
    return true;
  }
  var images = CFG.images || {};
  var heroPhoto = $(".hero-photo");
  if (heroPhoto) mountImage(images.hero, "", heroPhoto);
  var heroBg = $(".hero-bg");
  if (heroPhoto && images.hero) {
    var probe = new Image();
    probe.onload = function () { heroBg.classList.add("has-photo"); };
    probe.src = safeUrl(images.hero);
  }
  var aboutFrame = $("#about-visual .frame");
  if (aboutFrame && safeUrl(images.about)) {
    var ph = $(".frame-photo", aboutFrame);
    ph.addEventListener("load", function () {
      ph.hidden = false; $(".frame-art", aboutFrame).style.display = "none";
      var t = $(".tag--placeholder", aboutFrame); if (t) t.remove();
    });
    ph.alt = images.aboutAlt || "";
    ph.src = safeUrl(images.about);
  }

  // Redes y legal: sin URL = enlace desactivado (nunca un enlace falso)
  function disable(a, label) {
    var span = el("span", { class: "is-disabled", "aria-disabled": "true", title: "Próximamente" }, []);
    span.appendChild(document.createTextNode(label));
    span.appendChild(el("small", { text: "Próximamente" }));
    a.replaceWith(span);
  }
  $$("a[data-social]").forEach(function (a) {
    var url = safeUrl((CFG.social || {})[a.dataset.social]);
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer me"; } else { disable(a, a.textContent); }
  });
  $$("a[data-legal]").forEach(function (a) {
    var url = safeUrl((CFG.legal || {})[a.dataset.legal]);
    if (url) { a.href = url; } else { disable(a, a.textContent); }
  });

  // Contacto directo de booking (solo si existe)
  var contact = CFG.contact || {};
  if (contact.bookingEmail || contact.phone) {
    $("#booking-direct").hidden = false;
    var mail = $("#booking-email"), tel = $("#booking-phone");
    if (contact.bookingEmail) { mail.href = "mailto:" + contact.bookingEmail; mail.textContent = contact.bookingEmail; }
    if (contact.phone) { tel.href = "tel:" + contact.phone.replace(/[^\d+]/g, ""); tel.textContent = contact.phone; }
  }

  /* ---------------------------------------------------------------- 5. SESIONES */
  function scPlayer(url, title, height) {
    var src = "https://w.soundcloud.com/player/?url=" + encodeURIComponent(url) +
      "&color=%2300AFFF&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false";
    return el("iframe", { src: src, title: "Reproductor SoundCloud: " + title, loading: "lazy", allow: "autoplay", height: String(height || 166) });
  }

  var sessionsBox = $("#sessions");
  var sessions = CFG.sessions || [];
  sessionsBox.textContent = "";
  var anyLive = false;
  sessions.forEach(function (s) {
    var url = safeUrl(s.soundcloudUrl);
    var live = isSoundCloud(url);
    anyLive = anyLive || live;

    var cover = el("div", { class: "session-cover" });
    if (safeUrl(s.cover)) {
      cover.appendChild(el("img", { src: safeUrl(s.cover), alt: "Portada de " + s.title, loading: "lazy", width: "800", height: "500" }));
    } else {
      cover.appendChild(el("div", { class: "session-cover-art", "aria-hidden": "true" }, [
        el("b", { text: "#" + s.id }), el("span", { text: "JAYN SOUND" })
      ]));
    }
    var foot = el("div", { class: "session-foot" });
    if (live) {
      foot.appendChild(scPlayer(url, s.title));
      foot.appendChild(el("a", { class: "session-link", href: url, target: "_blank", rel: "noopener noreferrer", text: "Abrir en SoundCloud ↗" }));
    } else {
      foot.appendChild(el("span", { class: "session-status", text: "Próximamente" }));
    }
    var card = el("article", { class: "session reveal" }, [
      cover,
      el("div", { class: "session-body" }, [
        el("span", { class: "session-genre", text: s.genre }),
        el("h3", { text: s.title }),
        el("p", { text: s.description }),
        foot
      ])
    ]);
    sessionsBox.appendChild(card);
    card.style.setProperty("--d", (sessionsBox.children.length - 1) * 0.1 + "s");
    window.__jaynObserve(card);
  });
  $("#sessions-note").hidden = anyLive;

  // DJ edits & mashups
  var editsList = $("#edits-list");
  var edits = (CFG.edits || []).filter(function (e) { return isSoundCloud(safeUrl(e.soundcloudUrl)); });
  if (edits.length) {
    edits.forEach(function (e) {
      editsList.appendChild(el("div", { class: "edit-item" }, [
        el("h4", { text: e.title || "Edit" }),
        e.description ? el("p", { text: e.description }) : null,
        scPlayer(safeUrl(e.soundcloudUrl), e.title || "Edit", 120)
      ]));
    });
  } else {
    editsList.appendChild(el("div", { class: "edit-empty" }, [
      el("span", { class: "mono", text: "Próximamente" }),
      document.createTextNode("Aquí aparecerán los DJ edits y mashups propios de JAYN SOUND.")
    ]));
  }

  /* ---------------------------------------------------------------- 6. GALERÍA */
  var SLOTS = [
    { kind: "Foto · cabina",        hint: "Horizontal 16:10",  w: 1600, h: 1000 },
    { kind: "Vídeo vertical",       hint: "Vertical 9:16",     w: 1080, h: 1920 },
    { kind: "Foto · detalle",       hint: "Cuadrado / 4:5",    w: 1200, h: 1500 },
    { kind: "Foto · público",       hint: "Horizontal",        w: 1600, h: 1000 },
    { kind: "Preparación",          hint: "Vertical 4:5",      w: 1200, h: 1500 },
    { kind: "Evento · actuación",   hint: "Horizontal ancho",  w: 2000, h: 1100 }
  ];
  var galleryBox = $("#gallery");
  galleryBox.textContent = "";
  var byslot = {};
  (CFG.gallery || []).forEach(function (g) { if (g && g.slot && safeUrl(g.src)) byslot[g.slot] = g; });

  SLOTS.forEach(function (slot, i) {
    var n = i + 1, item = byslot[n];
    var tile = el("figure", { class: "tile tile--" + n + " reveal" });
    if (item && item.type === "video") {
      var v = el("video", { controls: "", playsinline: "", preload: "none", "aria-label": item.alt || slot.kind });
      if (safeUrl(item.poster)) v.setAttribute("poster", safeUrl(item.poster));
      v.appendChild(el("source", { src: safeUrl(item.src) }));
      tile.appendChild(v); tile.classList.add("has-media");
    } else if (item) {
      tile.appendChild(el("img", { src: safeUrl(item.src), alt: item.alt || "", loading: "lazy", decoding: "async",
        width: String(item.width || slot.w), height: String(item.height || slot.h) }));
      tile.classList.add("has-media");
    } else {
      tile.appendChild(el("div", { class: "tile-art", "aria-hidden": "true" }));
      tile.appendChild(el("span", { class: "tag", text: "Placeholder" }));
      tile.appendChild(el("figcaption", { class: "tile-label" }, [
        el("span", { text: slot.kind }), el("small", { text: slot.hint })
      ]));
    }
    tile.style.setProperty("--d", (i % 2) * 0.1 + "s");
    galleryBox.appendChild(tile);
    window.__jaynObserve(tile);
  });
  // Si ya hay material real, la nota de placeholders no hace falta
  if ((CFG.gallery || []).length >= SLOTS.length) { var gn = $(".gallery-note"); if (gn) gn.hidden = true; }

  /* ---------------------------------------------------------------- 7. PRESSKIT */
  var pk = CFG.presskit || {};
  var cta = $("#press-cta");
  var pdf = safeUrl(pk.pdf);
  if (pdf) {
    cta.appendChild(el("a", { class: "btn btn--primary", href: pdf, download: "", text: "Download presskit" }));
  } else {
    cta.appendChild(el("button", { class: "btn", type: "button", disabled: "", "aria-disabled": "true", text: "Download presskit" }));
    cta.appendChild(el("p", { class: "press-note", text: "El presskit oficial en PDF estará disponible próximamente." }));
  }
  var RES = [
    { key: "logo",    label: "Logotipo" },
    { key: "photos",  label: "Fotografías oficiales" },
    { key: "booking", label: "Información de contratación" }
  ];
  var resBox = $("#resources");
  RES.forEach(function (r) {
    var url = safeUrl((pk.resources || {})[r.key]);
    var inner = [el("span", { class: "resource-name", text: r.label }), el("span", { class: "resource-meta", text: url ? "Descargar ↓" : "Próximamente" })];
    resBox.appendChild(el("li", {}, [
      url ? el("a", { class: "resource", href: url, download: "" }, inner) : el("div", { class: "resource", "aria-disabled": "true" }, inner)
    ]));
  });

  /* ---------------------------------------------------------------- 8. FORMULARIO (Netlify Forms) */
  var form = $("#booking-form");
  var status = $("#form-status");
  var submitBtn = $("#form-submit");
  var dateInput = $("#f-date");
  (function () {
    var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    dateInput.min = t.toISOString().slice(0, 10);
  })();

  var MSG = {
    nombre: "Escribe tu nombre y apellidos.",
    email: "Introduce un correo electrónico válido (ej. nombre@correo.com).",
    telefono: "Introduce un teléfono válido o déjalo vacío.",
    fecha: "Selecciona la fecha del evento (no puede ser pasada).",
    localidad: "Indica la localidad del evento.",
    "tipo-evento": "Selecciona el tipo de evento.",
    mensaje: "Cuéntanos algo más sobre el evento (mínimo 10 caracteres).",
    consentimiento: "Debes aceptar para poder enviar la solicitud."
  };
  var ERR_ID = { nombre: "e-name", email: "e-email", telefono: "e-phone", fecha: "e-date", localidad: "e-city", "tipo-evento": "e-type", mensaje: "e-msg", consentimiento: "e-consent" };

  function fieldValid(input) {
    var v = (input.value || "").trim();
    switch (input.name) {
      case "nombre": return v.length >= 3;
      case "email": return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      case "telefono": return v === "" || /^[+()\d\s.-]{7,20}$/.test(v);
      case "fecha": return v !== "" && (!dateInput.min || v >= dateInput.min);
      case "localidad": return v.length >= 2;
      case "tipo-evento": return v !== "";
      case "mensaje": return v.length >= 10;
      case "consentimiento": return input.checked;
      default: return true;
    }
  }
  function showError(input, bad) {
    var box = document.getElementById(ERR_ID[input.name]);
    if (!box) return;
    var wrap = input.closest(".field");
    box.textContent = bad ? MSG[input.name] : "";
    wrap.classList.toggle("has-error", bad);
    if (bad) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }
  var fields = $$("input[name], select[name], textarea[name]", form).filter(function (i) { return ERR_ID[i.name]; });
  fields.forEach(function (input) {
    input.addEventListener("blur", function () { if (input.value || input.type === "checkbox") showError(input, !fieldValid(input)); });
    input.addEventListener("input", function () { if (input.closest(".has-error")) showError(input, !fieldValid(input)); });
    input.addEventListener("change", function () { if (input.closest(".has-error")) showError(input, !fieldValid(input)); });
  });

  function setStatus(kind, title, bodyNodes) {
    status.className = "form-status is-" + kind;
    status.textContent = "";
    status.appendChild(el("strong", { text: title }));
    (bodyNodes || []).forEach(function (n) { status.appendChild(typeof n === "string" ? document.createTextNode(n) : n); });
    status.hidden = false;
    status.focus();
  }
  function fallbackLink() {
    return contact.bookingEmail
      ? [" También puedes escribirnos a ", el("a", { href: "mailto:" + contact.bookingEmail, text: contact.bookingEmail }), "."]
      : [];
  }
  /** Netlify Forms solo existe en el despliegue (o con `netlify dev`, puerto 8888). */
  function isLocalWithoutNetlify() {
    var h = location.hostname, local = h === "localhost" || h === "127.0.0.1" || h === "[::1]" || location.protocol === "file:";
    return local && location.port !== "8888";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    fields.forEach(function (input) {
      var bad = !fieldValid(input);
      showError(input, bad);
      if (bad && !firstBad) firstBad = input;
    });
    if (firstBad) { firstBad.focus(); status.hidden = true; return; }

    // Honeypot: si un bot lo rellena, descartamos sin avisar
    if ($("[name=bot-field]", form).value) return;

    if (isLocalWithoutNetlify()) {
      setStatus("error", "Envío no disponible en local", [
        "Netlify Forms solo funciona una vez publicada la web en Netlify (o con ‘netlify dev’). No se ha enviado nada.",
        " Mientras tanto, usa el contacto directo."
      ].concat(fallbackLink()));
      return;
    }

    submitBtn.classList.add("is-loading");
    submitBtn.setAttribute("aria-busy", "true");
    $(".btn-label", submitBtn).textContent = "Enviando…";

    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      form.reset();
      form.classList.add("is-sent");
      setStatus("success", "Solicitud enviada", ["Gracias. Hemos recibido tu mensaje y te responderemos lo antes posible."]);
    }).catch(function (err) {
      if (window.console) console.warn("[JAYN SOUND] Error enviando el formulario:", err);
      setStatus("error", "No se ha podido enviar", ["Ha ocurrido un error al enviar la solicitud. Inténtalo de nuevo en unos minutos."].concat(fallbackLink()));
    }).then(function () {
      if (timer) clearTimeout(timer);
      submitBtn.classList.remove("is-loading");
      submitBtn.removeAttribute("aria-busy");
      $(".btn-label", submitBtn).textContent = "Enviar solicitud";
    });
  });
})();
