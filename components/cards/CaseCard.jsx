import { ResultItem } from './ResultItem.jsx';

// figma node: 0:118 Frame 2087327166
export function CaseCard(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 876,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      padding: "24px 24px 24px 24px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          width: 378,
          fontFamily: "var(--font-wide)",
          fontWeight: 500,
          fontSize: 24,
          lineHeight: 1.2000000476837158,
          color: "rgb(0,197,115)",
          flexShrink: 0,
        }}>{props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"}</span>
        <span style={{
          position: "relative",
          width: 362,
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
          whiteSpace: "pre-wrap",
        }}>{props.text2 ?? "После ухода зарубежного вендора была реализована замена Wi-Fi инфраструктуры \u000bна складских комплексах по всей России \u000bбез остановки операционных процессов.\r\nЗа 3 недели выполнено радиообследование, радиопланирование и проектирование сети \u000bс учетом сложной складской среды: высокие стеллажи, длинные пролеты и нестабильные условия распространения сигнала.\r"}</span>
      </div>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        justifyContent: "center",
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <ResultItem style={{ position: "relative", width: 426, flexShrink: 0 }} />
        <ResultItem
          style={{
            position: "relative",
            width: 426,
            height: 222,
            flexShrink: 0,
          }}
          text1={"Развернута Wi-Fi инфраструктура \u000bна базе Maipu для складов по всей России с сегментацией доступа \u000bи сертификатной аутентификацией ТСД"}
        />
        <ResultItem
          style={{ position: "relative", width: 426, flexShrink: 0 }}
          text1={"Обеспечено стабильное покрытие \u000bи непрерывная работа терминалов сбора данных"}
        />
      </div>
    </div>
  );
}
export default CaseCard;
