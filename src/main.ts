import { ViewPlugin, type EditorView, type ViewUpdate } from "@codemirror/view";
import { MarkdownPostProcessorContext, MarkdownView, Menu, Notice, Plugin, type Editor } from "obsidian";
import {
  createDefaultTable,
  deleteColumn,
  deleteRow,
  findTableAtCursor,
  insertColumn,
  insertRow,
  normalizeCurrentTable,
  replaceSelectionWithMarkdownTable,
} from "./table/source";
import { enhanceRenderedTable } from "./view/static-table";
import "./styles.css";

export default class MarktablePlugin extends Plugin {
  async onload(): Promise<void> {
    this.registerEditorExtension(marktableEditorExtension);

    this.registerMarkdownPostProcessor((element, context) => {
      this.processRenderedMarkdown(element, context);
    });

    this.addCommand({
      id: "insert-markdown-table",
      name: "Insert Markdown table",
      editorCallback: (editor) => {
        editor.replaceSelection(createDefaultTable());
      },
    });

    this.addCommand({
      id: "insert-row-above",
      name: "Insert row above",
      editorCallback: (editor) => this.runTableCommand(editor, () => insertRow(editor, "above")),
    });

    this.addCommand({
      id: "insert-row-below",
      name: "Insert row below",
      hotkeys: [{ modifiers: ["Mod"], key: "Enter" }],
      editorCallback: (editor) => this.runTableCommand(editor, () => insertRow(editor, "below")),
    });

    this.addCommand({
      id: "insert-column-left",
      name: "Insert column left",
      editorCallback: (editor) => this.runTableCommand(editor, () => insertColumn(editor, "left")),
    });

    this.addCommand({
      id: "insert-column-right",
      name: "Insert column right",
      editorCallback: (editor) => this.runTableCommand(editor, () => insertColumn(editor, "right")),
    });

    this.addCommand({
      id: "delete-row",
      name: "Delete current table row",
      editorCallback: (editor) => this.runTableCommand(editor, () => deleteRow(editor)),
    });

    this.addCommand({
      id: "delete-column",
      name: "Delete current table column",
      editorCallback: (editor) => this.runTableCommand(editor, () => deleteColumn(editor)),
    });

    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor) => {
        if (!findTableAtCursor(editor)) return;
        this.addMarktableMenu(menu, editor);
      }),
    );

    this.registerEvent(
      this.app.workspace.on("editor-paste", (event, editor) => {
        if (event.defaultPrevented) return;
        const text = event.clipboardData?.getData("text/plain") ?? "";
        if (!text) return;
        if (!replaceSelectionWithMarkdownTable(editor, text)) return;
        event.preventDefault();
      }),
    );

    this.registerDomEvent(document, "keydown", (event) => {
      this.handleGlobalTableShortcut(event);
    });
  }

  private processRenderedMarkdown(element: HTMLElement, _context: MarkdownPostProcessorContext): void {
    const tables = Array.from(element.querySelectorAll("table"));
    for (const table of tables) {
      enhanceRenderedTable(table);
    }
  }

  private runTableCommand(editor: Editor, command: () => boolean): void {
    if (command()) return;
    new Notice("Place the cursor inside a Markdown table first.");
  }

  private addMarktableMenu(menu: Menu, editor: Editor): void {
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle("Marktable: normalize table")
        .setIcon("table")
        .onClick(() => this.runTableCommand(editor, () => normalizeCurrentTable(editor))),
    );
    menu.addItem((item) =>
      item
        .setTitle("Marktable: explain merged-cell syntax")
        .setIcon("combine")
        .onClick(() => {
          new Notice("Use ^^ to merge upward and > to merge left. Full merge editing is next.");
        }),
    );
  }

  private handleGlobalTableShortcut(event: KeyboardEvent): void {
    const usesMod = event.metaKey || event.ctrlKey;
    if (!usesMod) return;

    const markdownView = this.app.workspace.getActiveViewOfType(MarkdownView);
    const editor = markdownView?.editor;
    if (!editor || !findTableAtCursor(editor)) return;

    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      insertRow(editor, event.shiftKey ? "above" : "below");
      return;
    }

    if (event.altKey && event.key === "ArrowLeft") {
      event.preventDefault();
      event.stopPropagation();
      insertColumn(editor, "left");
      return;
    }

    if (event.altKey && event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      insertColumn(editor, "right");
    }
  }
}

const marktableEditorExtension = ViewPlugin.fromClass(
  class {
    constructor(view: EditorView) {
      this.updateTables(view);
    }

    update(update: ViewUpdate): void {
      if (!update.docChanged && !update.viewportChanged) return;
      this.updateTables(update.view);
    }

    private updateTables(view: EditorView): void {
      window.requestAnimationFrame(() => {
        for (const table of Array.from(view.dom.querySelectorAll("table"))) {
          enhanceRenderedTable(table);
        }
      });
    }
  },
);
