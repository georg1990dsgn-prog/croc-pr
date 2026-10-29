import * as React from "react";

export type SlideBackgroundVariant =
  | "Default" | "Variant2" | "Variant3" | "Variant4" | "Variant5"
  | "Variant6" | "Variant7" | "Variant8" | "Variant9" | "Variant10"
  | "Variant11" | "Variant12" | "Variant13" | "Variant14";

/**
 * @figma 4
 * Intentional addition: renamed from the Figma set name, which is not a valid identifier.
 * 1920×1080 presentation slide background (фон.fig, component set "4", 14 variants; Variant15 removed).
 * Default/Variant2 — brand gradient + green rail with divider at 720 (Variant2 mirrored);
 * Variant3/4 — dark-shaded photo; Variant5/6 — image/gradient top + light bottom band;
 * Variant7 — solid Dark green; Variant8 — solid light #EBEFF3;
 * Variant9/12 — left 1280 gradient panel (9 with dark shade); Variant11 — right 730 panel;
 * Variant10 — white with right 640 photo + two star marks; Variant13/14 — 359px wave strip top/bottom.
 */
export interface SlideBackgroundProps {
  /** Figma variant name (Property 1). Default "Default". */
  variant?: SlideBackgroundVariant;
    /** Variant11: волна-скульптура в панели (по «фон_новыф.fig», фрейм «40»). false = только градиентная панель. Default true. */
  sculpture?: boolean;
  /** Variant6: SculptureWave crop for the top panel. "right" = кольцо справа от x=800, отражено (закрывающий слайд, фрейм «32»). Default "Default". */
  wave?: "Default" | "Variant2" | "Variant3" | "right";
  /** Variant9/11/12: SculpturePanel crop in the panel. Default "Variant2". */
  panelWave?: "Default" | "Variant2" | "Variant3";
  /** Variant13/14: WaveStrip crop. Default "Variant7". */
  strip?: "Variant4" | "Variant7" | "Variant8";
  /** Variant3/4/5/10: URL тематического фото вместо фото из макета (cover, по центру). */
  photo?: string;
  /** Слой: "base" — фон без волны/фото; "image" — только сменная волна/фото в своей маске; "over" — то, что поверх (затемнение, светлая полоса, разделитель, звёзды). Default "all". */
  layer?: "all" | "base" | "image" | "over";
  /** Slide content, laid over the background in an absolute 1920×1080 layer. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export declare function SlideBackground(props: SlideBackgroundProps): JSX.Element;
export default SlideBackground;
