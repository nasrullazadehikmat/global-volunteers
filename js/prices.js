/* SAYTDAKI BÜTÜN QİYMƏTLƏR BURADADIR (AZN). Yalnız bu faylı dəyişin: kartlar, kalkulyator, FAQ, şərtlər,
   ayrıca xidmətlər və onların hazır WhatsApp mesajları buradan götürülür.
   Qeyd: admin paneldəki CRM (js/crm.js) və cavab şablonlarının (js/replies.js) qiymətləri ayrıcadır, onları da yeniləyin.
   final: qəbul sayına görə yekun ödəniş. [1 qəbul, 2 qəbul, 3 və daha çox] */
window.GV_PRICES = {
  esc: [
    {name: "Standard", projects: 1, initial: 80,  final: [70]},
    {name: "Premium",  projects: 2, initial: 100, final: [70, 100]},
    {name: "VIP",      projects: 4, initial: 130, final: [70, 100, 170], best: true}
  ],
  forum: 50, forumFinal: 70,   /* forum və summit müraciəti: ilkin, qəbul olsa yekun */
  cv: 30,        /* yalnız Europass CV */
  letter: 25,    /* yalnız motivasiya məktubu */
  consult: 20    /* konsultasiya */
};
