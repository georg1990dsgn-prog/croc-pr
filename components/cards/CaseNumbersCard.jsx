import { Tag } from './Tag.jsx';

// figma node: 0:86 Frame 2087327156 (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function CaseNumbersCard(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "default" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 555,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        backgroundColor: "rgb(255,255,255)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "24px 24px 24px 24px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          width: 517,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          alignItems: "flex-start",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <Tag
            style={{
              position: "relative",
              width: 507,
              height: 45,
              flexShrink: 0,
            }}
            text1={"Энергетическая компания"}
          />
          <span style={{
            position: "relative",
            width: 423,
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>{props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"}</span>
          <span style={{
            position: "relative",
            fontFamily: "var(--font-normal)",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
            alignSelf: "stretch",
            whiteSpace: "pre-wrap",
          }}>{"Реализовали проект по оптимизации процессов разработки и внедрения новых сервисов:\r"}{"\n"}{"• "}{"Ускорена реализация проектов за счет оптимизации процессов разработки \u000bи внедрения\r"}{"\n"}{"• "}{"Повышена эффективность интеграционной \u000bшины данных и системы сбора и обработки платежей за коммунальные услуги\r"}{"\n"}{"• "}{"Внедрена система ЭДО, расширившая возможности компании в области документооборота\r"}</span>
        </div>
      </div>
      <div style={{
        position: "relative",
        borderRadius: 48,
        backgroundColor: "rgb(2,57,50)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "24px 24px 24px 24px",
        justifyContent: "center",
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
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "pre-wrap",
        }}>{"• "}{"Одновременная работа 15 специалистов \u000bна проектах заказчика\r"}{"\n"}{"• "}{"Экономия времени на развитии сервисов \u000bза счет быстрого найма и компетенций специалистов\r"}</span>
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 555,
      overflow: "hidden",
      borderRadius: 48,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        height: 592,
        backgroundColor: "rgb(255,255,255)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "24px 24px 24px 24px",
        alignItems: "flex-start",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          width: 517,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          alignItems: "flex-start",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <Tag
            style={{
              position: "relative",
              width: 507,
              height: 45,
              flexShrink: 0,
            }}
            text1={"Энергетическая компания"}
          />
          <span style={{
            position: "relative",
            width: 423,
            fontFamily: "var(--font-wide)",
            fontWeight: 500,
            fontSize: 24,
            lineHeight: 1.2000000476837158,
            color: "rgb(8,44,49)",
            flexShrink: 0,
          }}>{props.text1 ?? "Аутсорсинг ИТ-специалистов в энергосбытовой компании"}</span>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            justifyContent: "center",
            alignItems: "flex-start",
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
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>{props.text2 ?? "1000+"}</span>
            <span style={{
              position: "relative",
              fontFamily: "var(--font-normal)",
              fontWeight: 400,
              fontSize: 24,
              whiteSpace: "nowrap",
              lineHeight: 1.2000000476837158,
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>{props.text3 ?? "Описание цифры"}</span>
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            justifyContent: "center",
            alignItems: "flex-start",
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
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>{props.text4 ?? "1000+"}</span>
            <span style={{
              position: "relative",
              fontFamily: "var(--font-normal)",
              fontWeight: 400,
              fontSize: 24,
              whiteSpace: "nowrap",
              lineHeight: 1.2000000476837158,
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>Описание цифры</span>
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            justifyContent: "center",
            alignItems: "flex-start",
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
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>1000+</span>
            <span style={{
              position: "relative",
              fontFamily: "var(--font-normal)",
              fontWeight: 400,
              fontSize: 24,
              whiteSpace: "nowrap",
              lineHeight: 1.2000000476837158,
              color: "rgb(8,44,49)",
              flexShrink: 0,
            }}>Описание цифры</span>
          </div>
        </div>
      </div>
      <div style={{
        position: "relative",
        borderRadius: 48,
        backgroundColor: "rgb(2,57,50)",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        padding: "24px 24px 24px 24px",
        justifyContent: "center",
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
          lineHeight: 1.2000000476837158,
          color: "rgb(235,239,243)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "pre-wrap",
        }}>{"• "}{"Одновременная работа 15 специалистов \u000bна проектах заказчика\r"}{"\n"}{"• "}{"Экономия времени на развитии сервисов \u000bза счет быстрого найма и компетенций специалистов\r"}</span>
      </div>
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
export default CaseNumbersCard;
