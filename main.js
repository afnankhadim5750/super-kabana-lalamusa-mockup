if ("scrollRestoration" in history) { history.scrollRestoration = "manual"; }

// Mobile menu — instant toggle, hidden by default at all widths
(function () {
  var btn = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

// Scroll-spy
(function () {
  var links = document.querySelectorAll(".main-nav a");
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (a) { a.classList.remove("active"); });
        map[e.target.id].classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["sweets", "biryani", "buffet", "gallery", "visit"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();

// Reveal on scroll
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = document.querySelectorAll(".sec-head, .plate-grid figure, .kitchen-main, .buffet-main, .why-grid article, .g-item, .steps li");
  els.forEach(function (el) { el.classList.add("reveal"); });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { obs.observe(el); });
})();

// Lightbox
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  var box = document.getElementById("lightbox");
  if (!items.length || !box) return;
  var img = document.getElementById("lb-img");
  var cap = document.getElementById("lb-cap");
  var idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + items.length) % items.length;
    img.src = items[idx].getAttribute("data-full");
    img.alt = items[idx].querySelector("img").alt;
    cap.textContent = items[idx].getAttribute("data-cap");
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    box.querySelector(".lb-close").focus();
  }
  function close() {
    box.hidden = true;
    img.src = "";
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (b, i) { b.addEventListener("click", function () { open(i); }); });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
})();

// Order-ahead form -> WhatsApp
(function () {
  var form = document.getElementById("order-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = document.getElementById("order-text").value.trim();
    var msg = text ? "Assalam-o-Alaikum Super Kabana, I would like to order: " + text
                   : "Assalam-o-Alaikum Super Kabana, I would like to place an order.";
    window.open("https://wa.me/923217513377?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
})();
