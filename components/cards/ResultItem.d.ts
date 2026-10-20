import * as React from 'react';
export interface ResultItemProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "Интегрированы системы телефонии, ВКС и позиционирования \u000bмобильных устройств\r". */
  text1?: string;
}
export declare const ResultItem: React.FC<ResultItemProps>;
export default ResultItem;
