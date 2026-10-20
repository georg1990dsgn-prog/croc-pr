import * as React from 'react';
export interface TagProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "Кейс по внедрению системы  управления закупками". */
  text1?: string;
}
export declare const Tag: React.FC<TagProps>;
export default Tag;
