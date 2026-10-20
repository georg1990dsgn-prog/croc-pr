import * as React from 'react';
export interface CaseCardProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "Аутсорсинг ИТ-специалистов в энергосбытовой компании". */
  text1?: string;
  /** Text content; defaults to "После ухода зарубежного вендора была реализована замена Wi-Fi инфраструктуры \u000bна складских комплексах по всей России \u000bбез остановки операционных процессов.\r\nЗа 3 недели выполнено радиообследование, радиопланирование и проектирование сети \u000bс учетом сложной складской среды: высокие стеллажи, длинные пролеты и нестабильные условия распространения сигнала.\r". */
  text2?: string;
}
export declare const CaseCard: React.FC<CaseCardProps>;
export default CaseCard;
