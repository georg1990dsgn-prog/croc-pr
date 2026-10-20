// figma node: 0:3 Component 27 (3 variants)
import React from "react";
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function SpeakerPortrait(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "спикер_1" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 403,
      height: 339,
      position: "relative",
      ...props.style,
    }}>
      <div className="fig-asset-5b77d87a4bb95f40-d38ea03f" style={{
        position: "absolute",
        left: -9,
        top: 20,
        width: 423,
        height: 356,
      }} />
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 377,
      height: 317,
      position: "relative",
      ...props.style,
    }}>
      <div className="fig-asset-264a5f4b95e3b12c-e07ca002" style={{
        position: "absolute",
        left: 12,
        top: 11,
        transform: "matrix(-1,0,0,1,377,0)",
        transformOrigin: "0 0",
        width: 400,
        height: 338,
      }} />
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: 377,
      height: 317,
      position: "relative",
      ...props.style,
    }}>
      <div className="fig-asset-2975efc70d0651ed-8d4113ee" style={{
        position: "absolute",
        left: 10,
        top: 10,
        transform: "matrix(-1,0,0,1,377,0)",
        transformOrigin: "0 0",
        width: 406,
        height: 342,
      }} />
    </div>
  );
  const __impls = {
    // figma: Property 1=Спикер_1
    "property1=спикер_1": __body0,
    // figma: Property 1=Спикер_3
    "property1=спикер_3": __body1,
    // figma: Property 1=Спикер_2
    "property1=спикер_2": __body2,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default SpeakerPortrait;
