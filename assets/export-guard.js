/* КРОК export guard: картинкой выгружаются только изображения. Подключать в <head> каждой презентации.
   1) растр-кадр (data-om-raster) с текстом → растр переносится на сами картинки;
   2) блок с CSS-фоном-картинкой (url) и текстом → картинка выносится в отдельный слой без текста.
      Градиенты НЕ трогаются и никогда не растрируются: они выгружаются редактируемой заливкой;
   3) эффекты, из-за которых блок с текстом уходит в растр (filter, mask, blend, backdrop), снимаются с блоков с текстом. */
(() => {
  if (window.krokExportCheck) return;
  const IMG = 'img,canvas,svg,picture,video,[class*="fig-asset"]';
  const TXT = 'span,p,h1,h2,h3,h4,h5,h6,li,ul,ol,a,button,label,td,th';
  const hasText = el => !!el.innerText?.trim() || !!el.querySelector(TXT);
  const bgUrl = el => /url\(/.test(getComputedStyle(el).backgroundImage);
  const bgAny = el => getComputedStyle(el).backgroundImage !== 'none' && !el.hasAttribute('data-krok-bg-layer');
  const isImg = el => el.matches(IMG) || bgUrl(el);
  const imgs = el => [...el.querySelectorAll('*')].filter(isImg).filter(n => !n.closest('svg') || n.tagName.toLowerCase() === 'svg');
  const safeFrame = (img, root) => { let n = img; while (n.parentElement && n.parentElement !== root && !hasText(n.parentElement)) n = n.parentElement; return n; };
  // разбить "a, b, c" по запятым верхнего уровня
  const layers = s => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; };
  const pick = (v, i) => { const l = layers(v); return l[i % l.length] || ''; };
  function splitBg(el) {
    const cs = getComputedStyle(el), all = layers(cs.backgroundImage);
    const idx = all.map((l, i) => i);
    const layer = document.createElement('div');
    if (all.some(l => /url\(/.test(l))) layer.setAttribute('data-om-raster', ''); layer.setAttribute('data-krok-bg-layer', '');
    Object.assign(layer.style, { position: 'absolute', inset: '0', pointerEvents: 'none', zIndex: '0', borderRadius: cs.borderRadius, overflow: 'hidden',
      backgroundImage: idx.map(i => all[i]).join(', '), backgroundSize: idx.map(i => pick(cs.backgroundSize, i)).join(', '),
      backgroundPosition: idx.map(i => pick(cs.backgroundPosition, i)).join(', '), backgroundRepeat: idx.map(i => pick(cs.backgroundRepeat, i)).join(', ') });
    const rest = all.filter((_, i) => !idx.includes(i));
    el.style.backgroundImage = rest.length ? rest.join(', ') : 'none';
    if (cs.position === 'static') el.style.position = 'relative';
    [...el.children].forEach(c => { if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; if (!c.style.zIndex) c.style.zIndex = '1'; });
    el.prepend(layer);
  }
  function fix() {
    const log = [];
    // Растр-кадр снимается вместе со всем, что лежит над ним. Если кадр пересекается с любым текстом — растр снимается: картинка уходит обычным <img>.
    const texts = [...document.querySelectorAll(TXT)].filter(t => t.innerText?.trim() && !t.closest('svg'));
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    document.querySelectorAll('[data-om-raster]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (texts.some(t => !el.contains(t) && hit(r, t.getBoundingClientRect()))) { el.removeAttribute('data-om-raster'); el.setAttribute('data-krok-no-raster', ''); log.push(['растр-кадр под текстом — снят, картинка уходит как <img>', el]); }
    });
    document.querySelectorAll('[data-om-raster]').forEach(el => {
      if (!hasText(el) && el.querySelector('img[data-krok-wave]') && imgs(el).every(i => i.hasAttribute('data-krok-wave'))) { el.removeAttribute('data-om-raster'); log.push(['волна — уходит как PNG с прозрачностью', el]); return; }
      if (!hasText(el)) {
        if (!isImg(el) && !imgs(el).length) { el.removeAttribute('data-om-raster'); log.push(['без картинки — снят', el]); return; }
        const grad = n => !n.matches(IMG) && !n.closest(IMG) && /gradient\(/.test(getComputedStyle(n).backgroundImage);
        if (!isImg(el) && (grad(el) || [...el.querySelectorAll('*')].some(grad))) {
          el.removeAttribute('data-om-raster');
          imgs(el).forEach(i => { let n = i; while (n.parentElement && n.parentElement !== el && !grad(n.parentElement) && ![...n.parentElement.children].some(c => c !== n && (grad(c) || c.querySelector('*') && [...c.querySelectorAll('*')].some(grad)))) n = n.parentElement; n.setAttribute('data-om-raster', ''); });
          log.push(['градиент в растр-кадре — растр перенесён на картинки, градиент остаётся редактируемым', el]);
        }
        return;
      }
      el.removeAttribute('data-om-raster');
      if (bgUrl(el)) splitBg(el);
      const targets = new Set(imgs(el).map(i => safeFrame(i, el)));
      targets.forEach(t => t.setAttribute('data-om-raster', ''));
      log.push(['текст в растр-кадре — растр перенесён на картинки', el]);
    });
    document.querySelectorAll('body *').forEach(el => {
      if (el.hasAttribute('data-krok-bg-layer') || el.closest('svg') || !hasText(el)) return;
      if (bgUrl(el) && !el.matches(IMG)) { splitBg(el); log.push(['фон-картинка под текстом — вынесен в отдельный слой без текста', el]); }
      const cs = getComputedStyle(el);
      if (cs.filter !== 'none' || cs.backdropFilter && cs.backdropFilter !== 'none' || cs.mixBlendMode !== 'normal' || cs.maskImage && cs.maskImage !== 'none' || cs.webkitMaskImage && cs.webkitMaskImage !== 'none') {
        el.style.filter = 'none'; el.style.backdropFilter = 'none'; el.style.mixBlendMode = 'normal'; el.style.maskImage = 'none'; el.style.webkitMaskImage = 'none';
        log.push(['эффект на блоке с текстом снят (иначе блок уходит в растр)', el]);
      }
    });
    if (log.length) console.warn('[КРОК export-guard] исправлено:', log);
    return log.length;
  }
  // проверка перед экспортом: пустой массив = можно экспортировать
  window.krokExportCheck = () => { fix(); return [...document.querySelectorAll('[data-om-raster]')].filter(hasText).concat([...document.querySelectorAll('body *')].filter(el => !el.hasAttribute('data-krok-bg-layer') && !el.matches(IMG) && hasText(el) && bgUrl(el))).concat([...document.querySelectorAll('[data-om-raster]')].filter(el => !el.matches(IMG) && !bgUrl(el) && !imgs(el).length)).concat([...document.querySelectorAll('[data-om-raster]')].filter(el => [el, ...el.querySelectorAll('*')].some(n => !n.matches(IMG) && !n.closest(IMG) && /gradient\(/.test(getComputedStyle(n).backgroundImage)))); };
  window.krokExportGuard = fix;
  const run = () => { fix(); new MutationObserver(m => { if (m.every(r => r.target.closest?.('[data-krok-bg-layer]'))) return; clearTimeout(run.t); run.t = setTimeout(fix, 100); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-om-raster', 'style', 'class'] }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  addEventListener('beforeprint', fix);
})();
