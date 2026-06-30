# 合并单元格语法

[English](merge-cell-syntax.md)

Marktable 使用已有的 MultiMarkdown 风格表格扩展，不自造私有合并语法。

## 支持语法

横向合并：

```md
| 项目 | 负责人 | 状态 ||
| ---- | ------ | ------ |
| 文档 | Alice  | 进行中 ||
```

纵向合并：

```md
| 模块 | 任务 | 状态 |
| ---- | ---- | ---- |
| 表格 | 增加行列 | 完成 |
| ^^   | 合并单元格 | 进行中 |
```

说明：

- MultiMarkdown 风格表格通过额外的单元格分隔符表达横向合并。
- `markdown-it-multimd-table` 使用 `^^` 表达向上纵向合并。
- Marktable 后续可以在 UI 层接受 `^` 作为简写，但源码标准格式使用 `^^`。
- 从其他编辑器粘贴 HTML `rowspan` / `colspan` 时，应转换成同一套源码格式。

