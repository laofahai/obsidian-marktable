# 产品规格

[English](product-spec.md)

## 定位

Marktable 是一个面向 Obsidian 的文档内 Markdown 表格编辑器。它让表格源码继续保持 Markdown，同时让表格操作变得直接、可视、可预期。

它不是电子表格，不做公式引擎。

## 核心能力

- 在 Markdown 文档内原地编辑表格。
- 支持单元格、行、列、区域选择。
- 通过边缘控件快速插入行列。
- 支持删除、复制、拖拽移动行列。
- 使用已有 MultiMarkdown 风格语法支持合并单元格。
- 支持单元格内 Markdown 样式。
- 单元格级样式通过表格 metadata 保存。
- 支持粘贴 HTML table、TSV、CSV、Markdown table。
- 支持把选区复制为 TSV，把整表导出为 Markdown/CSV。
- 浅色和深色主题下都要保持干净、精致。

## 源码策略

普通表格内容保持标准 Markdown：

```md
| 名称 | 状态 |
| ---- | ---- |
| A    | 完成 |
```

Markdown 原生无法表达的视觉属性，使用表格前的紧凑 metadata 注释保存：

```md
<!-- marktable: {"cols":[160,220],"cells":{"1:1":{"bg":"yellow"}}} -->
| 名称 | 状态 |
| ---- | ---- |
| A    | 完成 |
```

合并单元格使用 MultiMarkdown 风格源码语法。详见
`docs/merge-cell-syntax.zh.md`。

## 不做

- 公式引擎。
- 数据库视图。
- 替代完整电子表格应用。

