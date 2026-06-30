import type { TableModel } from "../table/types";

export function enhanceRenderedTable(table: HTMLTableElement): void {
  if (table.closest(".marktable-root")) return;

  applyMergeMarkers(table);

  const root = document.createElement("div");
  root.className = "marktable-root";
  const viewport = root.createDiv({ cls: "marktable-view" });

  table.classList.add("marktable-table");
  for (const cell of Array.from(table.querySelectorAll("th, td"))) {
    cell.classList.add("marktable-cell");
    if (cell.tagName === "TH") cell.classList.add("marktable-header-cell");
  }

  table.replaceWith(root);
  viewport.appendChild(table);
}

function applyMergeMarkers(table: HTMLTableElement): void {
  const rows = Array.from(table.querySelectorAll("tr"));
  const grid: Array<Array<HTMLTableCellElement | null>> = [];

  rows.forEach((row, rowIndex) => {
    grid[rowIndex] = grid[rowIndex] ?? [];
    let visualCol = 0;
    const cells = Array.from(row.children).filter(isTableCell);

    for (const cell of cells) {
      while (grid[rowIndex][visualCol]) visualCol += 1;

      const marker = cell.textContent?.trim();
      if (marker === "^^" || marker === "^") {
        const owner = findMergeOwnerAbove(grid, rowIndex, visualCol);
        if (owner) {
          owner.rowSpan = (owner.rowSpan || 1) + 1;
          grid[rowIndex][visualCol] = owner;
          cell.remove();
          visualCol += 1;
          continue;
        }
      }

      if (marker === ">") {
        const owner = findMergeOwnerLeft(grid[rowIndex], visualCol);
        if (owner) {
          owner.colSpan = (owner.colSpan || 1) + 1;
          grid[rowIndex][visualCol] = owner;
          cell.remove();
          visualCol += 1;
          continue;
        }
      }

      const rowSpan = cell.rowSpan || 1;
      const colSpan = cell.colSpan || 1;
      for (let rowOffset = 0; rowOffset < rowSpan; rowOffset += 1) {
        const targetRow = rowIndex + rowOffset;
        grid[targetRow] = grid[targetRow] ?? [];
        for (let colOffset = 0; colOffset < colSpan; colOffset += 1) {
          grid[targetRow][visualCol + colOffset] = cell;
        }
      }
      visualCol += colSpan;
    }
  });
}

function findMergeOwnerAbove(
  grid: Array<Array<HTMLTableCellElement | null>>,
  rowIndex: number,
  colIndex: number,
): HTMLTableCellElement | null {
  for (let row = rowIndex - 1; row >= 0; row -= 1) {
    const owner = grid[row]?.[colIndex];
    if (owner) return owner;
  }
  return null;
}

function findMergeOwnerLeft(
  row: Array<HTMLTableCellElement | null>,
  colIndex: number,
): HTMLTableCellElement | null {
  for (let col = colIndex - 1; col >= 0; col -= 1) {
    const owner = row[col];
    if (owner) return owner;
  }
  return null;
}

function isTableCell(element: Element): element is HTMLTableCellElement {
  return element instanceof HTMLTableCellElement;
}

export function renderStaticTable(model: TableModel): HTMLElement {
  const root = document.createElement("div");
  root.className = "marktable-root";

  const viewport = root.createDiv({ cls: "marktable-view" });
  const table = viewport.createEl("table", { cls: "marktable-table" });
  const thead = table.createEl("thead");
  const headerRow = thead.createEl("tr");

  for (const cell of model.headers) {
    const th = headerRow.createEl("th", {
      cls: "marktable-cell marktable-header-cell",
      text: cell.text || "\u00A0",
    });
    th.colSpan = cell.colSpan;
    th.rowSpan = cell.rowSpan;
  }

  const tbody = table.createEl("tbody");
  for (const row of model.rows) {
    const tr = tbody.createEl("tr");
    for (const cell of row.cells) {
      const td = tr.createEl("td", {
        cls: "marktable-cell",
        text: cell.text || "\u00A0",
      });
      td.colSpan = cell.colSpan;
      td.rowSpan = cell.rowSpan;
    }
  }

  return root;
}
