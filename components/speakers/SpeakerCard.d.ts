import * as React from 'react';
/**
 * Speaker card: photo frame (SpeakerPhoto) + name and role. Figma: спикеры_3.fig → "Component 29" (2:28).
 * "frame 2087327247" — 120 avatar above name 32 / role 24, dark-green text.
 * "frame 2087327245" — 404×438 photo + name/role block (Frame2087327137).
 * "variant3" — 320×320 photo + name/role block.
 * "frame 4" — 120 avatar left of name and role (White #EBEFF3) — for dark backgrounds.
 */
export interface SpeakerCardProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "frame 2087327247" | "frame 2087327245" | "variant3" | "frame 4";
  /** Name; defaults to "Иван Ивановский" ("Имя Фамилия" in frame 4). */
  text1?: string;
  /** Role; defaults to "Руководитель группы аналитики сектора «Цифровая экосистема»" ("Должность в 2 строки" in frame 4). */
  text2?: string;
  /** Speaker photo URL — use it when the deck has the speaker's photo. Fills the frame (cover, face centred). */
  photo?: string;
  /** Demo portrait (examples only). Without `photo` and `speaker` the frame shows «Место для фото спикера». */
  speaker?: "спикер_1" | "спикер_2" | "спикер_3";
}
export declare const SpeakerCard: React.FC<SpeakerCardProps>;
export default SpeakerCard;
