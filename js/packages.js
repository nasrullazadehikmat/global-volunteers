/* ESC paket kartları və səhifədəki bütün qiymətlər. Rəqəmlər js/prices.js-dən gəlir.
   Dil dəyişəndə (AZ ↔ EN) #app yenidən yazılır, ona görə hər dəfə təkrar qurulur. */
(function(){
  "use strict";
  var P = window.GV_PRICES, doc = document, app = doc.getElementById("app");
  if (!P || !app) return;
  var S = {
    az: {
      n: function(n){ return n + " layihə"; }, best: "Ən sərfəli", init: "İlkin ödəniş", fin: "Qəbul olsa, yekun", pick: "Bu paketi seç", more: "Ətraflı",
      q: "Qəbul nəticəsinə görə ödənişiniz", none: "Qəbul yoxdur", noneN: "Yalnız ilkin ödəniş", one: "Qəbul olsa", acc: function(n, more){ return n + (more ? "+" : "") + " qəbul"; },
      addN: function(a){ return "İlkin + " + a + " yekun"; }, total: "Cəmi ödəniş",
      li: function(n){ return [n + " layihəyə müraciət", n === 1 ? "Fərdi motivasiya məktubu" : n + " fərdi motivasiya məktubu", "Europass CV daxildir", "Yekun ödəniş yalnız qəbul olduqda"]; },
      incl: "Tam siyahı: hər paketə nə daxildir",
      wa: function(p){ return "Salam! ESC " + p + " paketi ilə maraqlanıram, ətraflı məlumat almaq istəyirəm 🙂"; },
      cv: function(x){ return "Salam! Yalnız Europass CV hazırlanması xidməti (" + x + ") ilə maraqlanıram 🙂"; },
      letter: function(x){ return "Salam! Yalnız motivasiya məktubu hazırlanması xidməti (" + x + ") ilə maraqlanıram 🙂"; },
      forum: function(){ return "Salam! Forum və summit müraciəti ilə maraqlanıram, ətraflı məlumat almaq istəyirəm 🙂"; },
      faq: function(p, i, f){ return " (" + p.projects + " layihə): ilkin " + i + ", qəbul olsa yekun " + f + "."; },
      term: function(i){ return "ilkin " + i; },
      tier: function(n, more, f, t){ return (more ? n + " və ya daha çox" : n) + " layihəyə qəbul olarsa yekun " + f + " (cəmi " + t + ")"; }, or: " və ya "
    },
    en: {
      n: function(n){ return n + (n === 1 ? " project" : " projects"); }, best: "Best value", init: "Initial payment", fin: "Final, if accepted", pick: "Choose this package", more: "Details",
      q: "Your cost by outcome", none: "No acceptance", noneN: "Initial payment only", one: "If accepted", acc: function(n, more){ return n + (more ? "+" : "") + (n === 1 ? " acceptance" : " acceptances"); },
      addN: function(a){ return "Initial + " + a + " final"; }, total: "Total you pay",
      li: function(n){ return ["Applications to " + n + (n === 1 ? " project" : " projects"), n === 1 ? "A personal motivation letter" : n + " personal motivation letters", "Europass CV included", "Final payment only if you are accepted"]; },
      incl: "Full list: what every package includes",
      wa: function(p){ return "Hello! I'm interested in the ESC " + p + " package and would like more details 🙂"; },
      cv: function(x){ return "Hello! I'm interested in the Europass CV only service (" + x + ") 🙂"; },
      letter: function(x){ return "Hello! I'm interested in the motivation letter only service (" + x + ") 🙂"; },
      forum: function(){ return "Hello! I'm interested in the forum and summit application and would like more details 🙂"; },
      faq: function(p, i, f){ return " (" + p.projects + (p.projects === 1 ? " project" : " projects") + "): initial " + i + ", final " + f + " if accepted."; },
      term: function(i){ return "initial " + i; },
      tier: function(n, more, f, t){ return "final " + f + " if accepted to " + (more ? n + " or more" : n) + (n === 1 ? " project" : " projects") + " (total " + t + ")"; }, or: " or "
    }
  };
  function T(){ return S[doc.documentElement.lang === "en" ? "en" : "az"]; }
  function azn(n){ return n + " AZN"; }
  function range(a){ return a.length > 1 ? a[0] + "–" + a[a.length - 1] + " AZN" : azn(a[0]); }
  /* son pillə "və daha çox" deməkdir (paketdə pillədən çox layihə varsa) */
  function open(p, i){ return i === p.final.length - 1 && p.projects > p.final.length; }
  function el(tag, cls, text){ var n = doc.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function add(p){ for (var i = 1; i < arguments.length; i++) p.appendChild(arguments[i]); return p; }
  function $$(s){ return Array.prototype.slice.call(app.querySelectorAll(s)); }
  function wa(txt){ return "https://wa.me/" + (window.GV && GV.waNumber || "994706386353") + "?text=" + encodeURIComponent(txt); }

  function card(p, idx, t){
    var c = el("article", "pkg" + (p.best ? " featured" : ""));
    if (p.best) c.appendChild(el("div", "ribbon", t.best));
    add(c, el("h2", "pkg-name", p.name), el("div", "pkg-count", t.n(p.projects)));
    var pay = el("dl", "pkg-pay");
    add(pay, add(el("div", "p1"), el("dt", null, t.init), el("dd", null, azn(p.initial))), add(el("div"), el("dt", null, t.fin), el("dd", null, range(p.final))));
    c.appendChild(pay);
    var a = el("a", p.best ? "btn-primary pkg-cta" : "btn-line pkg-cta", t.pick);
    a.href = wa(t.wa(p.name)); a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-wa", "main"); a.setAttribute("data-stat", "esc_" + (idx + 1));
    a.setAttribute("aria-label", t.pick + ": " + p.name);
    c.appendChild(a);

    var d = el("details", "more"), b = el("div", "more-b"), calc = el("div", "calc"), chips = el("div", "calc-chips");
    d.appendChild(el("summary", null, t.more));
    calc.setAttribute("data-init", p.initial);
    chips.setAttribute("role", "group"); chips.setAttribute("aria-label", t.q);
    function chip(label, sum, note, on){
      var x = el("button", "cc", label); x.type = "button"; x.setAttribute("aria-pressed", on ? "true" : "false"); x.setAttribute("data-add", sum); x.setAttribute("data-note", note); chips.appendChild(x);
    }
    chip(t.none, 0, t.noneN, true);
    p.final.forEach(function(f, i){ chip(p.final.length === 1 ? t.one : t.acc(i + 1, open(p, i)), f, t.addN(azn(f)), false); });
    var tot = el("b", "calc-total", azn(p.initial)); tot.setAttribute("data-val", p.initial);
    add(calc, el("div", "calc-q", t.q), chips, add(el("div", "calc-out"), el("span", null, t.total), tot), el("div", "calc-note", t.noneN));
    var ul = el("ul"); t.li(p.projects).forEach(function(x){ ul.appendChild(el("li", null, x)); });
    var more = el("a", "linklike", t.incl); more.href = "#esc-daxildir";
    add(b, calc, ul, more); d.appendChild(b); c.appendChild(d);
    return c;
  }

  function render(){
    var t = T(), box = doc.getElementById("escPkgs");
    if (box) { box.textContent = ""; P.esc.forEach(function(p, i){ box.appendChild(card(p, i, t)); }); }
    $$("[data-price]").forEach(function(n){ var v = P[n.getAttribute("data-price")]; if (typeof v === "number") n.textContent = azn(v); });
    $$("[data-price-list]").forEach(function(u){
      var terms = u.getAttribute("data-price-list") === "terms"; u.textContent = "";
      P.esc.forEach(function(p){
        var li = el("li");
        li.appendChild(el("b", null, p.name));
        li.appendChild(doc.createTextNode(terms
          ? ": " + [t.term(azn(p.initial))].concat(p.final.map(function(f, i){ return t.tier(i + 1, open(p, i), azn(f), azn(p.initial + f)); })).join("; ")
          : t.faq(p, azn(p.initial), p.final.map(azn).join(t.or))));
        u.appendChild(li);
      });
    });
    $$("a[data-svc]").forEach(function(a){ var k = a.getAttribute("data-svc"); a.href = wa(t[k](azn(P[k]))); });
  }
  new MutationObserver(render).observe(app, {childList: true});
  render();
})();
