/* Bölmələr (Ana səhifə, Layihələr, Paketlər, Kömək) arasında keçid: səhifə yenilənmir, "geri" düyməsi işləyir.
   Açıq bölmənin adı <html data-screen="..."> atributundadır, qalanlarını css/app.css gizlədir.
   Bu fayl <head>-də yüklənir ki, düzgün bölmə səhifə görünməzdən əvvəl seçilsin. */
(function(){
  "use strict";
  var doc = document, root = doc.documentElement;
  /* hash → [bölmə, bölmənin içindəki yer, parametrlər]. Köhnə linklər də buradadır, silməyin. */
  var MAP = {
    "ana": ["ana"], "top": ["ana"], "telim": ["ana", "telim"], "nece-isleyir": ["ana", "nece-isleyir"],
    "layiheler": ["layiheler"],
    "layiheler-hamisi": ["layiheler", "", {program: "", view: "list"}],
    "layiheler-esc": ["layiheler", "", {program: "ESC", view: "list"}],
    "layiheler-salto": ["layiheler", "", {program: "SALTO", view: "list"}],
    "layiheler-diger": ["layiheler", "", {program: "OTHER", view: "list"}],
    "paketler-salto": ["layiheler", "", {program: "SALTO", view: "list"}],   /* SALTO paketləri yoxdur */
    "salto-daxildir": ["layiheler", "", {program: "SALTO", view: "list"}],
    "kesf": ["layiheler", "", {view: "map"}],
    "paketler": ["paketler", "", {pkgs: "esc"}], "paketler-esc": ["paketler", "", {pkgs: "esc"}], "paketler-forum": ["paketler", "", {pkgs: "forum"}],
    "esc-daxildir": ["paketler", "esc-daxildir", {pkgs: "esc"}], "konsultasiya": ["paketler", "konsultasiya"],
    "komek": ["komek"], "faq": ["komek", "faq"], "neticeler": ["komek", "neticeler"], "elaqe": ["komek", "elaqe"], "muraciet": ["komek", "muraciet"]
  };
  var admin = false, hasP = false;
  try { var qs = new URLSearchParams(location.search); admin = qs.has("admin"); hasP = !!qs.get("p"); } catch(e){}
  function name(h){ try { h = decodeURIComponent(h || ""); } catch(e){} return h.replace(/^#/, "").toLowerCase(); }
  function parse(h){
    var k = name(h), own = Object.prototype.hasOwnProperty.call(MAP, k);
    var r = own ? MAP[k] : [hasP && !k ? "layiheler" : "ana"];        /* ?p=<id> linki layihəni açır */
    return {key: own ? k : r[0], screen: r[0], anchor: r[1] || "", opts: r[2] || {}};
  }
  var cur = parse(location.hash), seen = location.hash;
  if (admin) return;
  root.setAttribute("data-screen", cur.screen);
  /* Paketlər ekranında hansı növ açıqdır: ESC və ya forum/summit (css/app.css o birini gizlədir) */
  function pkgs(k){ root.setAttribute("data-pkgs", k); }
  pkgs(cur.opts.pkgs || "esc");
  try { history.scrollRestoration = "manual"; } catch(e){}

  function $$(s){ return Array.prototype.slice.call(doc.querySelectorAll(s)); }
  function screenEl(){ return doc.querySelector('.screen[data-screen="' + cur.screen + '"]'); }
  /* aktiv tab; dil dəyişəndə #app yenidən yazıldığı üçün təkrar çağırılır */
  function mark(){
    $$("[data-tab]").forEach(function(a){
      if (a.getAttribute("data-tab") === cur.screen) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $$("[data-pkgs-to]").forEach(function(a){
      if (a.getAttribute("data-pkgs-to") === root.getAttribute("data-pkgs")) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  function header(){ var h = doc.querySelector("header.site"); return h ? h.getBoundingClientRect().height : 0; }
  /* elementi göstərir: olduğu bölməni və bağlı "Ətraflı"ları açır, sonra ora sürüşdürür */
  function reveal(n, block, smooth){
    var s = n.closest(".screen");
    if (s && s.getAttribute("data-screen") !== cur.screen) go(s.getAttribute("data-screen"));
    var g = n.closest("[data-pkgs]"); if (g && g !== root) { pkgs(g.getAttribute("data-pkgs")); mark(); }
    for (var d = n; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
    var r = n.getBoundingClientRect(), y = r.top + window.pageYOffset - header() - 16;
    if (block === "center" && r.height < window.innerHeight) y = r.top + window.pageYOffset - (window.innerHeight - r.height) / 2;
    window.scrollTo({top: Math.max(0, y), behavior: smooth ? "smooth" : "instant"});
  }
  function render(first){
    root.setAttribute("data-screen", cur.screen);
    if (cur.opts.pkgs) pkgs(cur.opts.pkgs);
    if (window.GV && GV.closeModals) GV.closeModals();
    mark();
    doc.dispatchEvent(new CustomEvent("gv:screen", {detail: cur}));
    var a = cur.anchor && doc.getElementById(cur.anchor);
    if (a && a.offsetParent !== null) reveal(a);
    else window.scrollTo({top: 0, behavior: "instant"});
    if (cur.anchor === "muraciet") { var t = doc.getElementById("formToggle"); if (t && t.getAttribute("aria-expanded") === "false") t.click(); }
    if (!first) { var h = screenEl() && screenEl().querySelector("h1"); if (h) h.focus({preventScroll: true}); }
  }
  function go(key){
    key = name(key);
    if ("#" + key !== location.hash) { try { history.pushState(null, "", "#" + key); } catch(e){ location.hash = key; } }
    seen = location.hash; cur = parse("#" + key); render();
  }
  function replace(key){ try { history.replaceState(history.state, "", "#" + key); } catch(e){} seen = location.hash; cur = parse("#" + key); }
  function sync(){ if (location.hash === seen) return; seen = location.hash; cur = parse(seen); render(); }
  window.addEventListener("popstate", sync);
  window.addEventListener("hashchange", sync);
  doc.addEventListener("click", function(e){
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !Object.prototype.hasOwnProperty.call(MAP, name(a.getAttribute("href")))) return;
    e.preventDefault(); go(a.getAttribute("href"));
  });
  window.GV_ROUTER = {go: go, replace: replace, reveal: reveal, current: function(){ return cur; }};

  function init(){
    var app = doc.getElementById("app");
    if (app) new MutationObserver(mark).observe(app, {childList: true});
    render(true);
    /* şrift və layihələr yüklənəndə hündürlük dəyişir: linklə gələndə yeri bir də düzəlt (istifadəçi sürüşdürməyibsə) */
    if (cur.anchor) {
      var y = window.pageYOffset, k = cur.key;
      window.addEventListener("load", function(){ setTimeout(function(){
        var a = doc.getElementById(cur.anchor);
        if (cur.key === k && a && a.offsetParent !== null && Math.abs(window.pageYOffset - y) < 4) reveal(a);
      }, 300); });
    }
  }
  /* digər skriptlər #app-i hazırlayandan sonra */
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
