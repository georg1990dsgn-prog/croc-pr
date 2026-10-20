import React from "react";
import { SpeakerPortrait } from './SpeakerPortrait.jsx';

// figma node: 1:10 Component 28 (3 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

// Real photo: fills the frame, cropped at the edges, face kept centred.
const Photo = ({ src }) => (
  <img src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
);
// No photo: same white plate, muted label centred.
const Placeholder = ({ size, pad }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: pad, boxSizing: "border-box" }}>
    <span style={{ fontFamily: "var(--font-normal)", fontWeight: 400, fontSize: size, lineHeight: 1.2, color: "var(--krok-ink-muted)", textAlign: "center", textWrap: "balance" }}>Место для фото спикера</span>
  </div>
);

export function SpeakerPhoto(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "mask group" };
  // photo (URL) wins; otherwise a demo portrait if `speaker` is set; otherwise the placeholder.
  const fill = (portrait, size, pad) =>
    props.photo ? <Photo src={props.photo} /> : props.speaker ? portrait : <Placeholder size={size} pad={pad} />;
  const __body0 = () => (
    <div className={props.className} style={{
      width: 120,
      height: 120,
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 120,
        height: 120,
        clipPath: "inset(0px 0px 0px 0px round 24px)",
      }}>
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 120,
          height: 120,
          borderRadius: 24,
          backgroundColor: "rgb(255,255,255)",
        }} />
        {fill(
          <div style={{
              position: "absolute",
              left: -5.091,
              top: 0,
              width: 143.273,
              height: 120.471,
            }}>
            <SpeakerPortrait
              style={{ transform: "scale(0.380, 0.380)", transformOrigin: "0 0" }}
              property1={props.speaker}
            />
          </div>, 18, 8)}
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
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
      ...props.style,
    }}>
      {fill(
        <div style={{
            position: "relative",
            width: 495,
            height: 417,
            flexShrink: 0,
          }}>
          <SpeakerPortrait
            style={{ transform: "scale(1.228, 1.230)", transformOrigin: "0 0" }}
            property1={props.speaker}
          />
        </div>, 24, 48)}
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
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
      ...props.style,
    }}>
      {fill(
        <div style={{
            position: "relative",
            width: 367,
            height: 309,
            flexShrink: 0,
          }}>
          <SpeakerPortrait
            style={{ transform: "scale(0.911, 0.912)", transformOrigin: "0 0" }}
            property1={props.speaker}
          />
        </div>, 24, 40)}
    </div>
  );
  const __impls = {
    // figma: Property 1=Mask group
    "property1=mask group": __body0,
    // figma: Property 1=Frame 2087327244
    "property1=frame 2087327244": __body1,
    // figma: Property 1=Variant3
    "property1=variant3": __body2,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default SpeakerPhoto;
