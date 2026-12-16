/* MIPANGILIO YA TOVUTI NZIMA — BADILISHA HAPA */
window.SITE = {
  JOIN: 'https://pmbet.co.tz/en/auth/signup/A21',
  CODE: 'A21',
  APP: 'https://assets-inter.energaming.services/apk/pmapp.apk?v=2',   // link ya kupakua app ya PMBet (Android)
  SOCIAL: { wa: '#', tg: '#', ig: '#', fb: '#' }   // weka viungo vya mitandao yako; '#' = kimefichwa
};

/* --- usibadilishe chini ya mstari huu --- */
{
  const { JOIN, CODE, SOCIAL, APP } = window.SITE;
  document.querySelectorAll('.js-app').forEach(a => a.href = APP);
  const top = document.querySelector('.top'), mb = document.querySelector('.mbtn');
  if (top && mb) {
    const setOpen = o => { top.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Funga menyu' : 'Fungua menyu'); };
    mb.addEventListener('click', () => setOpen(!top.classList.contains('open')));
    top.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', e => { if (!top.contains(e.target)) setOpen(false); });
  }
  /* Google Analytics: matukio muhimu (kujiunga PMBet, kupakua app, kunakili promo code) */
  const track = (name, params) => { try { if (typeof gtag === 'function') gtag('event', name, params); } catch (e) {} };
  window.tbTrack = track;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (a) {
      const where = a.closest('.hero') ? 'hero' : a.closest('header.top') ? 'menu' : a.closest('footer') ? 'footer' : (a.closest('[id]')?.id || 'page');
      if (/pmbet\.co\.tz/.test(a.href)) track('join_click', { link_text: a.textContent.trim().slice(0, 60), placement: where, page_path: location.pathname });
      else if (/\.apk/.test(a.href)) track('app_download', { placement: where });
    }
    const c = e.target.closest('#copyBtn,.js-copy');
    if (c && c.dataset.copy !== 'link') track('promo_copy', { placement: c.id || 'sidebar', page_path: location.pathname });
  }, true);
  const thm = document.getElementById('thm');
  if (thm) thm.addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('tb-theme', t); } catch (e) {}
  });
  document.querySelectorAll('.js-join').forEach(a => a.href = JOIN);
  document.querySelectorAll('.js-code').forEach(e => e.textContent = CODE);
  document.querySelectorAll('.js-yr').forEach(e => e.textContent = new Date().getFullYear());
  for (const k in SOCIAL) document.querySelectorAll('[data-social=' + k + ']').forEach(a => {
    if (SOCIAL[k] === '#') a.remove(); else { a.href = SOCIAL[k]; a.target = '_blank'; a.rel = 'noopener'; }
  });
  document.querySelectorAll('[data-social]').length || document.querySelectorAll('footer h3').forEach(h => { if (h.textContent === 'Tufuate') h.parentElement.remove(); });
  document.querySelectorAll('.js-copy').forEach(b => b.addEventListener('click', async () => {
    const t = b.dataset.copy === 'link' ? location.href : CODE, old = b.textContent;
    try { await navigator.clipboard.writeText(t); b.textContent = 'Imenakiliwa ✓'; }
    catch { b.textContent = t === CODE ? 'Code: ' + CODE : 'Nakili kwenye address bar'; }
    setTimeout(() => b.textContent = old, 2200);
  }));
  /* ukurasa wa makala: viungo vya kushare na makala zinazohusiana */
  const id = document.body.dataset.article;
  if (id && window.ARTICLES) {
    const here = location.href.split('#')[0], me = ARTICLES.find(a => a.id === id);
    document.querySelectorAll('[data-share]').forEach(a => {
      const t = encodeURIComponent((me ? me.title + ' — ' : '') + here), u = encodeURIComponent(here);
      a.href = { wa: 'https://wa.me/?text=' + t, fb: 'https://www.facebook.com/sharer/sharer.php?u=' + u, x: 'https://twitter.com/intent/tweet?text=' + t }[a.dataset.share];
    });
    const rel = ARTICLES.filter(a => a.id !== id).sort((a, b) => (b.cat === me?.cat) - (a.cat === me?.cat)).slice(0, 3);
    const box = document.getElementById('related');
    if (box) box.innerHTML = rel.map(a => TB.card(a, '../')).join('');
  }
}
