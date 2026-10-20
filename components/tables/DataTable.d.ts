import * as React from 'react';
export interface DataTableProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "frame 2087327227" | "frame 2087327228";
  /** Text content; defaults to "Всего, млрд руб.". */
  text1?: string;
  /** Text content; defaults to "Выручка без НДС законтрактованная\r". */
  text2?: string;
  /** Text content; defaults to "21,70". */
  text3?: string;
  /** Text content; defaults to "Выручка без НДС фактическая\r". */
  text4?: string;
}
export declare const DataTable: React.FC<DataTableProps>;
export default DataTable;
