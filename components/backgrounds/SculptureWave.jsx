import React from "react";
const KROK_FILES = { f655: "f655771802e65f75.webp", a9dc: "a9dcb3825a7c583e.webp", d55e: "d55e20c4ed9bd9ba.png", "0188": "0188831af2aff70a.webp", b986: "b986e65758440756.png", "68c7": "68c73b6eebfa6942.png" };
const krokSrc = (k) => { const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find((n) => /styles\.css(\?|$)/.test(n.href)); return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k]; };
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const useBaked = (p) => {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    let off = false; const im = new Image();
    im.onload = () => { try {
      const { l, t, w, h, m, f, fw, fh } = p, s = Math.min(2, 2400 / fw), c = document.createElement("canvas");
      c.width = Math.round(fw * s); c.height = Math.round(fh * s); const x = c.getContext("2d"); x.scale(s, s); x.translate(l, t);
      if (m) x.transform(...m.match(/-?[\d.]+/g).map(Number));
      x.beginPath(); x.rect(0, 0, w, h); x.clip();
      if (f === "cover") { const k = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k; x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); }
      else { const [px, py, sx, sy] = f, iw = Math.abs(sx) / 100 * w, ih = sy / 100 * h, L = (w - iw) * px / 100, T = (h - ih) * py / 100;
        if (sx < 0) { x.translate(L + iw, T); x.scale(-1, 1); x.drawImage(im, 0, 0, iw, ih); } else x.drawImage(im, L, T, iw, ih); }
      const d = c.toDataURL("image/png"); if (!off) setSrc(d);
    } catch (e) {} };
    im.src = krokSrc(p.k); return () => { off = true; };
  }, [p.k, p.l, p.t, p.w, p.h, p.m, String(p.f), p.fw, p.fh]);
  return src;
};
const waveSrc = (f) => { const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find((n) => /styles\.css(\?|$)/.test(n.href)); return (l ? new URL("components/backgrounds/assets/waves/", l.href).href : "components/backgrounds/assets/waves/") + f + ".png"; };
// Готовые PNG с прозрачным фоном (кроп и зеркало уже применены) — в PPTX уходят как обычная картинка, без фона.
// Wave is baked into one transparent PNG of the frame size (crop + mirror applied) — exports as a plain PNG, never as a screenshot with background.
const Layer = (p) => {
  const baked = useBaked(p);
  if (baked) return <img src={baked} alt="" draggable={false} data-krok-wave="" style={{ position: "absolute", left: 0, top: 0, width: p.fw, height: p.fh, display: "block", maxWidth: "none" }} />;
  const { k, l, t, w, h, m, f } = p;
  let img;
  if (f === "cover") img = <img src={krokSrc(k)} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />;
  else {
    const [px, py, sx, sy] = f, iw = Math.abs(sx) / 100 * w, ih = sy / 100 * h;
    img = <img src={krokSrc(k)} alt="" draggable={false} style={{ display: "block", maxWidth: "none", position: "absolute", left: (w - iw) * px / 100, top: (h - ih) * py / 100, width: iw, height: ih, transform: sx < 0 ? "scaleX(-1)" : undefined }} />;
  }
  return <div style={{ position: "absolute", left: l, top: t, width: w, height: h, overflow: "hidden", transform: m, transformOrigin: "0 0" }}>{img}</div>;
};

const V = {
  Default: {"k":"b986","l":0,"t":0,"w":1920,"h":741,"m":"matrix(1,0,0,-1,0,741)","f":[67.41,83.341,-116.248,168.81]},
  Variant2: {"k":"68c7","l":780,"t":-87.148,"w":1634,"h":916,"f":"cover"},
  Variant3: {"k":"b986","l":0,"t":0,"w":1920,"h":741,"m":"matrix(-1,0,0,1,1920,0)","f":[-93.971,50,83.113,120.693]},
};

// figma node: 1:9 "1920*741" (волны.fig)
export function SculptureWave({ variant = "Default", className, style }) {
  const vn = V[variant] ? variant : "Default";
  return (
    <div className={className} style={{ position: "relative", width: 1920, height: 741, overflow: "hidden", ...style }}>
      <img src={waveSrc("SculptureWave-" + vn)} alt="" draggable={false} data-krok-wave="" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 741, display: "block", maxWidth: "none" }} />
    </div>
  );
}
export default SculptureWave;
