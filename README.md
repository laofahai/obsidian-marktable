# Marktable

A modern Markdown table editor for Obsidian.

[中文](README_zh.md)

Marktable turns ordinary Markdown tables into a polished in-document table editor:
cell selection, fast row/column operations, merged cells, rich cell text, paste from
spreadsheets, and clean Markdown storage.

## Goals

- Keep tables as readable Markdown.
- Make row and column editing immediate and predictable.
- Support merged cells with Markdown-friendly syntax.
- Support Obsidian Markdown inside cells.
- Render beautifully in Live Preview and Reading mode.

## Current Features

- **Editor commands** — create Markdown tables and insert/delete rows or columns at the cursor
- **Editor context menu** — right-click inside a Markdown table to access row and column actions
- **Reading mode styling** — render Markdown tables with a cleaner document-native look
- **Spreadsheet paste** — paste TSV/CSV data as a Markdown table
- **Merged-cell foundation** — use `markdown-it-multimd-table` for existing MultiMarkdown-style rowspan/colspan parsing
- **Markdown-compatible storage** — plain content stays readable; advanced visual state is designed for compact comments
- **Obsidian-native styling** — respects light/dark themes and workspace typography

## Planned Editing Experience

- **In-document visual editing** — edit Markdown tables directly in the document instead of a separate editor
- **Fast row/column operations** — insert, delete, duplicate, and move rows or columns from edge controls and context menus
- **Merged cells** — use existing MultiMarkdown-style table syntax for row and column spans
- **Rich cell text** — keep using Obsidian Markdown inside cells, including links, highlights, inline code, and embeds
- **Advanced paste** — paste HTML tables, TSV, CSV, and Markdown tables into existing tables
- **Cell and range selection** — select one cell, a range, a full row, or a full column
- **Keyboard navigation** — move through cells with Tab, Enter, Shift+Tab, and arrow keys
- **Cell styling** — preserve column widths, row heights, alignment, wrapping, background color, and text color as table metadata

## Installation

### From Community Plugins

Search for **Marktable** in Obsidian Settings → Community Plugins → Browse.

### Via BRAT

1. Install [BRAT](https://github.com/TfTHacker/obsidian42-brat).
2. In BRAT settings, select **Add Beta Plugin**.
3. Enter `laofahai/obsidian-marktable`.

### Manual Installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest release.
2. Put the files into `<vault>/.obsidian/plugins/marktable/`.
3. Restart Obsidian and enable **Marktable** in Settings → Community Plugins.

## Usage

Create or open a normal Markdown table:

```md
| Project | Owner | Status |
| ------- | ----- | ------ |
| Website | Alice | In progress |
| Docs    | Bob   | Done |
```

Marktable enhances it in Live Preview and Reading mode.

| Action | How |
|---|---|
| Edit a cell | Double-click or start typing |
| Select a cell | Click |
| Select a range | Drag across cells |
| Insert a row | Use the left-edge `+` control or `Mod+Enter` |
| Insert a column | Use the top-edge `+` control |
| Delete row/column | Select the row/column handle, then use the floating menu or right-click menu |
| Move row/column | Drag the row/column handle |
| Open table actions | Right-click a cell, range, row handle, or column handle |
| Merge cells | Select a rectangular range, then choose Merge |
| Split merged cells | Select the merged cell, then choose Split |
| Paste spreadsheet data | Paste directly into the active cell |
| Copy selected range | `Ctrl/Cmd+C` |

## Merged Cells

Marktable uses existing MultiMarkdown-style table extensions:

```md
| Module | Task | Status |
| ------ | ---- | ------ |
| Table  | Add rows | Done |
| ^^     | Merge cells | Doing |
```

See [Merged Cell Syntax](docs/merge-cell-syntax.md).

## Development

```bash
git clone https://github.com/laofahai/obsidian-marktable.git
cd obsidian-marktable
npm install
npm run dev
npm run build
```

## License

MIT
