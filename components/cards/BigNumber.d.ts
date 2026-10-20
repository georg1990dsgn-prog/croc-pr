import * as React from 'react';
export interface BigNumberProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "frame 2087327174" | "variant2" | "frame 2087327169" | "variant4" | "variant5" | "variant6";
  /** Text content; defaults to "500". */
  text1?: string;
  /** Text content; defaults to "Плановое количество пользователей SRM, \u000bв т. ч. внешние контрагенты\r". */
  text2?: string;
  /** Text content; defaults to "Занимаемся решениями по системам автоматизации". */
  text3?: string;
}
export declare const BigNumber: React.FC<BigNumberProps>;
export default BigNumber;
