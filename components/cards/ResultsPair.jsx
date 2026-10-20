import { ResultsCard } from './ResultsCard.jsx';

// figma node: 0:74 Frame 2087327145
export function ResultsPair(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 48,
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <ResultsCard
        style={{
          position: "relative",
          width: 880,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}
        property1={"frame 2087327139"}
      />
      <ResultsCard
        style={{
          position: "relative",
          width: 880,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}
        property1={"frame 2087327140"}
      />
    </div>
  );
}
export default ResultsPair;
