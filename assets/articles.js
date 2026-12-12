/* ORODHA YA MAKALA — makala mpya iwekwe JUU kabisa.
   Makala zinapangwa kwa tarehe ("date"): mpya zaidi inakaa juu. Zenye tarehe moja zinafuata mpangilio wa orodha hii.
   img: picha ya 16:9 (mfano 1280x720), weka faili ndani ya folda "images" kisha andika jina lake hapa.
   Kila makala ina ukurasa wake: makala/<id>.html  */
window.ARTICLES = [
  {"id": "mkeka", "cat": "Betting", "title": "Mbinu za Kutengeneza Mkeka wa Ushindi", "ex": "Jifunze hesabu halisi ya mkeka na mbinu 8 za kuchagua mechi, kutafuta thamani, kulinda bajeti na kurekodi dau zako.", "min": 10, "date": "2026-12-11", "img": "images/mkeka.jpg"},
  {"id": "odds", "cat": "Betting", "title": "Jinsi ya Kusoma Odds na Kujua Faida Yako", "ex": "Jifunze aina za odds, jinsi ya kuhesabu ushindi na faida, kugeuza odds kuwa asilimia, na kujua kama dau lina thamani.", "min": 9, "date": "2026-12-11", "img": "images/odds.jpg"},
  {"id": "crash", "cat": "Casino", "title": "Michezo ya Crash: Jinsi Inavyochezwa na Hatari Zake", "ex": "Jinsi michezo ya crash kama Aviator inavyofanya kazi, hesabu ya kizidisho, auto cash out, hatari ya Martingale na imani potofu za kuepuka.", "min": 9, "date": "2026-12-11", "img": "images/crash.jpg"},
  {"id": "live", "cat": "Betting", "title": "Live Betting: Jinsi ya Kubeti Mechi Ikiendelea", "ex": "Jinsi live betting inavyofanya kazi, nyakati bora za kubeti mechi ikiendelea, masoko maarufu, cash out na nidhamu ya kulinda pesa zako.", "min": 10, "date": "2026-12-11", "img": "images/live.jpg"},
  {"id": "slots", "cat": "Casino", "title": "Slots Zinafanyaje Kazi? RTP na Volatility kwa Lugha Rahisi", "ex": "Jinsi slots zinavyofanya kazi: RNG, RTP na volatility, jinsi ya kuchagua mchezo unaofaa bajeti yako, bonasi, imani potofu na kucheza kwa uwajibikaji.", "min": 10, "date": "2026-12-11", "img": "images/slots.jpg"},
  {"id": "masoko", "cat": "Betting", "title": "Over/Under, GG/BTTS na Double Chance ni Nini?", "ex": "Mwongozo kamili wa Over/Under, GG/BTTS na Double Chance: jinsi yanavyoshinda, jinsi ya kuyafanyia utafiti na makosa ya kuepuka.", "min": 10, "date": "2026-12-11", "img": "images/masoko.jpg"},
  {"id": "bajeti", "cat": "Betting", "title": "Bankroll: Jinsi ya Kupanga Bajeti ya Kubeti", "ex": "Kanuni 10 za kusimamia pesa zako za kubeti: kupanga bankroll, ukubwa wa dau, units, vikomo vya hasara na ushindi, na kurekodi kila dau.", "min": 9, "date": "2026-12-11", "img": "images/bajeti.jpg"},
  {"id": "roulette", "cat": "Casino", "title": "Roulette kwa Wanaoanza: Aina za Dau na Nafasi Zake", "ex": "Mwongozo wa roulette kwa wanaoanza: gurudumu, aina za roulette, dau za ndani na nje, malipo na nafasi zake, na makosa ya kuepuka.", "min": 9, "date": "2026-12-11", "img": "images/roulette.jpg"}
];
window.ARTICLES.sort((x, y) => String(y.date).localeCompare(String(x.date)));

/* --- usibadilishe chini ya mstari huu --- */
window.TB = (() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const MON = ['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ago','Sep','Okt','Nov','Des'];
  const date = s => { const [y,m,d] = String(s).split('-').map(Number); return d ? `${d} ${MON[m-1]} ${y}` : ''; };
  const url = (a, base) => `${base}makala/${encodeURIComponent(a.id)}.html`;
  const img = (a, base) => `<img src="${esc(base + a.img)}" alt="${esc(a.title)}" loading="lazy" width="1600" height="900">`;
  const card = (a, base='') => `<a class="acard" href="${url(a, base)}"><figure class="ph">${img(a, base)}<span class="chip ${esc(a.cat)}">${esc(a.cat)}</span></figure>
    <div class="ab"><small>${esc(date(a.date))} · Dakika ${Number(a.min)}</small><h3>${esc(a.title)}</h3><p>${esc(a.ex)}</p><span class="more">Soma zaidi →</span></div></a>`;
  const feat = (a, base='') => `<a class="afeat" href="${url(a, base)}"><figure class="ph">${img(a, base)}<span class="chip ${esc(a.cat)}">${esc(a.cat)}</span></figure>
    <div class="ab"><small>Makala mpya · ${esc(date(a.date))} · Dakika ${Number(a.min)}</small><h3>${esc(a.title)}</h3><p>${esc(a.ex)}</p><span class="btn">Soma makala</span></div></a>`;
  return { esc, date, card, feat, url };
})();
