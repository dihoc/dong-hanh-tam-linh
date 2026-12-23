/* Chuyen dong toan site bang GSAP 3.13 (greensock/GSAP, giay phep
   chuan mien phi ke ca thuong mai tu 30/04/2025, tu host).
   The noi nghieng theo tay/chuot, vao trang troi len, chuyen trang
   mo dan, menu day nay khi cham. Giam chuyen dong: dung yen dep.
   seoTocDo1123: gsap (28,4KB gzip) khong con nam tren duong tai dau -
   trang danh dau data-dh-gsap-lazy thi dh-motion tu nap gsap khi trinh
   duyet ranh hoac khach cham/go lan dau; reduced-motion/saveData thi
   khong tai gsap. Trang con the gsap tinh (trang chu chot, CLAIM doi
   khac) van chay ngay nhu cu. */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { document.documentElement.classList.add("dh-reduced"); return; }
  if (window.gsap) { init(false); return; }
  var tag = document.querySelector('script[src*="dh-motion"]');
  if (!tag || !tag.hasAttribute("data-dh-gsap-lazy")) return;
  if (navigator.connection && navigator.connection.saveData) return;
  var loading = false;
  function load() {
    if (loading || window.gsap) { if (window.gsap) init(true); return; }
    loading = true;
    var sc = document.createElement("script");
    sc.src = "/assets/vendor/gsap.min.js";
    sc.onload = function () { if (window.gsap) init(true); };
    document.head.appendChild(sc);
  }
  addEventListener("pointerdown", load, { passive: true, once: true });
  addEventListener("keydown", load, { once: true });
  if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 1500 });
  else setTimeout(load, 900);
  function init(lazy) {
  if (window.__dhMotionInit1121) return; /*tarotDiem1121: hieu ung khoi tao dung mot lan, pointerdown/keydown/idle khong gan handler trung*/
  window.__dhMotionInit1121 = 1;
  var gsap = window.gsap;
  var weak = (navigator.connection && navigator.connection.saveData) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  gsap.defaults({ ease: "power3.out" });
  /*kiemKhach1830: tieu de h1 ro ngay khi tai, cam mo dan*/
  /*seoTocDo1123: nap muon thi hero da hien roi, khong mo lai gay nhay*/
  var hero = lazy ? [] : document.querySelectorAll(".dh-hero, #xamBox, .stage");
  if (hero.length) gsap.from(hero, { y: 28, opacity: 0, rotateX: 5, transformPerspective: 900,
    duration: weak ? 0.45 : 0.9, stagger: weak ? 0.05 : 0.12, clearProps: "transform,opacity" });
  var items = document.querySelectorAll("main .card, main .libcard, main .que, main section, main article, main .packCard");
  if ("IntersectionObserver" in window && items.length) {
    /*seoTocDo1123: nap muon chi an phan duoi man hinh, phan dang xem giu nguyen*/
    items.forEach(function (el) {
      if (!lazy || el.getBoundingClientRect().top > innerHeight * 0.9) el.style.opacity = "0";
    });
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
  var navigating1121 = false; /*tarotDiem1121: mot cu bam mot lan chuyen trang*/
  addEventListener("pageshow", function (ev) {
    if (!ev.persisted) return;
    navigating1121 = false;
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
    if (navigating1121) return;
    navigating1121 = true;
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
  }
})();
