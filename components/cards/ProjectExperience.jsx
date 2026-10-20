// figma node: 0:111 Frame 2087327165
export function ProjectExperience(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 839,
      overflow: "hidden",
      borderRadius: 24,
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
      <div data-om-raster="" style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: "inherit",
      }}>
        <div style={{position:"absolute",left:-363,top:-361,width:1728,height:1175,background:"var(--krok-gradient-brand)"}} />
        <div style={{position:"absolute",left:0,top:0,transform:"matrix(-1,0,0,1,1106.667,-70)",transformOrigin:"0 0",width:1210.667,height:680.369,background:"var(--krok-overlay-dark)"}} />
      </div>
      <span style={{
        position: "relative",
        fontFamily: "var(--font-wide)",
        fontWeight: 500,
        fontSize: 48,
        whiteSpace: "nowrap",
        lineHeight: 1.2000000476837158,
        color: "rgb(235,239,243)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Проектный опыт\r"}</span>
    </div>
  );
}
export default ProjectExperience;
