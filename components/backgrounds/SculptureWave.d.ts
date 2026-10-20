import * as React from "react";

/**
 * 1920×741 wave band — Default is the top image band of SlideBackground Variant6.
 * Figma: фон.fig → component set "croc_creative_lab_httpss.mj.runwAUQhgTjQWY_abstract_sculptural__62188dc0-009d-4338-8b1d-498d9260d9d4 2" (3:16), 1920×741. Image layer only — transparent container, place over a background.
 * Intentional addition: renamed from the Figma set name, which is not a valid identifier.
 */
export interface SculptureWaveProps {
  /** Figma variant (Property 1). Default "Default". */
  variant?: "Default" | "Variant2" | "Variant3";
  className?: string;
  /** Resize via width/height — fill-type variants scale with the box. */
  style?: React.CSSProperties;
}
export declare function SculptureWave(props: SculptureWaveProps): JSX.Element;
export default SculptureWave;
