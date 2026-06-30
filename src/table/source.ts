import type { Editor, EditorPosition } from "obsidian";

export interface SourceTable {
  fromLine: number;
  toLine: number;
  header: string[];
  align: string[];
  rows: string[][];
  columnCount: number;
}

export type RowInsertPosition = "above" | "below";
export type ColumnInsertPosition = "left" | "right";

export function findTableAtCursor(editor: Editor): SourceTable | null {
  const cursor = editor.getCursor();
  const lineCount = editor.lineCount();
  if (!isTableLine(editor.getLine(cursor.line))) return null;

  let fromLine = cursor.line;
  while (fromLine > 0 && isTableLine(editor.getLine(fromLine - 1))) fromLine -= 1;

  let toLine = cursor.line;
  while (toLine + 1 < lineCount && isTableLine(editor.getLine(toLine + 1))) toLine += 1;

  const lines = getLines(editor, fromLine, toLine);
  return parseSourceTable(lines, fromLine);
}

export function createDefaultTable(): string {
  return serializeSourceTable({
    fromLine: 0,
    toLine: 3,
    header: ["Column 1", "Column 2", "Column 3"],
    align: ["---", "---", "---"],
    rows: [
      ["", "", ""],
      ["", "", ""],
    ],
    columnCount: 3,
  });
}

export function insertRow(editor: Editor, position: RowInsertPosition): boolean {
  const table = findTableAtCursor(editor);
  if (!table) return false;

  const bodyIndex = getBodyRowIndex(editor, table);
  const insertAt = position === "above" ? Math.max(0, bodyIndex) : Math.max(0, bodyIndex + 1);
  table.rows.splice(insertAt, 0, emptyRow(table.columnCount));
  replaceTable(editor, table);
  setCursorInBody(editor, table.fromLine, insertAt, 0);
  return true;
}

export function deleteRow(editor: Editor): boolean {
  const table = findTableAtCursor(editor);
  if (!table || table.rows.length <= 1) return false;

  const bodyIndex = getBodyRowIndex(editor, table);
  const deleteAt = clamp(bodyIndex, 0, table.rows.length - 1);
  table.rows.splice(deleteAt, 1);
  replaceTable(editor, table);
  setCursorInBody(editor, table.fromLine, Math.min(deleteAt, table.rows.length - 1), 0);
  return true;
}

export function insertColumn(editor: Editor, position: ColumnInsertPosition): boolean {
  const table = findTableAtCursor(editor);
  if (!table) return false;

  const colIndex = getColumnIndex(editor, table);
  const insertAt = position === "left" ? colIndex : colIndex + 1;
  table.header.splice(insertAt, 0, `Column ${insertAt + 1}`);
  table.align.splice(insertAt, 0, "---");
  for (const row of table.rows) row.splice(insertAt, 0, "");
  table.columnCount += 1;
  replaceTable(editor, table);
  setCursorInBody(editor, table.fromLine, 0, insertAt);
  return true;
}

export function deleteColumn(editor: Editor): boolean {
  const table = findTableAtCursor(editor);
  if (!table || table.columnCount <= 1) return false;

  const deleteAt = getColumnIndex(editor, table);
  table.header.splice(deleteAt, 1);
  table.align.splice(deleteAt, 1);
  for (const row of table.rows) row.splice(deleteAt, 1);
  table.columnCount -= 1;
  replaceTable(editor, table);
  setCursorInBody(editor, table.fromLine, 0, Math.min(deleteAt, table.columnCount - 1));
  return true;
}

export function normalizeCurrentTable(editor: Editor): boolean {
  const table = findTableAtCursor(editor);
  if (!table) return false;
  replaceTable(editor, table);
  return true;
}

export function replaceSelectionWithMarkdownTable(editor: Editor, text: string): boolean {
  const parsed = parseDelimitedText(text);
  if (!parsed) return false;

  const columnCount = Math.max(...parsed.map((row) => row.length));
  const [headerSource, ...bodySource] = parsed;
  const header = normalizeCells(headerSource, columnCount).map((value, index) => value || `Column ${index + 1}`);
  const rows = bodySource.length > 0
    ? bodySource.map((row) => normalizeCells(row, columnCount))
    : [emptyRow(columnCount)];

  const table = serializeSourceTable({
    fromLine: 0,
    toLine: rows.length + 1,
    header,
    align: new Array(columnCount).fill("---"),
    rows,
    columnCount,
  });
  editor.replaceSelection(table);
  return true;
}

export function serializeSourceTable(table: SourceTable): string {
  const columnCount = table.columnCount;
  const header = normalizeCells(table.header, columnCount);
  const align = normalizeCells(table.align, columnCount).map((cell) => cell || "---");
  const rows = table.rows.map((row) => normalizeCells(row, columnCount));
  const widths = computeWidths([header, align, ...rows]);

  const lines = [
    serializeRow(header, widths),
    serializeRow(align, widths),
    ...rows.map((row) => serializeRow(row, widths)),
  ];
  return lines.join("\n");
}

function parseSourceTable(lines: string[], fromLine: number): SourceTable | null {
  if (lines.length < 2 || !isDividerLine(lines[1])) return null;

  const header = parseRow(lines[0]);
  const align = parseRow(lines[1]);
  const rows = lines.slice(2).map(parseRow);
  const columnCount = Math.max(header.length, align.length, ...rows.map((row) => row.length), 1);

  return {
    fromLine,
    toLine: fromLine + lines.length - 1,
    header: normalizeCells(header, columnCount),
    align: normalizeCells(align, columnCount).map((cell) => cell || "---"),
    rows: rows.map((row) => normalizeCells(row, columnCount)),
    columnCount,
  };
}

function replaceTable(editor: Editor, table: SourceTable): void {
  editor.replaceRange(
    serializeSourceTable(table),
    { line: table.fromLine, ch: 0 },
    { line: table.toLine, ch: editor.getLine(table.toLine).length },
  );
}

function getLines(editor: Editor, fromLine: number, toLine: number): string[] {
  const lines: string[] = [];
  for (let line = fromLine; line <= toLine; line += 1) lines.push(editor.getLine(line));
  return lines;
}

function getBodyRowIndex(editor: Editor, table: SourceTable): number {
  return clamp(editor.getCursor().line - table.fromLine - 2, 0, Math.max(0, table.rows.length - 1));
}

function getColumnIndex(editor: Editor, table: SourceTable): number {
  const cursor = editor.getCursor();
  const line = editor.getLine(cursor.line);
  const beforeCursor = line.slice(0, cursor.ch);
  const pipeCount = splitUnescapedPipes(beforeCursor.replace(/^\|/, "")).length - 1;
  return clamp(pipeCount, 0, table.columnCount - 1);
}

function setCursorInBody(editor: Editor, fromLine: number, bodyRow: number, column: number): void {
  const line = fromLine + 2 + bodyRow;
  const text = editor.getLine(line);
  const ch = findCellStart(text, column);
  editor.setCursor({ line, ch });
}

function findCellStart(line: string, column: number): number {
  let currentColumn = -1;
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] === "|" && line[index - 1] !== "\\") {
      currentColumn += 1;
      if (currentColumn === column) return Math.min(index + 2, line.length);
    }
  }
  return line.length;
}

function parseDelimitedText(text: string): string[][] | null {
  const trimmed = text.trim();
  if (!trimmed || !trimmed.includes("\n")) return null;

  const delimiter = trimmed.includes("\t") ? "\t" : ",";
  const rows = trimmed.split(/\r?\n/).map((line) => line.split(delimiter).map((cell) => cell.trim()));
  if (rows.length < 2 || rows.every((row) => row.length <= 1)) return null;
  return rows;
}

function parseRow(line: string): string[] {
  const content = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return splitUnescapedPipes(content).map((cell) => cell.trim());
}

function serializeRow(cells: string[], widths: number[]): string {
  return `| ${cells.map((cell, index) => padCell(escapeCell(cell), widths[index] ?? 3)).join(" | ")} |`;
}

function padCell(cell: string, width: number): string {
  return cell + " ".repeat(Math.max(0, width - cell.length));
}

function computeWidths(rows: string[][]): number[] {
  const columnCount = Math.max(...rows.map((row) => row.length));
  return Array.from({ length: columnCount }, (_, col) =>
    Math.max(3, ...rows.map((row) => escapeCell(row[col] ?? "").length)),
  );
}

function normalizeCells(cells: string[], columnCount: number): string[] {
  const next = [...cells];
  while (next.length < columnCount) next.push("");
  return next.slice(0, columnCount);
}

function emptyRow(columnCount: number): string[] {
  return new Array(columnCount).fill("");
}

function escapeCell(cell: string): string {
  return cell.replace(/\|/g, "\\|");
}

function splitUnescapedPipes(text: string): string[] {
  const cells: string[] = [];
  let current = "";
  let escaped = false;

  for (const char of text) {
    if (escaped) {
      current += char;
      escaped = false;
      continue;
    }
    if (char === "\\") {
      current += char;
      escaped = true;
      continue;
    }
    if (char === "|") {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }

  cells.push(current);
  return cells;
}

function isTableLine(line: string): boolean {
  return line.trim().startsWith("|") && line.trim().endsWith("|");
}

function isDividerLine(line: string): boolean {
  const cells = parseRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()));
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
