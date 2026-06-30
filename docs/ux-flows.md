# UX Flows

[中文](ux-flows.zh.md)

## Insert Rows

- Hover between rows: show a compact `+` control on the left edge.
- Click `+`: insert one row at that position.
- Hold modifier and click: insert multiple rows through a small stepper popover.
- Select a row handle: show row actions above the selection.
- Use keyboard: `Mod+Enter` inserts below, `Mod+Shift+Enter` inserts above.

## Insert Columns

- Hover between columns: show a compact `+` control above the table.
- Click `+`: insert one column at that position.
- Select a column handle: show column actions above the selection.
- Pasting a wider range expands columns automatically.

## Delete Rows and Columns

- Row/column selection exposes delete in the floating menu and context menu.
- Delete does not ask for confirmation; undo is the safety mechanism.
- Deleting through merged cells repairs the merge structure.
- Selection moves to the nearest surviving cell.

## Context Menu

Right-click must work on cells, selected ranges, row handles, and column handles.
It is a primary operation surface, not a fallback.

Cell menu:

- Insert row above
- Insert row below
- Insert column left
- Insert column right
- Merge selected cells
- Split merged cell
- Clear cell content
- Copy
- Paste
- Cell style

Row menu:

- Insert row above
- Insert row below
- Duplicate row
- Move row up
- Move row down
- Delete row

Column menu:

- Insert column left
- Insert column right
- Duplicate column
- Move column left
- Move column right
- Align left / center / right
- Delete column

Range menu:

- Merge cells
- Clear content
- Apply text style
- Apply background color
- Copy as TSV

## Merge Cells

- Select a rectangular range.
- Floating menu shows merge when the range is valid.
- Merge writes MultiMarkdown-style source markers.
- Split clears the source markers and restores individual cells.
- Invalid handwritten merges render with an error state rather than mutating source.

## Cell Formatting

- Cell text uses Markdown marks for bold, italic, strike, code, links, and highlights.
- Cell-level background, text color, alignment, width, height, and wrapping use metadata.
- Formatting controls appear only when a cell or range is selected.
