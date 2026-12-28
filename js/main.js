(function(){
  "use strict";

  /* ===== SİZİN DƏYİŞƏ BİLƏCƏYİNİZ YERLƏR / SETTINGS YOU CAN EDIT ===== */
  var CONFIG = {
    // Formu e-poçta göndərmək üçün Formspree ünvanını yazın, məs.: "https://formspree.io/f/xxxxxxx"
    // Boş qalsa, form doldurulanda WhatsApp mesajı hazır mətnlə açılır.
    FORM_ENDPOINT: "",
    // Əlaqə nömrələri: nömrəni YALNIZ burada dəyişin (saytdakı bütün düymə və yazılar buradan yenilənir).
    // *_NUMBER — yalnız rəqəmlər (wa.me linki üçün), *_DISPLAY — ekranda görünən yazılış.
    WA_NUMBER: "994706386353",
    WA_DISPLAY: "+994 70 638 63 53",
    CONSULT_NUMBER: "994706386353",
    CONSULT_DISPLAY: "+994 70 638 63 53",
    // Aylıq qalan yer sayı. Rəqəm yazsanız ("Bu ay qalan yer: 3") göstərilir; null olsa ümumi qeyd qalır.
    SLOTS_LEFT: null,
    // "Üzv ol" (Sending Organization) düymələri bu vaxta qədər deaktivdir və WhatsApp-a yönləndirmir; vaxt çatanda avtomatik aktiv olur.
    // Bakı vaxtı ilə 1 dekabr 2026, 00:00. Dərhal aktiv etmək üçün "" yazın.
    MEMBER_OPEN_AT: "2026-12-01T00:00:00+04:00",
    // Layihə siyahısı və admin panel üçün Firebase məlumatları (təlimata bax). Boş olsa, "Layihələr" bölməsi gizlədilir.
    FIREBASE: { apiKey: "AIzaSyAmevepL4pzg1A0rHVBsSniLOs9KSotgZ8", authDomain: "gloabalvolunteers.firebaseapp.com", databaseURL: "https://gloabalvolunteers-default-rtdb.europe-west1.firebasedatabase.app", projectId: "gloabalvolunteers", appId: "1:260105716392:web:d860ca8c2e003d4bbbf89d" }
  };
  /* ================================================================== */

  /* Halloween loqosu: 24 oktyabr – 1 noyabr arası avtomatik (2 noyabrda köhnə logoya qayıdır) (?halloween=1 məcbur aktiv edir, ?halloween=0 söndürür) */
  var HALLOWEEN = (function(){
    try { var q = new URLSearchParams(location.search).get("halloween"); if (q === "1") return true; if (q === "0") return false; } catch(e){}
    var d = new Date(), m = d.getMonth(), n = d.getDate();
    return (m === 9 && n >= 24) || (m === 10 && n <= 1);
  })();
  var LOGO = HALLOWEEN ? "images/logo-icon-halloween.png" : "images/logo-icon.png", LOGO_FULL = HALLOWEEN ? "images/logo-halloween.png" : "images/logo.png";
  /* Yeni İl loqosu: js/newyear.js qərar verir (Bakı vaxtı ilə 10 yanvar 2027, 23:59-a qədər). Sonra yuxarıdakı adi loqo qayıdır. */
  var NY = window.GV_NY || { active: function(){ return false; } };
  function logoIcon(){ return NY.active() ? NY.icon : LOGO; }
  function logoFull(){ return NY.active() ? NY.logo : LOGO_FULL; }
  var I18N = {"az": {"pj_member": "Üzv ol", "member_wa": "Salam%21%20Sending%20Organization%20%C3%BCzvl%C3%BCy%C3%BC%20il%C9%99%20maraqlan%C4%B1ram%2C%20%C3%BCzv%20olmaq%20ist%C9%99yir%C9%99m%20%F0%9F%99%82", "slots": "Bu ay qalan yer: <b>{n}<\/b>", "ok": "Təşəkkür edirik! Müraciətiniz göndərildi, tezliklə sizinlə əlaqə saxlayacağıq.", "err": "Göndərmək alınmadı. Zəhmət olmasa WhatsApp ilə yazın.", "wa": "WhatsApp açılır — mesajı göndərməyi unutmayın.", "wa_text": "Salam! Qısa müraciət:\nAd: {name}\nYaş: {age}\nMaraq: {interest}\nPaket: {pkg}\nƏlaqə: {contact}", "pj_loading": "Layihələr yüklənir…", "pj_err": "Layihələri yükləmək alınmadı. Səhifəni yeniləyin.", "pj_none": "Hələlik layihə əlavə olunmayıb.", "pj_none_f": "Seçdiyiniz filtrlərə uyğun layihə tapılmadı.", "pj_more_btn": "Daha çox göstər ({n})", "pj_found": "{n} layihə tapıldı", "pj_country": "Ölkə", "pj_deadline": "Son tarix", "pj_dates": "Tarixlər", "pj_left": "{n} gün qalıb", "pj_today": "Bu gün son gün", "pj_expired": "Bitib", "pj_official": "Rəsmi səhifə", "pj_apply": "Rəsmi səhifədə müraciət et", "pj_support": "Dəstək al", "pj_costs": "Xərclər", "pj_so_salto": "SALTO Youth: müraciət üçün Sending Organization tələb olunur.", "pj_so_other": "Bu layihəyə müraciət üçün Sending Organization tələb olunur.", "pj_copy": "Linki kopyala", "pj_copied": "Link kopyalandı", "pj_copy_fail": "Kopyalamaq alınmadı", "pj_so_more": "Ətraflı", "prog_other": "Digər", "pj_fee": "Application fee", "pj_wa_text": "Salam! Bu layihəyə müraciət etmək istəyirəm:\n{title}\nSon tarix: {deadline}\n{link}", "cost_full": "Tam qarşılanır", "cost_partial": "Qismən qarşılanır", "cost_none": "Qarşılanmır", "ap_show": "Form yaz", "ap_hide": "Formu gizlət"}, "en": {"pj_member": "Become a member", "member_wa": "Hello%21%20I%27d%20like%20to%20become%20a%20member%20%28Sending%20Organization%29.%20Could%20you%20tell%20me%20how%3F%20%F0%9F%99%82", "slots": "Spots left this month: <b>{n}<\/b>", "ok": "Thank you! Your request has been sent — we will contact you soon.", "err": "Sending failed. Please message us on WhatsApp instead.", "wa": "Opening WhatsApp — please remember to send the message.", "wa_text": "Hello! Quick request:\nName: {name}\nAge: {age}\nInterest: {interest}\nPackage: {pkg}\nContact: {contact}", "pj_loading": "Loading projects…", "pj_err": "Could not load the projects. Please refresh the page.", "pj_none": "No projects have been added yet.", "pj_none_f": "No projects match your filters.", "pj_more_btn": "Show more ({n})", "pj_found": "{n} projects found", "pj_country": "Country", "pj_deadline": "Deadline", "pj_dates": "Dates", "pj_left": "{n} days left", "pj_today": "Last day today", "pj_expired": "Expired", "pj_official": "Official page", "pj_apply": "Apply on the official page", "pj_support": "Get support", "pj_costs": "Costs", "pj_so_salto": "SALTO Youth: a Sending Organization is required to apply.", "pj_so_other": "A Sending Organization is required to apply to this project.", "pj_copy": "Copy link", "pj_copied": "Link copied", "pj_copy_fail": "Could not copy", "pj_so_more": "Learn more", "prog_other": "Other", "pj_fee": "Application fee", "pj_wa_text": "Hello! I would like to apply to this project:\n{title}\nDeadline: {deadline}\n{link}", "cost_full": "Fully covered", "cost_partial": "Partially covered", "cost_none": "Not covered", "ap_show": "Write a request", "ap_hide": "Hide the form"}};
  var META = {"az": {"title": "Global Volunteers — ESC könüllülük dəstəyi və Erasmus+ layihələri", "desc": "ESC könüllülük layihələrinə müraciət dəstəyi və SALTO Youth, Erasmus+ layihələrinin siyahısı. ESC paketlərində yekun ödəniş yalnız qəbul olduqda."}, "en": {"title": "Global Volunteers — ESC volunteering support and Erasmus+ projects", "desc": "Application support for ESC volunteering projects, plus a list of SALTO Youth and Erasmus+ projects. In the ESC packages the final payment is due only if you are accepted."}};
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var app = $("#app");
  var HTML = { az: app.innerHTML, en: $("#tpl-en").innerHTML };   /* taken before logos are filled in */
  function L(){ return document.documentElement.lang === "en" ? "en" : "az"; }
  function t(k){ return I18N[L()][k]; }
  function fill(tpl, m){ return tpl.replace(/\{(\w+)\}/g, function(_, k){ return m[k] != null ? m[k] : ""; }); }

  /* --- logo (embedded once), favicon, slots counter --- */
  function decorate(){
    $$("img[data-logo]").forEach(function(i){ i.src = i.classList.contains("hero-logo") ? logoFull() : logoIcon(); });
    if (typeof CONFIG.SLOTS_LEFT === "number") {
      var s = $("#slotsText");
      if (s) s.innerHTML = t("slots").replace("{n}", CONFIG.SLOTS_LEFT);
    }
  }
  var ic = document.createElement("link"); ic.rel = "icon"; ic.href = logoIcon(); document.head.appendChild(ic);
  document.addEventListener("gv:ny-end", function(){ ic.href = logoIcon(); decorate(); });

  /* --- language switch (AZ / EN inside the same file) --- */
  function setLang(l){
    if ((l !== "az" && l !== "en") || l === L()) return;
    $$(".modal-overlay.open").forEach(function(o){ closeModal(o, true); });
    document.body.classList.remove("modal-open");
    app.innerHTML = HTML[l];
    document.documentElement.lang = l;
    document.title = META[l].title;
    var d = $('meta[name="description"]'); if (d) d.setAttribute("content", META[l].desc);
    decorate(); applyContacts();
    renderProjects();
    try {
      var u = new URL(location.href);
      if (l === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch(e){}
  }

  /* --- modals --- */
  var lastFocus = null;
  function openModal(id){
    var ov = document.getElementById(id);
    if (!ov) return;
    $$(".modal-overlay.open").forEach(function(o){ if (o !== ov) closeModal(o, true); });
    if (!ov.classList.contains("open")) lastFocus = document.activeElement;
    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    var m = $(".modal", ov); if (m) m.focus();
  }
  function closeModal(ov, keepFocus){
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
    if (!$(".modal-overlay.open")) document.body.classList.remove("modal-open");
    if (!keepFocus && lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  function closeModals(){ $$(".modal-overlay.open").forEach(function(o){ closeModal(o, true); }); }
  document.addEventListener("click", function(e){
    var sw = e.target.closest("[data-set-lang]");
    if (sw) { e.preventDefault(); setLang(sw.getAttribute("data-set-lang")); return; }
    var opener = e.target.closest("[data-open]");
    if (opener) { e.preventDefault(); openModal(opener.getAttribute("data-open")); return; }
    var closer = e.target.closest("[data-close]");
    if (closer) { closeModal(closer.closest(".modal-overlay")); return; }
    if (e.target.classList && e.target.classList.contains("modal-overlay")) { closeModal(e.target); return; }
    var q = e.target.closest(".faq-q");
    if (q) {
      var item = q.parentElement;
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
    }
  });
  document.addEventListener("keydown", function(e){
    var ov = $(".modal-overlay.open");
    if (!ov) return;
    if (e.key === "Escape") { closeModal(ov); return; }
    if (e.key === "Tab") {
      var f = $$("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])", ov)
        .filter(function(x){ return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length-1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === $(".modal", ov))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* --- application form (event delegation, survives language switch) --- */
  function say(text, isErr){ var m = $("#formMsg"); m.textContent = text; m.className = "form-msg" + (isErr ? " err" : ""); }
  function waLink(d){
    var tx = fill(t("wa_text"), {name: d.name, age: d.age, interest: d.interest, pkg: d.package, contact: d.contact});
    return "https://wa.me/" + CONFIG.WA_NUMBER + "?text=" + encodeURIComponent(tx);
  }
  document.addEventListener("submit", function(e){
    var form = e.target;
    if (!form || form.id !== "applyForm") return;
    e.preventDefault();
    if (form.elements.website.value) return;               /* honeypot (spam) */
    var d = {
      name: form.elements.name.value.trim(),
      age: form.elements.age.value.trim(),
      interest: form.elements.interest.value,
      package: form.elements["package"].value,
      contact: form.elements.contact.value.trim(),
      lang: L(),
      page: location.href
    };
    if (CONFIG.FORM_ENDPOINT) {
      var btn = $(".submit", form); btn.disabled = true;
      fetch(CONFIG.FORM_ENDPOINT, {
        method: "POST",
        headers: {"Content-Type": "application/json", "Accept": "application/json"},
        body: JSON.stringify(d)
      }).then(function(r){
        if (!r.ok) throw new Error("bad status");
        form.reset(); say(t("ok"), false);
      }).catch(function(){
        say(t("err"), true);
      }).then(function(){ btn.disabled = false; });
    } else {
      say(t("wa"), false);
      window.open(waLink(d), "_blank", "noopener");
    }
  });


  /* =====================================================================
     PROJECTS (public list, read from Firebase Realtime Database through its REST API)
     ===================================================================== */
  var WA_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.29-.15-1.7-.84-1.97-.93-.26-.1-.46-.15-.65.15-.19.29-.75.93-.92 1.12-.17.19-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.9-2.15-.24-.57-.48-.5-.65-.5-.17-.01-.36-.01-.56-.01-.19 0-.51.07-.78.36-.26.29-1.02 1-1.02 2.43s1.05 2.82 1.19 3.01c.15.19 2.06 3.15 5 4.42.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.19-.55-.34z"/><path d="M12.02 2C6.5 2 2 6.48 2 12c0 1.85.5 3.65 1.44 5.23L2 22l4.9-1.28A9.96 9.96 0 0 0 12.02 22C17.55 22 22 17.52 22 12S17.55 2 12.02 2zm0 18.18c-1.63 0-3.23-.44-4.62-1.27l-.33-.2-3.16.83.84-3.08-.22-.32A8.17 8.17 0 0 1 3.82 12c0-4.53 3.68-8.2 8.2-8.2s8.19 3.67 8.19 8.2-3.67 8.18-8.19 8.18z"/></svg>';
  var COUNTRIES = [["Albania", "Albaniya"], ["Algeria", "Əlcəzair"], ["Armenia", "Ermənistan"], ["Austria", "Avstriya"], ["Azerbaijan", "Azərbaycan"], ["Belarus", "Belarus"], ["Belgium", "Belçika"], ["Bosnia and Herzegovina", "Bosniya və Herseqovina"], ["Bulgaria", "Bolqarıstan"], ["Croatia", "Xorvatiya"], ["Cyprus", "Kipr"], ["Czechia", "Çexiya"], ["Denmark", "Danimarka"], ["Egypt", "Misir"], ["Estonia", "Estoniya"], ["Finland", "Finlandiya"], ["France", "Fransa"], ["Georgia", "Gürcüstan"], ["Germany", "Almaniya"], ["Greece", "Yunanıstan"], ["Hungary", "Macarıstan"], ["Iceland", "İslandiya"], ["India", "Hindistan"], ["Ireland", "İrlandiya"], ["Israel", "İsrail"], ["Italy", "İtaliya"], ["Jordan", "İordaniya"], ["Kazakhstan", "Qazaxıstan"], ["Kosovo", "Kosovo"], ["Kyrgyzstan", "Qırğızıstan"], ["Latvia", "Latviya"], ["Lebanon", "Livan"], ["Liechtenstein", "Lixtenşteyn"], ["Lithuania", "Litva"], ["Luxembourg", "Lüksemburq"], ["Malta", "Malta"], ["Moldova", "Moldova"], ["Montenegro", "Monteneqro"], ["Morocco", "Mərakeş"], ["Netherlands", "Niderland"], ["Nigeria", "Nigeriya"], ["North Macedonia", "Şimali Makedoniya"], ["Norway", "Norveç"], ["Palestine", "Fələstin"], ["Poland", "Polşa"], ["Portugal", "Portuqaliya"], ["Romania", "Rumıniya"], ["Serbia", "Serbiya"], ["Slovakia", "Slovakiya"], ["Slovenia", "Sloveniya"], ["Spain", "İspaniya"], ["Sweden", "İsveç"], ["Switzerland", "İsveçrə"], ["Tajikistan", "Tacikistan"], ["Tunisia", "Tunis"], ["Turkey", "Türkiyə"], ["Ukraine", "Ukrayna"], ["United Kingdom", "Birləşmiş Krallıq"], ["United States", "ABŞ"], ["Uzbekistan", "Özbəkistan"], ["Online", "Onlayn"], ["Multiple countries", "Bir neçə ölkə"]];
  var cEN2AZ = {};
  COUNTRIES.forEach(function(c){ cEN2AZ[c[0]] = c[1]; });
  /* eyni ölkənin fərqli yazılışlarını ("Amerika"/"ABŞ", "Türkiye"/"Türkiyə") bir ada gətirir ki, süzgəc və xəritə düzgün saysın */
  var C_ALIAS = {"amerika": "United States", "abş": "United States", "amerika birləşmiş ştatları": "United States", "usa": "United States", "us": "United States", "united states of america": "United States",
    "türkiye": "Turkey", "turkiye": "Turkey", "czech republic": "Czechia", "uk": "United Kingdom", "the netherlands": "Netherlands", "holland": "Netherlands"};
  function normCountry(v){
    v = (v || "").trim();
    var low = v.toLowerCase();
    if (C_ALIAS.hasOwnProperty(low)) return C_ALIAS[low];
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i][0].toLowerCase() === low || COUNTRIES[i][1].toLowerCase() === low) return COUNTRIES[i][0];
    }
    return v;
  }
  function cName(v){ return (L() === "az" && cEN2AZ[v]) ? cEN2AZ[v] : v; }

  var state = { status: CONFIG.FIREBASE.databaseURL ? "loading" : "off", items: [], q: "", program: "", country: "", costs: "", expired: false, focus: "", scrolled: false, limit: 6, fav: false, view: "list", filters: false };
  var favSet = {};
  try { (JSON.parse(localStorage.getItem("gv-favs") || "[]") || []).forEach(function(id){ if (typeof id === "string") favSet[id] = 1; }); } catch(e){}
  function saveFavs(){ try { localStorage.setItem("gv-favs", JSON.stringify(Object.keys(favSet))); } catch(e){} }
  function favCount(){ return state.items.filter(function(p){ return favSet[p.id]; }).length; }
  function favTxt(k){
    var az = L() === "az";
    return {lbl: az ? "Sevimlilərim" : "My favorites", add: az ? "Sevimlilərə əlavə et" : "Add to favorites", del: az ? "Sevimlilərdən çıxar" : "Remove from favorites",
      none: az ? "Hələ sevimli layihə seçməmisiniz. Kartdakı ürək işarəsinə basın." : "No favorites yet. Tap the heart on a project card."}[k];
  }
  var PAGE = 6, STEP = 6;

  function el(tag, cls, text){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function safeUrl(u){ return /^https?:\/\//i.test(u || "") ? u : ""; }
  /* layihə şəkli: ya http(s) linki, ya da admin paneldə sıxılmış data:image */
  function safeImg(u){ return typeof u === "string" && (safeUrl(u) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)) ? u : ""; }
  function backdrop(src){
    var bg = el("img", "img-bg");
    bg.alt = ""; bg.setAttribute("aria-hidden", "true"); bg.loading = "lazy"; bg.referrerPolicy = "no-referrer"; bg.src = src;
    return bg;
  }
  /* bu ölkələrin layihələrində həmişə saytın öz ölkə şəkli göstərilir */
  var COUNTRY_IMG = {"germany": "images/countries/germany.png", "almaniya": "images/countries/germany.png",
    "bulgaria": "images/countries/bulgaria.png", "bolqarıstan": "images/countries/bulgaria.png"};
  function cover(p){
    var box = el("div", "prj-cover");
    var src = COUNTRY_IMG[String(p.country || "").trim().toLowerCase()] || p.image;
    function blank(){
      box.textContent = ""; box.classList.add("empty");
      box.appendChild(el("span", "prj-cover-prog", p.program === "ESC" ? "ESC" : p.program === "OTHER" ? "Erasmus+" : "SALTO Youth"));
      box.appendChild(el("span", "prj-cover-name", p.country ? cName(p.country) : "Erasmus+"));
    }
    if (!src) { blank(); return box; }
    var im = el("img");
    im.alt = p.title; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer";
    im.addEventListener("error", blank);
    im.src = src;
    box.appendChild(backdrop(src));
    box.appendChild(im);
    return box;
  }
  function parseDay(s){ var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function fmtDay(s){
    var d = parseDay(s); if (!d) return "";
    var M = L() === "az"
      ? ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avq", "sen", "okt", "noy", "dek"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return d.getDate() + " " + M[d.getMonth()] + " " + d.getFullYear();
  }
  function daysLeft(s){
    var d = parseDay(s); if (!d) return null;
    var n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((d - today) / 864e5);
  }
  function projectUrl(id){
    var base = location.protocol === "file:" ? "https://globalvolunteers.page.gd/" : location.origin + location.pathname;
    return base + "?p=" + encodeURIComponent(id);
  }
  function progName(p){ return p.program === "ESC" ? "ESC" : p.program === "OTHER" ? t("prog_other") : "SALTO Youth"; }
  /* Kartın və xəritə siyahısının əsas düyməsi. ESC → ESC paketləri. Digər → layihənin adı ilə hazır WhatsApp mesajı.
     SALTO Youth üçün müraciət dəstəyi yoxdur: iştirakçı rəsmi səhifədə özü müraciət edir. */
  function mainAction(p){
    var a = el("a", "prj-btn primary");
    if (p.program === "ESC") { a.href = "#paketler-esc"; a.textContent = t("pj_support"); a.classList.add("wa"); return a; }   /* "wa" sinfi: js/stats.js "Dəstək al" kliklərini sayır */
    a.target = "_blank"; a.rel = "noopener noreferrer";
    if (p.program === "OTHER") { a.href = waProject(p); a.classList.add("wa"); a.innerHTML = WA_SVG; a.appendChild(document.createTextNode(t("pj_support"))); return a; }
    if (!safeUrl(p.link)) return null;
    a.href = p.link; a.textContent = t("pj_apply");
    return a;
  }
  function waProject(p){
    var txt = fill(t("pj_wa_text"), {title: p.title, deadline: fmtDay(p.deadline) || "—", link: projectUrl(p.id)});
    return "https://wa.me/" + CONFIG.WA_NUMBER + "?text=" + encodeURIComponent(txt);
  }

  function str(v){ return typeof v === "string" ? v : ""; }
  function loadProjects(){
    var fb = CONFIG.FIREBASE;
    if (!fb.databaseURL) { state.status = "off"; return Promise.resolve(); }
    var url = fb.databaseURL.replace(/\/+$/, "") + "/projects.json";
    return fetch(url).then(function(r){
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function(j){
      var items = [];
      if (j && typeof j === "object") {
        Object.keys(j).forEach(function(id){
          var f = j[id];
          if (!f || typeof f !== "object") return;
          items.push({
            id: id, title: str(f.title), program: str(f.program), country: normCountry(str(f.country)),
            deadline: str(f.deadline), start: str(f.startDate), end: str(f.endDate),
            link: str(f.link), costs: str(f.costs), about: str(f.about), image: safeImg(f.image),
            sendingOrg: str(f.program) === "ESC" ? false : f.sendingOrg !== false, appFee: f.appFee === true, appFeeAmount: str(f.appFeeAmount)
          });
        });
      }
      state.items = items; state.status = "ok";
    }).catch(function(){ state.status = "err"; });
  }

  function visibleItems(){
    var q = state.q.trim().toLowerCase();
    return state.items.filter(function(p){
      if (p.id === state.focus) return true;
      if (state.fav && !favSet[p.id]) return false;
      var dl = daysLeft(p.deadline);
      if (dl !== null && dl < 0 && !state.expired) return false;
      if (state.program && p.program !== state.program) return false;
      if (state.country && p.country !== state.country) return false;
      if (state.costs && p.costs !== state.costs) return false;
      if (q && (p.title + " " + p.country + " " + cName(p.country) + " " + p.about).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function(a, b){
      var da = daysLeft(a.deadline), db = daysLeft(b.deadline);
      var ea = da !== null && da < 0, eb = db !== null && db < 0;
      if (ea !== eb) return ea ? 1 : -1;
      if (da === null) return 1;
      if (db === null) return -1;
      return ea ? db - da : da - db;
    });
  }

  function metaRow(label, value, chip){
    var li = el("li"), s = el("span", null, label), b = el("b", null, value);
    if (chip) b.appendChild(el("span", "chip", chip));
    li.appendChild(s); li.appendChild(b);
    return li;
  }
  function card(p){
    var dl = daysLeft(p.deadline), exp = dl !== null && dl < 0;
    var c = el("article", "prj" + (exp ? " expired" : "") + (p.id === state.focus ? " hl" : ""));
    c.id = "p-" + p.id;
    c.appendChild(cover(p));
    var badges = el("div", "prj-badges");
    badges.appendChild(el("span", "badge prog", progName(p)));
    if (exp) badges.appendChild(el("span", "badge", t("pj_expired")));
    c.appendChild(badges);
    var hb = el("button", "fav-btn" + (favSet[p.id] ? " on" : ""), favSet[p.id] ? "♥" : "♡");
    hb.type = "button"; hb.setAttribute("data-fav", p.id); hb.setAttribute("aria-pressed", favSet[p.id] ? "true" : "false");
    hb.setAttribute("aria-label", favSet[p.id] ? favTxt("del") : favTxt("add")); hb.title = favSet[p.id] ? favTxt("del") : favTxt("add");
    c.appendChild(hb);
    c.appendChild(el("h3", "prj-title", p.title));

    var meta = el("ul", "prj-meta");
    if (p.country) meta.appendChild(metaRow(t("pj_country"), cName(p.country)));
    if (p.deadline) {
      var chip = "";
      if (dl !== null && dl >= 0) chip = dl === 0 ? t("pj_today") : fill(t("pj_left"), {n: dl});
      meta.appendChild(metaRow(t("pj_deadline"), fmtDay(p.deadline), chip));
    }
    if (p.start || p.end) meta.appendChild(metaRow(t("pj_dates"), [fmtDay(p.start), fmtDay(p.end)].filter(Boolean).join(" – ")));
    if (p.costs === "full" || p.costs === "partial" || p.costs === "none") {
      var cr = metaRow(t("pj_costs"), t("cost_" + p.costs)); $("b", cr).className = "cost-" + p.costs; meta.appendChild(cr);
    }
    if (p.appFee) meta.appendChild(metaRow(t("pj_fee"), p.appFeeAmount || "✓"));
    c.appendChild(meta);

    var act = el("div", "prj-actions"), main = mainAction(p);
    if (main) act.appendChild(main);
    c.appendChild(act);

    var d = el("details", "more"), b = el("div", "more-b");
    d.appendChild(el("summary", null, t("pj_so_more")));
    d.open = p.id === state.focus;
    if (p.about) b.appendChild(el("p", "prj-about", p.about));
    if (p.sendingOrg) {
      var note = el("p", "prj-note", t(p.program === "OTHER" ? "pj_so_other" : "pj_so_salto") + " ");
      var nb = el("button", "linklike", t("pj_so_more"));
      nb.type = "button"; nb.setAttribute("data-open", "sendingOrgModal");
      note.appendChild(nb);
      b.appendChild(note);
    }
    var ex = el("div", "prj-extra"), u = safeUrl(p.link);
    if (u && (p.program === "ESC" || p.program === "OTHER")) {
      var a = el("a", "prj-btn", t("pj_official"));
      a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer";
      ex.appendChild(a);
    }
    if (p.deadline && !exp) {
      var cal = el("button", "prj-btn cal", L() === "az" ? "Təqvimə əlavə et" : "Add to calendar");
      cal.type = "button"; cal.setAttribute("data-cal", p.id);
      cal.title = L() === "az" ? "Son tarix və xatırlatmalar təqvimə əlavə olunur" : "Adds the deadline and reminders to your calendar";
      ex.appendChild(cal);
    }
    var cp = el("button", "prj-btn", t("pj_copy"));
    cp.type = "button"; cp.setAttribute("data-copy", p.id);
    ex.appendChild(cp);
    b.appendChild(ex); d.appendChild(b); c.appendChild(d);
    return c;
  }

  function renderList(){
    var list = $("#prjList"), count = $("#prjCount");
    if (!list) return;
    list.textContent = "";
    if (state.status === "loading") { count.textContent = t("pj_loading"); return; }
    if (state.status === "err") { count.textContent = t("pj_err"); return; }
    var items = visibleItems();
    count.textContent = items.length ? fill(t("pj_found"), {n: items.length}) : (state.fav && !favCount() ? favTxt("none") : (state.items.length ? t("pj_none_f") : t("pj_none")));
    var lim = state.limit;
    if (state.focus) { for (var i = 0; i < items.length; i++) if (items[i].id === state.focus) { lim = Math.max(lim, i + 1); break; } }
    items.slice(0, lim).forEach(function(p){ list.appendChild(card(p)); });
    var mb = $("#prjMore");
    if (mb) {
      var left = items.length - lim;
      mb.hidden = left <= 0;
      if (left > 0) mb.textContent = fill(t("pj_more_btn"), {n: left});
    }
  }
  function syncControls(){
    if (!$("#prjList")) return;
    var q = $("#prjQ"); if (q) q.value = state.q;
    $$(".seg [data-prog]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-prog") === state.program ? "true" : "false"); });
    $$(".prog-note").forEach(function(n){ n.hidden = n.getAttribute("data-note") !== state.program; });
    $$(".seg [data-view]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-view") === state.view ? "true" : "false"); });
    $("#viewList").hidden = state.view !== "list"; $("#viewMap").hidden = state.view !== "map";
    var fn = [state.country, state.costs, state.expired, state.fav].filter(Boolean).length, fb = $("#prjFilterBtn"), fc = $("#prjFilterN");
    $("#prjFilters").hidden = !state.filters; fb.setAttribute("aria-expanded", state.filters ? "true" : "false");
    fc.hidden = !fn; fc.textContent = fn;
    var co = $("#prjCosts"); if (co) co.value = state.costs;
    var ex = $("#prjExpired"); if (ex) ex.checked = state.expired;
    var ff = $("#prjFavLbl");
    if (!ff) {
      var bar = $(".prj-filters");
      if (bar) {
        ff = el("label", "chk fav-chk"); ff.id = "prjFavLbl";
        var cb = el("input"); cb.type = "checkbox"; cb.id = "prjFav"; ff.appendChild(cb); ff.appendChild(el("span")); bar.appendChild(ff);
      }
    }
    if (ff) { $("#prjFav").checked = state.fav; $("span", ff).textContent = "♥ " + favTxt("lbl") + " (" + favCount() + ")"; }
    var cs = $("#prjCountry");
    if (cs) {
      while (cs.options.length > 1) cs.remove(1);
      var seen = {};
      state.items.forEach(function(p){ if (p.country) seen[p.country] = 1; });
      Object.keys(seen).sort(function(a, b){ return cName(a).localeCompare(cName(b)); }).forEach(function(c){
        var o = document.createElement("option"); o.value = c; o.textContent = cName(c); cs.appendChild(o);
      });
      cs.value = state.country;
    }
  }
  function icsEsc(x){ return String(x || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n"); }
  function icsFold(line){
    var out = [], i = 0;
    while (line.length - i > 72) { out.push(line.substr(i, 72)); i += 72; }
    out.push(line.substr(i));
    return out.join("\r\n ");
  }
  function ymd(d){ return d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2); }
  function buildICS(p){
    var d = parseDay(p.deadline); if (!d) return "";
    var d2 = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), az = L() === "az";
    var now = new Date(), stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    var desc = (az ? "Son müraciət tarixi: " : "Application deadline: ") + fmtDay(p.deadline) + "\n" +
      (p.country ? (az ? "Ölkə: " : "Country: ") + cName(p.country) + "\n" : "") +
      (safeUrl(p.link) ? (az ? "Rəsmi link: " : "Official link: ") + p.link + "\n" : "") +
      (az ? "Saytda: " : "On our site: ") + projectUrl(p.id);
    function alarm(trig, txt){ return ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc(txt), "TRIGGER:" + trig, "END:VALARM"]; }
    var L2 = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Global Volunteers Azerbaijan//AZ", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT", "UID:" + p.id + "@globalvolunteers.page.gd", "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + ymd(d), "DTEND;VALUE=DATE:" + ymd(d2),
      "SUMMARY:" + icsEsc((az ? "Son müraciət: " : "Deadline: ") + p.title),
      "DESCRIPTION:" + icsEsc(desc)
    ];
    if (safeUrl(p.link)) L2.push("URL:" + p.link);
    L2 = L2.concat(
      alarm("-P2DT15H", az ? "3 gün qalıb: " + p.title : "3 days left: " + p.title),
      alarm("-PT15H", az ? "Sabah son gündür: " + p.title : "Deadline tomorrow: " + p.title),
      alarm("PT9H", az ? "Bu gün son gündür: " + p.title : "Deadline today: " + p.title),
      ["END:VEVENT", "END:VCALENDAR"]
    );
    return L2.map(icsFold).join("\r\n") + "\r\n";
  }
  function downloadICS(p){
    var txt = buildICS(p); if (!txt) return;
    var blob = new Blob([txt], {type: "text/calendar;charset=utf-8"});
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (p.title || "deadline").replace(/[^\w\-]+/g, "_").slice(0, 40) + ".ics";
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function renderProjects(){ syncControls(); renderList(); applyMemberGate(); document.dispatchEvent(new CustomEvent("gv:render")); }
  window.GV = {
    dbUrl: CONFIG.FIREBASE.databaseURL || "",
    items: function(){ return state.items; },
    status: function(){ return state.status; },
    lang: function(){ return L(); },
    cName: cName, mainAction: mainAction, progName: progName, program: function(){ return state.program; }, waNumber: CONFIG.WA_NUMBER, daysLeft: daysLeft, fmtDay: fmtDay, safeUrl: safeUrl, projectUrl: projectUrl, toast: toast, copyText: copyText,
    downloadICS: downloadICS,
    openModal: openModal, closeModals: closeModals,
    filterCountry: function(c){
      state.country = c || ""; state.focus = ""; state.limit = PAGE; state.view = "list"; state.filters = true; renderProjects();
      window.scrollTo({top: 0, behavior: "instant"});
    },
    showProject: function(id){
      GV_ROUTER.go("layiheler");
      state.focus = id; state.scrolled = false; state.country = ""; state.q = ""; state.program = ""; state.costs = ""; state.view = "list"; state.fav = false;
      renderProjects(); scrollFocus();
    }
  };
  function scrollFocus(){
    if (!state.focus || state.scrolled) return;
    var n = document.getElementById("p-" + state.focus);
    if (n && n.offsetParent !== null) { state.scrolled = true; GV_ROUTER.reveal(n); }
  }

  var toastT;
  function toast(msg){
    var n = $("#toast");
    if (!n) { n = el("div", "toast"); n.id = "toast"; n.setAttribute("role", "status"); document.body.appendChild(n); }
    n.textContent = msg; n.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function(){ n.classList.remove("show"); }, 2200);
  }
  function copyText(txt){
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    return new Promise(function(res, rej){
      var ta = document.createElement("textarea");
      ta.value = txt; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta);
      ok ? res() : rej(new Error("copy failed"));
    });
  }

  document.addEventListener("input", function(e){
    if (e.target.id === "prjQ") { state.q = e.target.value; state.focus = ""; state.limit = PAGE; renderList(); }
  });
  document.addEventListener("change", function(e){
    var id = e.target.id;
    if (id === "prjCountry") state.country = e.target.value;
    else if (id === "prjCosts") state.costs = e.target.value;
    else if (id === "prjExpired") state.expired = e.target.checked;
    else if (id === "prjFav") state.fav = e.target.checked;
    else return;
    state.focus = ""; state.limit = PAGE; syncControls(); renderList();
  });
  /* bölmə açılanda: #layiheler-esc, #layiheler-salto və s. proqramı seçir; sadə #layiheler əvvəlki seçimi saxlayır */
  function applyRoute(r){
    if (!r || r.screen !== "layiheler") return false;
    if (r.opts.program !== undefined) { state.program = r.opts.program; state.q = ""; state.country = ""; state.costs = ""; state.fav = false; state.focus = ""; state.limit = PAGE; }
    if (r.opts.view) state.view = r.opts.view;
    return true;
  }
  document.addEventListener("gv:screen", function(e){ if (applyRoute(e.detail)) renderProjects(); });
  document.addEventListener("click", function(e){
    if (e.target.closest("#prjMore")) { state.limit += STEP; renderList(); return; }
    var pb = e.target.closest(".seg [data-prog]");
    if (pb) {
      state.program = pb.getAttribute("data-prog"); state.focus = ""; state.limit = PAGE;
      GV_ROUTER.replace({ESC: "layiheler-esc", SALTO: "layiheler-salto", OTHER: "layiheler-diger"}[state.program] || "layiheler");
      renderProjects(); return;
    }
    var vb = e.target.closest(".seg [data-view]");
    if (vb) { state.view = vb.getAttribute("data-view"); renderProjects(); return; }
    if (e.target.closest("#prjFilterBtn")) { state.filters = !state.filters; syncControls(); return; }
    var fv = e.target.closest("[data-fav]");
    if (fv) {
      var fid = fv.getAttribute("data-fav"), on = !favSet[fid];
      if (on) { favSet[fid] = 1; if (window.GV && GV.track) GV.track("fav", fid); } else delete favSet[fid];
      saveFavs();
      if (state.fav) { renderList(); }
      else {
        $$('[data-fav="' + fid + '"]').forEach(function(b){
          b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡"; b.setAttribute("aria-pressed", on ? "true" : "false");
          b.setAttribute("aria-label", on ? favTxt("del") : favTxt("add")); b.title = on ? favTxt("del") : favTxt("add");
        });
      }
      var fl = $("#prjFavLbl"); if (fl) $("span", fl).textContent = "♥ " + favTxt("lbl") + " (" + favCount() + ")";
      return;
    }
    var cl = e.target.closest("[data-cal]");
    if (cl) {
      var pr = state.items.filter(function(x){ return x.id === cl.getAttribute("data-cal"); })[0];
      if (pr) { downloadICS(pr); toast(L() === "az" ? "Təqvim faylı yükləndi — açıb əlavə edin" : "Calendar file downloaded — open it to add"); }
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) {
      copyText(projectUrl(cp.getAttribute("data-copy")))
        .then(function(){ toast(t("pj_copied")); })
        .catch(function(){ toast(t("pj_copy_fail")); });
      return;
    }
    var tg = e.target.closest("[data-toggle-form]");
    if (tg) {
      var w = $("#applyWrap"), opening = w.hidden;
      w.hidden = !opening;
      tg.setAttribute("aria-expanded", opening ? "true" : "false");
      tg.textContent = opening ? t("ap_hide") : t("ap_show");
      if (opening) { var f = $("#f-name"); if (f) f.focus({preventScroll: true}); }
    }
  });

  /* =====================================================================
     ADMIN PANEL  (open  https://your-site/?admin )
     Only the Google account that is allowed by the database rules can save.
     ===================================================================== */
  function initAdmin(){
    var fb = CONFIG.FIREBASE;
    app.hidden = true; app.style.display = "none";
    document.title = "Admin — Global Volunteers";
    var rb = document.createElement("meta"); rb.name = "robots"; rb.content = "noindex,nofollow"; document.head.appendChild(rb);
    try { localStorage.setItem("gv-notrack", "1"); } catch(e){}
    var root = el("div", "admin"); root.id = "adminRoot"; document.body.appendChild(root);

    function msg(text, isErr){ var m = $("#admMsg"); if (m) { m.textContent = text || ""; m.className = "adm-msg" + (isErr ? " err" : ""); } }
    function loginView(text, isErr, showBtn){
      root.innerHTML = '<div class="adm-card adm-login"><h1>Admin panel</h1><p id="admIntro"></p>' +
        (showBtn ? '<button type="button" class="btn-primary" id="admSignIn">Google ilə daxil ol</button>' : '') +
        '<p class="adm-msg" id="admMsg" role="alert"></p></div>';
      $("#admIntro").textContent = showBtn ? "Yalnız admin hesabı ilə daxil olmaq mümkündür." : "";
      msg(text, isErr);
    }
    if (!fb.databaseURL || !fb.apiKey || !fb.authDomain || !fb.appId) {
      loginView("Firebase hələ quraşdırılmayıb. index.html faylında CONFIG → FIREBASE hissəsini doldurun.", true, false);
      return;
    }
    loginView("Yüklənir…", false, false);
    var V = "10.14.1", B = "https://www.gstatic.com/firebasejs/" + V + "/";
    Promise.all([import(B + "firebase-app.js"), import(B + "firebase-auth.js"), import(B + "firebase-database.js")])
      .then(function(m){ start(m[0], m[1], m[2]); })
      .catch(function(){ loginView("Firebase yüklənmədi. İnternet bağlantısını yoxlayın.", true, false); });

    function start(appM, authM, fs){
      var fapp = appM.initializeApp({apiKey: fb.apiKey, authDomain: fb.authDomain, databaseURL: fb.databaseURL, projectId: fb.projectId || undefined, appId: fb.appId});
      var auth = authM.getAuth(fapp), db = fs.getDatabase(fapp);
      authM.onAuthStateChanged(auth, function(u){ if (u) dash(u); else login(); });

      function login(){
        loginView("", false, true);
        $("#admSignIn").addEventListener("click", function(){
          msg("");
          authM.signInWithPopup(auth, new authM.GoogleAuthProvider()).catch(function(err){
            var c = err && err.code;
            if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request") return;
            if (c === "auth/unauthorized-domain") msg("Bu domen Firebase-də icazəli deyil (Authentication → Settings → Authorized domains).", true);
            else if (c === "auth/popup-blocked") msg("Brauzer popup pəncərəsini blokladı. İcazə verib yenidən cəhd edin.", true);
            else msg("Daxil olmaq alınmadı (" + (c || "xəta") + ").", true);
          });
        });
      }


      function dash(user){
        var opts = COUNTRIES.map(function(c){ return '<option value="' + c[0] + '" label="' + c[1] + '"></option>'; }).join("");
        root.innerHTML =
          '<header class="adm-top"><h1>Layihələr — Admin</h1><div><span class="who" id="admWho"></span>' +
          '<a class="adm-btn" href="./" style="margin-right:8px;">Sayta bax</a><button type="button" class="adm-btn" id="admOut">Çıxış</button></div></header>' +
          '<form id="admForm" class="adm-card" autocomplete="off"><h2 id="admFormTitle">Yeni layihə</h2><div class="adm-grid">' +
          '<div class="field full"><label for="a-title">Başlıq *</label><input id="a-title" type="text" required maxlength="200"></div>' +
          '<div class="field"><label for="a-program">Proqram *</label><select id="a-program" required><option value="">Seçin…</option><option value="SALTO">SALTO Youth</option><option value="ESC">ESC</option><option value="OTHER">Digər</option></select></div>' +
          '<div class="field"><label for="a-country">Ölkə *</label><input id="a-country" type="text" list="a-countries" required maxlength="80" placeholder="məs. Germany və ya Almaniya"><datalist id="a-countries">' + opts + '</datalist></div>' +
          '<div class="field"><label for="a-deadline">Deadline *</label><input id="a-deadline" type="date" required></div>' +
          '<div class="field"><label for="a-costs">Xərclər *</label><select id="a-costs" required><option value="">Seçin…</option><option value="full">Tam qarşılanır</option><option value="partial">Qismən qarşılanır</option><option value="none">Qarşılanmır</option></select></div>' +
          '<div class="field"><label for="a-start">Başlama tarixi *</label><input id="a-start" type="date" required></div>' +
          '<div class="field"><label for="a-end">Bitmə tarixi *</label><input id="a-end" type="date" required></div>' +
          '<div class="field full"><label for="a-link">Rəsmi link *</label><input id="a-link" type="url" required maxlength="500" placeholder="https://www.salto-youth.net/..."></div>' +
          '<div class="field full"><label for="a-about">Haqqında</label><textarea id="a-about" maxlength="3000"></textarea></div>' +
          '<div class="field full"><label for="a-imgfile">Şəkil</label><div class="adm-img">' +
          '<div class="adm-img-prev" id="a-imgprev" role="button" tabindex="0" aria-label="Şəkil seç">Şəkil yoxdur</div>' +
          '<input id="a-imgfile" type="file" accept="image/*" hidden><div class="adm-img-ctl"><div class="adm-actions">' +
          '<button type="button" class="adm-btn" id="a-imgpick">📁 Şəkil seç</button>' +
          '<button type="button" class="adm-btn" id="a-imgpaste">📋 Yapışdır</button>' +
          '<button type="button" class="adm-btn" id="a-imgcrop" hidden>✂️ Kəs</button>' +
          '<button type="button" class="adm-btn danger" id="a-imgdel" hidden>Şəkli sil</button></div>' +
          '<input id="a-imgurl" type="url" maxlength="500" placeholder="və ya şəkil linki: https://..." aria-label="Şəkil linki">' +
          '<small>Kompüterdə: şəkli kopyalayıb Ctrl+V basın və ya çərçivəyə sürükləyin. Telefonda: çərçivəyə toxunub qalereyadan seçin və ya «Yapışdır» basın. Şəkil avtomatik kiçildilir.</small></div></div>' +
          '<div class="crop" id="a-crop" hidden><p>Çərçivənin kənarlarından və ya künclərindən tutub çəkin. Ortasından tutub yerini dəyişin.</p>' +
          '<div class="crop-stage" id="a-cropstage"><img id="a-cropimg" alt="Kəsiləcək şəkil" draggable="false"><div class="crop-shade"><div id="a-cropshade"></div></div><div class="crop-box" id="a-cropbox">' +
          ["n", "s", "w", "e", "nw", "ne", "sw", "se"].map(function(h){ return '<i data-h="' + h + '"></i>'; }).join("") + '</div></div>' +
          '<div class="adm-actions"><button type="button" class="adm-btn" id="a-cropok">✓ Hazır</button><button type="button" class="adm-btn" id="a-cropall">Bütöv şəkil</button></div></div></div>' +
          '<div class="field full"><label>Kartda göstərilənlər</label><div class="adm-toggles">' +
          '<button type="button" class="adm-toggle" id="a-so" aria-pressed="true">Sending Organization tələb olunur</button>' +
          '<button type="button" class="adm-toggle" id="a-fee" aria-pressed="false">Application fee var</button>' +
          '<input id="a-feeamt" type="text" maxlength="40" placeholder="Məbləğ (məs. 20 €)" aria-label="Application fee məbləği"></div></div></div>' +
          '<p class="adm-note">ℹ️ «Sending Organization» düyməsi aktiv olanda kartda «Layihələrə müraciət etmək üçün Sending Organization tələb olunur.» yazılır, aktiv deyilsə yazılmır. SALTO Youth seçəndə o həmişə aktivdir, ESC seçəndə isə həmişə söndürülür (ESC müraciətində tələb olunmur). Application fee ikisində də olmur. «Digər» seçəndə hər ikisini özünüz seçirsiniz.</p>' +
          '<div class="adm-actions"><button type="submit" class="btn-primary" id="admSave" style="border:none;cursor:pointer;font-family:Inter,sans-serif;">Əlavə et</button>' +
          '<button type="button" class="adm-btn" id="admCancel" hidden>Ləğv et</button></div><p class="adm-msg" id="admMsg" role="status"></p></form>' +
          '<details class="adm-card" id="admBulk"><summary style="cursor:pointer;font-weight:600;font-size:1.1rem;">Toplu əlavə et (JSON)</summary>' +
          '<p class="adm-note" style="margin:12px 0;">Hazır JSON blokunu bura yapışdırın → «Yoxla» → «Hamısını əlavə et». Eyni linkli layihələr təkrar əlavə olunmur.</p>' +
          '<textarea id="a-bulk" style="width:100%;min-height:200px;font-family:monospace;font-size:0.85rem;" spellcheck="false" placeholder=\'[{"title":"...","program":"SALTO","country":"Lithuania","deadline":"2026-10-11","startDate":"2026-11-28","endDate":"2026-12-06","link":"https://...","costs":"none","about":"..."}]\'></textarea>' +
          '<div class="adm-actions" style="margin-top:12px;"><button type="button" class="adm-btn" id="admBulkCheck">Yoxla</button>' +
          '<button type="button" class="btn-primary" id="admBulkGo" disabled style="border:none;cursor:pointer;font-family:Inter,sans-serif;">Hamısını əlavə et</button></div>' +
          '<p class="adm-msg" id="admBulkMsg" role="status"></p></details>' +
          '<details class="adm-card" id="admPdf"><summary style="cursor:pointer;font-weight:600;font-size:1.1rem;">Üzv PDF-i (xoş gəldin)</summary><div id="admPdfBox" style="margin-top:14px;"></div></details>' +
          '<details class="adm-card" id="admReplies"><summary style="cursor:pointer;font-weight:600;font-size:1.1rem;">Cavab şablonları (WhatsApp)</summary><div id="admRepliesBox" style="margin-top:14px;"></div></details>' +
          '<details class="adm-card" id="admCrm"><summary style="cursor:pointer;font-weight:600;font-size:1.1rem;">CRM (members and individual support)</summary><div id="admCrmBox" style="margin-top:14px;"></div></details>' +
          '<details class="adm-card" id="admStatsBox"><summary style="cursor:pointer;font-weight:600;font-size:1.1rem;">Statistika</summary><div style="margin-top:14px;"><button type="button" class="adm-btn" id="admStatsReload">Yenilə</button></div><div id="admStats" style="margin-top:14px;">Açanda yüklənəcək…</div></details>' +
          '<section class="adm-card"><h2>Əlavə olunmuş layihələr (<span id="admCount">0</span>)</h2>' +
          '<div class="adm-actions" style="margin-bottom:8px;"><button type="button" class="adm-btn danger" id="admDelExp" disabled>Bitmiş layihələri sil</button></div>' +
          '<p class="adm-msg" id="admDelMsg" role="status" style="margin:0 0 8px;"></p><div id="admList"></div></section>';
        $("#admWho").textContent = user.email || "";
        $("#admPdf").addEventListener("toggle", function(){ if (this.open && window.GV_initMemberPdf) window.GV_initMemberPdf($("#admPdfBox")); });
        $("#admOut").addEventListener("click", function(){ authM.signOut(auth); });
        $("#admReplies").addEventListener("toggle", function(){
          if (!this.open) return;
          if (window.GV_initReplies) window.GV_initReplies($("#admRepliesBox"), {fs: fs, db: db, denied: function(err){ denied(err); }});
          else $("#admRepliesBox").textContent = "js/replies.js yüklənməyib.";
        });

        var crmTitle = "CRM (members and individual support)", crmOpened = false;
        if (!window.GV_initCrm) $("#admCrmBox").textContent = "js/crm.js yüklənməyib.";
        else window.GV_initCrm($("#admCrmBox"), {fs: fs, db: db, denied: function(err){ denied(err); }, onDue: function(n){
          $("#admCrm > summary").textContent = crmTitle + (n ? " · " + n + (n === 1 ? " reminder" : " reminders") : "");
          if (n && !crmOpened) { crmOpened = true; $("#admCrm").open = true; }
        }});

        var editing = null, rows = [];
        var ids = ["title", "program", "country", "deadline", "costs", "start", "end", "link", "about"];
        function f(n){ return $("#a-" + n); }
        function progLabel(v){ return v === "ESC" ? "ESC" : v === "OTHER" ? "Digər" : "SALTO Youth"; }
        function tog(id, on){
          var b = $("#" + id);
          if (on === undefined) return b.getAttribute("aria-pressed") === "true";
          b.setAttribute("aria-pressed", on ? "true" : "false");
        }
        function syncProg(){
          var other = f("program").value === "OTHER", so = $("#a-so"), fee = $("#a-fee"), amt = $("#a-feeamt");
          if (!other) { tog("a-so", f("program").value !== "ESC"); tog("a-fee", false); }
          so.disabled = !other; fee.disabled = !other;
          var feeOn = other && tog("a-fee");
          amt.hidden = !feeOn; amt.disabled = !feeOn;
          if (!feeOn) amt.value = "";
        }
        ["a-so", "a-fee"].forEach(function(id){
          $("#" + id).addEventListener("click", function(){ if (this.disabled) return; tog(id, !tog(id)); syncProg(); });
        });
        f("program").addEventListener("change", syncProg);
        syncProg();
        /* ---- layihə şəkli ---- */
        var image = "", imgBusy = false, imgSeq = 0;
        function setImage(v){
          image = safeImg(v);
          var box = $("#a-imgprev"); box.textContent = "";
          if (image) { box.appendChild(backdrop(image)); var im = el("img"); im.alt = ""; im.referrerPolicy = "no-referrer"; im.addEventListener("error", function(){ box.textContent = "Şəkil açılmadı"; }); im.src = image; box.appendChild(im); }
          else box.textContent = "Şəkil əlavə etmək üçün toxunun, sürükləyin və ya Ctrl+V basın";
          $("#a-imgdel").hidden = !image;
          $("#a-imgcrop").hidden = !/^data:/.test(image);   /* başqa saytdakı linki brauzer kəsməyə icazə vermir */
        }
        function clearImage(){ imgSeq++; imgBusy = false; dropSource(); $("#a-imgfile").value = ""; $("#a-imgurl").value = ""; setImage(""); }
        /* seçilən hissəni (0..1 nisbətləri) kəsir və bazada az yer tutsun deyə ~60 KB-a qədər sıxır */
        var source = null, FULL = {l: 0, t: 0, r: 1, b: 1}, crop = FULL;
        function render(im, c){
          var W = im.naturalWidth, H = im.naturalHeight, sx = c.l * W, sy = c.t * H, sw = (c.r - c.l) * W, sh = (c.b - c.t) * H;
          var sizes = [800, 720, 640, 520, 420], qs = [0.82, 0.72, 0.62, 0.52], out = "";
          for (var i = 0; i < sizes.length; i++) {
            var k = Math.min(1, sizes[i] / Math.max(sw, sh)), w = Math.max(1, Math.round(sw * k)), h = Math.max(1, Math.round(sh * k));
            var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
            var g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
            g.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
            for (var j = 0; j < qs.length; j++) { out = cv.toDataURL("image/jpeg", qs[j]); if (out.length <= 80000) return out; }
          }
          return out;
        }
        function loadImage(src){
          return new Promise(function(ok, fail){
            var im = new Image();
            im.onload = function(){ if (im.naturalWidth && im.naturalHeight) ok(im); else fail(); };
            im.onerror = fail; im.src = src;
          });
        }
        function closeCrop(){ $("#a-crop").hidden = true; }
        function dropSource(){
          closeCrop();
          if (source && /^blob:/.test(source.src)) URL.revokeObjectURL(source.src);
          source = null; crop = FULL;
        }
        function drawCrop(){
          ["#a-cropbox", "#a-cropshade"].forEach(function(id){
            var s = $(id).style;
            s.left = crop.l * 100 + "%"; s.top = crop.t * 100 + "%"; s.width = (crop.r - crop.l) * 100 + "%"; s.height = (crop.b - crop.t) * 100 + "%";
          });
        }
        function openCrop(){ $("#a-cropimg").src = source.src; $("#a-crop").hidden = false; drawCrop(); }
        $("#a-imgcrop").addEventListener("click", function(){
          if (!$("#a-crop").hidden) { closeCrop(); return; }
          if (source) { openCrop(); return; }
          var seq = imgSeq;
          loadImage(image).then(function(im){ if (seq !== imgSeq) return; source = im; crop = FULL; openCrop(); }, function(){ msg("Şəkli açmaq olmadı.", true); });
        });
        $("#a-cropok").addEventListener("click", function(){ closeCrop(); msg("Şəkil hazırdır. Layihəni yadda saxlayın."); });
        $("#a-cropall").addEventListener("click", function(){ crop = FULL; drawCrop(); setImage(render(source, crop)); });
        var drag = null, cbox = $("#a-cropbox");
        cbox.addEventListener("pointerdown", function(e){
          if (e.button > 0) return;
          e.preventDefault();
          var r = $("#a-cropstage").getBoundingClientRect();
          drag = {id: e.pointerId, h: e.target.getAttribute("data-h") || "move", x: e.clientX, y: e.clientY, w: r.width, ht: r.height, c: crop};
          try { cbox.setPointerCapture(e.pointerId); } catch(err){}
        });
        cbox.addEventListener("pointermove", function(e){
          if (!drag || e.pointerId !== drag.id) return;
          var dx = (e.clientX - drag.x) / drag.w, dy = (e.clientY - drag.y) / drag.ht, c = drag.c, MIN = 0.1;
          function cl(v, a, b){ return Math.min(b, Math.max(a, v)); }
          var n = {l: c.l, t: c.t, r: c.r, b: c.b};
          if (drag.h === "move") {
            dx = cl(dx, -c.l, 1 - c.r); dy = cl(dy, -c.t, 1 - c.b);
            n = {l: c.l + dx, t: c.t + dy, r: c.r + dx, b: c.b + dy};
          } else {
            if (drag.h.indexOf("w") >= 0) n.l = cl(c.l + dx, 0, c.r - MIN);
            if (drag.h.indexOf("e") >= 0) n.r = cl(c.r + dx, c.l + MIN, 1);
            if (drag.h.indexOf("n") >= 0) n.t = cl(c.t + dy, 0, c.b - MIN);
            if (drag.h.indexOf("s") >= 0) n.b = cl(c.b + dy, c.t + MIN, 1);
          }
          crop = n; drawCrop();
        });
        function endDrag(e){ if (!drag || e.pointerId !== drag.id) return; drag = null; if (source) setImage(render(source, crop)); }
        cbox.addEventListener("pointerup", endDrag);
        cbox.addEventListener("pointercancel", endDrag);
        function useFile(file){
          if (!file) return;
          var seq = ++imgSeq; imgBusy = true; msg("Şəkil hazırlanır…");
          var url = URL.createObjectURL(file);
          loadImage(url).then(function(im){
            if (seq !== imgSeq) { URL.revokeObjectURL(url); return; }
            dropSource(); source = im;
            imgBusy = false; $("#a-imgurl").value = ""; setImage(render(source, crop)); openCrop();
            msg("Lazımdırsa şəkli kəsin, sonra layihəni yadda saxlayın.");
          }).catch(function(){
            URL.revokeObjectURL(url);
            if (seq !== imgSeq) return;
            imgBusy = false; msg("Bu faylı şəkil kimi oxumaq olmadı (JPG və ya PNG seçin).", true);
          });
        }
        function useUrl(v){ imgSeq++; imgBusy = false; dropSource(); $("#a-imgurl").value = v; setImage(v); msg("Şəkil linki əlavə olundu."); }
        function imageIn(dt){
          if (!dt) return null;
          var i, it = dt.items || [], fl = dt.files || [];
          for (i = 0; i < fl.length; i++) if (/^image\//.test(fl[i].type)) return fl[i];
          for (i = 0; i < it.length; i++) if (it[i].kind === "file" && /^image\//.test(it[i].type)) return it[i].getAsFile();
          return null;
        }
        $("#a-imgfile").addEventListener("change", function(){ useFile(this.files && this.files[0]); this.value = ""; });
        function pick(){ $("#a-imgfile").click(); }
        $("#a-imgpick").addEventListener("click", pick);
        var zone = $("#a-imgprev");
        zone.addEventListener("click", pick);
        zone.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
        var form = $("#admForm");
        form.addEventListener("dragover", function(e){ if (Array.prototype.indexOf.call(e.dataTransfer.types, "Files") < 0) return; e.preventDefault(); zone.classList.add("over"); });
        form.addEventListener("dragleave", function(e){ if (!form.contains(e.relatedTarget)) zone.classList.remove("over"); });
        form.addEventListener("drop", function(e){
          zone.classList.remove("over");
          if (Array.prototype.indexOf.call(e.dataTransfer.types, "Files") < 0) return;
          e.preventDefault();
          var file = imageIn(e.dataTransfer);
          if (file) useFile(file); else msg("Yalnız şəkil faylı atın.", true);
        });
        /* Ctrl+V: forma daxilində və ya səhifədə heç bir sahə seçilməyəndə işləyir */
        document.onpaste = function(e){
          var t = e.target, inForm = form.contains(t);
          if (!form.isConnected || (!inForm && t !== document.body && t !== document.documentElement)) return;
          var cd = e.clipboardData; if (!cd) return;
          var typing = /^(INPUT|TEXTAREA)$/.test(t.tagName), text = (cd.getData("text/plain") || "").trim();
          var file = imageIn(cd);
          if (file && !(typing && text)) { e.preventDefault(); useFile(file); }
          else if (!typing && /^https?:\/\/\S+$/i.test(text)) { e.preventDefault(); useUrl(text); }
        };
        $("#a-imgpaste").addEventListener("click", function(){
          var fail = "Buferdə şəkil tapılmadı. «Şəkil seç» ilə qalereyadan seçin.", cb = navigator.clipboard;
          if (!cb || !cb.read) { msg("Bu brauzer yapışdırmağı dəstəkləmir. «Şəkil seç» ilə əlavə edin.", true); return; }
          cb.read().then(function(items){
            for (var i = 0; i < items.length; i++) {
              var type = items[i].types.filter(function(x){ return /^image\//.test(x); })[0];
              if (type) return items[i].getType(type).then(useFile);
            }
            for (var k = 0; k < items.length; k++) {
              if (items[k].types.indexOf("text/plain") >= 0) return items[k].getType("text/plain").then(function(b){ return b.text(); }).then(function(v){
                v = v.trim(); if (/^https?:\/\/\S+$/i.test(v)) useUrl(v); else msg(fail, true);
              });
            }
            msg(fail, true);
          }).catch(function(){ msg("Yapışdırmağa icazə verilmədi. İcazə verin və ya «Şəkil seç» istifadə edin.", true); });
        });
        $("#a-imgurl").addEventListener("input", function(){
          var v = this.value.trim(); imgSeq++; imgBusy = false; dropSource(); $("#a-imgfile").value = ""; setImage(safeUrl(v));
        });
        $("#a-imgdel").addEventListener("click", clearImage);
        function reset(){
          editing = null; $("#admForm").reset(); clearImage(); tog("a-so", true); tog("a-fee", false); syncProg();
          $("#admFormTitle").textContent = "Yeni layihə"; $("#admSave").textContent = "Əlavə et"; $("#admCancel").hidden = true;
        }
        $("#admCancel").addEventListener("click", function(){ reset(); msg(""); });

        function denied(err){
          if (err && /permission[_ -]?denied/i.test(String(err.code || "") + " " + String(err.message || ""))) {
            msg("Bu hesabın icazəsi yoxdur. Yalnız admin e-poçtu ilə daxil olun.", true);
            setTimeout(function(){ authM.signOut(auth); }, 2500);
          } else msg("Xəta baş verdi: " + ((err && (err.code || err.message)) || "naməlum"), true);
        }

        function loadRows(){
          return fs.get(fs.ref(db, "projects")).then(function(snap){
            rows = [];
            snap.forEach(function(d){ rows.push(Object.assign({id: d.key}, d.val())); });
            rows.sort(function(a, b){ return (a.deadline || "9999").localeCompare(b.deadline || "9999"); });
            drawRows();
          }).catch(denied);
        }
        /* yalnız düzgün yazılmış və bu gündən əvvəlki deadline: boş və ya səhv tarix toplu silinmir */
        function expiredRows(){
          return rows.filter(function(r){
            var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.deadline || ""); if (!m) return false;
            var d = parseDay(r.deadline);
            return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] && daysLeft(r.deadline) < 0;
          });
        }
        function dmsg(t, err){ var m = $("#admDelMsg"); m.textContent = t || ""; m.className = "adm-msg" + (err ? " err" : ""); }
        $("#admDelExp").addEventListener("click", function(){
          var btn = this; btn.disabled = true; dmsg("Yoxlanılır…");
          loadRows().then(function(){
            var list = expiredRows();
            if (!list.length) { dmsg("Bitmiş layihə yoxdur."); return; }
            var names = list.slice(0, 20).map(function(r){ return "• " + r.deadline + " — " + (r.title || "(başlıqsız)"); }).join("\n");
            if (list.length > 20) names += "\n… və daha " + (list.length - 20);
            if (!window.confirm(list.length + " bitmiş layihə silinsin? Geri qaytarmaq olmayacaq.\n\n" + names)) { dmsg(""); drawRows(); return; }
            btn.disabled = true; dmsg("Silinir…");
            var gone = {};
            list.forEach(function(r){ gone[r.id] = null; });
            return fs.update(fs.ref(db, "projects"), gone).then(function(){
              if (editing && gone[editing] === null) reset();
              dmsg(list.length + " bitmiş layihə silindi.");
              return loadRows();
            });
          }).catch(function(err){ dmsg("Silmək alınmadı.", true); denied(err); drawRows(); });
        });
        function drawRows(){
          var box = $("#admList"); box.textContent = "";
          $("#admCount").textContent = rows.length;
          var exN = expiredRows().length, xb = $("#admDelExp");
          xb.textContent = "Bitmiş layihələri sil (" + exN + ")"; xb.disabled = !exN;
          if (!rows.length) { box.appendChild(el("p", null, "Hələ layihə yoxdur.")); return; }
          rows.forEach(function(r){
            var row = el("div", "adm-row"), info = el("div", "adm-info");
            var th = el("div", "adm-thumb"), src = safeImg(r.image);
            if (src) { var ti = el("img"); ti.alt = ""; ti.loading = "lazy"; ti.referrerPolicy = "no-referrer"; ti.src = src; th.appendChild(ti); }
            else th.textContent = "—";
            info.appendChild(el("b", null, r.title || "(başlıqsız)"));
            info.appendChild(el("small", null, progLabel(r.program) + " · " + (r.country || "—") + " · Deadline: " + (r.deadline || "—")));
            var act = el("div", "adm-actions");
            var e1 = el("button", "adm-btn", "Redaktə"); e1.type = "button";
            var e2 = el("button", "adm-btn danger", "Sil"); e2.type = "button";
            e1.addEventListener("click", function(){
              editing = r.id;
              f("title").value = r.title || ""; f("program").value = r.program || ""; f("country").value = r.country || "";
              f("deadline").value = r.deadline || ""; f("costs").value = r.costs || ""; f("start").value = r.startDate || "";
              f("end").value = r.endDate || ""; f("link").value = r.link || ""; f("about").value = r.about || "";
              tog("a-so", r.sendingOrg !== false); tog("a-fee", r.appFee === true); syncProg(); f("feeamt").value = r.appFeeAmount || "";
              clearImage(); setImage(r.image || ""); if (safeUrl(image)) $("#a-imgurl").value = image;
              $("#admFormTitle").textContent = "Layihəni redaktə et"; $("#admSave").textContent = "Yadda saxla"; $("#admCancel").hidden = false;
              msg(""); window.scrollTo({top: 0, behavior: "smooth"}); f("title").focus({preventScroll: true});
            });
            e2.addEventListener("click", function(){
              if (!window.confirm("Bu layihə silinsin?\n\n" + (r.title || ""))) return;
              fs.remove(fs.ref(db, "projects/" + r.id)).then(function(){
                if (editing === r.id) reset();
                msg("Layihə silindi."); return loadRows();
              }).catch(denied);
            });
            act.appendChild(e1); act.appendChild(e2);
            row.appendChild(th); row.appendChild(info); row.appendChild(act); box.appendChild(row);
          });
        }

        function loadStats(){
          var box = $("#admStats"); box.textContent = "Yüklənir…";
          fs.get(fs.ref(db, "stats")).then(function(snap){
            if (window.GV_renderStats) window.GV_renderStats(box, snap.exists() ? snap.val() : {}, rows);
            else box.textContent = "js/admin-stats.js yüklənməyib.";
          }).catch(function(){ box.textContent = "Statistikanı oxumaq mümkün olmadı. Firebase Rules-da «stats» qaydası əlavə olunub?"; });
        }
        $("#admStatsBox").addEventListener("toggle", function(){ if (this.open) loadStats(); });
        $("#admStatsReload").addEventListener("click", loadStats);
        $("#admForm").addEventListener("submit", function(e){
          e.preventDefault();
          var data = {
            title: f("title").value.trim(), program: f("program").value, country: normCountry(f("country").value),
            deadline: f("deadline").value, startDate: f("start").value, endDate: f("end").value,
            link: f("link").value.trim(), costs: f("costs").value, about: f("about").value.trim(), image: image
          };
          data.sendingOrg = data.program === "OTHER" ? tog("a-so") : data.program === "SALTO";
          data.appFee = data.program === "OTHER" ? tog("a-fee") : false;
          data.appFeeAmount = data.appFee ? f("feeamt").value.trim() : "";
          if (!data.title || !data.program || !data.country || !data.deadline || !data.startDate || !data.endDate || !data.link || !data.costs) { msg("Ulduzlu sahələrin hamısını doldurun.", true); return; }
          if (!/^https?:\/\//i.test(data.link)) { msg("Link http:// və ya https:// ilə başlamalıdır.", true); return; }
          if (data.endDate < data.startDate) { msg("Bitmə tarixi başlama tarixindən əvvəl ola bilməz.", true); return; }
          if (imgBusy) { msg("Şəkil hələ hazırlanır, bir neçə saniyə gözləyin.", true); return; }
          if (f("imgurl").value.trim() && !safeUrl(f("imgurl").value.trim())) { msg("Şəkil linki http:// və ya https:// ilə başlamalıdır.", true); return; }
          data.updatedAt = fs.serverTimestamp();
          var btn = $("#admSave"); btn.disabled = true; msg("Saxlanılır…");
          var job;
          if (editing) job = fs.update(fs.ref(db, "projects/" + editing), data);
          else { data.createdAt = fs.serverTimestamp(); job = fs.push(fs.ref(db, "projects"), data); }
          job.then(function(){ var was = editing; reset(); msg(was ? "Dəyişikliklər saxlanıldı." : "Layihə əlavə olundu."); return loadRows(); })
            .catch(denied).then(function(){ btn.disabled = false; });
        });
        /* ---- bulk add ---- */
        var bulkOk = [];
        function bmsg(t, err){ var m = $("#admBulkMsg"); m.textContent = t || ""; m.className = "adm-msg" + (err ? " err" : ""); }
        function parseBulk(){
          var raw = $("#a-bulk").value.trim().replace(/^```[a-zA-Z]*\s*/, "").replace(/```\s*$/, "").trim();
          var out = {ok: [], errors: [], skipped: 0};
          if (!raw) { out.errors.push("Boş sahə."); return out; }
          var data;
          /* tolerate line breaks that got inserted inside strings when pasting */
          var fixed = "", inStr = false, esc = false;
          for (var ci = 0; ci < raw.length; ci++) {
            var ch = raw.charAt(ci);
            if (inStr) {
              if (esc) { esc = false; fixed += ch; }
              else if (ch === "\\") { esc = true; fixed += ch; }
              else if (ch === '"') { inStr = false; fixed += ch; }
              else if (ch === "\n" || ch === "\r" || ch === "\t") { fixed += " "; }
              else fixed += ch;
            } else { if (ch === '"') inStr = true; fixed += ch; }
          }
          raw = fixed;
          try { data = JSON.parse(raw); } catch(e){ out.errors.push("JSON oxunmadı: " + e.message); return out; }
          if (!Array.isArray(data)) data = [data];
          var seen = {};
          rows.forEach(function(r){ if (r.link) seen[String(r.link).trim().toLowerCase()] = 1; });
          var D = /^\d{4}-\d{2}-\d{2}$/;
          data.forEach(function(x, i){
            var n = "#" + (i + 1) + ": ", er = [];
            if (!x || typeof x !== "object") { out.errors.push(n + "obyekt deyil"); return; }
            var p = String(x.program || "").trim().toUpperCase();
            if (p === "SALTO YOUTH" || p === "SALTO-YOUTH") p = "SALTO";
            if (p === "DIGƏR" || p === "DIGER" || p === "OTHER") p = "OTHER";
            function yes(v){ return v === true || String(v).trim().toLowerCase() === "true"; }
            var o = {
              title: String(x.title || "").trim(), program: p, country: normCountry(String(x.country || "")),
              deadline: String(x.deadline || "").trim(), startDate: String(x.startDate || "").trim(), endDate: String(x.endDate || "").trim(),
              link: String(x.link || "").trim(), costs: String(x.costs || "").trim().toLowerCase(), about: String(x.about || "").trim(),
              image: safeImg(String(x.image || "").trim())
            };
            o.sendingOrg = p === "OTHER" ? (x.sendingOrg !== undefined ? yes(x.sendingOrg) : true) : p === "SALTO";
            o.appFee = p === "OTHER" && yes(x.appFee);
            o.appFeeAmount = o.appFee ? String(x.appFeeAmount || "").trim() : "";
            if (x.image && !o.image) er.push("image http(s) linki olmalıdır");
            if (!o.title) er.push("title yoxdur");
            if (!o.country) er.push("country yoxdur");
            if (p !== "SALTO" && p !== "ESC" && p !== "OTHER") er.push("program SALTO, ESC və ya OTHER olmalıdır");
            ["deadline", "startDate", "endDate"].forEach(function(k){ if (!D.test(o[k])) er.push(k + " YYYY-MM-DD olmalıdır"); });
            if (D.test(o.startDate) && D.test(o.endDate) && o.endDate < o.startDate) er.push("endDate startDate-dən əvvəldir");
            if (!/^https?:\/\//i.test(o.link)) er.push("link http(s) olmalıdır");
            if (["full", "partial", "none"].indexOf(o.costs) < 0) er.push("costs full/partial/none olmalıdır");
            if (er.length) { out.errors.push(n + (o.title || "?") + " — " + er.join(", ")); return; }
            var key = o.link.toLowerCase();
            if (seen[key]) { out.skipped++; return; }
            seen[key] = 1; out.ok.push(o);
          });
          return out;
        }
        $("#a-bulk").addEventListener("input", function(){ bulkOk = []; $("#admBulkGo").disabled = true; });
        $("#admBulkCheck").addEventListener("click", function(){
          var r = parseBulk(); bulkOk = r.errors.length ? [] : r.ok;
          $("#admBulkGo").disabled = !bulkOk.length;
          if (r.errors.length) { bmsg("Xətalar (heç nə əlavə olunmayıb):\n" + r.errors.join("\n"), true); return; }
          bmsg(r.ok.length + " yeni layihə əlavə olunacaq" + (r.skipped ? ", " + r.skipped + " təkrar link keçiləcək" : "") + ".\n" +
            r.ok.map(function(o){ return "• " + o.title + " (" + o.country + ", " + o.deadline + ")"; }).join("\n"));
        });
        $("#admBulkGo").addEventListener("click", function(){
          var list = bulkOk.slice(); if (!list.length) return;
          var b = $("#admBulkGo"); b.disabled = true; var done = 0;
          bmsg("Əlavə olunur… 0/" + list.length);
          list.reduce(function(chain, o){
            return chain.then(function(){
              o.createdAt = fs.serverTimestamp(); o.updatedAt = fs.serverTimestamp();
              return fs.push(fs.ref(db, "projects"), o).then(function(){ done++; bmsg("Əlavə olunur… " + done + "/" + list.length); });
            });
          }, Promise.resolve()).then(function(){
            bulkOk = []; $("#a-bulk").value = "";
            return loadRows().then(function(){ bmsg(done + " layihə əlavə olundu."); });
          }).catch(function(err){
            if (done) bmsg(done + "/" + list.length + " əlavə olundu, sonra xəta.", true); else denied(err);
            loadRows();
          });
        });
        loadRows();
      }
    }
  }

  /* --- əlaqə nömrələrini CONFIG-dən saytdakı bütün link və yazılara tətbiq edir --- */
  function applyContacts() {
    var nums = { main: CONFIG.WA_NUMBER, consult: CONFIG.CONSULT_NUMBER };
    var disp = { main: CONFIG.WA_DISPLAY, consult: CONFIG.CONSULT_DISPLAY };
    Array.prototype.forEach.call(document.querySelectorAll("a[data-wa]"), function (a) {
      var n = nums[a.getAttribute("data-wa")], h = a.getAttribute("href") || a.getAttribute("data-member-href");
      if (n && h) a.setAttribute(a.hasAttribute("href") ? "href" : "data-member-href", h.replace(/wa\.me\/\d+/, "wa.me/" + n));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-phone]"), function (e) {
      var d = disp[e.getAttribute("data-phone")];
      if (d) e.textContent = d;
    });
  }

  /* --- "Üzv ol" (Sending Organization) düymələri: MEMBER_OPEN_AT vaxtına qədər deaktiv, sonra avtomatik aktiv --- */
  function memberOpen() { var at = Date.parse(CONFIG.MEMBER_OPEN_AT); return !at || Date.now() >= at; }
  function isMemberHref(h) {
    try { return /wa\.me\//.test(h) && /Sending Organization/i.test(decodeURIComponent(h)); } catch (e) { return false; }
  }
  function applyMemberGate() {
    if (memberOpen()) {
      $$("a[data-member-href]").forEach(function (a) {
        a.setAttribute("href", a.getAttribute("data-member-href"));
        a.removeAttribute("data-member-href"); a.removeAttribute("aria-disabled"); a.removeAttribute("role");
        a.classList.remove("member-off");
        var s = a.querySelector(".member-soon"); if (s) s.parentNode.removeChild(s);
      });
      return;
    }
    $$("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!isMemberHref(h)) return;
      a.setAttribute("data-member-href", h);
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link");
      a.classList.add("member-off");
      var s = document.createElement("small");
      s.className = "member-soon"; s.textContent = L() === "en" ? "from Dec 1" : "1 dekabrdan";
      a.appendChild(s);
    });
  }
  (function () {
    var ms = Date.parse(CONFIG.MEMBER_OPEN_AT) - Date.now();
    if (ms > 0 && ms < 2147483000) setTimeout(applyMemberGate, ms + 500);
  })();

  /* --- start --- */
  var qs;
  try { qs = new URLSearchParams(location.search); } catch(e){ qs = { get: function(){ return ""; }, has: function(){ return false; } }; }
  if (qs.has("admin")) { initAdmin(); return; }
  applyContacts();
  decorate();
  if (qs.get("lang") === "en") setLang("en");
  state.focus = qs.get("p") || "";
  applyRoute(GV_ROUTER.current());
  renderProjects();
  loadProjects().then(function(){ renderProjects(); scrollFocus(); });
})();
