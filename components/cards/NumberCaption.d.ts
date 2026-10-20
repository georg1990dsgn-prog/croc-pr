import * as React from 'react';
export interface NumberCaptionProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "default" | "variant2";
  /** Text content; defaults to "Плановое количество пользователей SRM, \u000bв т. ч. внешние контрагенты\r". */
  text1?: string;
}
export declare const NumberCaption: React.FC<NumberCaptionProps>;
export default NumberCaption;
