import { Menu, Notice } from "obsidian";
import type { TableModel } from "../table/types";

export function enhanceRenderedTable(table: HTMLTableElement): void {
  if (table.closest(".marktable-root")) return;

  const root = document.createElement("div");
  root.className = "marktable-root";
  const viewport = root.createDiv({ cls: "marktable-view" });

  table.classList.add("marktable-table");
  for (const cell of Array.from(table.querySelectorAll("th, td"))) {
    cell.classList.add("marktable-cell");
    if (cell.tagName === "TH") cell.classList.add("marktable-header-cell");
    cell.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      openCellContextMenu(event as MouseEvent);
    });
  }

  table.replaceWith(root);
  viewport.appendChild(table);
}

function openCellContextMenu(event: MouseEvent): void {
  const menu = new Menu();
  const planned = () => new Notice("Marktable editing actions are coming next.");

  menu.addItem((item) => item.setTitle("Insert row above").setIcon("arrow-up-to-line").onClick(planned));
  menu.addItem((item) => item.setTitle("Insert row below").setIcon("arrow-down-to-line").onClick(planned));
  menu.addSeparator();
  menu.addItem((item) => item.setTitle("Insert column left").setIcon("arrow-left-to-line").onClick(planned));
  menu.addItem((item) => item.setTitle("Insert column right").setIcon("arrow-right-to-line").onClick(planned));
  menu.addSeparator();
  menu.addItem((item) => item.setTitle("Merge cells").setIcon("combine").onClick(planned));
  menu.addItem((item) => item.setTitle("Split cell").setIcon("split").onClick(planned));
  menu.addSeparator();
  menu.addItem((item) => item.setTitle("Clear content").setIcon("eraser").onClick(planned));
  menu.addItem((item) => item.setTitle("Copy as TSV").setIcon("copy").onClick(planned));
  menu.addItem((item) => item.setTitle("Cell style").setIcon("palette").onClick(planned));

  menu.showAtMouseEvent(event);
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
