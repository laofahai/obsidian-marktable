export type ColumnAlignment = "left" | "center" | "right" | "none";

export interface TableCell {
  id: string;
  row: number;
  col: number;
  text: string;
  rowSpan: number;
  colSpan: number;
  header: boolean;
}

export interface TableRow {
  index: number;
  cells: TableCell[];
}

export interface TableModel {
  headers: TableCell[];
  rows: TableRow[];
  columnCount: number;
}
