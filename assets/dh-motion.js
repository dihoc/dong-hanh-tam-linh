/* Chuyen dong toan site bang GSAP 3.13 (greensock/GSAP, giay phep
   chuan mien phi ke ca thuong mai tu 30/04/2025, tu host).
   The/phan hien dan khi cuon toi, tieu de troi len. Giam chuyen dong: dung yen. */
(function () {
  "use strict";
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var gsap = window.gsap;
  gsap.defaults({ ease: "power3.out" });
  var hero = document.querySelectorAll("main h1, .dh-hero, #xamBox, .stage");
  if (hero.length) gsap.from(hero, { y: 26, opacity: 0, duration: 0.85, stagger: 0.12, clearProps: "transform,opacity" });
  var items = document.querySelectorAll("main .card, main .libcard, main .que, main section, main article");
  if (!("IntersectionObserver" in window) || !items.length) return;
  items.forEach(function (el) { el.style.opacity = "0"; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en, i) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      gsap.fromTo(en.target, { y: 30, opacity: 0, rotateX: 4 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.75, delay: (i % 4) * 0.07,
          clearProps: "transform,opacity" });
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
  items.forEach(function (el) { io.observe(el); });
  /* an toan: 2,5 giay chua hien thi hien het, khong de trang trong */
  setTimeout(function () {
    items.forEach(function (el) { if (el.style.opacity === "0") el.style.opacity = ""; });
  }, 2500);
})();
