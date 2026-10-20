import * as React from "react";

/**
 * 1920×359 wave strip — Variant7 is the image band of SlideBackground Variant13 (top) and Variant14 (bottom). Figma names end in "… 4" / "… 7" / "… 8".
 * Figma: фон.fig → component set "Component 22" (3:30), 1920×359. Image layer only — transparent container, place over a background.
 * Intentional addition: renamed from the Figma set name, which is not a valid identifier.
 */
export interface WaveStripProps {
  /** Figma variant (Property 1). Default "Variant7". */
  variant?: "Variant4" | "Variant7" | "Variant8";
  className?: string;
  /** Resize via width/height — fill-type variants scale with the box. */
  style?: React.CSSProperties;
}
export declare function WaveStrip(props: WaveStripProps): JSX.Element;
export default WaveStrip;
