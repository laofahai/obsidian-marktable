# Merged Cell Syntax

[中文](merge-cell-syntax.zh.md)

Marktable uses existing MultiMarkdown-style table extensions instead of inventing
a private merge syntax.

## Supported Syntax

Horizontal merge:

```md
| Project | Owner | Status ||
| ------- | ----- | -------- |
| Docs    | Alice | In progress ||
```

Vertical merge:

```md
| Module | Task | Status |
| ------ | ---- | ------ |
| Table  | Add rows | Done |
| ^^     | Merge cells | Doing |
```

Notes:

- Extra trailing cell separators create horizontal spans in MultiMarkdown-style tables.
- `^^` merges upward through `markdown-it-multimd-table`.
- Marktable may accept `^` as a UI shorthand later, but the canonical source format is `^^`.
- HTML `rowspan` and `colspan` pasted from other editors should convert to the same source format.

