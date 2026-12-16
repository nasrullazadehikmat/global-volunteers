/* Yeni İl 2027 teması: loqo, qar, işıqlar, təbrik, fişəng.
   Yalnız Bakı vaxtı ilə 10 yanvar 2027, 23:59-a qədər aktivdir; 11 yanvardan sayt öz-özünə əvvəlki görünüşə qayıdır.
   Admin panel (?admin) və CRM-də heç nə işə düşmür.
   Yoxlamaq üçün: ?ny=1 məcbur aktiv, ?ny=0 söndürür, ?nydate=2027-01-10T23:59 (Bakı vaxtı) həmin anı simulyasiya edir.
   Bu fayl <head>-də yüklənir ki, "gv-ny" sinfi səhifə görünməzdən əvvəl qoyulsun. */
(function(){
  "use strict";
  var START = Date.parse("2026-12-15T00:00:00+04:00");   /* Bakı vaxtı */
  var END   = Date.parse("2027-01-11T00:00:00+04:00");   /* bu andan etibarən tema sönür (10 yanvar 23:59:59-dan sonra) */
  var root = document.documentElement, doc = document;
  var qs; try { qs = new URLSearchParams(location.search); } catch(e){ qs = null; }
  var q = function(k){ return qs ? qs.get(k) : null; };
  var isAdmin = !!(qs && qs.has("admin"));
  var force = q("ny");
  var offset = 0;                                         /* simulyasiya: "indi" = ?nydate */
  if (q("nydate")) {
    var sim = Date.parse(q("nydate").replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(q("nydate")) ? "" : "+04:00"));
    if (!isNaN(sim)) offset = sim - Date.now();
  }
  function now(){ return Date.now() + offset; }
  function active(){
    if (isAdmin) return false;
    if (force === "1") return true;
    if (force === "0") return false;
    var t = now(); return t >= START && t < END;
  }
  window.GV_NY = { active: active, END: END, logo: "images/logo-newyear.png", icon: "images/logo-icon-newyear.png" };
  if (!active()) return;
  root.classList.add("gv-ny");

  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var SNOW_KEY = "gv-ny-snow", FX_KEY = "gv-ny27-fx";
  function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function set(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function lang(){ return root.lang === "en" ? "en" : "az"; }
  function dark(){
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function small(){ return Math.min(window.innerWidth, window.innerHeight) < 720 || (window.matchMedia && matchMedia("(pointer: coarse)").matches); }
  var nodes = [], timers = [];

  /* ---------- qar ---------- */
  var cv = null, ctx = null, flakes = [], raf = 0, last = 0, W = 0, H = 0, DPR = 1, snowOn = get(SNOW_KEY) !== "off" && !reduce;
  function makeFlake(top){
    var r = Math.random(), size = r < .6 ? 1 + Math.random() * 1.6 : r < .9 ? 2.4 + Math.random() * 1.6 : 4 + Math.random() * 2.2;
    return { x: Math.random() * W, y: top ? -10 - Math.random() * 40 : Math.random() * H, r: size,
             vy: 18 + size * 9 + Math.random() * 14, sway: 8 + Math.random() * 16, ph: Math.random() * 6.28,
             o: .35 + Math.min(.5, size / 10) + Math.random() * .1 };
  }
  function resize(){
    if (!cv) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var want = small() ? 28 : Math.min(80, Math.round(W / 18));
    while (flakes.length < want) flakes.push(makeFlake(false));
    flakes.length = want;
  }
  function frame(ts){
    raf = 0;
    if (!snowOn || doc.hidden) return;
    var dt = last ? Math.min(.05, (ts - last) / 1000) : .016; last = ts;
    var wind = Math.sin(ts / 5200) * 14 + Math.sin(ts / 1900) * 5;   /* yüngül külək */
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fff";
    var light = !dark();                                   /* açıq fonda ağ qar görünsün deyə incə kontur */
    if (light) { ctx.strokeStyle = "rgba(90,125,190,.55)"; ctx.lineWidth = .8; }
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.ph += dt * .9;
      f.y += f.vy * dt;
      f.x += (wind * (.5 + f.r / 6) + Math.sin(f.ph) * f.sway) * dt;
      if (f.y > H + 8) { flakes[i] = f = makeFlake(true); }
      if (f.x > W + 8) f.x = -8; else if (f.x < -8) f.x = W + 8;
      ctx.globalAlpha = f.o;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
      if (light) ctx.stroke();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function startSnow(){
    if (!snowOn || reduce) return;
    if (!cv) {
      cv = doc.createElement("canvas"); cv.className = "ny-snow"; cv.setAttribute("aria-hidden", "true");
      ctx = cv.getContext("2d"); doc.body.appendChild(cv); nodes.push(cv);
      resize();
    }
    cv.style.display = "";
    if (!raf && !doc.hidden) { last = 0; raf = requestAnimationFrame(frame); }
  }
  function stopSnow(){
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (cv) { ctx.clearRect(0, 0, W, H); cv.style.display = "none"; }
  }

  /* ---------- qar düyməsi ---------- */
  var btn = null;
  function paintBtn(){
    if (!btn) return;
    var en = lang() === "en";
    var l = snowOn ? (en ? "Turn snow off" : "Qarı söndür") : (en ? "Turn snow on" : "Qarı yandır");
    btn.setAttribute("aria-pressed", snowOn ? "true" : "false");
    btn.setAttribute("aria-label", l); btn.title = l;
    btn.classList.toggle("off", !snowOn);
  }
  function makeBtn(){
    if (reduce) return;                                   /* hərəkət azaldılıbsa qar yoxdur, düymə də lazım deyil */
    btn = doc.createElement("button"); btn.type = "button"; btn.className = "ny-snow-btn";
    btn.innerHTML = '<span aria-hidden="true">❄</span>';
    btn.addEventListener("click", function(){
      snowOn = !snowOn; set(SNOW_KEY, snowOn ? "on" : "off");
      if (snowOn) startSnow(); else stopSnow();
      paintBtn();
    });
    doc.body.appendChild(btn); nodes.push(btn); paintBtn();
  }

  /* ---------- header altında işıqlar + hero təbriki (dil dəyişəndə yenidən qurulur) ---------- */
  var COLORS = ["r", "g", "y", "b"];
  function decorate(){
    var hd = doc.querySelector("header.site");
    if (hd && !hd.querySelector(".ny-lights")) {
      var s = doc.createElement("div"); s.className = "ny-lights"; s.setAttribute("aria-hidden", "true");
      var n = small() ? 14 : 30, h = "";
      for (var i = 0; i < n; i++) h += '<i class="' + COLORS[i % 4] + '" style="--i:' + i + '"></i>';
      s.innerHTML = h; hd.appendChild(s);
    }
    var hero = doc.querySelector(".hero .wrap > div");
    if (hero && !hero.querySelector(".ny-greet")) {
      var g = doc.createElement("div"); g.className = "ny-greet";
      g.innerHTML = '<span class="ny-greet-t">' + (lang() === "en" ? "Happy New Year!" : "Yeni İliniz Mübarək!") + '</span> <span aria-hidden="true">🎄</span>' +
                    '<i class="sp s1" aria-hidden="true">✦</i><i class="sp s2" aria-hidden="true">✦</i><i class="sp s3" aria-hidden="true">✧</i>';
      var eb = hero.querySelector(".eyebrow");
      hero.insertBefore(g, eb || hero.firstChild);
    }
    paintBtn();
  }

  /* ---------- ilk girişdə bir dəfə fişəng ---------- */
  function fireworks(){
    if (reduce || get(FX_KEY)) return;
    set(FX_KEY, "1");
    var c = doc.createElement("canvas"); c.className = "ny-fx"; c.setAttribute("aria-hidden", "true");
    doc.body.appendChild(c); nodes.push(c);
    var x = c.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var pal = ["#FFC531", "#FF5A6E", "#3FB56B", "#FFFFFF", "#7AA6FF"], parts = [], bursts = small() ? 3 : 5, per = small() ? 34 : 52;
    for (var b = 0; b < bursts; b++) (function(b){
      timers.push(setTimeout(function(){
        var cx = w * (.18 + .64 * Math.random()), cy = h * (.14 + .26 * Math.random()), col = pal[b % pal.length];
        for (var k = 0; k < per; k++) {
          var a = k / per * 6.2832, sp = 90 + Math.random() * 130;
          parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < .25 ? "#FFFFFF" : col });
        }
      }, b * 380));
    })(b);
    var t0 = 0, prev = 0;
    function step(ts){
      if (!t0) t0 = prev = ts;
      var dt = Math.min(.05, (ts - prev) / 1000); prev = ts;
      x.clearRect(0, 0, w, h);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.vx *= .985; p.vy = p.vy * .985 + 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * .75;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        x.globalAlpha = p.life; x.fillStyle = p.c;
        x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 6.2832); x.fill();
      }
      if (ts - t0 < 4200 && !doc.hidden) requestAnimationFrame(step);
      else c.remove();
    }
    requestAnimationFrame(step);
  }

  /* ---------- sekme gizlənəndə dayan ---------- */
  doc.addEventListener("visibilitychange", function(){
    if (!root.classList.contains("gv-ny")) return;
    if (doc.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; root.classList.add("ny-paused"); }
    else { root.classList.remove("ny-paused"); startSnow(); }
  });
  window.addEventListener("resize", function(){ resize(); });

  /* ---------- müddət bitəndə (səhifə açıq qalsa belə) hər şeyi geri qaytar ---------- */
  function teardown(){
    root.classList.remove("gv-ny", "ny-paused");
    stopSnow(); snowOn = false;
    nodes.forEach(function(n){ if (n.parentNode) n.parentNode.removeChild(n); });
    Array.prototype.forEach.call(doc.querySelectorAll(".ny-lights,.ny-greet"), function(n){ n.parentNode.removeChild(n); });
    timers.forEach(clearTimeout);
    doc.dispatchEvent(new CustomEvent("gv:ny-end"));
  }
  if (force !== "1") {
    var left = END - now();
    if (left > 0 && left < 2147483000) setTimeout(teardown, left + 200);
  }

  function init(){
    decorate(); makeBtn(); startSnow();
    var app = doc.getElementById("app");
    if (app) new MutationObserver(function(){ if (root.classList.contains("gv-ny")) decorate(); }).observe(app, { childList: true });
    setTimeout(fireworks, 700);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
