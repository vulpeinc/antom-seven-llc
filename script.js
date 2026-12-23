/* ANTOM SEVEN LLC — site scripts (v2) */
(function () {
  "use strict";
  var d = document, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  d.documentElement.classList.add("js");

  /* Mobile menu */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  function setNav(open, focus) {
    nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (focus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) setNav(false, true); });
    addEventListener("resize", function () { if (innerWidth > 900) setNav(false); });
  }

  /* Header state */
  var hdr = $("[data-header]");
  if (hdr) { var upd = function () { hdr.classList.toggle("scrolled", scrollY > 20); }; addEventListener("scroll", upd, { passive: true }); upd(); }

  /* Reveal */
  var items = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("visible"); });

  /* Approach progress line */
  var steps = $(".steps");
  if (steps && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { steps.style.setProperty("--p", "100%"); so.disconnect(); } }, { threshold: .4 });
    so.observe(steps);
  }

  /* Hero spotlight + parallax stack */
  var hero = $("[data-hero]");
  if (hero && fine && !reduce) {
    var light = $(".hero-light", hero), layers = $$("[data-depth]", hero);
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      light.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); light.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      layers.forEach(function (el) {
        var k = +el.dataset.depth, base = el.classList.contains("c1") ? "rotate(-6deg)" : el.classList.contains("c2") ? "rotate(5deg)" : "";
        el.style.transform = "translate(" + ((x - .5) * -k).toFixed(1) + "px," + ((y - .5) * -k).toFixed(1) + "px) " + base;
      });
    });
    hero.addEventListener("pointerleave", function () { layers.forEach(function (el) { el.style.transform = ""; }); });
  }

  /* Price card spotlight */
  if (fine && !reduce) $$(".price-card").forEach(function (c) {
    c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--x", (e.clientX - r.left) + "px"); c.style.setProperty("--y", (e.clientY - r.top) + "px"); });
  });

  /* Currency toggle */
  var cur = $$("[data-cur]");
  function setCur(c) {
    cur.forEach(function (b) { var on = b.dataset.cur === c; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    $$("[data-usd]").forEach(function (el) { el.textContent = el.dataset[c]; if (!reduce) { el.classList.remove("price-swap"); void el.offsetWidth; el.classList.add("price-swap"); } });
  }
  cur.forEach(function (b, i) {
    b.addEventListener("click", function () { setCur(b.dataset.cur); });
    b.addEventListener("keydown", function (e) {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].indexOf(e.key) < 0) return;
      e.preventDefault(); var n = cur[(i + 1) % cur.length]; setCur(n.dataset.cur); n.focus();
    });
  });
  if (cur.length) setCur("usd");

  /* Portfolio lightbox */
  var lb = $("#lightbox");
  if (lb && typeof lb.showModal === "function") {
    var data = JSON.parse(lb.dataset.items), img = $("[data-lb-img]", lb), cap = $("[data-lb-cap]", lb), idx = 0, opener = null;
    var show = function (i) { idx = (i + data.length) % data.length; img.src = data[idx].src; img.alt = data[idx].t + " — ANTOM SEVEN LLC design sample"; cap.textContent = (idx + 1) + " / " + data.length + " · " + data[idx].t; };
    $$("[data-lb]").forEach(function (b) { b.addEventListener("click", function () { opener = b; show(+b.dataset.lb); lb.showModal(); }); });
    $("[data-lb-close]", lb).addEventListener("click", function () { lb.close(); });
    $("[data-lb-prev]", lb).addEventListener("click", function () { show(idx - 1); });
    $("[data-lb-next]", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () { if (opener) opener.focus(); });
  } else $$("[data-lb]").forEach(function (b) { b.addEventListener("click", function () { var i = $("img", b); if (i) location.href = i.srcset.split(", ").pop().split(" ")[0]; }); });

  /* Cookie consent (same storage key as v1) */
  var KEY = "a7_cookie_consent", banner = $("#cookie-banner");
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  if (banner) {
    if (!read()) banner.hidden = false;
    banner.addEventListener("click", function (e) {
      var c = e.target.closest && e.target.closest("[data-cookie]"); if (!c) return;
      try { localStorage.setItem(KEY, c.dataset.cookie === "accept" ? "accepted" : "rejected"); localStorage.setItem(KEY + "_date", new Date().toISOString()); } catch (err) {}
      banner.hidden = true;
    });
  }

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
