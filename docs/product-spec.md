# Product Spec

[中文](product-spec.zh.md)

## Positioning

Marktable is an in-document Markdown table editor for Obsidian. It keeps tables
as Markdown while making table operations feel direct, visual, and predictable.

It is not a spreadsheet and does not include formulas.

## Core Capabilities

- In-place table editing in Markdown documents.
- Cell, row, column, and range selection.
- Fast row and column insertion with edge controls.
- Row and column deletion, duplication, and drag reordering.
- Merged cells using existing MultiMarkdown-style syntax.
- Markdown formatting inside cells.
- Cell-level styling stored as table metadata.
- Paste from HTML tables, TSV, CSV, and Markdown tables.
- Export selected ranges as TSV and full tables as Markdown/CSV.
- Clean visual design in light and dark themes.

## Source Strategy

Plain table content remains ordinary Markdown:

```md
| Name | Status |
| ---- | ------ |
| A    | Done   |
```

Advanced visual properties use a compact metadata comment immediately before the
table:

```md
<!-- marktable: {"cols":[160,220],"cells":{"1:1":{"bg":"yellow"}}} -->
| Name | Status |
| ---- | ------ |
| A    | Done   |
```

Merged cells use MultiMarkdown-style source syntax. See
`docs/merge-cell-syntax.md`.

## Non-goals

- Formula engine.
- Database views.
- Replacing full spreadsheet applications.

