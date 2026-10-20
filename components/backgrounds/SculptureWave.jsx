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
  Default: {"k":"b986","l":0,"t":0,"w":1920,"h":741,"m":"matrix(1,0,0,-1,0,741)","f":[67.41,83.341,-116.248,168.81]},
  Variant2: {"k":"68c7","l":780,"t":-87.148,"w":1634,"h":916,"f":"cover"},
  Variant3: {"k":"b986","l":0,"t":0,"w":1920,"h":741,"m":"matrix(-1,0,0,1,1920,0)","f":[-93.971,50,83.113,120.693]},
};

// figma node: 1:9 "1920*741" (волны.fig)
export function SculptureWave({ variant = "Default", className, style }) {
  const p = V[variant] || V["Default"];
  return (
    <div className={className} style={{ position: "relative", width: 1920, height: 741, overflow: "hidden", ...style }}>
      <Layer {...p} />
    </div>
  );
}
export default SculptureWave;
