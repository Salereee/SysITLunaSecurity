/* SysIT Luna Security · interacciones
   La página funciona completa sin este archivo: el menú se ve en escritorio, el formulario abre WhatsApp
   con un mensaje base y todo el contenido está visible. */
(function () {
  "use strict";
  var WA = "5216643028600";
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- menú en celular ---------- */
  var toggle = $(".nav-toggle");
  var menu = $("#menu");
  function setMenu(open) {
    doc.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(!doc.classList.contains("nav-open")); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.classList.contains("nav-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 880px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- aparición al hacer scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    /* si algo falla, nada se queda oculto */
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add("is-in"); }); }, 4000);
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- botón flotante: aparece después del inicio y se esconde en el cierre ---------- */
  var fab = $(".fab");
  if (fab) {
    var hero = $(".hero, .page-hero");
    var end = $(".footer");
    var state = { hero: true, end: false };
    if ("IntersectionObserver" in window) {
      var fo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { state[e.target === hero ? "hero" : "end"] = e.isIntersecting; });
        fab.classList.toggle("is-on", !state.hero && !state.end);
      }, { threshold: 0.05 });
      if (hero) fo.observe(hero); else state.hero = false;
      if (end) fo.observe(end);
    } else {
      fab.classList.add("is-on");
    }
  }

  /* ---------- cotizador: arma el mensaje de WhatsApp ---------- */
  var form = $("[data-quote]");
  if (form) {
    var out = $("[data-quote-preview]", form);
    var hidden = $("input[name='text']", form);

    var list = function (arr) {
      if (arr.length < 2) return arr.join("");
      return arr.slice(0, -1).join(", ") + " y " + arr[arr.length - 1];
    };
    var build = function () {
      var lugar = $("input[data-q='lugar']:checked", form);
      var intereses = $$("input[data-q='interes']:checked", form).map(function (i) { return i.value; });
      var nombre = ($("[data-q='nombre']", form) || {}).value || "";
      var zona = ($("[data-q='zona']", form) || {}).value || "";
      nombre = nombre.trim(); zona = zona.trim();
      var msg = "Hola" + (nombre ? ", soy " + nombre : "") + ". Quiero cotizar un sistema de seguridad para " + (lugar ? lugar.value : "mi casa") + ".";
      if (intereses.length) msg += "\nMe interesa: " + list(intereses) + ".";
      if (zona) msg += "\nZona: " + zona + ".";
      return msg;
    };
    var update = function () {
      var msg = build();
      if (out) out.textContent = msg;
      if (hidden) hidden.value = msg;
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      update();
      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(build());
      var w = window.open(url, "_blank", "noopener");
      if (!w) window.location.href = url;
    });
    update();
  }

  /* ---------- año del pie ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
