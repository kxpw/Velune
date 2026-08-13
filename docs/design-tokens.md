# Velune UI Design Tokens

根据 Velune UI（Warm · Editorial · Utility）设计稿整理的完整 Design Token 规范。

## 1. 颜色体系 Color System

### 设计理念

> 温暖中性色 + 编辑型生产力界面  
> 避免传统 SaaS 蓝紫色，使用纸张、陶土、植物、金属氧化后的自然色。

### 1.1 Primary 主色

#### Biscuit 金棕色

用于：

- Primary Button
- Active 状态
- Brand 标识
- Highlight
- Progress
- Selected Item

| Token | Value |
| --- | --- |
| Biscuit 50 | `#FCF7EE` |
| Biscuit 100 | `#F8EBD4` |
| Biscuit 200 | `#F0D3A3` |
| Biscuit 300 | `#E3B86C` |
| Biscuit 400 | `#D59A3A` |
| Biscuit 500 | `#C98A2E` |
| Biscuit 600 | `#B87922` |
| Biscuit 700 | `#996019` |
| Biscuit 800 | `#704313` |
| Biscuit 900 | `#4A2B0C` |

核心色：

```css
--color-primary: #c98a2e;
```

### 1.2 Secondary 辅助色

#### Celadon 青瓷绿

定位：自然、成功、稳定。

使用：

- Success
- Completed
- Status
- Positive Feedback

| Token | Value |
| --- | --- |
| Celadon 100 | `#E8F2EC` |
| Celadon 300 | `#A8C7B3` |
| Celadon 500 | `#7FA98B` |
| Celadon 700 | `#54745E` |

核心色：

```css
--color-celadon-500: #7fa98b;
--color-success: var(--color-celadon-700);
```

#### Clay 陶土黄

定位：提醒、处理中状态。

使用：

- Warning
- Pending
- Notification

| Token | Value |
| --- | --- |
| Clay 100 | `#FFF4DD` |
| Clay 300 | `#EBC276` |
| Clay 500 | `#D99A32` |
| Clay 700 | `#A86B18` |

核心色：

```css
--color-clay-500: #d99a32;
--color-warning: var(--color-clay-700);
```

#### Oxblood 暗红

定位：错误、危险、删除。

使用：

- Error
- Danger Button
- Destructive Action

| Token | Value |
| --- | --- |
| Oxblood 100 | `#F8E8E6` |
| Oxblood 300 | `#D98B82` |
| Oxblood 500 | `#A83A32` |
| Oxblood 700 | `#72251F` |

核心色：

```css
--color-error: var(--color-oxblood-500);
```

### 1.3 Neutral 暖灰体系

不是纯灰，而是带暖黄色调。

#### Warm Gray

| Token | Hex |
| --- | --- |
| Gray 0 | `#FFFFFF` |
| Gray 50 | `#FCFAF6` |
| Gray 100 | `#F7F3EC` |
| Gray 200 | `#EEE8DE` |
| Gray 300 | `#DDD5C8` |
| Gray 400 | `#BEB5A6` |
| Gray 500 | `#918878` |
| Gray 600 | `#6B645A` |
| Gray 700 | `#49443D` |
| Gray 800 | `#2F2C27` |
| Gray 900 | `#191714` |

主要背景：

```css
--color-canvas: var(--color-neutral-50);
```

文字：

```css
--color-text-primary: var(--color-neutral-800);
```

### 1.4 可访问语义映射

500 阶保持品牌和色板核心值。直接作为白色表面上的状态前景时，使用
700 阶以满足非文本 UI 至少 `3:1` 的对比度要求：

| Semantic Token | Value | 用途 |
| --- | --- | --- |
| `--color-border-focus` | Biscuit 600 / `#B87922` | 白色表面上的焦点边框 |
| `--color-success` | Celadon 700 / `#54745E` | 状态文字、图标和边框 |
| `--color-warning` | Clay 700 / `#A86B18` | 状态文字、图标和边框 |
| `--color-on-primary` | Gray 800 / `#2F2C27` | Biscuit 500 按钮文字 |

Biscuit 500 仍是 Primary Button 的填充色；搭配 Gray 800 文字时对比度为
`4.74:1`。

## 2. 字体体系 Typography

### 设计理念

> 编辑感 + SaaS 工作台

采用：

- Interface：Inter / Noto Sans SC
- Editorial Content：Source Serif 4

### 2.1 UI 字体

#### Inter

用途：

- Button
- Table
- Form
- Navigation
- Dashboard

Font：

```css
font-family: Inter, "Noto Sans SC", system-ui, sans-serif;
```

#### 字体等级

##### Display

```css
font-size: 48px;
line-height: 56px;
font-weight: 600;
```

用于：

- Landing Hero
- 大标题

##### Heading 1

```css
font-size: 36px;
line-height: 44px;
font-weight: 600;
```

##### Heading 2

```css
font-size: 28px;
line-height: 36px;
font-weight: 600;
```

##### Heading 3

```css
font-size: 22px;
line-height: 30px;
font-weight: 600;
```

##### Body Large

```css
font-size: 18px;
line-height: 28px;
```

##### Body

```css
font-size: 16px;
line-height: 24px;
```

##### Small

```css
font-size: 14px;
line-height: 20px;
```

##### Caption

```css
font-size: 12px;
line-height: 16px;
```

### 2.2 Editorial Font

#### Source Serif 4

用途：

- Relief Card
- Article
- Quote
- Content Highlight

示例：

```text
The Value
of Focus
```

Token：

```css
--font-family-serif: "Source Serif 4", "Noto Serif SC", serif;
```

## 3. 圆角体系 Radius

设计原则：

> 不使用大量胶囊按钮，保持工具感。

### Radius Scale

| Token | Value | 用途 |
| --- | --- | --- |
| radius-none | `0px` | Table |
| radius-xs | `4px` | Badge |
| radius-sm | `8px` | Button / Input |
| radius-md | `10px` | Card |
| radius-lg | `16px` | Modal |
| radius-xl | `24px` | Large Surface |
| radius-full | `9999px` | Avatar / Tag |

核心值：

普通组件：

```css
border-radius: 8px;
```

卡片：

```css
border-radius: 10px;
```

页面大容器：

```css
border-radius: 24px;
```

## 4. 阴影体系 Elevation

设计理念：

> 轻浮层，不使用强烈 Material 阴影。

### Shadow 0

无阴影：

```css
box-shadow: none;
```

### Shadow 1

基础卡片：

```css
box-shadow: 0 1px 2px rgba(40, 30, 20, 0.05);
```

### Shadow 2

浮起：

```css
box-shadow: 0 4px 12px rgba(40, 30, 20, 0.06);
```

### Shadow 3

Modal / Popover：

```css
box-shadow: 0 12px 32px rgba(40, 30, 20, 0.08);
```

### Shadow 4

大型浮层：

```css
box-shadow: 0 24px 48px rgba(40, 30, 20, 0.12);
```

基础卡片与浮层的整体透明度以 `5%–6%` 为主。

## 5. 动画体系 Motion

设计理念：

> 克制、快速、工具感。

### Duration

| Token | 时间 |
| --- | --- |
| instant | `100ms` |
| fast | `150ms` |
| normal | `200ms` |
| slow | `300ms` |

默认：

```css
transition-duration: 200ms;
```

### Easing

#### Standard

普通状态：

```css
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
```

#### Enter

进入：

```css
transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
```

#### Exit

退出：

```css
transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
```

### Button Interaction

#### Hover

```css
transform: translateY(-1px);
```

#### Press

按钮点击：

```css
transform: scale(0.96);
transition-duration: 120ms;
```

### Card Interaction

Hover：

```css
transform: translateY(-2px);
box-shadow: 0 4px 12px rgba(40, 30, 20, 0.06); /* shadow-2 */
```

### Input Transition

Focus：

```css
transition-property: border-color;
transition-duration: 200ms;
box-shadow: 0 0 0 3px rgba(201, 138, 46, 0.15);
```

### Reduced Motion

支持 `prefers-reduced-motion`。

关闭：

- transform
- fade
- slide

保留：

- color
- border

## Velune UI 核心设计总结

| 属性 | 规范 |
| --- | --- |
| 风格 | Warm Editorial Utility |
| 基础色 | Warm Gray |
| 品牌色 | Biscuit Gold |
| 成功色 | Celadon |
| 警告色 | Clay |
| 错误色 | Oxblood |
| 字体 | Inter + Source Serif 4 |
| 圆角 | 8 / 10 / 24px |
| 阴影 | 5%–6% 低透明 |
| 动画 | 200ms 克制过渡 |
| 目标 | Notion 温暖感 + SaaS 工作密度 |

这套规范可以直接转换为 Tailwind Theme、CSS Variables 或 shadcn/ui Design Token。
