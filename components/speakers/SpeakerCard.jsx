import React from "react";
import { SpeakerPhoto } from './SpeakerPhoto.jsx';

// figma node: 2:28 Component 29 (4 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

const SpeakerText = ({ style, text1, text2 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start", ...style }}>
    <span style={{ fontFamily: "var(--font-wide)", fontWeight: 500, fontSize: 48, lineHeight: 1.2000000476837158, color: "rgb(8,44,49)", alignSelf: "stretch", whiteSpace: "nowrap" }}>{text1}</span>
    <span style={{ fontFamily: "var(--font-normal)", fontWeight: 400, fontSize: 24, lineHeight: 1.2000000476837158, color: "rgb(8,44,49)", alignSelf: "stretch", whiteSpace: "pre-line" }}>{text2}</span>
  </div>
);

export function SpeakerCard(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "frame 2087327247" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <SpeakerPhoto
        style={{
          position: "relative",
          width: 120,
          height: 120,
          flexShrink: 0,
        }}
        property1={"mask group"}
        speaker={props.speaker}
        photo={props.photo}
      />
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-wide)",
          fontWeight: 500,
          fontSize: 32,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(2,57,50)",
          flexShrink: 0,
        }}>{props.text1 ?? "Иван Ивановский"}</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          lineHeight: 1.2000000476837158,
          color: "rgb(2,57,50)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.text2 ?? <>Руководитель группы<br />аналитики сектора<br />«Цифровая экосистема»</>}</span>
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 404,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <SpeakerPhoto
        style={{
          position: "relative",
          height: 438,
          flexShrink: 0,
          alignSelf: "stretch",
          width: "auto",
        }}
        property1={"frame 2087327244"}
        speaker={props.speaker}
        photo={props.photo}
      />
      <SpeakerText
        style={{
          position: "relative",
          height: 182,
          flexShrink: 0,
          alignSelf: "stretch",
          width: "auto",
        }}
        text1={"Иван Ивановский"}
        text2={"Руководитель группы аналитики сектора «Цифровая экосистема»"}
      />
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: 404,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <SpeakerPhoto
        style={{
          position: "relative",
          width: 320,
          height: 320,
        }}
        property1={"variant3"}
        speaker={props.speaker}
        photo={props.photo}
      />
      <SpeakerText
        style={{
          position: "relative",
          height: 182,
          flexShrink: 0,
          alignSelf: "stretch",
          width: "auto",
        }}
        text1={"Иван Ивановский"}
        text2={"Руководитель группы аналитики сектора «Цифровая экосистема»"}
      />
    </div>
  );
  const __body3 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 16,
      alignItems: "flex-end",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <SpeakerPhoto
        style={{
          position: "relative",
          width: 120,
          height: 120,
          flexShrink: 0,
          overflow: "hidden",
        }}
        property1={"mask group"}
        speaker={props.speaker}
        photo={props.photo}
      />
      <div style={{
        position: "relative",
        width: 316,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-wide)",
          fontWeight: 500,
          fontSize: 32,
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "nowrap",
        }}>{props.text1 ?? "Имя Фамилия"}</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.text2 ?? "Должность в 2 строки"}</span>
      </div>
    </div>
  );
  const __impls = {
    // figma: Property 1=Frame 2087327247
    "property1=frame 2087327247": __body0,
    // figma: Property 1=Frame 2087327245
    "property1=frame 2087327245": __body1,
    // figma: Property 1=Variant3
    "property1=variant3": __body2,
    // figma: Property 1=Frame 4
    "property1=frame 4": __body3,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default SpeakerCard;
