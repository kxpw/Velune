# CSS 组件库设计方案

本文档定义 Velune UI 组件移除 Tailwind、迁移到自写原生 CSS + Lightning CSS
后的样式架构和组件书写规范。

## 一、核心设计原则

### 1. 设计令牌优先（Design Tokens）

所有颜色、间距、圆角、字号、阴影、动效时长全部抽成 CSS 变量，组件内部只消费变量，禁止写死具体数值。换主题、暗色模式或品牌定制等同于修改变量。

**Token 分两层，而不是一层：**

```css
@layer tokens {
  :root {
    /* Primitive tokens：原始值，不带语义 */
    --blue-500: #3b82f6;
    --blue-600: #2563eb;
    --gray-200: #e5e7eb;
    --space-4-raw: 1rem;

    /* Semantic tokens：语义化，组件只消费这一层 */
    --color-primary: var(--blue-500);
    --color-primary-hover: var(--blue-600);
    --color-primary-subtle: color-mix(
      in srgb,
      var(--blue-500) 12%,
      transparent
    );
    --color-primary-foreground: #ffffff;
    /* 独立的焦点色，不与语义色绑定，保证任何背景下对比度足够 */
    --color-focus-ring: #f59e0b;
    --color-border: var(--gray-200);

    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;

    --radius-md: 0.375rem;
    --text-xs: 0.75rem;
    --text-sm: 0.875rem;
    --text-base: 1rem;

    --duration-fast: 0.15s;
    --ease-standard: ease;
  }

  [data-theme="dark"] {
    --color-primary: var(--blue-600);
    --color-primary-foreground: #0b0f1a;
    --color-border: #374151;
  }
}
```

原始色板（primitive）不直接被组件使用；组件永远只认语义 token。换主题或品牌定制时只需重新映射语义层，原始层可以整体替换。

### 2. 低特异性 + Cascade Layers

```css
@layer reset, tokens, base, components, utilities;
```

- **tokens**：只放变量，见上
- **base**：最小重置 + 全局可访问性基线（见第三节）
- **components**：组件样式，特异性尽量低（单类名 + 属性选择器，不叠加多层嵌套）
- **utilities**：留给用户或少量工具类

> 说明：`@layer` 的声明顺序决定“层”之间的优先级（越靠后越优先），但这只对选择器规则之间的竞争生效。`tokens` 层里定义的是 `:root` 自定义属性，其生效依赖级联作用域（谁离使用点最近、谁的选择器权重更高），而不是 layer 竞争本身。因此不要误以为“tokens 排最前 = 容易被覆盖”。自定义属性本身不参与 layer 间的常规竞争逻辑，这里只是约定书写顺序的可读性。

用户覆盖组件样式时几乎不会受特异性影响。

### 3. 组合优于继承

基础原语（Button、Input、Badge）只做一件事，复杂组件由原语组合而成，避免一个 class 爆炸式包含“尺寸 × 颜色 × 状态”。

### 4. 变体用 data 属性表达

```html
<button
  class="ds-btn"
  data-variant="primary"
  data-size="md"
  data-state="loading"
  aria-busy="true"
>
  Loading
</button>
```

**约定：`data-state` 变化必须有对应 `aria-*` 属性联动**，不能只做视觉状态。这条规则写入组件规范并强制执行（见第四节）。

### 5. 提供逃逸舱，但不鼓励随意打破约束

- 优先：用户修改 CSS 变量
- 其次：允许 `className` / `style` 透传
- 少做“任意值”工具类，避免设计系统崩坏

### 6. 命名空间隔离

组件库对外发布的类名一律加前缀（如 `vl-`），不使用裸露的通用类名（`.btn`、`.input`）。这是默认要求，不是“需要隔离时才做”的可选项。只要是给其他项目引用的组件库，命名冲突的概率就足够高，值得默认加前缀。

若项目内部允许构建时生成 hash 类名，也可配合 CSS Modules 使用，两者不互斥。

### 7. 国际化与 RTL 支持

组件内部方向性属性一律使用逻辑属性（logical properties），不用物理方向属性：

- `padding-inline` / `padding-block` 代替 `padding-left/right` / `padding-top/bottom`
- `margin-inline-start` 代替 `margin-left`
- `border-inline-start` 代替 `border-left`

这样组件在 `dir="rtl"` 环境下不需要额外的镜像样式表。

## 二、技术选型建议

**方案：原生 CSS + Lightning CSS**

- 原生 CSS 变量 + 原生嵌套
- `@layer` 控制优先级
- Lightning CSS 做压缩与兼容
- 需要额外隔离时使用 CSS Modules（配合命名空间前缀，二者叠加使用，不是二选一）

## 三、重置（Reset）原则

只做最小必要重置：

```css
@layer reset {
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body,
  h1,
  h2,
  h3,
  h4,
  p,
  figure,
  blockquote {
    margin: 0;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
  }
}

@layer base {
  :focus-visible {
    outline: 2px solid var(--color-focus-ring);
    outline-offset: 2px;
  }

  /* 全局减少动效偏好，必须放在 base 层，不是可选项 */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

- 不要全局修改 `h1–h6`、`a`、`ul` 等标签的视觉样式（字号、颜色、列表符号），避免和用户内容样式冲突。重置只清理结构性副作用（margin、box-sizing），不清除语义呈现。
- 强样式放在组件作用域内（`.ds-btn` 等），不放在全局标签选择器上。

## 四、组件书写规范

```css
/* button.css */
@layer components {
  .ds-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    padding-block: var(--space-2);
    padding-inline: var(--space-4);
    border-radius: var(--radius-md);
    font-size: var(--text-sm);
    font-weight: 500;
    background: var(--color-primary);
    color: var(--color-primary-foreground);
    border: none;
    cursor: pointer;
    transition: background var(--duration-fast) var(--ease-standard);

    &:hover {
      background: var(--color-primary-hover);
    }

    &:focus-visible {
      outline: 2px solid var(--color-focus-ring);
      outline-offset: 2px;
    }

    /* ---- 尺寸变体 ---- */
    &[data-size="sm"] {
      padding-block: var(--space-1);
      padding-inline: var(--space-3);
      font-size: var(--text-xs);
    }

    &[data-size="lg"] {
      padding-block: var(--space-3);
      padding-inline: var(--space-6);
      font-size: var(--text-base);
    }

    /*
     * 颜色变体：状态必须在变体内部显式声明，不能依赖基础 :hover
     * 规则透传（特异性相同时会被下面的规则覆盖）。
     */
    &[data-variant="secondary"] {
      background: transparent;
      color: var(--color-primary);
      border: 1px solid var(--color-border);

      &:hover {
        background: var(--color-primary-subtle);
      }

      &:focus-visible {
        outline: 2px solid var(--color-focus-ring);
      }
    }

    /* ---- 交互状态变体 ---- */
    &[data-state="loading"],
    &[disabled],
    &[aria-disabled="true"] {
      opacity: 0.6;
      pointer-events: none;
    }
  }
}
```
