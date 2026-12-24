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

/* ===== MAPAMBO YA SIKUKUU (yanajiwasha na kujizima yenyewe kwa tarehe, saa za Tanzania) =====
   Krismasi: 15 – 26 Desemba  ·  Mwaka Mpya: 27 Desemba – 3 Januari (yanaondoka 4 Januari)
   Kujaribu: ongeza ?season=xmas au ?season=ny au ?season=off mwishoni mwa link */
{
  const now = new Date(Date.now() + 3 * 3600e3);              // saa za Afrika Mashariki (UTC+3)
  const m = now.getUTCMonth() + 1, d = now.getUTCDate(), y = now.getUTCFullYear();
  let season = (m === 12 && d >= 15 && d <= 26) ? 'xmas' : ((m === 12 && d >= 27) || (m === 1 && d <= 3)) ? 'ny' : '';
  const q = new URLSearchParams(location.search).get('season');
  if (q) season = q === 'off' ? '' : q;
  if (season === 'xmas' || season === 'ny') {
    const X = season === 'xmas', NY = m === 12 ? y + 1 : y, { JOIN, CODE } = window.SITE;
    const css = document.createElement('style');
    css.textContent = `
.sz-bar{position:relative;z-index:21;color:#fff;font:600 14px/1.35 Inter,system-ui,sans-serif;text-align:center;padding:9px 44px;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;overflow:hidden}
.sz-xmas .sz-bar{background:linear-gradient(90deg,#7a0c1f,#c8102e 50%,#7a0c1f)}
.sz-ny .sz-bar{background:linear-gradient(90deg,#120b3a,#2b1a73 50%,#120b3a)}
.sz-bar b{color:#ffd21f}.sz-bar .sz-cd{font-variant-numeric:tabular-nums;background:#ffffff1f;border-radius:6px;padding:2px 8px;white-space:nowrap}
.sz-bar a{background:#ffd21f;color:#111;text-decoration:none;font-weight:800;border-radius:999px;padding:5px 14px;white-space:nowrap}
.sz-bar a:hover{filter:brightness(1.08)}
.sz-x{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:#ffffff26;color:#fff;font-size:17px;line-height:1;cursor:pointer}
.sz-bar::before,.sz-bar::after{content:"";position:absolute;top:0;bottom:0;width:60px;opacity:.35;background-size:20px 20px}
.sz-xmas .sz-bar::before,.sz-xmas .sz-bar::after{background-image:radial-gradient(circle,#fff 1.4px,transparent 1.8px)}
.sz-ny .sz-bar::before,.sz-ny .sz-bar::after{background-image:radial-gradient(circle,#ffd21f 1.4px,transparent 1.8px)}
.sz-bar::before{left:0}.sz-bar::after{right:0}
.top{overflow:visible}
.sz-lights{position:absolute;left:0;right:0;bottom:-7px;height:14px;pointer-events:none;display:flex;justify-content:space-around;padding:0 2vw}
.sz-lights::before{content:"";position:absolute;left:0;right:0;top:2px;height:2px;background:#0b3b22;opacity:.9}
.sz-lights i{position:relative;width:7px;height:11px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;margin-top:3px;animation:szb 1.6s ease-in-out infinite}
.sz-lights i:nth-child(4n+1){background:#ff3b3b;color:#ff3b3b}.sz-lights i:nth-child(4n+2){background:#ffd21f;color:#ffd21f;animation-delay:.4s}
.sz-lights i:nth-child(4n+3){background:#2ee86b;color:#2ee86b;animation-delay:.8s}.sz-lights i:nth-child(4n){background:#38b6ff;color:#38b6ff;animation-delay:1.2s}
.sz-ny .sz-lights::before{background:linear-gradient(90deg,transparent,#ffd21f,transparent);opacity:.7}
.sz-ny .sz-lights i{width:5px;height:5px;border-radius:50%;margin-top:0;background:#ffd21f!important;color:#ffd21f!important}
@keyframes szb{0%,100%{opacity:1;box-shadow:0 0 8px 2px currentColor}50%{opacity:.35;box-shadow:none}}
.top .logo{position:relative}
.sz-hat{position:absolute;left:-7px;top:-13px;width:30px;height:24px;transform:rotate(-18deg);pointer-events:none;filter:drop-shadow(0 2px 2px #0006)}
.sz-fx{position:fixed;inset:0;pointer-events:none;z-index:15}
.sz-tag{display:inline-block;margin-left:6px;font-size:.85em}
@media(max-width:600px){.sz-bar{font-size:12.5px;padding:7px 38px;gap:8px}.sz-bar a{padding:4px 11px}.sz-lights{padding:0}.sz-lights i:nth-child(n+15){display:none}.sz-l{display:none}.sz-hat{width:24px;height:19px;left:-6px;top:-10px}}
@media(prefers-reduced-motion:reduce){.sz-fx{display:none}}`;
    document.head.appendChild(css);
    document.documentElement.classList.add(X ? 'sz-xmas' : 'sz-ny');
    const top = document.querySelector('header.top');
    /* utepe wa juu */
    let closed = false; try { closed = sessionStorage.getItem('sz-closed-' + season) === '1'; } catch (e) {}
    if (top && !closed) {
      const bar = document.createElement('div'); bar.className = 'sz-bar'; bar.setAttribute('role', 'note');
      bar.innerHTML = X
        ? `<span>🎄 <b>Heri ya Krismasi!</b> <span class="sz-l">Sherehekea sikukuu na PMBet. </span>Jiunge kwa code <b>${CODE}</b> 🎁</span><a href="${JOIN}" target="_blank" rel="noopener sponsored">Jiunge Sasa</a>`
        : `<span>🎆 <b>Heri ya Mwaka Mpya ${NY}!</b> <span class="sz-cd"></span><span class="sz-l"> Anza mwaka na code <b>${CODE}</b> 🥂</span></span><a href="${JOIN}" target="_blank" rel="noopener sponsored">Jiunge Sasa</a>`;
      const x = document.createElement('button'); x.className = 'sz-x'; x.type = 'button'; x.setAttribute('aria-label', 'Funga'); x.textContent = '×';
      x.onclick = () => { bar.remove(); try { sessionStorage.setItem('sz-closed-' + season, '1'); } catch (e) {} };
      bar.appendChild(x); top.before(bar);
      const cd = bar.querySelector('.sz-cd');
      if (cd) {
        const target = Date.UTC(NY, 0, 1) - 3 * 3600e3;     // 1 Januari saa 6:00 usiku (EAT)
        const tick = () => {
          const s = Math.floor((target - Date.now()) / 1000);
          if (s <= 0) { cd.textContent = '🎉 Karibu ' + NY; return; }
          const dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
          cd.textContent = `Zimebaki ${dd ? 'siku ' + dd + ', ' : ''}${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
          setTimeout(tick, 1000);
        };
        tick();
      }
    }
    /* taa za mapambo chini ya menyu, na kofia ya Santa kwenye logo */
    if (top) {
      const l = document.createElement('div'); l.className = 'sz-lights'; l.setAttribute('aria-hidden', 'true');
      l.innerHTML = '<i></i>'.repeat(X ? 28 : 36); top.appendChild(l);
      const logo = top.querySelector('.logo');
      if (logo && X) logo.insertAdjacentHTML('afterbegin', '<svg class="sz-hat" viewBox="0 0 40 32" aria-hidden="true"><path d="M5 25C9 10 19 3 31 6c-4 3-5 8-4 13z" fill="#d6142f"/><circle cx="32" cy="7" r="4.2" fill="#fff"/><rect x="2" y="22" width="28" height="8" rx="4" fill="#fff"/></svg>');
    }
    /* jina la Kali za Leo */
    const tag = () => { const kh = document.querySelector('#heroTicket .k'); if (kh && !kh.querySelector('.sz-tag')) kh.insertAdjacentHTML('beforeend', `<span class="sz-tag" aria-hidden="true">${X ? '🎄' : '🎆'}</span>`); };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', tag) : tag();
    /* theluji (Krismasi) au confetti (Mwaka Mpya) — nyepesi, haizuii kubofya */
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cv = document.createElement('canvas'); cv.className = 'sz-fx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
      const c = cv.getContext('2d'); let W, H, dpr;
      const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
      size(); addEventListener('resize', size);
      const N = X ? (W < 600 ? 28 : 55) : (W < 600 ? 60 : 120), cols = ['#ffd21f', '#ff3b6b', '#2ee86b', '#38b6ff', '#ffffff', '#b46bff'];
      const mk = first => X
        ? { x: Math.random() * W, y: first ? Math.random() * H : -10, r: 1.2 + Math.random() * 2.6, v: .35 + Math.random() * .8, s: Math.random() * 6.28, a: .45 + Math.random() * .4 }
        : { x: Math.random() * W, y: first ? -Math.random() * H : -10, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, v: 1.4 + Math.random() * 2, s: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .2, col: cols[Math.random() * cols.length | 0] };
      const P = Array.from({ length: N }, () => mk(true)), t0 = performance.now();
      let raf = 0;
      const frame = t => {
        c.clearRect(0, 0, W, H);
        const conf = !X && t - t0 > 9000;                    // confetti inanyesha sekunde 9 tu, kisha inatulia
        let alive = 0;
        for (const p of P) {
          p.y += p.v; p.s += .02; p.x += Math.sin(p.s) * (X ? .45 : .9);
          if (p.y > H + 12) { if (X || !conf) Object.assign(p, mk(false)); else continue; }
          alive++;
          if (X) { c.globalAlpha = p.a; c.fillStyle = '#fff'; c.shadowColor = '#9cc9ff'; c.shadowBlur = 3; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill(); }
          else { p.rot += p.vr; c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.globalAlpha = .9; c.fillStyle = p.col; c.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.s * 3)), p.w, p.h * Math.abs(Math.cos(p.s * 3)) + .5); c.restore(); }
        }
        c.globalAlpha = 1; c.shadowBlur = 0;
        if (alive) raf = requestAnimationFrame(frame); else cv.remove();
      };
      raf = requestAnimationFrame(frame);
      document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (cv.isConnected) raf = requestAnimationFrame(frame); });
    }
  }
}
