# Marktable

一个面向 Obsidian 的现代 Markdown 表格编辑器。

[English](README.md)

Marktable 把普通 Markdown 表格变成文档内可直接操作的精致表格：单元格选择、快速增删行列、合并单元格、单元格内 Markdown 样式、从电子表格粘贴，以及干净可读的 Markdown 存储。

## 目标

- 表格源码仍然保持可读 Markdown。
- 行列增删要直接、顺手、可预期。
- 用 Markdown 友好的语法支持合并单元格。
- 支持 Obsidian 单元格内 Markdown 内容。
- 在 Live Preview 和阅读模式里都要好看。

## 当前功能

- **编辑器命令** — 创建 Markdown 表格，并在光标处插入/删除行列
- **编辑器右键菜单** — 在 Markdown 表格内右键即可访问行列操作
- **阅读模式样式增强** — 用更干净的文档风格渲染 Markdown 表格
- **电子表格粘贴** — 把 TSV/CSV 数据粘贴成 Markdown 表格
- **合并单元格基础** — 使用 `markdown-it-multimd-table` 解析已有 MultiMarkdown 风格 rowspan/colspan
- **Markdown 兼容存储** — 普通内容保持可读，高级视觉状态设计为紧凑注释
- **Obsidian 原生风格** — 适配浅色/深色主题和工作区字体

## 计划中的完整编辑体验

- **文档内可视编辑** — 直接在 Markdown 文档里编辑表格，不跳到割裂的独立编辑器
- **快速增删行列** — 通过边缘控件和右键菜单插入、删除、复制、移动行列
- **合并单元格** — 使用已有 MultiMarkdown 风格表格语法表达行列合并
- **单元格内 Markdown** — 支持链接、高亮、行内代码、嵌入等 Obsidian Markdown 内容
- **高级粘贴** — 支持把 HTML table、TSV、CSV、Markdown table 粘贴到现有表格
- **单元格和区域选择** — 支持单格、区域、整行、整列选择
- **键盘导航** — 使用 Tab、Enter、Shift+Tab、方向键在单元格间移动
- **单元格样式** — 保存列宽、行高、对齐、换行、背景色、文字色等样式

## 安装

### 社区插件

在 Obsidian 设置 → 社区插件 → 浏览 中搜索 **Marktable**。

### 通过 BRAT 安装

1. 安装 [BRAT](https://github.com/TfTHacker/obsidian42-brat)。
2. 在 BRAT 设置中选择 **Add Beta Plugin**。
3. 输入 `laofahai/obsidian-marktable`。

### 手动安装

1. 从最新发布下载 `main.js`、`manifest.json` 和 `styles.css`。
2. 放入 `<vault>/.obsidian/plugins/marktable/` 目录。
3. 重启 Obsidian，在设置 → 社区插件中启用 **Marktable**。

## 使用

创建或打开一个普通 Markdown 表格：

```md
| 项目 | 负责人 | 状态 |
| ---- | ------ | ---- |
| 官网 | Alice  | 进行中 |
| 文档 | Bob    | 完成 |
```

Marktable 会在 Live Preview 和阅读模式中增强它。

| 操作 | 方式 |
|---|---|
| 编辑单元格 | 双击或直接输入 |
| 选中单元格 | 单击 |
| 选择区域 | 拖拽经过多个单元格 |
| 插入行 | 使用左侧边缘 `+` 控件或 `Mod+Enter` |
| 插入列 | 使用顶部边缘 `+` 控件 |
| 删除行/列 | 选中行/列控制柄，然后使用浮动菜单或右键菜单 |
| 移动行/列 | 拖拽行/列控制柄 |
| 打开表格操作 | 右键单元格、选区、行控制柄或列控制柄 |
| 合并单元格 | 选择矩形区域，然后选择合并 |
| 拆分合并单元格 | 选中合并单元格，然后选择拆分 |
| 粘贴电子表格数据 | 直接粘贴到当前单元格 |
| 复制选区 | `Ctrl/Cmd+C` |

## 合并单元格

Marktable 使用已有 MultiMarkdown 风格表格扩展：

```md
| 模块 | 任务 | 状态 |
| ---- | ---- | ---- |
| 表格 | 增加行 | 完成 |
| ^^   | 合并单元格 | 进行中 |
```

详见 [合并单元格语法](docs/merge-cell-syntax.zh.md)。

## 开发

```bash
git clone https://github.com/laofahai/obsidian-marktable.git
cd obsidian-marktable
npm install
npm run dev
npm run build
```

## 许可

MIT
