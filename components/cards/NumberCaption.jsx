import { ClientLogo } from './ClientLogo.jsx';
import { BigNumber } from './BigNumber.jsx';

// figma node: 0:137 Frame 2087327169 (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function NumberCaption(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "default" };
  const __body0 = () => (
    <div className={props.className} style={{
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
      ...props.style,
    }}>
      <BigNumber
        style={{
          position: "relative",
          flexShrink: 0,
          alignSelf: "stretch",
          width: "auto",
        }}
        property1={"frame 2087327174"}
      />
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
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
      ...props.style,
    }}>
      <div style={{
          position: "relative",
          width: 181.333,
          height: 32,
          flexShrink: 0,
        }}>
        <ClientLogo
          style={{ transform: "scale(0.711, 0.711)", transformOrigin: "0 0" }}
          property1={"гравитон"}
        />
      </div>
      <span style={{
        position: "relative",
        fontFamily: "var(--font-normal)",
        fontWeight: 400,
        fontSize: 18,
        lineHeight: 1.2000000476837158,
        color: "rgb(8,44,49)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Плановое количество пользователей SRM, \u000bв т. ч. внешние контрагенты\r"}</span>
    </div>
  );
  const __impls = {
    // figma: Property 1=Default
    "property1=default": __body0,
    // figma: Property 1=Variant2
    "property1=variant2": __body1,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default NumberCaption;
