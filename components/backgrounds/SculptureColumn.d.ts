import * as React from "react";

/**
 * 963×1081 vertical wave column (half-slide image).
 * Figma: фон.fig → component set "croc_creative_lab_httpss.mj.runwAUQhgTjQWY_abstract_sculptural__62188dc0-009d-4338-8b1d-498d9260d9d4 1" (3:9), 963×1081. Image layer only — transparent container, place over a background.
 * Intentional addition: renamed from the Figma set name, which is not a valid identifier.
 */
export interface SculptureColumnProps {
  /** Figma variant (Property 1). Default "Default". */
  variant?: "Default" | "Variant2" | "Variant3";
  className?: string;
  /** Resize via width/height — fill-type variants scale with the box. */
  style?: React.CSSProperties;
}
export declare function SculptureColumn(props: SculptureColumnProps): JSX.Element;
export default SculptureColumn;
