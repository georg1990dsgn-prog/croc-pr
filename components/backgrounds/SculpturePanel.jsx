import React from "react";
// Exact Figma crops from волны.fig. Image keeps native 2400×1345 proportions; the component frame crops it.
// L: Figma image layer (box + transform). F: Figma fill — [posX%, posY%, sizeX%, sizeY%] (negative sizeX = mirrored fill) or "cover".
const Layer = ({ k, l, t, w, h, m, f }) => {
  let img;
  if (f === "cover") img = <div className={"krok-bg-" + k} style={{ position: "absolute", inset: 0, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />;
  else {
    const [px, py, sx, sy] = f, iw = Math.abs(sx) / 100 * w, ih = sy / 100 * h;
    img = <div className={"krok-bg-" + k} style={{ position: "absolute", left: (w - iw) * px / 100, top: (h - ih) * py / 100, width: iw, height: ih, backgroundSize: "100% 100%", backgroundRepeat: "no-repeat", transform: sx < 0 ? "scaleX(-1)" : undefined }} />;
  }
  return <div style={{ position: "absolute", left: l, top: t, width: w, height: h, overflow: "hidden", transform: m, transformOrigin: "0 0" }}>{img}</div>;
};

const V = {
  Default: {"k":"b986","l":0,"t":0,"w":1280,"h":1080,"m":"matrix(-1,0,0,1,1280,0)","f":[30.642,50,150.551,100]},
  Variant2: {"k":"b986","l":0,"t":0,"w":1280,"h":1080,"m":"matrix(-1,0,0,1,1280,0)","f":[64.47,15.523,-195.593,129.917]},
  Variant3: {"k":"68c7","l":0,"t":61,"w":1280,"h":1080,"f":[39.434,50,-172.407,114.517]},
};

// figma node: 1:16 "1280*1080" (волны.fig)
export function SculpturePanel({ variant = "Default", className, style }) {
  const p = V[variant] || V["Default"];
  return (
    <div className={className} style={{ position: "relative", width: 1280, height: 1080, overflow: "hidden", ...style }}>
      <Layer {...p} />
    </div>
  );
}
export default SculpturePanel;
