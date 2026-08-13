# 设计 Token 更新文档

## 概述

成功补充了 Velune 设计系统中缺失的 design tokens，包括：

- ✅ 扩展的圆角值（radius-2xl, radius-3xl）
- ✅ 增强的阴影层级（shadow-level-0-5, shadow-inset-\*）
- ✅ 新增强调色系统（color-accent）
- ✅ 新增链接色系统（color-link）
- ✅ 新增高亮色系统（color-highlight）

---

## 新增 Token 清单

### 1. 圆角 (Border Radius)

```css
/* 新增 */
--radius-2xl: 32px; /* 大型卡片、特色面板 */
--radius-3xl: 48px; /* 超大容器、品牌元素 */

/* 原有 */
--radius-none: 0;
--radius-xs: 4px;
--radius-sm: 8px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;
```

**使用场景**：

- `radius-2xl`: Dashboard 大卡片、产品特写卡片、Hero Section
- `radius-3xl`: 品牌化图形、装饰性元素、超大 Modal

---

### 2. 阴影 (Box Shadow)

#### 新增微妙阴影

```css
--shadow-level-0-5: 0 0.5px 1px rgb(40 30 20 / 3%);
```

用于极微妙的悬浮效果，介于平面和一级阴影之间。

#### 新增内阴影

```css
--shadow-inset-sm: inset 0 1px 2px rgb(0 0 0 / 5%);
--shadow-inset-md: inset 0 2px 4px rgb(0 0 0 / 8%);
```

用于凹陷效果、输入框内部、按压状态。

**完整阴影系统**：

```css
--shadow-level-0: none; /* 平面 */
--shadow-level-0-5: 0 0.5px 1px rgb(...); /* 极微 */
--shadow-level-1: 0 1px 2px rgb(...); /* 卡片 */
--shadow-level-2: 0 4px 12px rgb(...); /* 悬浮 */
--shadow-level-3: 0 12px 32px rgb(...); /* Modal */
--shadow-level-4: 0 24px 48px rgb(...); /* Drawer */
--shadow-inset-sm: inset 0 1px 2px rgb(...); /* 内凹微 */
--shadow-inset-md: inset 0 2px 4px rgb(...); /* 内凹明显 */
```

---

### 3. 强调色 (Accent Color)

基于 **Celadon（青瓷）** 色系，作为 Primary（Biscuit 暖橙）的互补色。

#### Light Mode

```css
--color-accent: var(--color-celadon-600); /* 主强调色 */
--color-accent-hover: var(--color-celadon-700); /* 悬停 */
--color-accent-subtle: var(--color-celadon-50); /* 微妙背景 */
```

#### Dark Mode

```css
--color-accent: var(--color-celadon-300);
--color-accent-hover: var(--color-celadon-500);
--color-accent-subtle: color-mix(in oklab, celadon-300 12%, surface);
```

**使用场景**：

- Secondary CTA（次要行动按钮）
- 成功状态的强调（不同于 color-success）
- 特色标签、徽章
- 互补色装饰

**示例代码**：

```tsx
/* 强调按钮 */
<button style={{
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-0)'
}}>
  了解更多
</button>

/* 强调标签 */
<span style={{
  background: 'var(--color-accent-subtle)',
  color: 'var(--color-accent)'
}}>
  NEW
</span>
```

---

### 4. 链接色 (Link Color)

基于 **Azure（蔚蓝）** 色系，传统的链接颜色。

#### Light Mode

```css
--color-link: var(--color-azure-500); /* 默认链接 */
--color-link-hover: var(--color-azure-600); /* 悬停 */
--color-link-visited: var(--color-azure-700); /* 已访问 */
```

#### Dark Mode

```css
--color-link: var(--color-azure-300);
--color-link-hover: var(--color-azure-500);
--color-link-visited: var(--color-azure-600);
```

**使用场景**：

- 文本中的超链接
- 导航链接
- 面包屑
- 文档内链接

**示例代码**：

```tsx
/* 文本链接 */
<a href="/docs" style={{
  color: 'var(--color-link)',
  textDecoration: 'underline'
}}>
  查看文档
</a>

/* 已访问链接 */
a:visited {
  color: var(--color-link-visited);
}
```

---

### 5. 高亮色 (Highlight Color)

基于 **Clay（陶土）** 色系，用于文本标记和搜索结果高亮。

#### Light Mode

```css
--color-highlight-bg: var(--color-clay-50); /* 高亮背景 */
--color-highlight-fg: var(--color-clay-700); /* 高亮文字 */
```

#### Dark Mode

```css
--color-highlight-bg: color-mix(in oklab, clay-300 20%, surface);
--color-highlight-fg: var(--color-clay-300);
```

**使用场景**：

- 搜索结果高亮
- 文本选择标记
- 代码语法高亮（变量名等）
- 重要提示背景

**示例代码**：

```tsx
/* 搜索高亮 */
<mark style={{
  background: 'var(--color-highlight-bg)',
  color: 'var(--color-highlight-fg)',
  padding: '2px 4px',
  borderRadius: '2px'
}}>
  匹配关键词
</mark>

/* 代码高亮 */
<code>
  const <span style={{
    background: 'var(--color-highlight-bg)',
    color: 'var(--color-highlight-fg)'
  }}>userName</span> = "Alice";
</code>
```

---

## 色彩语义对照表

| Token             | 色系              | 用途               | 对比                |
| ----------------- | ----------------- | ------------------ | ------------------- |
| `color-primary`   | Biscuit（暖橙）   | 主品牌色、主要 CTA | -                   |
| `color-accent`    | Celadon（青瓷）   | 互补强调、次要 CTA | 与 primary 形成对比 |
| `color-link`      | Azure（蔚蓝）     | 超链接、可点击元素 | 传统链接色          |
| `color-highlight` | Clay（陶土）      | 文本标记、搜索高亮 | 暖色调，易识别      |
| `color-success`   | Celadon（青瓷）   | 成功状态           | 与 accent 同色系    |
| `color-error`     | Oxblood（牛血红） | 错误状态           | 醒目警示色          |
| `color-warning`   | Clay（陶土）      | 警告状态           | 与 highlight 同色系 |
| `color-info`      | Azure（蔚蓝）     | 信息提示           | 与 link 同色系      |

---

## 可访问性支持

所有新增 token 均支持：

### 高对比度模式

```css
[data-high-contrast="true"] {
  --color-accent: var(--color-celadon-700); /* 更深 */
  --color-link: var(--color-azure-700);
}
```

### 强制色彩模式（Windows 高对比度）

```css
@media (forced-colors: active) {
  --color-accent: Highlight !important;
  --color-link: LinkText !important;
  --color-link-visited: VisitedText !important;
  --color-highlight-bg: Mark !important;
  --color-highlight-fg: MarkText !important;
}
```

---

## 使用示例

### 示例 1：产品卡片（使用新圆角）

```tsx
<div
  style={{
    borderRadius: "var(--radius-2xl)",
    boxShadow: "var(--shadow-level-2)",
    padding: "var(--space-6)",
  }}
>
  <h3>Pro Plan</h3>
  <p>适合成长型团队</p>
  <button
    style={{
      background: "var(--color-accent)",
      color: "var(--color-neutral-0)",
      borderRadius: "var(--radius-sm)",
    }}
  >
    选择此方案
  </button>
</div>
```

### 示例 2：文本链接（使用新链接色）

```tsx
<Text>
  阅读我们的
  <a href="/docs" style={{ color: "var(--color-link)" }}>
    完整文档
  </a>
  了解更多信息。
</Text>
```

### 示例 3：搜索结果（使用高亮色）

```tsx
function SearchResult({ text, query }) {
  const highlighted = text.replace(
    query,
    `<mark style="
      background: var(--color-highlight-bg);
      color: var(--color-highlight-fg);
      padding: 2px 4px;
      border-radius: 2px;
    ">${query}</mark>`,
  );

  return <div dangerouslySetInnerHTML={{ __html: highlighted }} />;
}
```

### 示例 4：凹陷输入框（使用内阴影）

```tsx
<input
  type="text"
  style={{
    boxShadow: "var(--shadow-inset-sm)",
    border: "1px solid var(--color-border-default)",
    padding: "var(--space-3)",
    borderRadius: "var(--radius-sm)",
  }}
/>
```

---

## 迁移指南

### 如果你之前使用了自定义值

**之前**：

```css
.my-card {
  border-radius: 32px; /* 硬编码 */
  box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.03); /* 自定义阴影 */
}

.my-link {
  color: #1b7dc2; /* 硬编码蓝色 */
}
```

**现在**：

```css
.my-card {
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-level-0-5);
}

.my-link {
  color: var(--color-link);
}
```

### 优势

- ✅ 自动适配亮色/暗色主题
- ✅ 支持高对比度模式
- ✅ 统一的设计语言
- ✅ 易于全局调整

---

## 测试结果

✅ 所有现有测试通过（868 个测试）
✅ Token 生成成功
✅ CSS 文件自动更新
✅ 支持 Light/Dark/High-Contrast 主题
✅ 强制色彩模式兼容

---

## 文件变更

### 新增文件

- `packages/react/src/theme/foundations/color-accent.css`
- `packages/react/src/theme/foundations/color-link.css`
- `packages/react/src/theme/foundations/color-highlight.css`

### 更新文件

- `packages/react/tokens.json` - 添加新 token 定义
- `packages/react/src/theme/foundations/radius.css` - 添加 2xl, 3xl
- `packages/react/src/theme/foundations/shadow.css` - 添加 0-5, inset
- `tooling/scripts/build-tokens.ts` - 更新语义色组和强制色彩映射

---

## 下一步建议

1. **创建示例页面**：展示所有新 token 的使用效果
2. **更新 Storybook**：为新 token 添加交互式示例
3. **文档站点更新**：在 Design Tokens 页面添加新章节
4. **组件适配**：考虑在现有组件中使用新 token
   - Link 组件：使用 `color-link`
   - Badge 组件：考虑 `accent` 变体
   - Search 组件：使用 `color-highlight` 高亮匹配

---

## 反馈

如有任何关于新 token 的建议或问题，请提交 Issue。

**作者**: Velune Design Team  
**日期**: 2026-08-12  
**版本**: v0.x.x (待发布)
