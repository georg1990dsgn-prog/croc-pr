/* @ds-bundle: {"format":4,"namespace":"DesignSystem_d74569","components":[{"name":"SculptureColumn","sourcePath":"components/backgrounds/SculptureColumn.jsx"},{"name":"SculpturePanel","sourcePath":"components/backgrounds/SculpturePanel.jsx"},{"name":"SculptureWave","sourcePath":"components/backgrounds/SculptureWave.jsx"},{"name":"SlideBackground","sourcePath":"components/backgrounds/SlideBackground.jsx"},{"name":"WaveStrip","sourcePath":"components/backgrounds/WaveStrip.jsx"},{"name":"BigNumber","sourcePath":"components/cards/BigNumber.jsx"},{"name":"CaseCard","sourcePath":"components/cards/CaseCard.jsx"},{"name":"CaseNumbersCard","sourcePath":"components/cards/CaseNumbersCard.jsx"},{"name":"CaseSummary","sourcePath":"components/cards/CaseSummary.jsx"},{"name":"ClientLogo","sourcePath":"components/cards/ClientLogo.jsx"},{"name":"NumberCaption","sourcePath":"components/cards/NumberCaption.jsx"},{"name":"ProjectExperience","sourcePath":"components/cards/ProjectExperience.jsx"},{"name":"ResultItem","sourcePath":"components/cards/ResultItem.jsx"},{"name":"ResultsCard","sourcePath":"components/cards/ResultsCard.jsx"},{"name":"ResultsPair","sourcePath":"components/cards/ResultsPair.jsx"},{"name":"Tag","sourcePath":"components/cards/Tag.jsx"},{"name":"ExportGuard","sourcePath":"components/export/ExportGuard.jsx"},{"name":"LogoRow","sourcePath":"components/logo-rows/LogoRow.jsx"},{"name":"SpeakerCard","sourcePath":"components/speakers/SpeakerCard.jsx"},{"name":"SpeakerPhoto","sourcePath":"components/speakers/SpeakerPhoto.jsx"},{"name":"SpeakerPortrait","sourcePath":"components/speakers/SpeakerPortrait.jsx"},{"name":"DataTable","sourcePath":"components/tables/DataTable.jsx"}],"sourceHashes":{"assets/export-guard.js":"0dba90171949","components/backgrounds/SculptureColumn.jsx":"3da241dfdd35","components/backgrounds/SculpturePanel.jsx":"12b1f1496c4c","components/backgrounds/SculptureWave.jsx":"fb02d5da3a47","components/backgrounds/SlideBackground.jsx":"9807f7eccd97","components/backgrounds/WaveStrip.jsx":"e882076e0551","components/cards/BigNumber.jsx":"ada2db0644d0","components/cards/CaseCard.jsx":"9ae346695a24","components/cards/CaseNumbersCard.jsx":"7f615c037875","components/cards/CaseSummary.jsx":"50b6d5818731","components/cards/ClientLogo.jsx":"c45988d2241b","components/cards/NumberCaption.jsx":"d09ef6bce318","components/cards/ProjectExperience.jsx":"60fe78215c19","components/cards/ResultItem.jsx":"1966a036467b","components/cards/ResultsCard.jsx":"349925c5aaaa","components/cards/ResultsPair.jsx":"0b8604d293dd","components/cards/Tag.jsx":"ece0e0727876","components/export/ExportGuard.jsx":"a45dd9f875cb","components/logo-rows/LogoRow.jsx":"a3b017477fb0","components/speakers/SpeakerCard.jsx":"000792ea594f","components/speakers/SpeakerPhoto.jsx":"53a2ed6506ed","components/speakers/SpeakerPortrait.jsx":"17e6c1dc3bac","components/tables/DataTable.jsx":"a3139ade6c76"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_d74569 = window.DesignSystem_d74569 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/export-guard.js
try { (() => {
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
  const safeFrame = (img, root) => {
    let n = img;
    while (n.parentElement && n.parentElement !== root && !hasText(n.parentElement)) n = n.parentElement;
    return n;
  };
  // разбить "a, b, c" по запятым верхнего уровня
  const layers = s => {
    const out = [];
    let d = 0,
      cur = '';
    for (const ch of s) {
      if (ch === '(') d++;
      if (ch === ')') d--;
      if (ch === ',' && !d) {
        out.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };
  const pick = (v, i) => {
    const l = layers(v);
    return l[i % l.length] || '';
  };
  function splitBg(el) {
    const cs = getComputedStyle(el),
      all = layers(cs.backgroundImage);
    const idx = all.map((l, i) => i);
    const layer = document.createElement('div');
    if (all.some(l => /url\(/.test(l))) layer.setAttribute('data-om-raster', '');
    layer.setAttribute('data-krok-bg-layer', '');
    Object.assign(layer.style, {
      position: 'absolute',
      inset: '0',
      pointerEvents: 'none',
      zIndex: '0',
      borderRadius: cs.borderRadius,
      overflow: 'hidden',
      backgroundImage: idx.map(i => all[i]).join(', '),
      backgroundSize: idx.map(i => pick(cs.backgroundSize, i)).join(', '),
      backgroundPosition: idx.map(i => pick(cs.backgroundPosition, i)).join(', '),
      backgroundRepeat: idx.map(i => pick(cs.backgroundRepeat, i)).join(', ')
    });
    const rest = all.filter((_, i) => !idx.includes(i));
    el.style.backgroundImage = rest.length ? rest.join(', ') : 'none';
    if (cs.position === 'static') el.style.position = 'relative';
    [...el.children].forEach(c => {
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      if (!c.style.zIndex) c.style.zIndex = '1';
    });
    el.prepend(layer);
  }
  function fix() {
    const log = [];
    // Растр-кадр снимается вместе со всем, что лежит над ним. Если кадр пересекается с любым текстом — растр снимается: картинка уходит обычным <img>.
    const texts = [...document.querySelectorAll(TXT)].filter(t => t.innerText?.trim() && !t.closest('svg'));
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    document.querySelectorAll('[data-om-raster]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (texts.some(t => !el.contains(t) && hit(r, t.getBoundingClientRect()))) {
        el.removeAttribute('data-om-raster');
        el.setAttribute('data-krok-no-raster', '');
        log.push(['растр-кадр под текстом — снят, картинка уходит как <img>', el]);
      }
    });
    document.querySelectorAll('[data-om-raster]').forEach(el => {
      if (!hasText(el) && el.querySelector('img[data-krok-wave]') && imgs(el).every(i => i.hasAttribute('data-krok-wave'))) {
        el.removeAttribute('data-om-raster');
        log.push(['волна — уходит как PNG с прозрачностью', el]);
        return;
      }
      if (!hasText(el)) {
        if (!isImg(el) && !imgs(el).length) {
          el.removeAttribute('data-om-raster');
          log.push(['без картинки — снят', el]);
          return;
        }
        const grad = n => !n.matches(IMG) && !n.closest(IMG) && /gradient\(/.test(getComputedStyle(n).backgroundImage);
        if (!isImg(el) && (grad(el) || [...el.querySelectorAll('*')].some(grad))) {
          el.removeAttribute('data-om-raster');
          imgs(el).forEach(i => {
            let n = i;
            while (n.parentElement && n.parentElement !== el && !grad(n.parentElement) && ![...n.parentElement.children].some(c => c !== n && (grad(c) || c.querySelector('*') && [...c.querySelectorAll('*')].some(grad)))) n = n.parentElement;
            n.setAttribute('data-om-raster', '');
          });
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
      if (bgUrl(el) && !el.matches(IMG)) {
        splitBg(el);
        log.push(['фон-картинка под текстом — вынесен в отдельный слой без текста', el]);
      }
      const cs = getComputedStyle(el);
      if (cs.filter !== 'none' || cs.backdropFilter && cs.backdropFilter !== 'none' || cs.mixBlendMode !== 'normal' || cs.maskImage && cs.maskImage !== 'none' || cs.webkitMaskImage && cs.webkitMaskImage !== 'none') {
        el.style.filter = 'none';
        el.style.backdropFilter = 'none';
        el.style.mixBlendMode = 'normal';
        el.style.maskImage = 'none';
        el.style.webkitMaskImage = 'none';
        log.push(['эффект на блоке с текстом снят (иначе блок уходит в растр)', el]);
      }
    });
    if (log.length) console.warn('[КРОК export-guard] исправлено:', log);
    return log.length;
  }
  // проверка перед экспортом: пустой массив = можно экспортировать
  window.krokExportCheck = () => {
    fix();
    return [...document.querySelectorAll('[data-om-raster]')].filter(hasText).concat([...document.querySelectorAll('body *')].filter(el => !el.hasAttribute('data-krok-bg-layer') && !el.matches(IMG) && hasText(el) && bgUrl(el))).concat([...document.querySelectorAll('[data-om-raster]')].filter(el => !el.matches(IMG) && !bgUrl(el) && !imgs(el).length)).concat([...document.querySelectorAll('[data-om-raster]')].filter(el => [el, ...el.querySelectorAll('*')].some(n => !n.matches(IMG) && !n.closest(IMG) && /gradient\(/.test(getComputedStyle(n).backgroundImage))));
  };
  window.krokExportGuard = fix;
  const run = () => {
    fix();
    new MutationObserver(m => {
      if (m.every(r => r.target.closest?.('[data-krok-bg-layer]'))) return;
      clearTimeout(run.t);
      run.t = setTimeout(fix, 100);
    }).observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-om-raster', 'style', 'class']
    });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  addEventListener('beforeprint', fix);
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/export-guard.js", error: String((e && e.message) || e) }); }

// components/backgrounds/SculptureColumn.jsx
try { (() => {
const KROK_FILES = {
  f655: "f655771802e65f75.webp",
  a9dc: "a9dcb3825a7c583e.webp",
  d55e: "d55e20c4ed9bd9ba.png",
  "0188": "0188831af2aff70a.webp",
  b986: "b986e65758440756.png",
  "68c7": "68c73b6eebfa6942.png"
};
const krokSrc = k => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k];
};
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const useBaked = p => {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    let off = false;
    const im = new Image();
    im.onload = () => {
      try {
        const {
            l,
            t,
            w,
            h,
            m,
            f,
            fw,
            fh
          } = p,
          s = Math.min(2, 2400 / fw),
          c = document.createElement("canvas");
        c.width = Math.round(fw * s);
        c.height = Math.round(fh * s);
        const x = c.getContext("2d");
        x.scale(s, s);
        x.translate(l, t);
        if (m) x.transform(...m.match(/-?[\d.]+/g).map(Number));
        x.beginPath();
        x.rect(0, 0, w, h);
        x.clip();
        if (f === "cover") {
          const k = Math.max(w / im.naturalWidth, h / im.naturalHeight),
            dw = im.naturalWidth * k,
            dh = im.naturalHeight * k;
          x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
        } else {
          const [px, py, sx, sy] = f,
            iw = Math.abs(sx) / 100 * w,
            ih = sy / 100 * h,
            L = (w - iw) * px / 100,
            T = (h - ih) * py / 100;
          if (sx < 0) {
            x.translate(L + iw, T);
            x.scale(-1, 1);
            x.drawImage(im, 0, 0, iw, ih);
          } else x.drawImage(im, L, T, iw, ih);
        }
        const d = c.toDataURL("image/png");
        if (!off) setSrc(d);
      } catch (e) {}
    };
    im.src = krokSrc(p.k);
    return () => {
      off = true;
    };
  }, [p.k, p.l, p.t, p.w, p.h, p.m, String(p.f), p.fw, p.fh]);
  return src;
};
const waveSrc = f => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/waves/", l.href).href : "components/backgrounds/assets/waves/") + f + ".png";
};
// Готовые PNG с прозрачным фоном (кроп и зеркало уже применены) — в PPTX уходят как обычная картинка, без фона.
// Wave is baked into one transparent PNG of the frame size (crop + mirror applied) — exports as a plain PNG, never as a screenshot with background.
const Layer = p => {
  const baked = useBaked(p);
  if (baked) return /*#__PURE__*/React.createElement("img", {
    src: baked,
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: p.fw,
      height: p.fh,
      display: "block",
      maxWidth: "none"
    }
  });
  const {
    k,
    l,
    t,
    w,
    h,
    m,
    f
  } = p;
  let img;
  if (f === "cover") img = /*#__PURE__*/React.createElement("img", {
    src: krokSrc(k),
    alt: "",
    draggable: false,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      display: "block"
    }
  });else {
    const [px, py, sx, sy] = f,
      iw = Math.abs(sx) / 100 * w,
      ih = sy / 100 * h;
    img = /*#__PURE__*/React.createElement("img", {
      src: krokSrc(k),
      alt: "",
      draggable: false,
      style: {
        display: "block",
        maxWidth: "none",
        position: "absolute",
        left: (w - iw) * px / 100,
        top: (h - ih) * py / 100,
        width: iw,
        height: ih,
        transform: sx < 0 ? "scaleX(-1)" : undefined
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: l,
      top: t,
      width: w,
      height: h,
      overflow: "hidden",
      transform: m,
      transformOrigin: "0 0"
    }
  }, img);
};
const V = {
  Default: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 963,
    "h": 1081,
    "m": "matrix(-1,0,0,1,963,0)",
    "f": [84.289, 100, 255.325, 127.475]
  },
  Variant2: {
    "k": "68c7",
    "l": -111,
    "t": 0,
    "w": 1926,
    "h": 1080,
    "f": "cover"
  },
  Variant3: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 963,
    "h": 1081,
    "m": "matrix(-1,0,0,1,963,0)",
    "f": [35.865, 50, -200.295, 100]
  }
};

// figma node: 1:2 "963*1081" (волны.fig)
function SculptureColumn({
  variant = "Default",
  className,
  style
}) {
  const vn = V[variant] ? variant : "Default";
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: "relative",
      width: 963,
      height: 1081,
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: waveSrc("SculptureColumn-" + vn),
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 963,
      height: 1081,
      display: "block",
      maxWidth: "none"
    }
  }));
}
Object.assign(__ds_scope, { SculptureColumn, __ds_default_components_backgrounds_SculptureColumn_l0ldyp: SculptureColumn });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/backgrounds/SculptureColumn.jsx", error: String((e && e.message) || e) }); }

// components/backgrounds/SculpturePanel.jsx
try { (() => {
const KROK_FILES = {
  f655: "f655771802e65f75.webp",
  a9dc: "a9dcb3825a7c583e.webp",
  d55e: "d55e20c4ed9bd9ba.png",
  "0188": "0188831af2aff70a.webp",
  b986: "b986e65758440756.png",
  "68c7": "68c73b6eebfa6942.png"
};
const krokSrc = k => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k];
};
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const useBaked = p => {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    let off = false;
    const im = new Image();
    im.onload = () => {
      try {
        const {
            l,
            t,
            w,
            h,
            m,
            f,
            fw,
            fh
          } = p,
          s = Math.min(2, 2400 / fw),
          c = document.createElement("canvas");
        c.width = Math.round(fw * s);
        c.height = Math.round(fh * s);
        const x = c.getContext("2d");
        x.scale(s, s);
        x.translate(l, t);
        if (m) x.transform(...m.match(/-?[\d.]+/g).map(Number));
        x.beginPath();
        x.rect(0, 0, w, h);
        x.clip();
        if (f === "cover") {
          const k = Math.max(w / im.naturalWidth, h / im.naturalHeight),
            dw = im.naturalWidth * k,
            dh = im.naturalHeight * k;
          x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
        } else {
          const [px, py, sx, sy] = f,
            iw = Math.abs(sx) / 100 * w,
            ih = sy / 100 * h,
            L = (w - iw) * px / 100,
            T = (h - ih) * py / 100;
          if (sx < 0) {
            x.translate(L + iw, T);
            x.scale(-1, 1);
            x.drawImage(im, 0, 0, iw, ih);
          } else x.drawImage(im, L, T, iw, ih);
        }
        const d = c.toDataURL("image/png");
        if (!off) setSrc(d);
      } catch (e) {}
    };
    im.src = krokSrc(p.k);
    return () => {
      off = true;
    };
  }, [p.k, p.l, p.t, p.w, p.h, p.m, String(p.f), p.fw, p.fh]);
  return src;
};
const waveSrc = f => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/waves/", l.href).href : "components/backgrounds/assets/waves/") + f + ".png";
};
// Готовые PNG с прозрачным фоном (кроп и зеркало уже применены) — в PPTX уходят как обычная картинка, без фона.
// Wave is baked into one transparent PNG of the frame size (crop + mirror applied) — exports as a plain PNG, never as a screenshot with background.
const Layer = p => {
  const baked = useBaked(p);
  if (baked) return /*#__PURE__*/React.createElement("img", {
    src: baked,
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: p.fw,
      height: p.fh,
      display: "block",
      maxWidth: "none"
    }
  });
  const {
    k,
    l,
    t,
    w,
    h,
    m,
    f
  } = p;
  let img;
  if (f === "cover") img = /*#__PURE__*/React.createElement("img", {
    src: krokSrc(k),
    alt: "",
    draggable: false,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      display: "block"
    }
  });else {
    const [px, py, sx, sy] = f,
      iw = Math.abs(sx) / 100 * w,
      ih = sy / 100 * h;
    img = /*#__PURE__*/React.createElement("img", {
      src: krokSrc(k),
      alt: "",
      draggable: false,
      style: {
        display: "block",
        maxWidth: "none",
        position: "absolute",
        left: (w - iw) * px / 100,
        top: (h - ih) * py / 100,
        width: iw,
        height: ih,
        transform: sx < 0 ? "scaleX(-1)" : undefined
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: l,
      top: t,
      width: w,
      height: h,
      overflow: "hidden",
      transform: m,
      transformOrigin: "0 0"
    }
  }, img);
};
const V = {
  Default: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1280,
    "h": 1080,
    "m": "matrix(-1,0,0,1,1280,0)",
    "f": [30.642, 50, 150.551, 100]
  },
  Variant2: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1280,
    "h": 1080,
    "m": "matrix(-1,0,0,1,1280,0)",
    "f": [64.47, 15.523, -195.593, 129.917]
  },
  Variant3: {
    "k": "68c7",
    "l": 0,
    "t": 61,
    "w": 1280,
    "h": 1080,
    "f": [39.434, 50, -172.407, 114.517]
  }
};

// figma node: 1:16 "1280*1080" (волны.fig)
function SculpturePanel({
  variant = "Default",
  className,
  style
}) {
  const vn = V[variant] ? variant : "Default";
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: "relative",
      width: 1280,
      height: 1080,
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: waveSrc("SculpturePanel-" + vn),
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1280,
      height: 1080,
      display: "block",
      maxWidth: "none"
    }
  }));
}
Object.assign(__ds_scope, { SculpturePanel, __ds_default_components_backgrounds_SculpturePanel_31an6b: SculpturePanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/backgrounds/SculpturePanel.jsx", error: String((e && e.message) || e) }); }

// components/backgrounds/SculptureWave.jsx
try { (() => {
const KROK_FILES = {
  f655: "f655771802e65f75.webp",
  a9dc: "a9dcb3825a7c583e.webp",
  d55e: "d55e20c4ed9bd9ba.png",
  "0188": "0188831af2aff70a.webp",
  b986: "b986e65758440756.png",
  "68c7": "68c73b6eebfa6942.png"
};
const krokSrc = k => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k];
};
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const useBaked = p => {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    let off = false;
    const im = new Image();
    im.onload = () => {
      try {
        const {
            l,
            t,
            w,
            h,
            m,
            f,
            fw,
            fh
          } = p,
          s = Math.min(2, 2400 / fw),
          c = document.createElement("canvas");
        c.width = Math.round(fw * s);
        c.height = Math.round(fh * s);
        const x = c.getContext("2d");
        x.scale(s, s);
        x.translate(l, t);
        if (m) x.transform(...m.match(/-?[\d.]+/g).map(Number));
        x.beginPath();
        x.rect(0, 0, w, h);
        x.clip();
        if (f === "cover") {
          const k = Math.max(w / im.naturalWidth, h / im.naturalHeight),
            dw = im.naturalWidth * k,
            dh = im.naturalHeight * k;
          x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
        } else {
          const [px, py, sx, sy] = f,
            iw = Math.abs(sx) / 100 * w,
            ih = sy / 100 * h,
            L = (w - iw) * px / 100,
            T = (h - ih) * py / 100;
          if (sx < 0) {
            x.translate(L + iw, T);
            x.scale(-1, 1);
            x.drawImage(im, 0, 0, iw, ih);
          } else x.drawImage(im, L, T, iw, ih);
        }
        const d = c.toDataURL("image/png");
        if (!off) setSrc(d);
      } catch (e) {}
    };
    im.src = krokSrc(p.k);
    return () => {
      off = true;
    };
  }, [p.k, p.l, p.t, p.w, p.h, p.m, String(p.f), p.fw, p.fh]);
  return src;
};
const waveSrc = f => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/waves/", l.href).href : "components/backgrounds/assets/waves/") + f + ".png";
};
// Готовые PNG с прозрачным фоном (кроп и зеркало уже применены) — в PPTX уходят как обычная картинка, без фона.
// Wave is baked into one transparent PNG of the frame size (crop + mirror applied) — exports as a plain PNG, never as a screenshot with background.
const Layer = p => {
  const baked = useBaked(p);
  if (baked) return /*#__PURE__*/React.createElement("img", {
    src: baked,
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: p.fw,
      height: p.fh,
      display: "block",
      maxWidth: "none"
    }
  });
  const {
    k,
    l,
    t,
    w,
    h,
    m,
    f
  } = p;
  let img;
  if (f === "cover") img = /*#__PURE__*/React.createElement("img", {
    src: krokSrc(k),
    alt: "",
    draggable: false,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      display: "block"
    }
  });else {
    const [px, py, sx, sy] = f,
      iw = Math.abs(sx) / 100 * w,
      ih = sy / 100 * h;
    img = /*#__PURE__*/React.createElement("img", {
      src: krokSrc(k),
      alt: "",
      draggable: false,
      style: {
        display: "block",
        maxWidth: "none",
        position: "absolute",
        left: (w - iw) * px / 100,
        top: (h - ih) * py / 100,
        width: iw,
        height: ih,
        transform: sx < 0 ? "scaleX(-1)" : undefined
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: l,
      top: t,
      width: w,
      height: h,
      overflow: "hidden",
      transform: m,
      transformOrigin: "0 0"
    }
  }, img);
};
const V = {
  Default: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1920,
    "h": 741,
    "m": "matrix(1,0,0,-1,0,741)",
    "f": [67.41, 83.341, -116.248, 168.81]
  },
  Variant2: {
    "k": "68c7",
    "l": 780,
    "t": -87.148,
    "w": 1634,
    "h": 916,
    "f": "cover"
  },
  Variant3: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1920,
    "h": 741,
    "m": "matrix(-1,0,0,1,1920,0)",
    "f": [-93.971, 50, 83.113, 120.693]
  }
};

// figma node: 1:9 "1920*741" (волны.fig)
function SculptureWave({
  variant = "Default",
  className,
  style
}) {
  const vn = V[variant] ? variant : "Default";
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: "relative",
      width: 1920,
      height: 741,
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: waveSrc("SculptureWave-" + vn),
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1920,
      height: 741,
      display: "block",
      maxWidth: "none"
    }
  }));
}
Object.assign(__ds_scope, { SculptureWave, __ds_default_components_backgrounds_SculptureWave_1od4som: SculptureWave });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/backgrounds/SculptureWave.jsx", error: String((e && e.message) || e) }); }

// components/backgrounds/WaveStrip.jsx
try { (() => {
const KROK_FILES = {
  f655: "f655771802e65f75.webp",
  a9dc: "a9dcb3825a7c583e.webp",
  d55e: "d55e20c4ed9bd9ba.png",
  "0188": "0188831af2aff70a.webp",
  b986: "b986e65758440756.png",
  "68c7": "68c73b6eebfa6942.png"
};
const krokSrc = k => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k];
};
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const useBaked = p => {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    let off = false;
    const im = new Image();
    im.onload = () => {
      try {
        const {
            l,
            t,
            w,
            h,
            m,
            f,
            fw,
            fh
          } = p,
          s = Math.min(2, 2400 / fw),
          c = document.createElement("canvas");
        c.width = Math.round(fw * s);
        c.height = Math.round(fh * s);
        const x = c.getContext("2d");
        x.scale(s, s);
        x.translate(l, t);
        if (m) x.transform(...m.match(/-?[\d.]+/g).map(Number));
        x.beginPath();
        x.rect(0, 0, w, h);
        x.clip();
        if (f === "cover") {
          const k = Math.max(w / im.naturalWidth, h / im.naturalHeight),
            dw = im.naturalWidth * k,
            dh = im.naturalHeight * k;
          x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
        } else {
          const [px, py, sx, sy] = f,
            iw = Math.abs(sx) / 100 * w,
            ih = sy / 100 * h,
            L = (w - iw) * px / 100,
            T = (h - ih) * py / 100;
          if (sx < 0) {
            x.translate(L + iw, T);
            x.scale(-1, 1);
            x.drawImage(im, 0, 0, iw, ih);
          } else x.drawImage(im, L, T, iw, ih);
        }
        const d = c.toDataURL("image/png");
        if (!off) setSrc(d);
      } catch (e) {}
    };
    im.src = krokSrc(p.k);
    return () => {
      off = true;
    };
  }, [p.k, p.l, p.t, p.w, p.h, p.m, String(p.f), p.fw, p.fh]);
  return src;
};
const waveSrc = f => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/waves/", l.href).href : "components/backgrounds/assets/waves/") + f + ".png";
};
// Готовые PNG с прозрачным фоном (кроп и зеркало уже применены) — в PPTX уходят как обычная картинка, без фона.
// Wave is baked into one transparent PNG of the frame size (crop + mirror applied) — exports as a plain PNG, never as a screenshot with background.
const Layer = p => {
  const baked = useBaked(p);
  if (baked) return /*#__PURE__*/React.createElement("img", {
    src: baked,
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: p.fw,
      height: p.fh,
      display: "block",
      maxWidth: "none"
    }
  });
  const {
    k,
    l,
    t,
    w,
    h,
    m,
    f
  } = p;
  let img;
  if (f === "cover") img = /*#__PURE__*/React.createElement("img", {
    src: krokSrc(k),
    alt: "",
    draggable: false,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      display: "block"
    }
  });else {
    const [px, py, sx, sy] = f,
      iw = Math.abs(sx) / 100 * w,
      ih = sy / 100 * h;
    img = /*#__PURE__*/React.createElement("img", {
      src: krokSrc(k),
      alt: "",
      draggable: false,
      style: {
        display: "block",
        maxWidth: "none",
        position: "absolute",
        left: (w - iw) * px / 100,
        top: (h - ih) * py / 100,
        width: iw,
        height: ih,
        transform: sx < 0 ? "scaleX(-1)" : undefined
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: l,
      top: t,
      width: w,
      height: h,
      overflow: "hidden",
      transform: m,
      transformOrigin: "0 0"
    }
  }, img);
};
const V = {
  Variant4: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1920,
    "h": 741,
    "m": "matrix(1,0,0,-1,0,359)",
    "f": [69.647, 242.66, -85.199, 123.722]
  },
  Variant7: {
    "k": "68c7",
    "l": 780,
    "t": -174,
    "w": 1634,
    "h": 916,
    "f": "cover"
  },
  Variant8: {
    "k": "b986",
    "l": 0,
    "t": 0,
    "w": 1920,
    "h": 741,
    "m": "matrix(-1,0,0,1,1920,-138)",
    "f": [-93.971, 50, 83.113, 120.693]
  }
};

// figma node: 1:23 "1920*359" (волны.fig)
function WaveStrip({
  variant = "Variant7",
  className,
  style
}) {
  const vn = V[variant] ? variant : "Variant7";
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: "relative",
      width: 1920,
      height: 359,
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: waveSrc("WaveStrip-" + vn),
    alt: "",
    draggable: false,
    "data-krok-wave": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1920,
      height: 359,
      display: "block",
      maxWidth: "none"
    }
  }));
}
Object.assign(__ds_scope, { WaveStrip, __ds_default_components_backgrounds_WaveStrip_p8iwtd: WaveStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/backgrounds/WaveStrip.jsx", error: String((e && e.message) || e) }); }

// components/backgrounds/SlideBackground.jsx
try { (() => {
// figma node: 3:38 4 (14 variants; Variant15 removed)

// figma: фон.fig → component set "4" (15 variants), 1920×1080
const C = {
  green: "#00C573",
  dark: "#023932",
  light: "#EBEFF3",
  white: "#FFFFFF"
};
const GRAD = "linear-gradient(40.348deg, rgb(0,43,49) 19.01%, rgb(0,197,115) 40.74%, rgb(8,72,60) 90.52%)";
const SHADE = "linear-gradient(49.574deg, rgba(4,25,19,0.16) 24.99%, rgb(4,25,19) 78.37%)";
const PHOTO_SHADE = "linear-gradient(224.666deg, rgba(0,0,0,0) -9.23%, rgb(0,7,6) 96.83%)";
const PANEL_SHADE = "linear-gradient(213.303deg, rgba(2,57,50,0) 6.77%, rgb(2,57,50) 87.26%)";
const RAIL = "M 40 672 C 40 695.156 56.397 714.481 78.214 719 L 1924.5 719 L 1924.5 721 L 78.214 721 C 56.397 725.519 40 744.844 40 768 L 40 1080 L 0 1080 L 0 0 L 40 0 L 40 672 Z";
const STAR = "M 48 96 C 48 69.49 26.51 48 0 48 C 26.51 48 48 26.51 48 0 C 48 26.51 69.49 48 96 48 C 69.49 48 48 69.49 48 96 Z";
const KROK_FILES = {
  f655: "f655771802e65f75.webp",
  a9dc: "a9dcb3825a7c583e.webp",
  d55e: "d55e20c4ed9bd9ba.png",
  "0188": "0188831af2aff70a.webp",
  b986: "b986e65758440756.png",
  "68c7": "68c73b6eebfa6942.png"
};
const krokSrc = k => {
  const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find(n => /styles\.css(\?|$)/.test(n.href));
  return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k];
};
const abs = s => ({
  position: "absolute",
  ...s
});
const Grad = ({
  left = -348.413,
  top = -365.627,
  transform
}) => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left,
    top,
    width: 2558.919,
    height: 1739.146,
    background: GRAD,
    transform,
    transformOrigin: "0 0"
  })
});
const Shade = ({
  transform = "matrix(-1,0,0,1,2339.901,-364.016)",
  left = 0,
  top = 0
}) => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left,
    top,
    width: 3091.814,
    height: 1737.535,
    background: SHADE,
    transform,
    transformOrigin: "0 0"
  })
});
// Фото/волна — всегда <img> (не CSS-фон), чтобы при экспорте картинка шла отдельно и с прозрачностью.
const Img = ({
  k,
  box,
  bg = {},
  flipX,
  photo
}) => {
  const W = box.width,
    H = box.height,
    sz = String(bg.backgroundSize || "cover"),
    m = sz.match(/([\d.]+)%\s+([\d.]+)%/);
  let st = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center"
  };
  if (m && !photo) {
    const iw = +m[1] / 100 * W,
      ih = +m[2] / 100 * H,
      pp = String(bg.backgroundPosition || "50% 50%").match(/([\d.]+)%\s+([\d.]+)%/) || [0, 50, 50];
    st = {
      position: "absolute",
      left: (W - iw) * pp[1] / 100,
      top: (H - ih) * pp[2] / 100,
      width: iw,
      height: ih
    };
  }
  return /*#__PURE__*/React.createElement("div", {
    style: abs({
      ...box,
      overflow: "hidden",
      transformOrigin: "0 0"
    })
  }, /*#__PURE__*/React.createElement("img", {
    src: photo || krokSrc(k),
    alt: "",
    draggable: false,
    style: {
      display: "block",
      maxWidth: "none",
      ...st,
      transform: flipX ? "scaleX(-1)" : undefined
    }
  }));
};
const Rail = ({
  flip
}) => /*#__PURE__*/React.createElement("svg", {
  width: 1924.5,
  height: 1080,
  viewBox: "0 0 1924.5 1080",
  style: abs({
    left: 0,
    top: 0,
    transform: flip ? "matrix(1,0,0,-1,0,1080)" : undefined,
    transformOrigin: "0 0"
  })
}, /*#__PURE__*/React.createElement("path", {
  d: RAIL,
  fill: C.green
}));
const Rect = s => /*#__PURE__*/React.createElement("div", {
  style: abs(s)
});
const Star = ({
  top
}) => /*#__PURE__*/React.createElement("svg", {
  width: 96,
  height: 96,
  viewBox: "0 0 96 96",
  style: abs({
    left: 1232,
    top
  })
}, /*#__PURE__*/React.createElement("path", {
  d: STAR,
  fill: C.dark
}));
// Sculptural wave image used in Variant6 / Variant9 / Variant11 / Variant12 / Variant13 / Variant14 / Variant15
// "right": закрывающий слайд (фрейм «32») — Default crop of b986 shifted to x=800 and mirrored horizontally; the 1920×741 frame and slide edge crop it.
const WaveRight = () => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left: 800,
    top: 0,
    width: 1920,
    height: 741,
    overflow: "hidden",
    transform: "matrix(1,0,0,-1,0,741)",
    transformOrigin: "0 0"
  })
}, /*#__PURE__*/React.createElement("img", {
  src: krokSrc("b986"),
  alt: "",
  draggable: false,
  style: abs({
    display: "block",
    maxWidth: "none",
    left: (1920 - 2231.96) * 0.6741,
    top: (741 - 1250.88) * 0.83341,
    width: 2231.96,
    height: 1250.88,
    transform: "scaleX(-1)"
  })
}));
const WaveTop = ({
  variant = "Default"
}) => variant === "right" ? /*#__PURE__*/React.createElement(WaveRight, null) : /*#__PURE__*/React.createElement(__ds_scope.SculptureWave, {
  variant: variant,
  style: abs({
    left: 0,
    top: 0
  })
});
const WavePanel = ({
  left,
  top,
  width,
  height,
  variant = "Variant2"
}) => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left,
    top,
    width,
    height,
    overflow: "hidden"
  })
}, /*#__PURE__*/React.createElement(__ds_scope.SculpturePanel, {
  variant: variant,
  style: {
    transform: `scale(${width / 1280},${height / 1080})`,
    transformOrigin: "0 0"
  }
}));

// Each variant = три слоя: base (фон) → image (сменная волна/фото) → over (затемнение, полосы, разделитель, звёзды).
const FULL = {
  left: -4,
  top: 0,
  width: 1928,
  height: 1080
};
const COVER = {
  backgroundPosition: "center",
  backgroundSize: "cover"
};
const P9 = ch => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left: 0,
    top: 0,
    width: 1280,
    height: 1080,
    overflow: "hidden",
    borderRadius: "0px 48px 48px 0px"
  })
}, ch);
const P11 = ch => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left: 0,
    top: 0,
    width: 730,
    height: 1080,
    overflow: "hidden",
    borderRadius: "0px 48px 48px 0px",
    transform: "matrix(-1,0,0,1,2010,0)",
    transformOrigin: "0 0"
  })
}, ch);
const P12 = ch => /*#__PURE__*/React.createElement("div", {
  style: abs({
    left: 0,
    top: 0,
    width: 1280,
    height: 1080,
    overflow: "hidden",
    borderRadius: "0px 48px 0px 0px"
  })
}, ch);
const G9 = () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, {
  left: -928.499,
  top: -330
}), /*#__PURE__*/React.createElement(Shade, {
  transform: "matrix(-1,0,0,1,1759.814,-328.390)"
}));
const V = {
  Default: {
    bg: C.green,
    base: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, null), /*#__PURE__*/React.createElement(Shade, null), /*#__PURE__*/React.createElement(Rail, null))
  },
  Variant2: {
    bg: C.green,
    base: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, null), /*#__PURE__*/React.createElement(Shade, null), /*#__PURE__*/React.createElement(Rail, {
      flip: true
    }))
  },
  Variant3: {
    bg: C.green,
    image: o => /*#__PURE__*/React.createElement(Img, {
      k: "f655",
      photo: o.photo,
      box: FULL,
      bg: COVER
    }),
    over: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      background: PHOTO_SHADE
    }), /*#__PURE__*/React.createElement(Rail, {
      flip: true
    }))
  },
  Variant4: {
    bg: C.green,
    image: o => /*#__PURE__*/React.createElement(Img, {
      k: "a9dc",
      photo: o.photo,
      box: FULL,
      bg: COVER
    }),
    over: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      background: PHOTO_SHADE
    }), /*#__PURE__*/React.createElement(Rail, null))
  },
  Variant5: {
    bg: C.green,
    image: o => /*#__PURE__*/React.createElement(Img, {
      k: "d55e",
      photo: o.photo,
      box: FULL,
      bg: {
        backgroundPosition: "50% 0%",
        backgroundSize: "115.194% 75.093%"
      }
    }),
    over: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 720,
      width: 1920,
      height: 360,
      background: C.light
    }), /*#__PURE__*/React.createElement(Rail, null))
  },
  Variant6: {
    bg: C.green,
    base: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, null), /*#__PURE__*/React.createElement(Shade, null)),
    image: o => /*#__PURE__*/React.createElement(WaveTop, {
      variant: o.wave
    }),
    over: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 720,
      width: 1920,
      height: 360,
      background: C.light
    }), /*#__PURE__*/React.createElement(Rail, null))
  },
  Variant7: {
    bg: C.dark
  },
  Variant8: {
    bg: C.light
  },
  Variant9: {
    bg: C.light,
    base: () => P9(/*#__PURE__*/React.createElement(G9, null)),
    image: o => P9(/*#__PURE__*/React.createElement(WavePanel, {
      variant: o.panelWave || "Variant2",
      left: 0,
      top: 0,
      width: 1280,
      height: 1080
    })),
    over: () => P9(/*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 0,
      width: 1280,
      height: 1080,
      background: PANEL_SHADE
    }))
  },
  Variant10: {
    bg: C.white,
    image: o => /*#__PURE__*/React.createElement("div", {
      style: abs({
        left: 0,
        top: 0,
        width: 640,
        height: 1080,
        overflow: "hidden",
        transform: "matrix(-1,0,0,1,1920,0)",
        transformOrigin: "0 0"
      })
    }, /*#__PURE__*/React.createElement(Img, {
      k: "0188",
      photo: o.photo,
      box: {
        left: 0,
        top: 0,
        width: 652,
        height: 1163,
        transform: "matrix(-1,0,0,1,653,-49)"
      },
      bg: COVER
    })),
    over: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Star, {
      top: -48
    }), /*#__PURE__*/React.createElement(Star, {
      top: 1032
    }))
  },
  Variant11: {
    bg: C.light,
    base: () => P11(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, {
      left: 0,
      top: 0,
      transform: "matrix(-1,0,0,1,1962,-330)"
    }), /*#__PURE__*/React.createElement(Shade, {
      left: -32.814,
      top: -306,
      transform: "none"
    }))),
    image: o => o.sculpture !== false ? P11(/*#__PURE__*/React.createElement(WavePanel, {
      variant: o.panelWave || "Variant2",
      left: -316,
      top: -35,
      width: 1362,
      height: 1149
    })) : null
  },
  Variant12: {
    bg: C.light,
    base: () => P12(/*#__PURE__*/React.createElement(G9, null)),
    image: o => P12(/*#__PURE__*/React.createElement(WavePanel, {
      variant: o.panelWave || "Variant2",
      left: 0,
      top: 0,
      width: 1280,
      height: 1080
    }))
  },
  Variant13: {
    bg: C.green,
    base: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, {
      top: -802
    }), /*#__PURE__*/React.createElement(Shade, null), /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 359,
      width: 1920,
      height: 721,
      background: C.light
    }), /*#__PURE__*/React.createElement(Rail, {
      flip: true
    })),
    image: o => /*#__PURE__*/React.createElement(__ds_scope.WaveStrip, {
      variant: o.strip || "Variant7",
      style: abs({
        left: 0,
        top: 0
      })
    })
  },
  Variant14: {
    bg: C.green,
    base: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Grad, {
      top: -586
    }), /*#__PURE__*/React.createElement(Shade, null), /*#__PURE__*/React.createElement(Rect, {
      left: 0,
      top: 0,
      width: 1920,
      height: 721,
      background: C.light
    }), /*#__PURE__*/React.createElement(Rail, null)),
    image: o => /*#__PURE__*/React.createElement(__ds_scope.WaveStrip, {
      variant: o.strip || "Variant7",
      style: abs({
        left: 0,
        top: 721
      })
    })
  }
};
function SlideBackground({
  variant = "Default",
  sculpture,
  wave = "Default",
  panelWave,
  strip,
  photo,
  layer = "all",
  children,
  className,
  style
}) {
  const v = V[variant] || V.Default;
  const o = {
    sculpture,
    wave,
    panelWave,
    strip,
    photo
  };
  const show = k => layer === "all" || layer === k;
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: "relative",
      width: 1920,
      height: 1080,
      overflow: "hidden",
      backgroundColor: show("base") ? v.bg : "transparent",
      ...style
    }
  }, show("base") && v.base && v.base(o), show("image") && v.image && /*#__PURE__*/React.createElement("div", {
    "data-krok-wave-frame": "",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      overflow: "hidden",
      pointerEvents: "none"
    }
  }, v.image(o)), show("over") && v.over && v.over(o), children != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0
    }
  }, children));
}
Object.assign(__ds_scope, { SlideBackground, __ds_default_components_backgrounds_SlideBackground_1kpfze5: SlideBackground });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/backgrounds/SlideBackground.jsx", error: String((e && e.message) || e) }); }

// components/cards/BigNumber.jsx
try { (() => {
// figma node: 0:143 Frame 2087327146 (6 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function BigNumber(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "frame 2087327174"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 184,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.2000000476837158,
      color: "rgb(0,126,118)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "500"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 18,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? "Плановое количество пользователей SRM, в т. ч. внешние контрагенты\r"));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 432,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 104,
      lineHeight: 1.2000000476837158,
      color: "rgb(231,252,113)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "99+"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? "Заказчиков мигрировали на решения из реестра  российского ПО и решений на базе Open Source"));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 461,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 80,
      lineHeight: 1.2000000476837158,
      color: "rgb(231,252,113)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "12 лет"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? "Занимаемся решениями по системам автоматизации"));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 56,
      lineHeight: 1.2000000476837158,
      color: "rgb(231,252,113)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "12 лет"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? /*#__PURE__*/React.createElement(React.Fragment, null, "\u0417\u0430\u043D\u0438\u043C\u0430\u0435\u043C\u0441\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F\u043C\u0438", /*#__PURE__*/React.createElement("br", null), "\u043F\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0446\u0438\u0438")));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.2000000476837158,
      color: "rgb(231,252,113)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "01"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text2 ?? "Заголовок"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 18,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text3 ?? /*#__PURE__*/React.createElement(React.Fragment, null, "\u0417\u0430\u043D\u0438\u043C\u0430\u0435\u043C\u0441\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F\u043C\u0438", /*#__PURE__*/React.createElement("br", null), "\u043F\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C", /*#__PURE__*/React.createElement("br", null), "\u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0446\u0438\u0438"))));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 37.108,
    height: 37.108,
    viewBox: "0 0 37.108 37.108",
    fill: "none",
    style: {
      position: "relative",
      width: 37.108,
      height: 37.108,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 18.553 C 2.437 18.553 4.849 18.073 7.1 17.141 C 9.351 16.209 11.397 14.842 13.12 13.119 C 14.843 11.397 16.209 9.351 17.142 7.1 C 18.074 4.849 18.554 2.437 18.554 0 C 18.554 2.437 19.033 4.849 19.965 7.101 C 20.898 9.352 22.264 11.397 23.987 13.12 C 25.71 14.843 27.756 16.21 30.007 17.142 C 32.259 18.075 34.671 18.554 37.108 18.554 L 37.106 18.553 C 34.67 18.553 32.257 19.033 30.006 19.966 C 27.755 20.898 25.71 22.265 23.987 23.988 C 22.264 25.711 20.898 27.757 19.966 30.008 C 19.033 32.259 18.554 34.672 18.554 37.108 L 18.553 37.106 C 18.553 32.186 16.598 27.467 13.119 23.988 C 9.639 20.509 4.92 18.553 0 18.553 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "Заголовок"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 18,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? /*#__PURE__*/React.createElement(React.Fragment, null, "\u0417\u0430\u043D\u0438\u043C\u0430\u0435\u043C\u0441\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F\u043C\u0438", /*#__PURE__*/React.createElement("br", null), "\u043F\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0446\u0438\u0438"))));
  const __impls = {
    // figma: Property 1=Frame 2087327174
    "property1=frame 2087327174": __body0,
    // figma: Property 1=Variant2
    "property1=variant2": __body1,
    // figma: Property 1=Frame 2087327169
    "property1=frame 2087327169": __body2,
    // figma: Property 1=Variant4
    "property1=variant4": __body3,
    // figma: Property 1=Variant5
    "property1=variant5": __body4,
    // figma: Property 1=Variant6
    "property1=variant6": __body5
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { BigNumber, __ds_default_components_cards_BigNumber_rlvze9: BigNumber });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/BigNumber.jsx", error: String((e && e.message) || e) }); }

// components/cards/ClientLogo.jsx
try { (() => {
// figma node: 0:16 Component 4 (7 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function ClientLogo(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "inferit 1"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 41,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-1dff3abf874e6b80",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 255,
      height: 41
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-2c2e679572210ac7",
    style: {
      position: "absolute",
      left: 29,
      top: -75,
      width: 196,
      height: 196
    }
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-a08e1cdbe65e28fa",
    style: {
      position: "absolute",
      left: 91,
      top: 0,
      width: 72.551,
      height: 45
    }
  }));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 2,
      width: 255,
      height: 41
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-1dff3abf874e6b80",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 255,
      height: 41
    }
  })));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-88b3a5ceb4c6c5e0",
    style: {
      position: "absolute",
      left: 40,
      top: -21,
      width: 174,
      height: 87
    }
  }));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      color: "rgb(60,100,172)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 15,
      top: 0,
      width: 225,
      height: 45,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 60.721,
    height: 45,
    viewBox: "0 0 60.721 45",
    fill: "none",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 60.721,
      height: 45
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 30.182 18.544 C 30.182 18.459 30.267 18.459 30.267 18.374 C 30.267 18.459 30.182 18.544 30.182 18.544 Z M 58.764 8.932 L 34.945 8.932 C 33.84 8.847 32.904 9.357 32.564 10.463 L 30.182 18.544 L 31.883 9.272 C 32.223 8.081 33.159 7.656 34.265 7.656 L 36.647 7.656 L 37.753 2.637 C 38.178 1.106 37.753 0 36.051 0 L 24.227 0 C 24.993 0 25.163 0.936 24.908 1.786 L 22.271 13.355 L 18.358 13.355 L 20.739 2.637 C 21.165 1.106 20.739 0 19.038 0 L 7.129 0 C 7.894 0 8.065 0.936 7.809 1.786 L 0.153 35.643 C -0.272 37.174 0.153 38.28 1.855 38.28 L 13.849 38.28 C 13.083 38.28 12.913 37.344 13.169 36.493 L 16.401 22.117 L 20.314 22.117 L 17.252 35.643 C 16.826 37.174 17.252 38.28 18.953 38.28 L 30.947 38.28 C 30.182 38.28 30.012 37.344 30.267 36.493 L 34.52 17.694 L 38.348 17.694 L 32.819 42.363 C 32.393 43.894 32.819 45 34.52 45 L 46.514 45 C 45.749 45 45.579 44.064 45.834 43.214 L 51.618 17.694 L 56.042 17.694 C 57.148 17.779 58.083 17.268 58.424 16.163 L 60.721 8.166 C 60.465 8.762 59.104 8.932 58.764 8.932 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 19.055,
    height: 16.843,
    viewBox: "0 0 19.055 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 55.872,
      top: 23.478,
      width: 19.055,
      height: 16.843
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 19.055 0 C 18.034 0.681 17.694 1.616 17.439 2.637 L 14.802 14.206 C 14.546 15.227 14.546 16.163 15.227 16.843 L 8.847 16.843 C 9.868 16.163 10.208 15.227 10.378 14.206 L 11.569 9.017 L 7.146 9.017 L 5.955 14.206 C 5.699 15.227 5.614 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.423 1.616 4.423 0.681 3.743 0 L 10.123 0 C 9.102 0.681 8.762 1.616 8.592 2.637 L 7.656 6.635 L 12.079 6.635 L 13.015 2.637 C 13.27 1.616 13.27 0.681 12.59 0 L 19.055 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 18.527,
    height: 17.779,
    viewBox: "0 0 18.527 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 74.602,
      top: 23.053,
      width: 18.527,
      height: 17.779
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 8.066 15.142 C 9.767 15.142 12.404 13.951 13.34 9.612 C 14.106 6.125 13.51 2.552 10.533 2.552 C 8.406 2.552 5.854 4.083 4.919 8.336 C 3.898 13.1 5.854 15.142 8.066 15.142 Z M 11.384 0 C 16.828 0 19.38 3.743 18.274 8.762 C 17.168 13.696 12.83 17.779 7.13 17.779 C 1.005 17.779 -0.696 13.27 0.24 9.017 C 1.176 4.423 5.344 0 11.384 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 15.354,
    height: 16.843,
    viewBox: "0 0 15.354 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 92.281,
      top: 23.394,
      width: 15.354,
      height: 16.843
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 11.314 0.085 C 14.291 0.085 15.822 2.042 15.227 4.679 C 14.376 8.422 10.633 10.123 7.231 9.698 C 9.017 8.932 10.038 7.656 10.463 5.785 C 10.974 3.403 9.953 2.552 8.847 2.552 L 8.592 2.552 L 5.955 14.206 C 5.699 15.227 5.699 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.616 14.206 L 4.253 2.637 C 4.509 1.616 4.594 0.681 3.913 0 L 11.314 0 L 11.314 0.085 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.996,
    height: 17.779,
    viewBox: "0 0 14.996 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 107.398,
      top: 22.968,
      width: 14.996,
      height: 17.779
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 14.401 3.998 C 13.465 3.232 12.275 2.637 10.828 2.637 C 6.32 2.637 5.215 7.486 5.044 8.251 C 3.683 14.376 6.916 15.142 8.872 15.142 C 10.319 15.142 12.7 14.376 14.487 13.526 L 12.615 16.928 C 11.425 17.353 9.808 17.779 7.341 17.779 C 1.301 17.779 -0.825 13.611 0.28 8.847 C 1.471 3.743 5.895 0 11.084 0 C 12.53 0 13.891 0.17 14.996 0.51 L 14.401 3.998 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 19.395,
    height: 16.928,
    viewBox: "0 0 19.395 16.928",
    fill: "none",
    style: {
      position: "absolute",
      left: 121.712,
      top: 23.478,
      width: 19.395,
      height: 16.928
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.123 0 C 9.101 0.681 8.761 1.616 8.506 2.637 L 6.634 10.973 L 14.546 0.085 L 19.395 0.085 C 18.373 0.766 18.034 1.701 17.864 2.722 L 15.226 14.291 C 14.971 15.312 14.971 16.248 15.652 16.928 L 9.271 16.928 C 10.293 16.248 10.632 15.312 10.803 14.291 L 12.674 6.04 L 4.763 16.928 L 0 16.928 C 1.02 16.248 1.36 15.312 1.531 14.291 L 4.168 2.722 C 4.338 1.701 4.422 0.766 3.743 0.085 L 10.123 0.085 L 10.123 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 13.951,
    height: 16.928,
    viewBox: "0 0 13.951 16.928",
    fill: "none",
    style: {
      position: "absolute",
      left: 148.68,
      top: 23.478,
      width: 13.951,
      height: 16.928
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 12.25 3.743 C 12.079 2.807 11.144 2.807 10.464 2.807 L 8.933 2.807 L 6.38 14.291 C 6.124 15.312 6.124 16.248 6.805 16.928 L 0.425 16.928 C 1.447 16.248 1.786 15.312 1.956 14.291 L 4.509 2.807 L 2.978 2.807 C 1.872 2.807 0.85 3.232 0 3.913 L 1.786 0 C 1.956 0.085 2.127 0.085 2.382 0.085 L 13.356 0.085 C 13.61 0.085 13.781 0.085 13.951 0 L 12.25 3.743 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 15.524,
    height: 16.843,
    viewBox: "0 0 15.524 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 160.418,
      top: 23.394,
      width: 15.524,
      height: 16.843
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 11.484 0.085 C 14.461 0.085 15.992 2.042 15.397 4.679 C 14.546 8.422 10.803 10.123 7.316 9.698 C 9.101 8.932 10.123 7.656 10.548 5.785 C 11.059 3.403 10.037 2.552 8.847 2.552 L 8.592 2.552 L 5.955 14.206 C 5.699 15.227 5.614 16.163 6.38 16.843 L 0 16.843 C 1.02 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.424 1.616 4.508 0.681 3.743 0 L 11.484 0 L 11.484 0.085 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 17.439,
    height: 16.843,
    viewBox: "0 0 17.439 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 172.072,
      top: 23.478,
      width: 17.439,
      height: 16.843
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.889 9.357 L 10.378 4.253 L 7.486 9.357 L 10.889 9.357 Z M 14.462 0 L 16.163 13.866 C 16.418 15.907 17.099 16.588 17.439 16.843 L 10.038 16.843 C 10.803 16.503 11.314 15.822 11.484 15.142 C 11.569 14.887 11.569 14.291 11.484 14.121 L 11.229 11.739 L 6.38 11.739 L 5.019 14.121 C 4.849 14.461 4.593 14.887 4.509 15.312 C 4.423 15.652 4.338 16.248 4.934 16.843 L 0 16.843 C 1.106 15.907 1.701 15.227 2.382 13.866 L 8.677 2.637 C 8.932 2.297 9.102 1.871 9.187 1.361 C 9.272 0.936 9.187 0.51 8.592 0 L 14.462 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 18.970,
    height: 16.843,
    viewBox: "0 0 18.970 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 190.446,
      top: 23.478,
      width: 18.97,
      height: 16.843
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 18.97 0 C 17.949 0.681 17.608 1.616 17.439 2.637 L 14.802 14.206 C 14.546 15.227 14.462 16.163 15.227 16.843 L 8.847 16.843 C 9.867 16.163 10.208 15.227 10.378 14.206 L 11.569 9.017 L 7.146 9.017 L 5.955 14.206 C 5.699 15.227 5.699 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.424 1.616 4.509 0.681 3.743 0 L 10.123 0 C 9.188 0.681 8.761 1.616 8.592 2.637 L 7.656 6.635 L 12.079 6.635 L 13.015 2.637 C 13.271 1.616 13.356 0.681 12.59 0 L 18.97 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.998,
    height: 17.779,
    viewBox: "0 0 14.998 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 209.052,
      top: 22.968,
      width: 14.998,
      height: 17.779
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 14.401 3.998 C 13.467 3.232 12.19 2.637 10.83 2.637 C 6.321 2.637 5.215 7.486 5.045 8.251 C 3.684 14.376 6.916 15.142 8.873 15.142 C 10.319 15.142 12.7 14.376 14.487 13.526 L 12.616 16.928 C 11.425 17.353 9.808 17.779 7.341 17.779 C 1.302 17.779 -0.825 13.611 0.28 8.847 C 1.472 3.743 5.895 0 11.085 0 C 12.531 0 13.806 0.17 14.998 0.51 L 14.401 3.998 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 7.995,
    height: 3.232,
    viewBox: "0 0 7.995 3.232",
    fill: "none",
    style: {
      position: "absolute",
      left: 141.109,
      top: 30.624,
      width: 7.995,
      height: 3.232
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 7.06 0.17 L 1.786 0.17 C 1.106 0.17 0.851 0.34 0.681 0.766 L 0 3.232 C 0 3.232 0.17 3.062 0.935 3.062 L 6.21 3.062 C 6.889 3.062 7.145 2.892 7.316 2.467 L 7.995 0 C 7.995 0.085 7.825 0.17 7.06 0.17 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 255,
      height: 45,
      overflow: "hidden",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-7d612ad151081642",
    style: {
      position: "absolute",
      left: -9,
      top: -17,
      width: 278.792,
      height: 76.585
    }
  }));
  const __impls = {
    // figma: Property 1=Inferit 1
    "property1=inferit 1": __body0,
    // figma: Property 1=kraftway
    "property1=kraftway": __body1,
    // figma: Property 1=Звезда
    "property1=звезда": __body2,
    // figma: Property 1=Инферит
    "property1=инферит": __body3,
    // figma: Property 1=RAIDIX
    "property1=raidix": __body4,
    // figma: Property 1=Норси-транс
    "property1=норси-транс": __body5,
    // figma: Property 1=Гравитон
    "property1=гравитон": __body6
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { ClientLogo, __ds_default_components_cards_ClientLogo_1sew52e: ClientLogo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ClientLogo.jsx", error: String((e && e.message) || e) }); }

// components/cards/NumberCaption.jsx
try { (() => {
// figma node: 0:137 Frame 2087327169 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function NumberCaption(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 232,
      borderRadius: 32,
      backgroundColor: "rgb(235,239,243)",
      display: "flex",
      flexDirection: "column",
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.BigNumber, {
    style: {
      position: "relative",
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    },
    property1: "frame 2087327174"
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 232,
      borderRadius: 32,
      backgroundColor: "rgb(235,239,243)",
      display: "flex",
      flexDirection: "column",
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 181.333,
      height: 32,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ClientLogo, {
    style: {
      transform: "scale(0.711, 0.711)",
      transformOrigin: "0 0"
    },
    property1: "гравитон"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 18,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text1 ?? "Плановое количество пользователей SRM, в т. ч. внешние контрагенты\r"));
  const __impls = {
    // figma: Property 1=Default
    "property1=default": __body0,
    // figma: Property 1=Variant2
    "property1=variant2": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { NumberCaption, __ds_default_components_cards_NumberCaption_10mezn1: NumberCaption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/NumberCaption.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProjectExperience.jsx
try { (() => {
// figma node: 0:111 Frame 2087327165
function ProjectExperience(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 839,
      overflow: "hidden",
      borderRadius: 24,
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      borderRadius: "inherit",
      background: "var(--krok-gradient-project)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 48,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text1 ?? "Проектный опыт\r"));
}
Object.assign(__ds_scope, { ProjectExperience, __ds_default_components_cards_ProjectExperience_1b57i5x: ProjectExperience });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProjectExperience.jsx", error: String((e && e.message) || e) }); }

// components/cards/ResultItem.jsx
try { (() => {
// figma node: 0:116 Frame 2087327168
function ResultItem(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 426,
      borderRadius: 32,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 378,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, props.text1 ?? "Интегрированы системы телефонии, ВКС и позиционирования мобильных устройств"));
}
Object.assign(__ds_scope, { ResultItem, __ds_default_components_cards_ResultItem_1xm8u84: ResultItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ResultItem.jsx", error: String((e && e.message) || e) }); }

// components/cards/CaseCard.jsx
try { (() => {
const DEFAULT_RESULTS = ["Интегрированы системы телефонии, ВКС и позиционирования мобильных устройств", "Развернута Wi-Fi инфраструктура на базе Maipu для складов по всей России с сегментацией доступа и сертификатной аутентификацией ТСД", "Обеспечено стабильное покрытие и непрерывная работа терминалов сбора данных"];

// figma node: 4:127 "Property 1=4, Property 2=Frame 2087327166" (up.fig)
function CaseCard(_p = {}) {
  const props = _p;
  const results = props.results ?? DEFAULT_RESULTS;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 1120,
      height: 630,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 622,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 407,
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1.2,
      color: "rgb(0,197,115)",
      flexShrink: 0
    }
  }, props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      alignSelf: "stretch",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      whiteSpace: "pre-line"
    }
  }, props.text2 ?? "После ухода зарубежного вендора была реализована замена Wi-Fi инфраструктуры на складских комплексах по всей России без остановки операционных процессов.\nЗа 3 недели выполнено радиообследование, радиопланирование и проектирование сети с учетом сложной складской среды: высокие стеллажи, длинные пролеты и нестабильные условия распространения сигнала.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 426,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      justifyContent: "center",
      alignItems: "flex-start",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, results.map((t, i) => /*#__PURE__*/React.createElement(__ds_scope.ResultItem, {
    key: i,
    text1: t,
    style: {
      position: "relative",
      width: 426,
      minHeight: 164,
      flexShrink: 0
    }
  }))));
}
Object.assign(__ds_scope, { CaseCard, __ds_default_components_cards_CaseCard_13bao4s: CaseCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CaseCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/ResultsCard.jsx
try { (() => {
// figma node: 0:49 Component 1 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function ResultsCard(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "frame 2087327139"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 880,
      borderRadius: 48,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 752,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "Бизнес-результаты\r"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      whiteSpace: "nowrap"
    }
  }, props.text2 ?? "01"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 555,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, props.text3 ?? "Контроль этапов: повысили качество сервиса и сохраняем историю в единой системе")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, props.text4 ?? "02"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 510,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, "\u0421\u043D\u0438\u0436\u0435\u043D\u0438\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432: \u0432\u043E\u0432\u0440\u0435\u043C\u044F \u043E\u043F\u043E\u0432\u0435\u0449\u0430\u0435\u043C \u043E \u0441\u0431\u043E\u044F\u0445 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E \u0431\u0440\u0430\u043A\u0435 \u043C\u0430\u0448\u0438\u043D \u0432 \u043F\u043E\u0440\u0442\u0443)")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 48,
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, "03"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 716,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C: \u0443\u0441\u043A\u043E\u0440\u0438\u043B\u0438 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u044E \u043C\u0435\u0436\u0434\u0443 \u0432\u0441\u0435\u043C\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C\u0438 \u0446\u0435\u043F\u043E\u0447\u043A\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A."))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 880,
      borderRadius: 48,
      backgroundColor: "rgb(235,239,243)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 752,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "Было сделано"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      whiteSpace: "nowrap"
    }
  }, props.text2 ?? "01"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 510,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text3 ?? "Создали единую среду для экспортера, поставщиков, порта и элеватора\r")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      whiteSpace: "nowrap"
    }
  }, props.text4 ?? "02"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 665,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u0418\u043D\u0442\u0435\u0433\u0440\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u0435 \u0418\u0422-\u0441\u0438\u0441\u0442\u0435\u043C\u044B: 1\u0421, Smartseeds, \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0438 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 48,
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "03"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 317,
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B"))));
  const __impls = {
    // figma: Property 1=Frame 2087327139
    "property1=frame 2087327139": __body0,
    // figma: Property 1=Frame 2087327140
    "property1=frame 2087327140": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { ResultsCard, __ds_default_components_cards_ResultsCard_p73oyq: ResultsCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ResultsCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/ResultsPair.jsx
try { (() => {
// figma node: 0:74 Frame 2087327145
function ResultsPair(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 48,
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ResultsCard, {
    style: {
      position: "relative",
      width: 880,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    },
    property1: "frame 2087327139"
  }), /*#__PURE__*/React.createElement(__ds_scope.ResultsCard, {
    style: {
      position: "relative",
      width: 880,
      flexShrink: 0,
      alignSelf: "stretch",
      height: "auto"
    },
    property1: "frame 2087327140"
  }));
}
Object.assign(__ds_scope, { ResultsPair, __ds_default_components_cards_ResultsPair_p7dp84: ResultsPair });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ResultsPair.jsx", error: String((e && e.message) || e) }); }

// components/cards/Tag.jsx
try { (() => {
// figma node: 0:77 Tag
function Tag(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 480,
      borderRadius: 48,
      backgroundColor: "rgb(231,252,113)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 24px 8px 24px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text1 ?? "Кейс по внедрению системы  управления закупками"));
}
Object.assign(__ds_scope, { Tag, __ds_default_components_cards_Tag_w8fc9e: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Tag.jsx", error: String((e && e.message) || e) }); }

// components/cards/CaseNumbersCard.jsx
try { (() => {
// figma node: 0:86 Frame 2087327156 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function CaseNumbersCard(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 555,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 517,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    style: {
      position: "relative",
      width: 507,
      height: 45,
      flexShrink: 0
    },
    text1: "Энергетическая компания"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 423,
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "pre-wrap"
    }
  }, "Реализовали проект по оптимизации процессов разработки и внедрения новых сервисов:\r", "\n", "• ", "Ускорена реализация проектов за счет оптимизации процессов разработки и внедрения\r", "\n", "• ", "Повышена эффективность интеграционной шины данных и системы сбора и обработки платежей за коммунальные услуги\r", "\n", "• ", "Внедрена система ЭДО, расширившая возможности компании в области документооборота\r"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 48,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "pre-wrap"
    }
  }, "• ", "Одновременная работа 15 специалистов на проектах заказчика\r", "\n", "• ", "Экономия времени на развитии сервисов за счет быстрого найма и компетенций специалистов\r")));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 555,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 592,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 517,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    style: {
      position: "relative",
      width: 507,
      height: 45,
      flexShrink: 0
    },
    text1: "Энергетическая компания"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 423,
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      justifyContent: "center",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text2 ?? "1000+"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text3 ?? "Описание цифры")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      justifyContent: "center",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text4 ?? "1000+"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0446\u0438\u0444\u0440\u044B")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      justifyContent: "center",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "1000+"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0446\u0438\u0444\u0440\u044B")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 48,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "pre-wrap"
    }
  }, "• ", "Одновременная работа 15 специалистов на проектах заказчика\r", "\n", "• ", "Экономия времени на развитии сервисов за счет быстрого найма и компетенций специалистов\r")));
  const __impls = {
    // figma: Property 1=Default
    "property1=default": __body0,
    // figma: Property 1=Variant2
    "property1=variant2": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { CaseNumbersCard, __ds_default_components_cards_CaseNumbersCard_2v29bc: CaseNumbersCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CaseNumbersCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/CaseSummary.jsx
try { (() => {
// figma node: 0:126 Frame 2087327150 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function CaseSummary(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "default"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 480,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    style: {
      position: "relative",
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.NumberCaption, {
    style: {
      position: "relative",
      width: 232,
      flexShrink: 0
    },
    property1: "default"
  }), /*#__PURE__*/React.createElement(__ds_scope.NumberCaption, {
    style: {
      position: "relative",
      width: 232,
      flexShrink: 0
    },
    property1: "default"
  })));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 480,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    style: {
      position: "relative",
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.NumberCaption, {
    style: {
      position: "relative",
      width: 232,
      flexShrink: 0
    },
    property1: "variant2"
  }), /*#__PURE__*/React.createElement(__ds_scope.NumberCaption, {
    style: {
      position: "relative",
      width: 232,
      flexShrink: 0
    },
    property1: "variant2"
  })));
  const __impls = {
    // figma: Property 1=Default
    "property1=default": __body0,
    // figma: Property 1=Variant2
    "property1=variant2": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { CaseSummary, __ds_default_components_cards_CaseSummary_ec1fnk: CaseSummary });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CaseSummary.jsx", error: String((e && e.message) || e) }); }

// components/export/ExportGuard.jsx
try { (() => {
// Ставится автоматически при загрузке _ds_bundle.js. Та же логика, что в assets/export-guard.js.
if (typeof window !== 'undefined' && !window.krokExportCheck) {
  (() => {
    const IMG = 'img,canvas,svg,picture,video,[class*="fig-asset"]';
    const TXT = 'span,p,h1,h2,h3,h4,h5,h6,li,ul,ol,a,button,label,td,th';
    const hasText = el => !!el.innerText?.trim() || !!el.querySelector(TXT);
    const bgUrl = el => /url\(/.test(getComputedStyle(el).backgroundImage);
    const bgAny = el => getComputedStyle(el).backgroundImage !== 'none';
    const isImg = el => el.matches(IMG) || bgUrl(el);
    const imgs = el => [...el.querySelectorAll('*')].filter(isImg).filter(n => !n.closest('svg') || n.tagName.toLowerCase() === 'svg');
    const safeFrame = (img, root) => {
      let n = img;
      while (n.parentElement && n.parentElement !== root && !hasText(n.parentElement)) n = n.parentElement;
      return n;
    };
    // разбить "a, b, c" по запятым верхнего уровня
    const layers = s => {
      const out = [];
      let d = 0,
        cur = '';
      for (const ch of s) {
        if (ch === '(') d++;
        if (ch === ')') d--;
        if (ch === ',' && !d) {
          out.push(cur.trim());
          cur = '';
        } else cur += ch;
      }
      if (cur.trim()) out.push(cur.trim());
      return out;
    };
    const pick = (v, i) => {
      const l = layers(v);
      return l[i % l.length] || '';
    };
    function splitBg(el) {
      const cs = getComputedStyle(el),
        all = layers(cs.backgroundImage);
      const idx = all.map((l, i) => i);
      const layer = document.createElement('div');
      if (all.some(l => /url\(/.test(l))) layer.setAttribute('data-om-raster', '');
      layer.setAttribute('data-krok-bg-layer', '');
      Object.assign(layer.style, {
        position: 'absolute',
        inset: '0',
        pointerEvents: 'none',
        zIndex: '0',
        borderRadius: cs.borderRadius,
        overflow: 'hidden',
        backgroundImage: idx.map(i => all[i]).join(', '),
        backgroundSize: idx.map(i => pick(cs.backgroundSize, i)).join(', '),
        backgroundPosition: idx.map(i => pick(cs.backgroundPosition, i)).join(', '),
        backgroundRepeat: idx.map(i => pick(cs.backgroundRepeat, i)).join(', ')
      });
      const rest = all.filter((_, i) => !idx.includes(i));
      el.style.backgroundImage = rest.length ? rest.join(', ') : 'none';
      if (cs.position === 'static') el.style.position = 'relative';
      [...el.children].forEach(c => {
        if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
        if (!c.style.zIndex) c.style.zIndex = '1';
      });
      el.prepend(layer);
    }
    function fix() {
      const log = [];
      // Растр-кадр снимается вместе со всем, что лежит над ним. Если кадр пересекается с любым текстом — растр снимается: картинка уходит обычным <img>.
      const texts = [...document.querySelectorAll(TXT)].filter(t => t.innerText?.trim() && !t.closest('svg'));
      const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      document.querySelectorAll('[data-om-raster]').forEach(el => {
        const r = el.getBoundingClientRect();
        if (texts.some(t => !el.contains(t) && hit(r, t.getBoundingClientRect()))) {
          el.removeAttribute('data-om-raster');
          el.setAttribute('data-krok-no-raster', '');
          log.push(['растр-кадр под текстом — снят, картинка уходит как <img>', el]);
        }
      });
      document.querySelectorAll('[data-om-raster]').forEach(el => {
        if (!hasText(el) && el.querySelector('img[data-krok-wave]') && imgs(el).every(i => i.hasAttribute('data-krok-wave'))) {
          el.removeAttribute('data-om-raster');
          log.push(['волна — уходит как PNG с прозрачностью', el]);
          return;
        }
        if (!hasText(el)) {
          if (!isImg(el) && !imgs(el).length) {
            el.removeAttribute('data-om-raster');
            log.push(['без картинки — снят', el]);
            return;
          }
          const grad = n => !n.matches(IMG) && !n.closest(IMG) && /gradient\(/.test(getComputedStyle(n).backgroundImage);
          if (!isImg(el) && (grad(el) || [...el.querySelectorAll('*')].some(grad))) {
            el.removeAttribute('data-om-raster');
            imgs(el).forEach(i => {
              let n = i;
              while (n.parentElement && n.parentElement !== el && !grad(n.parentElement) && ![...n.parentElement.children].some(c => c !== n && (grad(c) || c.querySelector('*') && [...c.querySelectorAll('*')].some(grad)))) n = n.parentElement;
              n.setAttribute('data-om-raster', '');
            });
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
        if (bgAny(el) && !el.matches(IMG)) {
          splitBg(el);
          log.push(['фон (картинка или градиент) под текстом — вынесен в отдельный слой без текста', el]);
        }
        const cs = getComputedStyle(el);
        if (cs.filter !== 'none' || cs.backdropFilter && cs.backdropFilter !== 'none' || cs.mixBlendMode !== 'normal' || cs.maskImage && cs.maskImage !== 'none' || cs.webkitMaskImage && cs.webkitMaskImage !== 'none') {
          el.style.filter = 'none';
          el.style.backdropFilter = 'none';
          el.style.mixBlendMode = 'normal';
          el.style.maskImage = 'none';
          el.style.webkitMaskImage = 'none';
          log.push(['эффект на блоке с текстом снят (иначе блок уходит в растр)', el]);
        }
      });
      if (log.length) console.warn('[КРОК export-guard] исправлено:', log);
      return log.length;
    }
    // проверка перед экспортом: пустой массив = можно экспортировать
    window.krokExportCheck = () => {
      fix();
      return [...document.querySelectorAll('[data-om-raster]')].filter(hasText).concat([...document.querySelectorAll('body *')].filter(el => !el.hasAttribute('data-krok-bg-layer') && !el.matches(IMG) && hasText(el) && bgAny(el)));
    };
    window.krokExportGuard = fix;
    const run = () => {
      fix();
      new MutationObserver(m => {
        if (m.every(r => r.target.closest?.('[data-krok-bg-layer]'))) return;
        clearTimeout(run.t);
        run.t = setTimeout(fix, 100);
      }).observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['data-om-raster', 'style', 'class']
      });
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
    addEventListener('beforeprint', fix);
  })();
}

/** Невидимый компонент: подключает защиту экспорта. Обычно не нужен — защита ставится при загрузке бандла. */
function ExportGuard() {
  return null;
}
Object.assign(__ds_scope, { ExportGuard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/export/ExportGuard.jsx", error: String((e && e.message) || e) }); }

// components/logo-rows/LogoRow.jsx
try { (() => {
// figma node: 7:627 Component 10 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function LogoRow(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "frame 2087327160"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 44,
      display: "flex",
      flexDirection: "row",
      gap: 33,
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 255,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 2,
      width: 255,
      height: 41
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-1dff3abf874e6b80",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 255,
      height: 41
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 255,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-2c2e679572210ac7",
    style: {
      position: "absolute",
      left: 29,
      top: -75,
      width: 196,
      height: 196
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 255,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-88b3a5ceb4c6c5e0",
    style: {
      position: "absolute",
      left: 40,
      top: -21,
      width: 174,
      height: 87
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 255,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 15,
      top: 0,
      width: 225,
      height: 45,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 60.721,
    height: 45,
    viewBox: "0 0 60.721 45",
    fill: "none",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 60.721,
      height: 45,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 30.182 18.544 C 30.182 18.459 30.267 18.459 30.267 18.374 C 30.267 18.459 30.182 18.544 30.182 18.544 Z M 58.764 8.932 L 34.945 8.932 C 33.84 8.847 32.904 9.357 32.564 10.463 L 30.182 18.544 L 31.883 9.272 C 32.223 8.081 33.159 7.656 34.265 7.656 L 36.647 7.656 L 37.753 2.637 C 38.178 1.106 37.753 0 36.051 0 L 24.227 0 C 24.993 0 25.163 0.936 24.908 1.786 L 22.271 13.355 L 18.358 13.355 L 20.739 2.637 C 21.165 1.106 20.739 0 19.038 0 L 7.129 0 C 7.894 0 8.065 0.936 7.809 1.786 L 0.153 35.643 C -0.272 37.174 0.153 38.28 1.855 38.28 L 13.849 38.28 C 13.083 38.28 12.913 37.344 13.169 36.493 L 16.401 22.117 L 20.314 22.117 L 17.252 35.643 C 16.826 37.174 17.252 38.28 18.953 38.28 L 30.947 38.28 C 30.182 38.28 30.012 37.344 30.267 36.493 L 34.52 17.694 L 38.348 17.694 L 32.819 42.363 C 32.393 43.894 32.819 45 34.52 45 L 46.514 45 C 45.749 45 45.579 44.064 45.834 43.214 L 51.618 17.694 L 56.042 17.694 C 57.148 17.779 58.083 17.268 58.424 16.163 L 60.721 8.166 C 60.465 8.762 59.104 8.932 58.764 8.932 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 19.055,
    height: 16.843,
    viewBox: "0 0 19.055 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 55.872,
      top: 23.478,
      width: 19.055,
      height: 16.843,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 19.055 0 C 18.034 0.681 17.694 1.616 17.439 2.637 L 14.802 14.206 C 14.546 15.227 14.546 16.163 15.227 16.843 L 8.847 16.843 C 9.868 16.163 10.208 15.227 10.378 14.206 L 11.569 9.017 L 7.146 9.017 L 5.955 14.206 C 5.699 15.227 5.614 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.423 1.616 4.423 0.681 3.743 0 L 10.123 0 C 9.102 0.681 8.762 1.616 8.592 2.637 L 7.656 6.635 L 12.079 6.635 L 13.015 2.637 C 13.27 1.616 13.27 0.681 12.59 0 L 19.055 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 18.527,
    height: 17.779,
    viewBox: "0 0 18.527 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 74.602,
      top: 23.053,
      width: 18.527,
      height: 17.779,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 8.066 15.142 C 9.767 15.142 12.404 13.951 13.34 9.612 C 14.106 6.125 13.51 2.552 10.533 2.552 C 8.406 2.552 5.854 4.083 4.919 8.336 C 3.898 13.1 5.854 15.142 8.066 15.142 Z M 11.384 0 C 16.828 0 19.38 3.743 18.274 8.762 C 17.168 13.696 12.83 17.779 7.13 17.779 C 1.005 17.779 -0.696 13.27 0.24 9.017 C 1.176 4.423 5.344 0 11.384 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 15.354,
    height: 16.843,
    viewBox: "0 0 15.354 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 92.281,
      top: 23.394,
      width: 15.354,
      height: 16.843,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 11.314 0.085 C 14.291 0.085 15.822 2.042 15.227 4.679 C 14.376 8.422 10.633 10.123 7.231 9.698 C 9.017 8.932 10.038 7.656 10.463 5.785 C 10.974 3.403 9.953 2.552 8.847 2.552 L 8.592 2.552 L 5.955 14.206 C 5.699 15.227 5.699 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.616 14.206 L 4.253 2.637 C 4.509 1.616 4.594 0.681 3.913 0 L 11.314 0 L 11.314 0.085 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.996,
    height: 17.779,
    viewBox: "0 0 14.996 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 107.398,
      top: 22.968,
      width: 14.996,
      height: 17.779,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 14.401 3.998 C 13.465 3.232 12.275 2.637 10.828 2.637 C 6.32 2.637 5.215 7.486 5.044 8.251 C 3.683 14.376 6.916 15.142 8.872 15.142 C 10.319 15.142 12.7 14.376 14.487 13.526 L 12.615 16.928 C 11.425 17.353 9.808 17.779 7.341 17.779 C 1.301 17.779 -0.825 13.611 0.28 8.847 C 1.471 3.743 5.895 0 11.084 0 C 12.53 0 13.891 0.17 14.996 0.51 L 14.401 3.998 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 19.395,
    height: 16.928,
    viewBox: "0 0 19.395 16.928",
    fill: "none",
    style: {
      position: "absolute",
      left: 121.712,
      top: 23.478,
      width: 19.395,
      height: 16.928,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.123 0 C 9.101 0.681 8.761 1.616 8.506 2.637 L 6.634 10.973 L 14.546 0.085 L 19.395 0.085 C 18.373 0.766 18.034 1.701 17.864 2.722 L 15.226 14.291 C 14.971 15.312 14.971 16.248 15.652 16.928 L 9.271 16.928 C 10.293 16.248 10.632 15.312 10.803 14.291 L 12.674 6.04 L 4.763 16.928 L 0 16.928 C 1.02 16.248 1.36 15.312 1.531 14.291 L 4.168 2.722 C 4.338 1.701 4.422 0.766 3.743 0.085 L 10.123 0.085 L 10.123 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 13.951,
    height: 16.928,
    viewBox: "0 0 13.951 16.928",
    fill: "none",
    style: {
      position: "absolute",
      left: 148.68,
      top: 23.478,
      width: 13.951,
      height: 16.928,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 12.25 3.743 C 12.079 2.807 11.144 2.807 10.464 2.807 L 8.933 2.807 L 6.38 14.291 C 6.124 15.312 6.124 16.248 6.805 16.928 L 0.425 16.928 C 1.447 16.248 1.786 15.312 1.956 14.291 L 4.509 2.807 L 2.978 2.807 C 1.872 2.807 0.85 3.232 0 3.913 L 1.786 0 C 1.956 0.085 2.127 0.085 2.382 0.085 L 13.356 0.085 C 13.61 0.085 13.781 0.085 13.951 0 L 12.25 3.743 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 15.524,
    height: 16.843,
    viewBox: "0 0 15.524 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 160.418,
      top: 23.394,
      width: 15.524,
      height: 16.843,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 11.484 0.085 C 14.461 0.085 15.992 2.042 15.397 4.679 C 14.546 8.422 10.803 10.123 7.316 9.698 C 9.101 8.932 10.123 7.656 10.548 5.785 C 11.059 3.403 10.037 2.552 8.847 2.552 L 8.592 2.552 L 5.955 14.206 C 5.699 15.227 5.614 16.163 6.38 16.843 L 0 16.843 C 1.02 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.424 1.616 4.508 0.681 3.743 0 L 11.484 0 L 11.484 0.085 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 17.439,
    height: 16.843,
    viewBox: "0 0 17.439 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 172.072,
      top: 23.478,
      width: 17.439,
      height: 16.843,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.889 9.357 L 10.378 4.253 L 7.486 9.357 L 10.889 9.357 Z M 14.462 0 L 16.163 13.866 C 16.418 15.907 17.099 16.588 17.439 16.843 L 10.038 16.843 C 10.803 16.503 11.314 15.822 11.484 15.142 C 11.569 14.887 11.569 14.291 11.484 14.121 L 11.229 11.739 L 6.38 11.739 L 5.019 14.121 C 4.849 14.461 4.593 14.887 4.509 15.312 C 4.423 15.652 4.338 16.248 4.934 16.843 L 0 16.843 C 1.106 15.907 1.701 15.227 2.382 13.866 L 8.677 2.637 C 8.932 2.297 9.102 1.871 9.187 1.361 C 9.272 0.936 9.187 0.51 8.592 0 L 14.462 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 18.970,
    height: 16.843,
    viewBox: "0 0 18.970 16.843",
    fill: "none",
    style: {
      position: "absolute",
      left: 190.446,
      top: 23.478,
      width: 18.97,
      height: 16.843,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 18.97 0 C 17.949 0.681 17.608 1.616 17.439 2.637 L 14.802 14.206 C 14.546 15.227 14.462 16.163 15.227 16.843 L 8.847 16.843 C 9.867 16.163 10.208 15.227 10.378 14.206 L 11.569 9.017 L 7.146 9.017 L 5.955 14.206 C 5.699 15.227 5.699 16.163 6.38 16.843 L 0 16.843 C 1.021 16.163 1.361 15.227 1.531 14.206 L 4.168 2.637 C 4.424 1.616 4.509 0.681 3.743 0 L 10.123 0 C 9.188 0.681 8.761 1.616 8.592 2.637 L 7.656 6.635 L 12.079 6.635 L 13.015 2.637 C 13.271 1.616 13.356 0.681 12.59 0 L 18.97 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.998,
    height: 17.779,
    viewBox: "0 0 14.998 17.779",
    fill: "none",
    style: {
      position: "absolute",
      left: 209.052,
      top: 22.968,
      width: 14.998,
      height: 17.779,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 14.401 3.998 C 13.467 3.232 12.19 2.637 10.83 2.637 C 6.321 2.637 5.215 7.486 5.045 8.251 C 3.684 14.376 6.916 15.142 8.873 15.142 C 10.319 15.142 12.7 14.376 14.487 13.526 L 12.616 16.928 C 11.425 17.353 9.808 17.779 7.341 17.779 C 1.302 17.779 -0.825 13.611 0.28 8.847 C 1.472 3.743 5.895 0 11.085 0 C 12.531 0 13.806 0.17 14.998 0.51 L 14.401 3.998 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 7.995,
    height: 3.232,
    viewBox: "0 0 7.995 3.232",
    fill: "none",
    style: {
      position: "absolute",
      left: 141.109,
      top: 30.624,
      width: 7.995,
      height: 3.232,
      color: "rgb(60,100,172)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 7.06 0.17 L 1.786 0.17 C 1.106 0.17 0.851 0.34 0.681 0.766 L 0 3.232 C 0 3.232 0.17 3.062 0.935 3.062 L 6.21 3.062 C 6.889 3.062 7.145 2.892 7.316 2.467 L 7.995 0 C 7.995 0.085 7.825 0.17 7.06 0.17 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 1136,
      display: "flex",
      flexDirection: "column",
      gap: 40,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(LogoRow, {
    style: {
      position: "relative",
      flexShrink: 0,
      height: 44
    },
    property1: "frame 2087327160"
  }), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 1136 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 0 L 0 0.5 L 1136 0.5 L 1136 0 L 1136 -0.5 L 0 -0.5 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })));
  const __impls = {
    // figma: Property 1=Frame 2087327160
    "property1=frame 2087327160": __body0,
    // figma: Property 1=Frame 2087327161
    "property1=frame 2087327161": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { LogoRow, __ds_default_components_logo_rows_LogoRow_1uyi2sb: LogoRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/logo-rows/LogoRow.jsx", error: String((e && e.message) || e) }); }

// components/speakers/SpeakerPortrait.jsx
try { (() => {
// figma node: 0:3 Component 27 (3 variants)

const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function SpeakerPortrait(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "спикер_1"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 403,
      height: 339,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-5b77d87a4bb95f40-d38ea03f",
    style: {
      position: "absolute",
      left: -9,
      top: 20,
      width: 423,
      height: 356
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 377,
      height: 317,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-264a5f4b95e3b12c-e07ca002",
    style: {
      position: "absolute",
      left: 12,
      top: 11,
      transform: "matrix(-1,0,0,1,377,0)",
      transformOrigin: "0 0",
      width: 400,
      height: 338
    }
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 377,
      height: 317,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fig-asset-2975efc70d0651ed-8d4113ee",
    style: {
      position: "absolute",
      left: 10,
      top: 10,
      transform: "matrix(-1,0,0,1,377,0)",
      transformOrigin: "0 0",
      width: 406,
      height: 342
    }
  }));
  const __impls = {
    // figma: Property 1=Спикер_1
    "property1=спикер_1": __body0,
    // figma: Property 1=Спикер_3
    "property1=спикер_3": __body1,
    // figma: Property 1=Спикер_2
    "property1=спикер_2": __body2
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { SpeakerPortrait, __ds_default_components_speakers_SpeakerPortrait_1ub8ovb: SpeakerPortrait });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/speakers/SpeakerPortrait.jsx", error: String((e && e.message) || e) }); }

// components/speakers/SpeakerPhoto.jsx
try { (() => {
// figma node: 1:10 Component 28 (3 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);

// Real photo: fills the frame, cropped at the edges, face kept centred.
const Photo = ({
  src
}) => /*#__PURE__*/React.createElement("img", {
  src: src,
  alt: "",
  style: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "50% 30%",
    display: "block"
  }
});
// No photo: same white plate, muted label centred.
const Placeholder = ({
  size,
  pad
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: pad,
    boxSizing: "border-box"
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: "var(--font-normal)",
    fontWeight: 400,
    fontSize: size,
    lineHeight: 1.2,
    color: "var(--krok-ink-muted)",
    textAlign: "center",
    textWrap: "balance"
  }
}, "\u041C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0444\u043E\u0442\u043E \u0441\u043F\u0438\u043A\u0435\u0440\u0430"));
function SpeakerPhoto(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "mask group"
  };
  // photo (URL) wins; otherwise a demo portrait if `speaker` is set; otherwise the placeholder.
  const fill = (portrait, size, pad) => props.photo ? /*#__PURE__*/React.createElement(Photo, {
    src: props.photo
  }) : props.speaker ? portrait : /*#__PURE__*/React.createElement(Placeholder, {
    size: size,
    pad: pad
  });
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 120,
      height: 120,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 120,
      height: 120,
      clipPath: "inset(0px 0px 0px 0px round 24px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 120,
      height: 120,
      borderRadius: 24,
      backgroundColor: "rgb(255,255,255)"
    }
  }), fill(/*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -5.091,
      top: 0,
      width: 143.273,
      height: 120.471
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPortrait, {
    style: {
      transform: "scale(0.380, 0.380)",
      transformOrigin: "0 0"
    },
    property1: props.speaker
  })), 18, 8)));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 404,
      height: 438,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "21px 1px 0px 1px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, fill(/*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 495,
      height: 417,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPortrait, {
    style: {
      transform: "scale(1.228, 1.230)",
      transformOrigin: "0 0"
    },
    property1: props.speaker
  })), 24, 48));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 320,
      height: 320,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "21px 1px 0px 1px",
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, fill(/*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 367,
      height: 309,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPortrait, {
    style: {
      transform: "scale(0.911, 0.912)",
      transformOrigin: "0 0"
    },
    property1: props.speaker
  })), 24, 40));
  const __impls = {
    // figma: Property 1=Mask group
    "property1=mask group": __body0,
    // figma: Property 1=Frame 2087327244
    "property1=frame 2087327244": __body1,
    // figma: Property 1=Variant3
    "property1=variant3": __body2
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { SpeakerPhoto, __ds_default_components_speakers_SpeakerPhoto_e0c2v0: SpeakerPhoto });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/speakers/SpeakerPhoto.jsx", error: String((e && e.message) || e) }); }

// components/speakers/SpeakerCard.jsx
try { (() => {
// figma node: 2:28 Component 29 (4 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
const SpeakerText = ({
  style,
  text1,
  text2
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    alignItems: "flex-start",
    ...style
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: "var(--font-wide)",
    fontWeight: 500,
    fontSize: 48,
    lineHeight: 1.2000000476837158,
    color: "rgb(8,44,49)",
    alignSelf: "stretch",
    whiteSpace: "nowrap"
  }
}, text1), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: "var(--font-normal)",
    fontWeight: 400,
    fontSize: 24,
    lineHeight: 1.2000000476837158,
    color: "rgb(8,44,49)",
    alignSelf: "stretch",
    whiteSpace: "pre-line"
  }
}, text2));
function SpeakerCard(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "frame 2087327247"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPhoto, {
    style: {
      position: "relative",
      width: 120,
      height: 120,
      flexShrink: 0
    },
    property1: "mask group",
    speaker: props.speaker,
    photo: props.photo
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(2,57,50)",
      flexShrink: 0
    }
  }, props.text1 ?? "Иван Ивановский"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(2,57,50)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? /*#__PURE__*/React.createElement(React.Fragment, null, "\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0433\u0440\u0443\u043F\u043F\u044B", /*#__PURE__*/React.createElement("br", null), "\u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u0430", /*#__PURE__*/React.createElement("br", null), "\xAB\u0426\u0438\u0444\u0440\u043E\u0432\u0430\u044F \u044D\u043A\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430\xBB"))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 404,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPhoto, {
    style: {
      position: "relative",
      height: 438,
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    },
    property1: "frame 2087327244",
    speaker: props.speaker,
    photo: props.photo
  }), /*#__PURE__*/React.createElement(SpeakerText, {
    style: {
      position: "relative",
      height: 182,
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    },
    text1: "Иван Ивановский",
    text2: "Руководитель группы аналитики сектора «Цифровая экосистема»"
  }));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 404,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPhoto, {
    style: {
      position: "relative",
      width: 320,
      height: 320
    },
    property1: "variant3",
    speaker: props.speaker,
    photo: props.photo
  }), /*#__PURE__*/React.createElement(SpeakerText, {
    style: {
      position: "relative",
      height: 182,
      flexShrink: 0,
      alignSelf: "stretch",
      width: "auto"
    },
    text1: "Иван Ивановский",
    text2: "Руководитель группы аналитики сектора «Цифровая экосистема»"
  }));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      alignItems: "flex-end",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SpeakerPhoto, {
    style: {
      position: "relative",
      width: 120,
      height: 120,
      flexShrink: 0,
      overflow: "hidden"
    },
    property1: "mask group",
    speaker: props.speaker,
    photo: props.photo
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 316,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-wide)",
      fontWeight: 500,
      fontSize: 32,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "Имя Фамилия"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? "Должность в 2 строки")));
  const __impls = {
    // figma: Property 1=Frame 2087327247
    "property1=frame 2087327247": __body0,
    // figma: Property 1=Frame 2087327245
    "property1=frame 2087327245": __body1,
    // figma: Property 1=Variant3
    "property1=variant3": __body2,
    // figma: Property 1=Frame 4
    "property1=frame 4": __body3
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { SpeakerCard, __ds_default_components_speakers_SpeakerCard_jse7f0: SpeakerCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/speakers/SpeakerCard.jsx", error: String((e && e.message) || e) }); }

// components/tables/DataTable.jsx
try { (() => {
// figma node: 0:10 Component 23 (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "property1=" + __venc(p.property1);
function DataTable(_p = {}) {
  const props = {
    ..._p,
    property1: _p.property1 ?? "frame 2087327227"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 640,
      display: "flex",
      flexDirection: "column",
      gap: 32,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: "48px 0 0 0",
      background: "linear-gradient(18.528deg, rgb(4,25,19) 49.23%, rgb(2,57,50) 57.06%, rgb(0,197,115) 90.80%)",
      borderTop: "1px solid rgb(235,239,243)",
      borderRight: "1px solid rgb(235,239,243)",
      borderBottom: "1px solid rgb(235,239,243)",
      borderLeft: "1px solid rgb(235,239,243)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, props.text1 ?? "Всего, млрд руб.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 31,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text2 ?? "Выручка без НДС законтрактованная\r"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text3 ?? "21,70")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 105,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text4 ?? "Выручка без НДС фактическая\r"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "10,89")), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 640 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 0 L 0 0.5 L 640 0.5 L 640 0 L 640 -0.5 L 0 -0.5 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 615,
      display: "flex",
      flexDirection: "row",
      gap: 177,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041C\u0430\u0440\u0436\u0430 \u0437\u0430\u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u043E\u0432\u0430\u043D\u043D\u0430\u044F"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "1,47")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 617,
      display: "flex",
      flexDirection: "row",
      gap: 253,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041C\u0430\u0440\u0436\u0430 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "2,57")), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 640 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 0 L 0 0.5 L 640 0.5 L 640 0 L 640 -0.5 L 0 -0.5 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 105,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u0430 \u043F\u043E \u0432\u044B\u0440\u0443\u0447\u043A\u0435"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(0,197,115)",
      flexShrink: 0
    }
  }, "70,9%")));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 32,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: "48px 0 0 0",
      background: "linear-gradient(11.945deg, rgb(4,25,19) 31.47%, rgb(2,57,50) 43.28%, rgb(0,197,115) 94.12%)",
      borderTop: "1px solid rgb(235,239,243)",
      borderRight: "1px solid rgb(235,239,243)",
      borderBottom: "1px solid rgb(235,239,243)",
      borderLeft: "1px solid rgb(235,239,243)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, props.text1 ?? "Всего, млрд руб.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 31,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text2 ?? "Сетевая безопасность")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 105,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text3 ?? "Защита веб-приложений")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 323,
      display: "flex",
      flexDirection: "row",
      gap: 177,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, props.text4 ?? "Контроль доступа и IAM")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 89,
      display: "flex",
      flexDirection: "row",
      gap: 253,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u0421\u0417\u0418")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 214,
      display: "flex",
      flexDirection: "row",
      gap: 253,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041A\u0440\u0438\u043F\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 371,
      display: "flex",
      flexDirection: "row",
      gap: 253,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433 \u0438\u043D\u0446\u0438\u0434\u0435\u043D\u0442\u043E\u0432 \u0418\u0411")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 234,
      display: "flex",
      flexDirection: "row",
      gap: 253,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 24,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(8,44,49)",
      flexShrink: 0
    }
  }, "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0431\u043B\u0430\u043A\u043E\u0432")), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 404 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 0 L 0 0.5 L 404 0.5 L 404 0 L 404 -0.5 L 0 -0.5 L 0 0 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 105,
      padding: "0px 40px 0px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "var(--font-normal)",
      fontWeight: 400,
      fontSize: 40,
      whiteSpace: "nowrap",
      lineHeight: 1.2000000476837158,
      color: "rgb(235,239,243)",
      flexShrink: 0
    }
  }, "\u0418\u0442\u043E\u0433\u043E:")));
  const __impls = {
    // figma: Property 1=Frame 2087327227
    "property1=frame 2087327227": __body0,
    // figma: Property 1=Frame 2087327228
    "property1=frame 2087327228": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { DataTable, __ds_default_components_tables_DataTable_1fjd7gm: DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/tables/DataTable.jsx", error: String((e && e.message) || e) }); }

__ds_ns.SculptureColumn = __ds_scope.SculptureColumn;

__ds_ns.SculpturePanel = __ds_scope.SculpturePanel;

__ds_ns.SculptureWave = __ds_scope.SculptureWave;

__ds_ns.SlideBackground = __ds_scope.SlideBackground;

__ds_ns.WaveStrip = __ds_scope.WaveStrip;

__ds_ns.BigNumber = __ds_scope.BigNumber;

__ds_ns.CaseCard = __ds_scope.CaseCard;

__ds_ns.CaseNumbersCard = __ds_scope.CaseNumbersCard;

__ds_ns.CaseSummary = __ds_scope.CaseSummary;

__ds_ns.ClientLogo = __ds_scope.ClientLogo;

__ds_ns.NumberCaption = __ds_scope.NumberCaption;

__ds_ns.ProjectExperience = __ds_scope.ProjectExperience;

__ds_ns.ResultItem = __ds_scope.ResultItem;

__ds_ns.ResultsCard = __ds_scope.ResultsCard;

__ds_ns.ResultsPair = __ds_scope.ResultsPair;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ExportGuard = __ds_scope.ExportGuard;

__ds_ns.LogoRow = __ds_scope.LogoRow;

__ds_ns.SpeakerCard = __ds_scope.SpeakerCard;

__ds_ns.SpeakerPhoto = __ds_scope.SpeakerPhoto;

__ds_ns.SpeakerPortrait = __ds_scope.SpeakerPortrait;

__ds_ns.DataTable = __ds_scope.DataTable;

})();
