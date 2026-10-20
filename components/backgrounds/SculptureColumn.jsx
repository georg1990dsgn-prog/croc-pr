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
  Default: {"k":"b986","l":0,"t":0,"w":963,"h":1081,"m":"matrix(-1,0,0,1,963,0)","f":[84.289,100,255.325,127.475]},
  Variant2: {"k":"68c7","l":-111,"t":0,"w":1926,"h":1080,"f":"cover"},
  Variant3: {"k":"b986","l":0,"t":0,"w":963,"h":1081,"m":"matrix(-1,0,0,1,963,0)","f":[35.865,50,-200.295,100]},
};

// figma node: 1:2 "963*1081" (волны.fig)
export function SculptureColumn({ variant = "Default", className, style }) {
  const p = V[variant] || V["Default"];
  return (
    <div className={className} style={{ position: "relative", width: 963, height: 1081, overflow: "hidden", ...style }}>
      <Layer {...p} />
    </div>
  );
}
export default SculptureColumn;
