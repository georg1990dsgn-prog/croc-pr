// figma node: 0:10 Component 23 (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function DataTable(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "frame 2087327227" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 640,
      display: "flex",
      flexDirection: "column",
      gap: 32,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        borderRadius: "48px 0 0 0",
        background: "linear-gradient(18.528deg, rgb(4,25,19) 49.23%, rgb(2,57,50) 57.06%, rgb(0,197,115) 90.80%)",
        borderTop: "1px solid rgb(235,239,243)",
        borderRight: "1px solid rgb(235,239,243)",
        borderBottom: "1px solid rgb(235,239,243)",
        borderLeft: "1px solid rgb(235,239,243)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "40px 40px 40px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
        }}>{props.text1 ?? "Всего, млрд руб."}</span>
      </div>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 31,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text2 ?? "Выручка без НДС законтрактованная\r"}</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text3 ?? "21,70"}</span>
      </div>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 105,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text4 ?? "Выручка без НДС фактическая\r"}</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>10,89</span>
      </div>
      <svg height={1} viewBox="0 -0.500 640 1" fill="none" style={{
        position: "relative",
        height: 1,
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <path d={"M 0 0 L 0 0.5 L 640 0.5 L 640 0 L 640 -0.5 L 0 -0.5 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
      <div style={{
        position: "relative",
        width: 615,
        display: "flex",
        flexDirection: "row",
        gap: 177,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Маржа законтрактованная</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>1,47</span>
      </div>
      <div style={{
        position: "relative",
        width: 617,
        display: "flex",
        flexDirection: "row",
        gap: 253,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Маржа фактическая</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>2,57</span>
      </div>
      <svg height={1} viewBox="0 -0.500 640 1" fill="none" style={{
        position: "relative",
        height: 1,
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <path d={"M 0 0 L 0 0.5 L 640 0.5 L 640 0 L 640 -0.5 L 0 -0.5 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 105,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Выполнение плана по выручке</span>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(0,197,115)",
          flexShrink: 0,
        }}>70,9%</span>
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: 32,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      color: "rgb(0,197,115)",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        borderRadius: "48px 0 0 0",
        background: "linear-gradient(11.945deg, rgb(4,25,19) 31.47%, rgb(2,57,50) 43.28%, rgb(0,197,115) 94.12%)",
        borderTop: "1px solid rgb(235,239,243)",
        borderRight: "1px solid rgb(235,239,243)",
        borderBottom: "1px solid rgb(235,239,243)",
        borderLeft: "1px solid rgb(235,239,243)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "40px 40px 40px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
        }}>{props.text1 ?? "Всего, млрд руб."}</span>
      </div>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 31,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text2 ?? "Сетевая безопасность"}</span>
      </div>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 105,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text3 ?? "Защита веб-приложений"}</span>
      </div>
      <div style={{
        position: "relative",
        width: 323,
        display: "flex",
        flexDirection: "row",
        gap: 177,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>{props.text4 ?? "Контроль доступа и IAM"}</span>
      </div>
      <div style={{
        position: "relative",
        width: 89,
        display: "flex",
        flexDirection: "row",
        gap: 253,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>СЗИ</span>
      </div>
      <div style={{
        position: "relative",
        width: 214,
        display: "flex",
        flexDirection: "row",
        gap: 253,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Криптография</span>
      </div>
      <div style={{
        position: "relative",
        width: 371,
        display: "flex",
        flexDirection: "row",
        gap: 253,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Мониторинг инцидентов ИБ</span>
      </div>
      <div style={{
        position: "relative",
        width: 234,
        display: "flex",
        flexDirection: "row",
        gap: 253,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 24,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(8,44,49)",
          flexShrink: 0,
        }}>Защита облаков</span>
      </div>
      <svg height={1} viewBox="0 -0.500 404 1" fill="none" style={{
        position: "relative",
        height: 1,
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <path d={"M 0 0 L 0 0.5 L 404 0.5 L 404 0 L 404 -0.5 L 0 -0.5 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 105,
        padding: "0px 40px 0px 40px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "var(--font-normal)",
          fontWeight: 400,
          fontSize: 40,
          whiteSpace: "nowrap",
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
        }}>Итого:</span>
      </div>
    </div>
  );
  const __impls = {
    // figma: Property 1=Frame 2087327227
    "property1=frame 2087327227": __body0,
    // figma: Property 1=Frame 2087327228
    "property1=frame 2087327228": __body1,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default DataTable;
