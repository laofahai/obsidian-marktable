import { MarkdownPostProcessorContext, Menu, Notice, Plugin, type Editor } from "obsidian";
import {
  createDefaultTable,
  deleteColumn,
  deleteRow,
  findTableAtCursor,
  insertColumn,
  insertRow,
  replaceSelectionWithMarkdownTable,
} from "./table/source";
import { enhanceRenderedTable } from "./view/static-table";
import "./styles.css";

export default class MarktablePlugin extends Plugin {
  async onload(): Promise<void> {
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
        this.addEditorTableMenu(menu, editor);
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

  private addEditorTableMenu(menu: Menu, editor: Editor): void {
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle("Insert row above")
        .setIcon("arrow-up-to-line")
        .onClick(() => insertRow(editor, "above")),
    );
    menu.addItem((item) =>
      item
        .setTitle("Insert row below")
        .setIcon("arrow-down-to-line")
        .onClick(() => insertRow(editor, "below")),
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle("Insert column left")
        .setIcon("arrow-left-to-line")
        .onClick(() => insertColumn(editor, "left")),
    );
    menu.addItem((item) =>
      item
        .setTitle("Insert column right")
        .setIcon("arrow-right-to-line")
        .onClick(() => insertColumn(editor, "right")),
    );
    menu.addSeparator();
    menu.addItem((item) => item.setTitle("Delete row").setIcon("trash-2").onClick(() => deleteRow(editor)));
    menu.addItem((item) => item.setTitle("Delete column").setIcon("trash").onClick(() => deleteColumn(editor)));
  }
}
