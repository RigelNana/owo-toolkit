# Quickstart: Shadcn UI + Tailwind CSS 迁移执行指南

**Date**: 2026-02-09  
**Feature**: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移  
**Prerequisites**: research.md ✅, data-model.md ✅, contracts/ui-components.md ✅

---

## 执行顺序

迁移 **必须** 按以下顺序执行，以避免编译中断：

```
Phase A: 基础设施 (index.css + 依赖安装)
    ↓
Phase B: UI 组件替换 (Shadcn CLI + 自定义)
    ↓
Phase C: 布局组件迁移 (Sidebar, PageContainer, ErrorBoundary, App.tsx)
    ↓
Phase D: 业务组件更新 (beatmap/, batch/, pages/)
    ↓
Phase E: 清理与验证
```

---

## Phase A: 基础设施

### A1. 安装依赖

```bash
pnpm add tw-animate-css
```

### A2. 重写 index.css

完全替换 `src/index.css` (267行) 为 Shadcn + Tailwind v4 标准结构：

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  /* 颜色映射 */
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
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);

  /* 圆角系统 */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);

  /* 自定义颜色（玻璃态 + osu 主题） */
  --color-glass-bg: var(--glass-bg);
  --color-glass-bg-hover: var(--glass-bg-hover);
  --color-glass-border: var(--glass-border);
  --color-osu-pink: var(--osu-pink);
  --color-osu-pink-hover: var(--osu-pink-hover);
}

/* ===== 暗色主题变量 (始终暗色) ===== */
:root {
  --radius: 0.625rem;

  /* Shadcn 标准变量 - Zinc Dark oklch */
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

  /* Chart */
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.714);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);

  /* Sidebar */
  --sidebar: oklch(0.145 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.985 0 0);
  --sidebar-primary-foreground: oklch(0.145 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);

  /* 玻璃态自定义变量 */
  --glass-bg: oklch(1 0 0 / 6%);
  --glass-bg-hover: oklch(1 0 0 / 10%);
  --glass-border: oklch(1 0 0 / 10%);
  --glass-blur: 12px;

  /* osu! 主题色 */
  --osu-pink: oklch(0.65 0.25 350);
  --osu-pink-hover: oklch(0.7 0.28 350);
}

/* ===== 基础层 ===== */
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
    font-synthesis-weight: none;
    text-rendering: optimizeLegibility;
    background: linear-gradient(
      135deg,
      oklch(0.15 0.02 280) 0%,
      oklch(0.12 0.01 240) 50%,
      oklch(0.10 0.02 320) 100%
    );
    min-height: 100vh;
  }
}

/* ===== 页面过渡动画 ===== */
@keyframes page-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### A3. 添加 dark 类到 HTML

在 `index.html` 的 `<html>` 标签上添加 `class="dark"`：

```html
<html lang="zh-CN" class="dark">
```

---

## Phase B: UI 组件替换

### B1. Shadcn CLI 批量安装

```bash
pnpm dlx shadcn@latest add button input select dialog progress scroll-area badge card skeleton separator tooltip
```

> 此命令会覆盖 `src/components/ui/` 中的同名文件并自动安装缺少的 Radix 依赖。

### B2. 自定义组件 (按 contracts/ui-components.md)

安装完成后，按照 `contracts/ui-components.md` 中的规范修改：

1. **button.tsx**: 添加 `glass` 和 `accent` 变体
2. **input.tsx**: 默认样式改为 `bg-white/8 backdrop-blur-sm border-white/10`
3. **select.tsx**: Trigger/Content 使用玻璃态
4. **dialog.tsx**: Overlay/Content 使用玻璃态
5. **progress.tsx**: Indicator 使用 `bg-[var(--osu-pink)]`
6. **card.tsx**: 默认样式改为 `bg-white/6 backdrop-blur-lg border border-white/10`
7. **badge.tsx**: 添加 ranked/approved/qualified/loved/pending/graveyard/accent 变体
8. **skeleton.tsx**: 改为 `bg-white/10 animate-pulse`

### B3. 验证

```bash
npx tsc --noEmit
```

---

## Phase C: 布局组件迁移

### C1. App.tsx
- 移除 `app-background` div
- 将 `app-layout` 类替换为 `flex h-screen overflow-hidden`

### C2. Sidebar.tsx
- 移除 `app-sidebar glass-sidebar` 类
- 替换为 `w-18 shrink-0 flex flex-col bg-white/4 backdrop-blur-xl border-r border-white/10`
- 替换所有 `var(--*)` inline style 为 Tailwind 类

### C3. PageContainer.tsx
- 移除 `app-content` 和 `glass-panel` 类
- 替换为 Tailwind flex 布局 + 玻璃态工具类

### C4. ErrorBoundary.tsx
- 移除 `glass-panel` 和 `var(--text-*)` 引用

### C5. main.tsx
- 无变更（已是 StrictMode + ErrorBoundary 包裹）

---

## Phase D: 业务组件更新

按 `data-model.md` E4 节的映射表，逐文件替换：

### D1. beatmap/ 组件 (6 文件)
- 替换所有 `var(--text-*)` inline style → Tailwind 类
- 替换 `glass-card` className → `<Card>` 组件或 Tailwind 类
- 替换 `var(--accent)` → `var(--osu-pink)`
- 替换 `var(--glass-border)` → `border-white/10`

### D2. batch/ 组件 (2 文件)
- 同上映射规则

### D3. pages/ (3 文件)
- 同上映射规则
- 添加页面进入动画: `animate-[page-enter_0.3s_ease-out]`

---

## Phase E: 清理与验证

### E1. 清理检查

运行以下 grep 确认零残留：

```bash
grep -rn "glass-panel\|glass-card\|glass-sidebar\|glass-input\|glass-button" src/ --include="*.tsx" --include="*.css"
grep -rn "var(--text-primary)\|var(--text-secondary)\|var(--text-muted)" src/ --include="*.tsx"
grep -rn "app-layout\|app-sidebar\|app-content\|app-background" src/ --include="*.tsx" --include="*.css"
```

### E2. 类型检查

```bash
npx tsc --noEmit
```

### E3. 构建验证

```bash
pnpm vite build
```

### E4. 视觉验证

```bash
pnpm tauri dev
```

手动检查：
- [ ] 搜索页面：搜索栏、结果卡片、详情弹窗均有玻璃态效果
- [ ] 批量下载页面：筛选表单、进度面板有玻璃态效果
- [ ] 设置页面：表单控件有玻璃态效果
- [ ] 侧边栏：半透明背景、活跃项高亮
- [ ] 页面切换：有平滑过渡动画
- [ ] 按钮交互：hover 效果正常

---

## 风险与回退

| 风险 | 缓解 |
|------|------|
| Shadcn CLI 覆盖可能改变组件接口 | CLI 安装后立即 tsc 检查，发现 breaking changes 及时修复 |
| 玻璃态效果在 WebView 中表现不一致 | 保留 `will-change: transform` 和 GPU 合成提示 |
| `tw-animate-css` 版本兼容性 | 使用 latest 版本，与 Tailwind v4 已验证兼容 |

---

## 预估工作量

| Phase | 文件数 | 预估时间 |
|-------|-------|---------|
| A: 基础设施 | 2 | 15 min |
| B: UI 组件 | 11 | 45 min |
| C: 布局组件 | 4 | 20 min |
| D: 业务组件 | 11 | 40 min |
| E: 验证 | — | 15 min |
| **Total** | **28 files** | **~2.5 hrs** |
