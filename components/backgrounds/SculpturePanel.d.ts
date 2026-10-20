import * as React from "react";

/**
 * 1280×1080 wave panel — Variant2 fills SlideBackground Variant9/11/12, Variant3 fills Variant15.
 * Figma: фон.fig → component set "croc_creative_lab_httpss.mj.runwAUQhgTjQWY_abstract_sculptural__62188dc0-009d-4338-8b1d-498d9260d9d4 3" (3:23), 1280×1080. Image layer only — transparent container, place over a background.
 * Intentional addition: renamed from the Figma set name, which is not a valid identifier.
 */
export interface SculpturePanelProps {
  /** Figma variant (Property 1). Default "Default". */
  variant?: "Default" | "Variant2" | "Variant3";
  className?: string;
  /** Resize via width/height — fill-type variants scale with the box. */
  style?: React.CSSProperties;
}
export declare function SculpturePanel(props: SculpturePanelProps): JSX.Element;
export default SculpturePanel;
