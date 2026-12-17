/* SysIT Luna Security: GSAP motion and the quote form.
   The page is whole without this file: nothing is hidden until GSAP is running, the services stack with
   their photos, and the form opens WhatsApp. */
(function () {
  "use strict";
  var html = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = !!window.gsap;
  var hasST = hasGsap && !!window.ScrollTrigger;
  if (hasST) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
  if (hasGsap && window.SplitText) gsap.registerPlugin(SplitText);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- hero: the name rises line by line, then what to do; the photo drifts as you scroll ---------- */
  function hero() {
    var h1 = $(".hero h1");
    if (!hasGsap || !h1 || reduced) { html.classList.add("g-done"); return; }
    var rest = $$(".hero .hero__lead, .hero .btn-row");
    var photo = $(".hero .hero__media > img");
    var split = null, tl = null, finished = false;
    /* whatever happens (a slow font, a throttled tab), the hero ends up whole and unclipped */
    function finish() {
      if (finished) return;
      finished = true;
      if (tl) tl.kill();
      if (split) split.revert();
      gsap.set([h1].concat(rest), { clearProps: "transform,opacity,visibility" });
      html.classList.add("g-done");
    }
    function run() {
      if (finished) return;
      split = window.SplitText ? SplitText.create(h1, { type: "lines" }) : null;
      tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      if (split) tl.from(split.lines, { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0);
      else tl.from(h1, { y: 16, autoAlpha: 0, duration: 0.7 }, 0);
      tl.from(rest, { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 0.3);
      html.classList.add("g-done");
    }
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise(function (r) { setTimeout(r, 900); })]).then(run, run);
    setTimeout(finish, 3500);
    if (photo && hasST && window.matchMedia("(min-width: 1024px)").matches) {
      gsap.set(photo, { scale: 1.12, yPercent: -4 });
      gsap.to(photo, { yPercent: 4, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
    }
  }

  /* ---------- reveals: each block rises into place once, as it comes into view ---------- */
  function reveals() {
    if (!hasST || reduced) return;
    var groups = [
      ".section-head", ".clients-logos", ".rows > li", ".product-frame", ".steps > li", ".quote",
      ".closing__cta", ".closing__links"
    ];
    $$(groups.join(",")).forEach(function (el) {
      if (el.closest(".services.is-pinned")) return;
      var photo = el.matches(".clients-logos, .product-frame");
      gsap.from(el, {
        y: photo ? 36 : 26, autoAlpha: 0, scale: photo ? 0.975 : 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        clearProps: "transform,opacity,visibility"
      });
    });
  }

  /* ---------- services: on a desktop the section is held while each service opens with its photo ---------- */
  function services() {
    var sec = $("#servicios");
    if (!hasST || !sec || reduced) return;
    var mm = gsap.matchMedia();
    /* phone and tablet: each service is drawn in by the scroll itself (scrubbed): its words rise, its photo is wiped in and settles */
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", function () {
      $$(".services__step", sec).forEach(function (step) {
        var photo = $(".services__photo", step), img = photo && $("img", photo);
        var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: step, start: "top 90%", end: "top 45%", scrub: 0.6 } });
        tl.from([$("h3", step), $("p", step)], { y: 26, autoAlpha: 0, stagger: 0.15, duration: 1 }, 0);
        if (photo) {
          tl.from(photo, { clipPath: "inset(0% 0% 100% 0% round 14px)", duration: 1.2 }, 0);
          tl.from(img, { scale: 1.4, duration: 1.6 }, 0);
        }
      });
    });
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", function () {
      var steps = $$(".services__step", sec);
      var imgs = $$(".services__stage img", sec);
      if (steps.length < 2 || imgs.length !== steps.length) return;
      steps.forEach(function (s) {
        var p = $("p", s);
        if (p && !p.querySelector(":scope > span")) { var w = document.createElement("span"); while (p.firstChild) w.appendChild(p.firstChild); p.appendChild(w); }
      });
      var setH = function () { html.style.setProperty("--app-h", window.innerHeight + "px"); };
      setH(); ScrollTrigger.addEventListener("refreshInit", setH);
      sec.classList.add("is-pinned");
      var cur = -1;
      function show(i) {
        if (i === cur) return;
        var prev = cur; cur = i;
        steps.forEach(function (s, n) { s.classList.toggle("is-on", n === i); });
        imgs.forEach(function (im, n) {
          if (n === i) gsap.fromTo(im, { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out", overwrite: true, zIndex: 2 });
          else if (n === prev) gsap.to(im, { autoAlpha: 0, duration: 0.6, ease: "power2.out", overwrite: true, zIndex: 1 });
          else gsap.set(im, { autoAlpha: 0, zIndex: 0 });
        });
      }
      gsap.set(imgs, { autoAlpha: 0 });
      show(0);
      var nav = function () { var n = $(".nav"); return n ? n.offsetHeight : 72; };
      ScrollTrigger.create({
        trigger: sec, start: function () { return "top top+=" + nav(); },
        end: function () { return "+=" + Math.round(steps.length * window.innerHeight * 0.6); },
        pin: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (self) { show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))); }
      });
      return function () {
        sec.classList.remove("is-pinned");
        steps.forEach(function (s) { s.classList.remove("is-on"); });
        gsap.set(imgs, { clearProps: "all" });
      };
    });
  }

  /* ---------- floating contact: shown after the hero, gone again at the footer ---------- */
  function fab() {
    var box = $("[data-fab]");
    if (!box) return;
    var heroEl = $(".hero"), foot = $("footer.closing");
    var on = false, over = {};
    function set(show) {
      if (show === on) return;
      on = show;
      if (hasGsap && !reduced) gsap.to(box, { autoAlpha: show ? 1 : 0, y: show ? 0 : 14, duration: 0.4, ease: "power3.out", overwrite: true });
      else { box.style.opacity = show ? "1" : "0"; box.style.visibility = show ? "visible" : "hidden"; }
    }
    if (hasGsap) gsap.set(box, { y: 14 });
    if (!("IntersectionObserver" in window)) { set(true); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { over[e.target === heroEl ? "hero" : "foot"] = e.isIntersecting; });
      set(!over.hero && !over.foot);
    }, { threshold: 0.12 });
    if (heroEl) io.observe(heroEl); else over.hero = false;
    if (foot) io.observe(foot);
    if (!heroEl && !foot) set(true);
  }

  /* ---------- quote form: builds the WhatsApp message ---------- */
  function quote() {
    var form = $("[data-quote]");
    if (!form) return;
    var preview = $("[data-quote-preview]", form);
    var phone = "5216643028600";
    function list(items) { return items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " y " + items[items.length - 1]; }
    function message() {
      var place = $('input[name="lugar"]:checked', form);
      var wants = $$('input[name="interes"]:checked', form).map(function (i) { return i.value; });
      var zone = $('input[name="zona"]', form).value.trim();
      var text = "Hola, quiero cotizar " + (wants.length ? list(wants) : "un sistema de seguridad") + " para " + (place ? place.value : "una casa");
      if (zone) text += " en " + zone;
      return text + ".";
    }
    function update() { if (preview) preview.textContent = message(); }
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
    form.addEventListener("submit", function (e) {
      if (e.defaultPrevented) return;
      e.preventDefault();
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message());
      var win = window.open(url, "_blank");
      if (win) win.opener = null; else window.location.href = url;
    });
  }

  quote();
  hero();
  services();
  reveals();
  fab();
  window.addEventListener("load", function () { if (hasST) ScrollTrigger.refresh(); });
})();
