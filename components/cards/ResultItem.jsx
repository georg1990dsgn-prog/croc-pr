// figma node: 0:116 Frame 2087327168
export function ResultItem(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 426,
      borderRadius: 32,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "24px 24px 24px 24px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        width: 378,
        fontFamily: "var(--font-normal)",
        fontWeight: 400,
        fontSize: 24,
        lineHeight: 1.2000000476837158,
        color: "rgb(235,239,243)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Интегрированы системы телефонии, ВКС и позиционирования \u000bмобильных устройств\r"}</span>
    </div>
  );
}
export default ResultItem;
