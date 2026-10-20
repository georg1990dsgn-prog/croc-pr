import * as React from "react";
/**
 * Speaker cut-out portrait on a transparent background. Figma: Спикеры_1.fig → "Component 27" (0:3).
 * спикер_1 403×339; спикер_2 / спикер_3 377×317 (mirrored). Scale with style.transform or place inside a clipped frame.
 */
export interface SpeakerPortraitProps {
  /** Which portrait. Default "спикер_1". */
  property1?: "спикер_1" | "спикер_2" | "спикер_3";
  className?: string;
  style?: React.CSSProperties;
}
export declare function SpeakerPortrait(props: SpeakerPortraitProps): JSX.Element;
export default SpeakerPortrait;
