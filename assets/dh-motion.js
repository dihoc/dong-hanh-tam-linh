/* Chuyen dong toan site bang GSAP 3.13 (greensock/GSAP, giay phep
   chuan mien phi ke ca thuong mai tu 30/04/2025, tu host).
   The noi nghieng theo tay/chuot, vao trang troi len, chuyen trang
   mo dan, menu day nay khi cham. Giam chuyen dong: dung yen dep. */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { document.documentElement.classList.add("dh-reduced"); return; }
  if (!window.gsap) return;
  var gsap = window.gsap;
  var weak = (navigator.connection && navigator.connection.saveData) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  gsap.defaults({ ease: "power3.out" });
  /*kiemKhach1830: tieu de h1 ro ngay khi tai, cam mo dan*/
  var hero = document.querySelectorAll(".dh-hero, #xamBox, .stage");
  if (hero.length) gsap.from(hero, { y: 28, opacity: 0, rotateX: 5, transformPerspective: 900,
    duration: weak ? 0.45 : 0.9, stagger: weak ? 0.05 : 0.12, clearProps: "transform,opacity" });
  var items = document.querySelectorAll("main .card, main .libcard, main .que, main section, main article, main .packCard");
  if ("IntersectionObserver" in window && items.length) {
    items.forEach(function (el) { el.style.opacity = "0"; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        gsap.fromTo(en.target, { y: 34, opacity: 0, rotateX: 6, transformPerspective: 900 },
          { y: 0, opacity: 1, rotateX: 0, duration: weak ? 0.4 : 0.8, delay: (i % 4) * 0.07,
            clearProps: "transform,opacity" });
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      items.forEach(function (el) { if (el.style.opacity === "0") el.style.opacity = ""; });
    }, 2500);
  }
  var canHover = !weak && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var tiltEls = canHover ? document.querySelectorAll("main .card, main .libcard, main .que, main .packCard, .dh-hero") : [];
  tiltEls.forEach(function (el) {
    el.style.transformStyle = "preserve-3d";
    var rx = gsap.quickTo(el, "rotationX", { duration: 0.45, ease: "power3.out" });
    var ry = gsap.quickTo(el, "rotationY", { duration: 0.45, ease: "power3.out" });
    var lift = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    gsap.set(el, { transformPerspective: 900 });
    var rect = null;
    el.addEventListener("pointerenter", function () { rect = el.getBoundingClientRect(); }, { passive: true });
    addEventListener("scroll", function () { rect = null; }, { passive: true });
    el.addEventListener("pointermove", function (ev) {
      var r = rect || (rect = el.getBoundingClientRect()); if (!r.width) return;
      var dx = (ev.clientX - r.left) / r.width - 0.5;
      var dy = (ev.clientY - r.top) / r.height - 0.5;
      ry(dx * 7); rx(-dy * 6); lift(-4);
    }, { passive: true });
    ["pointerleave", "pointerup", "pointercancel"].forEach(function (t) {
      el.addEventListener(t, function () { rect = null; rx(0); ry(0); lift(0); }, { passive: true });
    });
  });
  var pressed = null;
  function releasePress() {
    if (!pressed) return;
    gsap.to(pressed, { scale: 1, duration: 0.55, ease: "elastic.out(1,0.45)", overwrite: "auto" });
    pressed = null;
  }
  document.addEventListener("pointerdown", function (ev) {
    var b = ev.target.closest && ev.target.closest("button, .btn, .dh-bottomnav a");
    if (b) { pressed = b; gsap.to(b, { scale: 0.96, duration: 0.12, ease: "power2.out", overwrite: "auto" }); }
  }, { passive: true });
  document.addEventListener("pointerup", releasePress, { passive: true });
  document.addEventListener("pointercancel", releasePress, { passive: true });
  addEventListener("blur", releasePress);
  addEventListener("pageshow", function (ev) {
    if (!ev.persisted) return;
    releasePress();
    gsap.set("main", { clearProps: "opacity,transform" });
  });
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return; }
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
    if (/\.(png|jpg|jpeg|webp|svg|pdf|mp4|mp3)$/i.test(url.pathname)) return;
    ev.preventDefault();
    gsap.to("main", { opacity: 0, y: -14, duration: 0.22, ease: "power2.in",
      onComplete: function () { location.href = url.href; } });
    setTimeout(function () { location.href = url.href; }, 450);
  });
  /* que xam roi: bui vang bung nhe (canvas-confetti MIT, tu host) */
  var fall = document.getElementById("xamFall");
  if (fall && window.confetti) {
    var fired = false;
    new MutationObserver(function () {
      if (fall.classList.contains("drop") && !fired) {
        fired = true;
        setTimeout(function () {
          window.confetti({ particleCount: weak ? 24 : 55, spread: 62, startVelocity: 26,
            origin: { y: 0.42 }, colors: ["#d9a94f", "#f3dfae", "#a83a26", "#fff3d6"],
            scalar: 0.85, ticks: 150, disableForReducedMotion: true });
        }, 620);
        setTimeout(function () { fired = false; }, 4000);
      }
    }).observe(fall, { attributes: true, attributeFilter: ["class"] });
  }
  var on = document.querySelector(".dh-bottomnav a.dh-on, .dh-bottomnav a[aria-current]");
  if (on) gsap.from(on, { y: 8, scale: 0.92, duration: 0.7, ease: "back.out(2.2)", clearProps: "transform" });
})();
