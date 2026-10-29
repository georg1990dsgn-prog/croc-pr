import { ResultItem } from './ResultItem.jsx';

const DEFAULT_RESULTS = [
  "Интегрированы системы телефонии, ВКС и позиционирования мобильных устройств",
  "Развернута Wi-Fi инфраструктура на базе Maipu для складов по всей России с сегментацией доступа и сертификатной аутентификацией ТСД",
  "Обеспечено стабильное покрытие и непрерывная работа терминалов сбора данных",
];

// figma node: 4:127 "Property 1=4, Property 2=Frame 2087327166" (up.fig)
export function CaseCard(_p = {}) {
  const props = _p;
  const results = props.results ?? DEFAULT_RESULTS;
  return (
    <div className={props.className} style={{
      width: 1120, height: 630, overflow: "hidden", borderRadius: 48, backgroundColor: "rgb(255,255,255)",
      display: "flex", flexDirection: "row", gap: 24, padding: "24px 24px 24px 24px", alignItems: "flex-start",
      flexWrap: "nowrap", boxSizing: "border-box", position: "relative", ...props.style,
    }}>
      <div style={{ position: "relative", width: 622, display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start", flexShrink: 0 }}>
        <span style={{ position: "relative", width: 407, fontFamily: "var(--font-wide)", fontWeight: 500, fontSize: 24, lineHeight: 1.2, color: "rgb(0,197,115)", flexShrink: 0 }}>{props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"}</span>
        <span style={{ position: "relative", alignSelf: "stretch", fontFamily: "var(--font-normal)", fontWeight: 400, fontSize: 24, lineHeight: 1.2, color: "rgb(8,44,49)", flexShrink: 0, whiteSpace: "pre-line" }}>{props.text2 ?? "После ухода зарубежного вендора была реализована замена Wi-Fi инфраструктуры на складских комплексах по всей России без остановки операционных процессов.\nЗа 3 недели выполнено радиообследование, радиопланирование и проектирование сети с учетом сложной складской среды: высокие стеллажи, длинные пролеты и нестабильные условия распространения сигнала."}</span>
      </div>
      <div style={{ position: "relative", width: 426, display: "flex", flexDirection: "column", gap: 16, justifyContent: "center", alignItems: "flex-start", flexShrink: 0, alignSelf: "stretch" }}>
        {results.map((t, i) => <ResultItem key={i} text1={t} style={{ position: "relative", width: 426, minHeight: 164, flexShrink: 0 }} />)}
      </div>
    </div>
  );
}
export default CaseCard;
