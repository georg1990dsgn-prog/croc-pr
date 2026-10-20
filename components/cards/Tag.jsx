// figma node: 0:77 Tag
export function Tag(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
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
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "var(--font-normal)",
        fontWeight: 400,
        fontSize: 24,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: 1.2000000476837158,
        color: "rgb(8,44,49)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Кейс по внедрению системы  управления закупками"}</span>
    </div>
  );
}
export default Tag;
