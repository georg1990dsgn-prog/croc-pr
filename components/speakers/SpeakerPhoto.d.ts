import * as React from "react";
/**
 * Speaker photo frame: white plate with rounded corners, portrait (SpeakerPortrait) clipped inside.
 * Figma: Спикеры_2.fig → "Component 28" (1:10).
 * "mask group" 120×120 r24; "frame 2087327244" 404×438 r48; "variant3" 320×320 r48.
 */
export interface SpeakerPhotoProps {
  /** Frame size. Default "mask group". */
  property1?: "mask group" | "frame 2087327244" | "variant3";
  /** Speaker photo URL. If set, fills the frame (object-fit: cover, face centred). */
  photo?: string;
  /** Demo portrait from the kit, used only when `photo` is not set. If neither is set, the frame shows the placeholder «Место для фото спикера». */
  speaker?: "спикер_1" | "спикер_2" | "спикер_3";
  className?: string;
  style?: React.CSSProperties;
}
export declare function SpeakerPhoto(props: SpeakerPhotoProps): JSX.Element;
export default SpeakerPhoto;
