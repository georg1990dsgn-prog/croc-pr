import * as React from 'react';
export interface CaseNumbersCardProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "default" | "variant2";
  /** Text content; defaults to "Аутсорсинг ИТ-специалистов в энергосбытовой компании". */
  text1?: string;
  /** Text content; defaults to "1000+". */
  text2?: string;
  /** Text content; defaults to "Описание цифры". */
  text3?: string;
  /** Text content; defaults to "1000+". */
  text4?: string;
}
export declare const CaseNumbersCard: React.FC<CaseNumbersCardProps>;
export default CaseNumbersCard;
