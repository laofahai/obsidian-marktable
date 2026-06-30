import MarkdownIt from "markdown-it";
import multimdTable from "markdown-it-multimd-table";
import type { TableCell, TableModel } from "./types";

const markdown = new MarkdownIt({
  html: false,
  linkify: false,
  typographer: false,
}).use(multimdTable, {
  multiline: true,
  rowspan: true,
  headerless: false,
  multibody: true,
});

export function parseMarkdownTableBlock(source: string): TableModel | null {
  const html = markdown.render(source);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const table = doc.querySelector("table");
  if (!table) return null;

  const headerCells = Array.from(table.querySelectorAll("thead tr:first-child th"));
  const headers = headerCells.map((cell, col) => domCellToModelCell(cell as HTMLTableCellElement, 0, col, true));

  const bodyRows = Array.from(table.querySelectorAll("tbody tr"));
  const rows = bodyRows.map((row, rowIndex) => ({
    index: rowIndex,
    cells: Array.from(row.children).map((cell, col) =>
      domCellToModelCell(cell as HTMLTableCellElement, rowIndex, col, false),
    ),
  }));

  return {
    headers,
    rows,
    columnCount: Math.max(
      sumVisibleColumns(headers),
      ...rows.map((row) => sumVisibleColumns(row.cells)),
    ),
  };
}

export function renderMarkdownTableHtml(source: string): string {
  return markdown.render(source);
}

function domCellToModelCell(cell: HTMLTableCellElement, row: number, col: number, header: boolean): TableCell {
  return {
    id: `${header ? "h" : "b"}:${row}:${col}`,
    row,
    col,
    text: cell.textContent ?? "",
    rowSpan: cell.rowSpan || 1,
    colSpan: cell.colSpan || 1,
    header,
  };
}

function sumVisibleColumns(cells: TableCell[]): number {
  return cells.reduce((sum, cell) => sum + cell.colSpan, 0);
}
