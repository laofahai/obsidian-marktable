import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import esbuild from "esbuild";

await esbuild.build({
  entryPoints: ["src/table/source.ts"],
  outfile: "/tmp/marktable-source-test.mjs",
  bundle: true,
  platform: "node",
  format: "esm",
  external: ["obsidian"],
});

const source = await import("file:///tmp/marktable-source-test.mjs");

class FakeEditor {
  constructor(text, cursor = { line: 2, ch: 3 }) {
    this.lines = text.split("\n");
    this.cursor = cursor;
    this.selection = "";
  }

  getLine(line) {
    return this.lines[line] ?? "";
  }

  lineCount() {
    return this.lines.length;
  }

  getCursor() {
    return this.cursor;
  }

  setCursor(cursor) {
    this.cursor = cursor;
  }

  replaceRange(replacement, from, to) {
    const before = this.lines.slice(0, from.line);
    const after = this.lines.slice((to?.line ?? from.line) + 1);
    this.lines = [...before, ...replacement.split("\n"), ...after];
  }

  replaceSelection(replacement) {
    this.lines = replacement.split("\n");
  }

  toString() {
    return this.lines.join("\n");
  }
}

const table = [
  "| A | B |",
  "| --- | --- |",
  "| 1 | 2 |",
  "| 3 | 4 |",
].join("\n");

{
  const editor = new FakeEditor(table, { line: 2, ch: 3 });
  assert.equal(source.insertRow(editor, "below"), true);
  assert.match(editor.toString(), /\| 1\s+\| 2\s+\|/);
  assert.equal(editor.toString().split("\n").length, 5);
}

{
  const editor = new FakeEditor(table, { line: 2, ch: 7 });
  assert.equal(source.insertColumn(editor, "right"), true);
  assert.match(editor.toString().split("\n")[0], /\| A\s+\| B\s+\| Column 3 \|/);
}

{
  const editor = new FakeEditor(table, { line: 2, ch: 3 });
  assert.equal(source.deleteRow(editor), true);
  assert.equal(editor.toString().split("\n").length, 3);
}

{
  const editor = new FakeEditor("", { line: 0, ch: 0 });
  assert.equal(source.replaceSelectionWithMarkdownTable(editor, "A\tB\n1\t2"), true);
  assert.match(editor.toString(), /\| A\s+\| B\s+\|/);
}

const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
assert.equal(packageJson.name, "obsidian-marktable");
