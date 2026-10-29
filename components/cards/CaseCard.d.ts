import * as React from 'react';
/** Карточка кейса 1120×630: заголовок Iconic Green + описание слева, 3 тёмные плашки результатов справа (up.fig, «Frame 2087327166»). */
export interface CaseCardProps {
  className?: string;
  style?: React.CSSProperties;
  /** Заголовок кейса (Wide Medium 24, Iconic Green). */
  text1?: string;
  /** Описание (Normal Regular 24). Абзацы разделять \n, без ручных переносов строк. */
  text2?: string;
  /** Тексты плашек результатов (Dark green, 426×164). По умолчанию 3. */
  results?: string[];
}
export declare const CaseCard: React.FC<CaseCardProps>;
export default CaseCard;
