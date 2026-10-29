// figma node: 3:38 4 (14 variants; Variant15 removed)
import React from "react";
import { SculptureWave } from "./SculptureWave.jsx";
import { SculpturePanel } from "./SculpturePanel.jsx";
import { WaveStrip } from "./WaveStrip.jsx";

// figma: фон.fig → component set "4" (15 variants), 1920×1080
const C = { green: "#00C573", dark: "#023932", light: "#EBEFF3", white: "#FFFFFF" };
const GRAD = "linear-gradient(40.348deg, rgb(0,43,49) 19.01%, rgb(0,197,115) 40.74%, rgb(8,72,60) 90.52%)";
const SHADE = "linear-gradient(49.574deg, rgba(4,25,19,0.16) 24.99%, rgb(4,25,19) 78.37%)";
const PHOTO_SHADE = "linear-gradient(224.666deg, rgba(0,0,0,0) -9.23%, rgb(0,7,6) 96.83%)";
const PANEL_SHADE = "linear-gradient(213.303deg, rgba(2,57,50,0) 6.77%, rgb(2,57,50) 87.26%)";
const RAIL = "M 40 672 C 40 695.156 56.397 714.481 78.214 719 L 1924.5 719 L 1924.5 721 L 78.214 721 C 56.397 725.519 40 744.844 40 768 L 40 1080 L 0 1080 L 0 0 L 40 0 L 40 672 Z";
const STAR = "M 48 96 C 48 69.49 26.51 48 0 48 C 26.51 48 48 26.51 48 0 C 48 26.51 69.49 48 96 48 C 69.49 48 48 69.49 48 96 Z";

const KROK_FILES = { f655: "f655771802e65f75.webp", a9dc: "a9dcb3825a7c583e.webp", d55e: "d55e20c4ed9bd9ba.png", "0188": "0188831af2aff70a.webp", b986: "b986e65758440756.png", "68c7": "68c73b6eebfa6942.png" };
const krokSrc = (k) => { const l = typeof document !== "undefined" && [...document.querySelectorAll('link[rel="stylesheet"]')].find((n) => /styles\.css(\?|$)/.test(n.href)); return (l ? new URL("components/backgrounds/assets/", l.href).href : "components/backgrounds/assets/") + KROK_FILES[k]; };
const abs = (s) => ({ position: "absolute", ...s });
const Grad = ({ left = -348.413, top = -365.627, transform }) => (
  <div style={abs({ left, top, width: 2558.919, height: 1739.146, background: GRAD, transform, transformOrigin: "0 0" })} />
);
const Shade = ({ transform = "matrix(-1,0,0,1,2339.901,-364.016)", left = 0, top = 0 }) => (
  <div style={abs({ left, top, width: 3091.814, height: 1737.535, background: SHADE, transform, transformOrigin: "0 0" })} />
);
// Фото/волна — всегда <img> (не CSS-фон), чтобы при экспорте картинка шла отдельно и с прозрачностью.
const Img = ({ k, box, bg = {}, flipX, photo }) => {
  const W = box.width, H = box.height, sz = String(bg.backgroundSize || "cover"), m = sz.match(/([\d.]+)%\s+([\d.]+)%/);
  let st = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" };
  if (m && !photo) { const iw = +m[1] / 100 * W, ih = +m[2] / 100 * H, pp = String(bg.backgroundPosition || "50% 50%").match(/([\d.]+)%\s+([\d.]+)%/) || [0, 50, 50];
    st = { position: "absolute", left: (W - iw) * pp[1] / 100, top: (H - ih) * pp[2] / 100, width: iw, height: ih }; }
  return (
    <div style={abs({ ...box, overflow: "hidden", transformOrigin: "0 0" })}>
      <img src={photo || krokSrc(k)} alt="" draggable={false} style={{ display: "block", maxWidth: "none", ...st, transform: flipX ? "scaleX(-1)" : undefined }} />
    </div>
  );
};
const Rail = ({ flip }) => (
  <svg width={1924.5} height={1080} viewBox="0 0 1924.5 1080" style={abs({ left: 0, top: 0, transform: flip ? "matrix(1,0,0,-1,0,1080)" : undefined, transformOrigin: "0 0" })}>
    <path d={RAIL} fill={C.green} />
  </svg>
);
const Rect = (s) => <div style={abs(s)} />;
const Star = ({ top }) => (
  <svg width={96} height={96} viewBox="0 0 96 96" style={abs({ left: 1232, top })}><path d={STAR} fill={C.dark} /></svg>
);
// Sculptural wave image used in Variant6 / Variant9 / Variant11 / Variant12 / Variant13 / Variant14 / Variant15
// "right": закрывающий слайд (фрейм «32») — Default crop of b986 shifted to x=800 and mirrored horizontally; the 1920×741 frame and slide edge crop it.
const WaveRight = () => (
  <div style={abs({ left: 800, top: 0, width: 1920, height: 741, overflow: "hidden", transform: "matrix(1,0,0,-1,0,741)", transformOrigin: "0 0" })}>
    <img src={krokSrc("b986")} alt="" draggable={false} style={abs({ display: "block", maxWidth: "none", left: (1920 - 2231.96) * 0.6741, top: (741 - 1250.88) * 0.83341, width: 2231.96, height: 1250.88, transform: "scaleX(-1)" })} />
  </div>
);
const WaveTop = ({ variant = "Default" }) => variant === "right" ? <WaveRight /> : <SculptureWave variant={variant} style={abs({ left: 0, top: 0 })} />;
const WavePanel = ({ left, top, width, height, variant = "Variant2" }) => (
  <div style={abs({ left, top, width, height, overflow: "hidden" })}>
    <SculpturePanel variant={variant} style={{ transform: `scale(${width / 1280},${height / 1080})`, transformOrigin: "0 0" }} />
  </div>
);

// Each variant = три слоя: base (фон) → image (сменная волна/фото) → over (затемнение, полосы, разделитель, звёзды).
const FULL = { left: -4, top: 0, width: 1928, height: 1080 };
const COVER = { backgroundPosition: "center", backgroundSize: "cover" };
const P9 = (ch) => <div style={abs({ left: 0, top: 0, width: 1280, height: 1080, overflow: "hidden", borderRadius: "0px 48px 48px 0px" })}>{ch}</div>;
const P11 = (ch) => <div style={abs({ left: 0, top: 0, width: 730, height: 1080, overflow: "hidden", borderRadius: "0px 48px 48px 0px", transform: "matrix(-1,0,0,1,2010,0)", transformOrigin: "0 0" })}>{ch}</div>;
const P12 = (ch) => <div style={abs({ left: 0, top: 0, width: 1280, height: 1080, overflow: "hidden", borderRadius: "0px 48px 0px 0px" })}>{ch}</div>;
const G9 = () => <><Grad left={-928.499} top={-330} /><Shade transform="matrix(-1,0,0,1,1759.814,-328.390)" /></>;
const V = {
  Default: { bg: C.green, base: () => <><Grad /><Shade /><Rail /></> },
  Variant2: { bg: C.green, base: () => <><Grad /><Shade /><Rail flip /></> },
  Variant3: { bg: C.green, image: (o) => <Img k="f655" photo={o.photo} box={FULL} bg={COVER} />, over: () => <><Rect left={0} top={0} width={1920} height={1080} background={PHOTO_SHADE} /><Rail flip /></> },
  Variant4: { bg: C.green, image: (o) => <Img k="a9dc" photo={o.photo} box={FULL} bg={COVER} />, over: () => <><Rect left={0} top={0} width={1920} height={1080} background={PHOTO_SHADE} /><Rail /></> },
  Variant5: { bg: C.green, image: (o) => <Img k="d55e" photo={o.photo} box={FULL} bg={{ backgroundPosition: "50% 0%", backgroundSize: "115.194% 75.093%" }} />, over: () => <><Rect left={0} top={720} width={1920} height={360} background={C.light} /><Rail /></> },
  Variant6: { bg: C.green, base: () => <><Grad /><Shade /></>, image: (o) => <WaveTop variant={o.wave} />, over: () => <><Rect left={0} top={720} width={1920} height={360} background={C.light} /><Rail /></> },
  Variant7: { bg: C.dark },
  Variant8: { bg: C.light },
  Variant9: { bg: C.light, base: () => P9(<G9 />), image: (o) => P9(<WavePanel variant={o.panelWave || "Variant2"} left={0} top={0} width={1280} height={1080} />), over: () => P9(<Rect left={0} top={0} width={1280} height={1080} background={PANEL_SHADE} />) },
  Variant10: { bg: C.white, image: (o) => (
    <div style={abs({ left: 0, top: 0, width: 640, height: 1080, overflow: "hidden", transform: "matrix(-1,0,0,1,1920,0)", transformOrigin: "0 0" })}>
      <Img k="0188" photo={o.photo} box={{ left: 0, top: 0, width: 652, height: 1163, transform: "matrix(-1,0,0,1,653,-49)" }} bg={COVER} />
    </div>), over: () => <><Star top={-48} /><Star top={1032} /></> },
  Variant11: { bg: C.light, base: () => P11(<><Grad left={0} top={0} transform="matrix(-1,0,0,1,1962,-330)" /><Shade left={-32.814} top={-306} transform="none" /></>), image: (o) => o.sculpture !== false ? P11(<WavePanel variant={o.panelWave || "Variant2"} left={-316} top={-35} width={1362} height={1149} />) : null },
  Variant12: { bg: C.light, base: () => P12(<G9 />), image: (o) => P12(<WavePanel variant={o.panelWave || "Variant2"} left={0} top={0} width={1280} height={1080} />) },
  Variant13: { bg: C.green, base: () => <><Grad top={-802} /><Shade /><Rect left={0} top={359} width={1920} height={721} background={C.light} /><Rail flip /></>, image: (o) => <WaveStrip variant={o.strip || "Variant7"} style={abs({ left: 0, top: 0 })} /> },
  Variant14: { bg: C.green, base: () => <><Grad top={-586} /><Shade /><Rect left={0} top={0} width={1920} height={721} background={C.light} /><Rail /></>, image: (o) => <WaveStrip variant={o.strip || "Variant7"} style={abs({ left: 0, top: 721 })} /> },
};

export function SlideBackground({ variant = "Default", sculpture, wave = "Default", panelWave, strip, photo, layer = "all", children, className, style }) {
  const v = V[variant] || V.Default;
  const o = { sculpture, wave, panelWave, strip, photo };
  const show = (k) => layer === "all" || layer === k;
  return (
    <div className={className} style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", backgroundColor: show("base") ? v.bg : "transparent", ...style }}>
      {show("base") && v.base && v.base(o)}
      {show("image") && v.image && <div data-krok-wave-frame="" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", pointerEvents: "none" }}>{v.image(o)}</div>}
      {show("over") && v.over && v.over(o)}
      {children != null && <div style={{ position: "absolute", inset: 0 }}>{children}</div>}
    </div>
  );
}
export default SlideBackground;
