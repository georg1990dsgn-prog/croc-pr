// figma node: 0:49 Component 1 (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function ResultsCard(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "frame 2087327139" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 880,
      borderRadius: 48,
      backgroundColor: "rgb(2,57,50)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        width: 752,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-wide)",
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "nowrap",
        }}>{props.text1 ?? "Бизнес-результаты\r"}</span>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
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
            whiteSpace: "nowrap",
          }}>{props.text2 ?? "01"}</span>
          <span style={{
            position: "relative",
            width: 555,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(235,239,243)",
            flexShrink: 0,
          }}>{props.text3 ?? "Контроль этапов: повысили качество сервиса и сохраняем историю в единой системе"}</span>
        </div>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 32,
            whiteSpace: "nowrap",
            lineHeight: 1.2000000476837158,
            color: "rgb(235,239,243)",
            flexShrink: 0,
          }}>{props.text4 ?? "02"}</span>
          <span style={{
            position: "relative",
            width: 510,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(235,239,243)",
            flexShrink: 0,
          }}>Снижение расходов: вовремя оповещаем о сбоях (например, о браке машин в порту)</span>
        </div>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            width: 48,
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.2000000476837158,
            color: "rgb(235,239,243)",
            flexShrink: 0,
          }}>03</span>
          <span style={{
            position: "relative",
            width: 716,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(235,239,243)",
            flexShrink: 0,
          }}>Скорость: ускорили коммуникацию между всеми участниками цепочки поставок.</span>
        </div>
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 880,
      borderRadius: 48,
      backgroundColor: "rgb(235,239,243)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "40px 40px 40px 40px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        width: 752,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-wide)",
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "nowrap",
        }}>{props.text1 ?? "Было сделано"}</span>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}>{props.text2 ?? "01"}</span>
          <span style={{
            position: "relative",
            width: 510,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>{props.text3 ?? "Создали единую среду для экспортера, поставщиков, \u000bпорта и элеватора\r"}</span>
        </div>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}>{props.text4 ?? "02"}</span>
          <span style={{
            position: "relative",
            width: 665,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>Интегрировали внешние ИТ-системы: 1С, Smartseeds, хранилище данных и уведомления</span>
        </div>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 24,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            width: 48,
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>03</span>
          <span style={{
            position: "relative",
            width: 317,
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>Автоматизировали процессы</span>
        </div>
      </div>
    </div>
  );
  const __impls = {
    // figma: Property 1=Frame 2087327139
    "property1=frame 2087327139": __body0,
    // figma: Property 1=Frame 2087327140
    "property1=frame 2087327140": __body1,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default ResultsCard;
