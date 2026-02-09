# Research: Shadcn UI + Tailwind CSS 迁移

**Date**: 2026-02-09  
**Feature**: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移  
**Status**: Complete

---

## R1: Shadcn UI CLI 安装与 Tailwind CSS v4 集成

### Decision
使用 `pnpm dlx shadcn@latest add <component>` 安装真正的 Shadcn UI 组件，覆盖当前手写版本。Tailwind CSS v4 使用 CSS-first 配置（无 `tailwind.config.js`），通过 `@theme inline` 桥接 CSS 变量到 Tailwind 工具类。

### Rationale
- Shadcn UI CLI 自动处理 Radix UI 依赖安装和组件代码生成
- Tailwind v4 已摒弃 JS 配置文件，改用 CSS `@import` + `@theme` 声明
- 项目已使用 `@tailwindcss/vite` 插件，兼容 v4 CSS-first 模式
- `components.json` 已正确配置（style: "new-york", rsc: false, tsx: true, aliases 正确）

### Alternatives Considered
1. **手动复制 Shadcn 源码** — 不如 CLI 可靠，CLI 自动处理依赖和路径解析
2. **继续使用手写组件** — 违反用户要求，且手写版缺少官方组件的完整 accessibility 支持
3. **使用 `shadcn/tailwind.css` 预打包** — 官方代码中被注释掉（`/* @import "shadcn/tailwind.css"; */`），不推荐

### Key Findings

**CLI 命令**:
```bash
pnpm dlx shadcn@latest add button input select dialog progress scroll-area badge card skeleton separator tooltip
```

**Tailwind v4 CSS 结构** (来自 `apps/v4/app/(create)/create/v0/route.ts` — `buildGlobalsCss`):
```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --radius-3xl: calc(var(--radius) + 12px);
  --radius-4xl: calc(var(--radius) + 16px);
}
```

**Base Layer**:
```css
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

**需安装的新包**:
- `tw-animate-css` — Shadcn 动画依赖

---

## R2: CSS 变量体系 — Zinc 暗色主题 oklch 值

### Decision
使用 Shadcn 官方的 **zinc** 基础色（与 `components.json` 中的 `baseColor: "zinc"` 一致），所有颜色使用 oklch 格式。由于应用始终处于暗色模式（宪法 Principle II），`:root` 直接使用暗色值。

### Rationale
- oklch 色彩空间是 Tailwind v4 + Shadcn 的默认格式
- Zinc 已在 `components.json` 中配置为 baseColor
- 官方 `globals.css`（`apps/v4/styles/globals.css`）提供了完整的 zinc 暗色 oklch 值

### Key Findings

**Zinc Dark oklch 值** (来自 `apps/v4/styles/globals.css` L107-L140):

```css
/* 由于是纯暗色应用，:root 直接使用暗色值 */
:root {
  --radius: 0.625rem;
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.371 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --destructive-foreground: oklch(0.58 0.22 27);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.714);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.145 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.985 0 0);
  --sidebar-primary-foreground: oklch(0.145 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}
```

### 玻璃态自定义变量

在标准 Shadcn 变量之上，添加玻璃态专用自定义变量（通过 `@theme inline` 注册）：

```css
:root {
  /* ... 标准 Shadcn 变量 ... */
  --glass-bg: oklch(1 0 0 / 6%);
  --glass-bg-hover: oklch(1 0 0 / 10%);
  --glass-border: oklch(1 0 0 / 10%);
  --glass-blur: 12px;
  --osu-pink: oklch(0.65 0.25 350);
  --osu-pink-hover: oklch(0.7 0.28 350);
}
```

---

## R3: 玻璃态效果 — Tailwind 工具类实现

### Decision
使用 Tailwind 内置工具类组合实现玻璃态效果，不再使用自定义 CSS 类（`.glass-panel`、`.glass-card` 等）。

### Rationale
- Tailwind v4 原生支持 `backdrop-blur-*`、`bg-*/opacity`、`border-*/opacity` 等
- 所有玻璃态效果可用 3-5 个工具类组合表达，无需自定义 CSS
- 符合用户要求 "CSS 都用 tailwindcss"

### Key Findings

**CSS 类映射表**:

| 原自定义类 | Tailwind 工具类替代 |
|-----------|-------------------|
| `.glass-panel` | `bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl` |
| `.glass-card` | `bg-white/6 backdrop-blur-lg border border-white/10 rounded-xl` |
| `.glass-sidebar` | `bg-white/4 backdrop-blur-xl border-r border-white/10` |
| `.glass-input` | `bg-white/8 backdrop-blur-sm border border-white/10 rounded-lg` |
| `.glass-button` | `bg-white/8 hover:bg-white/12 backdrop-blur-sm border border-white/10 rounded-lg transition-colors` |
| `.glass-button-accent` | `bg-[var(--osu-pink)] hover:bg-[var(--osu-pink-hover)] text-white rounded-lg transition-colors` |

**CSS 变量引用映射**:

| 原 CSS 变量引用 | Tailwind 工具类替代 |
|----------------|-------------------|
| `var(--text-primary)` / `color: var(--text-primary)` | `text-foreground` |
| `var(--text-secondary)` / `color: var(--text-secondary)` | `text-muted-foreground` |
| `var(--text-muted)` / `color: var(--text-muted)` | `text-muted-foreground/60` |
| `var(--accent)` / `color: var(--accent)` | `text-[var(--osu-pink)]` |
| `var(--accent-muted)` | `text-[var(--osu-pink)]/60` |
| `var(--glass-bg)` | `bg-white/6` |
| `var(--glass-bg-hover)` | `bg-white/10` |
| `var(--glass-border)` | `border-white/10` |

---

## R4: Shadcn 组件自定义 — 玻璃态变体

### Decision
安装原版 Shadcn 组件后，在组件文件中添加玻璃态变体（variant）以支持项目需要的透明样式。Badge 组件保留自定义谱面状态变体（ranked/approved/qualified/loved/pending/graveyard）。

### Rationale
- Shadcn 组件是源码安装，可直接修改
- 官方组件已包含完整的 Radix UI accessibility 支持
- 只需在 CVA variants 中添加玻璃态变体，不影响默认行为

### Key Findings

**需自定义的组件**:

1. **Button** — 添加 `glass` 和 `accent` 变体:
   - `glass`: `bg-white/8 hover:bg-white/12 backdrop-blur-sm border border-white/10`
   - `accent`: `bg-[var(--osu-pink)] hover:bg-[var(--osu-pink-hover)] text-white`

2. **Card** — 修改默认样式为玻璃态:
   - 默认: `bg-white/6 backdrop-blur-lg border border-white/10`

3. **Badge** — 保留谱面状态变体（ranked/approved/qualified/loved/pending/graveyard/accent）

4. **Input** — 修改默认样式为半透明:
   - `bg-white/8 backdrop-blur-sm border-white/10`

5. **Select** — 下拉内容使用玻璃态:
   - Content: `bg-zinc-900/95 backdrop-blur-xl border-white/10`

6. **Dialog** — Overlay 和 Content 使用玻璃态:
   - Content: `bg-zinc-900/90 backdrop-blur-xl border border-white/10`

7. **Pagination** — 保留为业务组件（非标准 Shadcn 分页），仅更新样式引用

---

## R5: 暗色模式策略

### Decision
由于应用始终使用暗色模式（宪法 Principle II），`:root` 直接定义暗色值，无需 `.dark` 类切换。但保留 `@custom-variant dark` 声明以兼容 Shadcn 组件内部的 `dark:` 前缀。

### Rationale
- 宪法明确规定 "Dark mode MUST be the default and primary supported mode"
- Shadcn 组件源码中可能使用 `dark:` 前缀，保留 `@custom-variant dark` 避免样式缺失
- 在 `<html>` 标签上添加 `class="dark"` 确保所有 `dark:` 变体生效

### Alternatives Considered
1. **只用 `:root` 不加 `dark` 类** — Shadcn 组件内部 `dark:` 前缀不生效，会显示浅色样式
2. **使用 `prefers-color-scheme`** — 不需要，应用固定暗色
3. **`:root` 浅色 + `.dark` 暗色** — 增加不必要的 CSS 体积

---

## R6: 布局系统迁移

### Decision
将 `.app-layout`、`.app-sidebar`、`.app-content` 等自定义 CSS 布局类替换为 Tailwind flex/grid 工具类。背景使用固定定位的渐变层。

### Rationale
- `app-layout` 只是 `display: flex; height: 100vh` — 等价于 `flex h-screen`
- `app-sidebar` 只是 `width: 72px; flex-shrink: 0` — 等价于 `w-18 shrink-0`
- `app-content` 只是 `flex: 1; overflow: hidden` — 等价于 `flex-1 overflow-hidden`

### Key Findings

**布局映射**:

| 原 CSS 类 | Tailwind 工具类 |
|-----------|---------------|
| `.app-layout` | `flex h-screen overflow-hidden` |
| `.app-sidebar` | `w-18 shrink-0 flex flex-col` |
| `.app-content` | `flex-1 overflow-hidden` |
| `.app-background` | `fixed inset-0 -z-10` + 渐变背景 |

**背景渐变** (inline style 或 `@layer base`):
```css
body {
  background: linear-gradient(135deg, 
    oklch(0.15 0.02 280) 0%,    /* 深紫 */
    oklch(0.12 0.01 240) 50%,   /* 深蓝紫 */
    oklch(0.10 0.02 320) 100%   /* 深品红 */
  );
}
```

---

## R7: 页面过渡动画

### Decision
保留 CSS-only 页面过渡动画，使用 Tailwind `@keyframes` + `animation-*` 或 `tw-animate-css` 提供的动画类。

### Rationale
- 宪法 Principle III 要求 "Page transitions MUST be smooth"
- `tw-animate-css` 提供 `animate-in`、`fade-in` 等动画工具类
- 不需要 framer-motion 等额外依赖

### Key Findings

保留在 `@layer base` 中定义简单的页面进入动画：
```css
@keyframes page-enter {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

在页面组件上使用:
```tsx
<div className="animate-[page-enter_0.3s_ease-out]">
```

---

## 未解决项

无。所有 NEEDS CLARIFICATION 已通过研究解决。
