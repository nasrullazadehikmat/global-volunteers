/* Ana səhifə: son tarixi yaxın 3 layihə və "Hələ bilmirəm" sualları. Kömək: FAQ axtarışı. main.js-dən asılıdır (window.GV). */
(function(){
  "use strict";
  var GV = window.GV, doc = document, app = doc.getElementById("app");
  if (!GV || !app) return;
  function $(s, r){ return (r || doc).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function el(tag, cls, text){ var n = doc.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function az(){ return GV.lang() === "az"; }

  /* ---------- son tarixi yaxınlaşanlar ---------- */
  function soon(){
    var box = $("#homeSoon"), ul = $("#soonList"); if (!box || !ul) return;
    var list = GV.items().filter(function(p){ var d = GV.daysLeft(p.deadline); return d !== null && d >= 0; })
      .sort(function(a, b){ return GV.daysLeft(a.deadline) - GV.daysLeft(b.deadline); }).slice(0, 3);
    box.hidden = !list.length; ul.textContent = "";
    list.forEach(function(p){
      var d = GV.daysLeft(p.deadline), li = el("li"), b = el("button", "soon-i"); b.type = "button"; b.setAttribute("data-show", p.id);
      var w = el("span", "soon-d" + (d <= 3 ? " hot" : ""));
      w.appendChild(el("b", null, d === 0 ? "!" : String(d)));
      w.appendChild(el("small", null, d === 0 ? (az() ? "bu gün" : "today") : az() ? "gün" : d === 1 ? "day" : "days"));
      var x = el("span", "ch-x");
      x.appendChild(el("b", null, p.title));
      x.appendChild(el("small", null, [GV.progName(p), GV.cName(p.country), GV.fmtDay(p.deadline)].filter(Boolean).join(" · ")));
      var go = el("span", "go", "›"); go.setAttribute("aria-hidden", "true");
      b.appendChild(w); b.appendChild(x); b.appendChild(go); li.appendChild(b); ul.appendChild(li);
    });
  }
  doc.addEventListener("gv:render", soon); soon();

  /* ---------- "Hələ bilmirəm": 3 sual → ESC və ya SALTO Youth ---------- */
  var ans = {};
  /* ESC: 18–30 yaş və uzun müddət. Müddət fərq etmirsə: Sending Organization varsa SALTO, yoxdursa ESC (ESC-də müraciət üçün tələb olunmur) */
  function advise(a){
    if (a.age !== "ok" || a.len === "short") return "SALTO";
    if (a.len === "long") return "ESC";
    return a.so === "yes" ? "SALTO" : "ESC";
  }
  function paint(scroll){
    $$(".qz-o").forEach(function(b){ b.setAttribute("aria-pressed", ans[b.getAttribute("data-q")] === b.getAttribute("data-v") ? "true" : "false"); });
    var done = ans.age && ans.len && ans.so, r = done ? advise(ans) : "";
    $$(".qz-res").forEach(function(n){ n.hidden = n.getAttribute("data-res") !== r; });
    $$("[data-why]").forEach(function(n){
      var w = n.getAttribute("data-why");
      n.hidden = !(w === "noso" ? ans.so !== "yes" : ans.age === w);
    });
    var n = scroll && done && $('.qz-res[data-res="' + r + '"]');
    if (n) n.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest"});
  }
  doc.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".qz-o"); if (!b) return;
    ans[b.getAttribute("data-q")] = b.getAttribute("data-v"); paint(true);
  });
  new MutationObserver(function(){ paint(false); }).observe(app, {childList: true});

  /* ---------- FAQ axtarışı ---------- */
  doc.addEventListener("input", function(e){
    if (e.target.id !== "faqQ") return;
    var norm = GV.norm || function(s){ return s.toLowerCase(); };
    var words = norm(e.target.value).split(/\s+/).filter(Boolean), n = 0;
    $$("#faqList .faq-item").forEach(function(it){
      var t = norm(it.textContent), ok = words.every(function(w){ return t.indexOf(w) >= 0; });
      it.hidden = !ok; if (ok) n++;
    });
    $("#faqNone").hidden = n > 0;
  });
})();
