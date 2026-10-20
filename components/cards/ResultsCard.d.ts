import * as React from 'react';
export interface ResultsCardProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "frame 2087327139" | "frame 2087327140";
  /** Text content; defaults to "Бизнес-результаты\r". */
  text1?: string;
  /** Text content; defaults to "01". */
  text2?: string;
  /** Text content; defaults to "Контроль этапов: повысили качество сервиса и сохраняем историю в единой системе". */
  text3?: string;
  /** Text content; defaults to "02". */
  text4?: string;
}
export declare const ResultsCard: React.FC<ResultsCardProps>;
export default ResultsCard;
