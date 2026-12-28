/* Canlı görünüş: scroll animasiyaları və paket kalkulyatoru. Əsas skriptdən asılı deyil. */
(function(){
  "use strict";
  var doc = document, root = doc.documentElement, app = doc.getElementById("app");
  if (!app) return;
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  root.classList.add("js");
  function $(s, r){ return (r || doc).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }

  /* scroll progress + header shadow */
  var bar = doc.createElement("div");
  bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
  doc.body.appendChild(bar);
  function onScroll(){
    var h = root.scrollHeight - window.innerHeight;
    bar.style.setProperty("--p", h > 0 ? Math.min(1, window.pageYOffset / h).toFixed(4) : 0);
    var hd = $("header.site"); if (hd) hd.classList.toggle("scrolled", window.pageYOffset > 8);
  }
  window.addEventListener("scroll", onScroll, {passive: true});
  window.addEventListener("resize", onScroll);

  /* reveal blocks that start below the fold */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, {threshold: 0.12, rootMargin: "0px 0px -5% 0px"}) : null;
  function show(n){
    n.classList.add("in");
    setTimeout(function(){ n.classList.remove("rv", "in"); n.style.removeProperty("--d"); }, 1100);
  }
  function prepReveal(){
    if (reduce || !io) return;
    var sel = ".step,.rq,.soon li";
    $$(sel, app).forEach(function(n, i){
      if (n.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      n.classList.add("rv");
      n.style.setProperty("--d", ((i % 4) * 0.08).toFixed(2) + "s");
      io.observe(n);
    });
    setTimeout(function(){ $$(".rv:not(.in)", app).forEach(show); }, 7000);   /* safety: never leave anything hidden */
  }

  /* package calculator */
  function tween(n, to){
    var from = +n.getAttribute("data-val") || 0, t0 = null, dur = 450;
    n.setAttribute("data-val", to);
    if (reduce) { n.textContent = to + " AZN"; return; }
    function f(ts){
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      n.textContent = Math.round(from + (to - from) * e) + " AZN";
      if (p < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  doc.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest(".cc") : null;
    if (!b) return;
    var c = b.closest(".calc"); if (!c) return;
    $$(".cc", c).forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    tween($(".calc-total", c), (+c.getAttribute("data-init")) + (+b.getAttribute("data-add")));
    var note = $(".calc-note", c); if (note) note.textContent = b.getAttribute("data-note") || "";
  });

  function enhance(){
    prepReveal();
    onScroll();
  }
  enhance();
  new MutationObserver(enhance).observe(app, {childList: true});   /* runs again after the AZ/EN switch */
})();
