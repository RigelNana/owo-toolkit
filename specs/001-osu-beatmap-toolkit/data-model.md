# Data Model: 组件清单与迁移映射

**Date**: 2026-02-09  
**Feature**: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移

---

## 实体清单

此迁移无数据库/后端实体变更。以下文档描述前端组件和样式系统的"实体"映射。

---

## E1: CSS 变量系统 (index.css)

### 当前状态 → 目标状态

| 分类 | 当前变量 | 目标变量 | 格式 |
|------|---------|---------|------|
| 文字 | `--text-primary: #ffffff` | `--foreground: oklch(0.985 0 0)` | oklch |
| 文字 | `--text-secondary: rgba(255,255,255,0.7)` | `--muted-foreground: oklch(0.708 0 0)` | oklch |
| 文字 | `--text-muted: rgba(255,255,255,0.4)` | `--muted-foreground` (+ opacity) | oklch |
| 背景 | `--glass-bg: rgba(255,255,255,0.06)` | `--glass-bg: oklch(1 0 0 / 6%)` | oklch |
| 背景 | `--glass-bg-hover: rgba(255,255,255,0.1)` | `--glass-bg-hover: oklch(1 0 0 / 10%)` | oklch |
| 边框 | `--glass-border: rgba(255,255,255,0.1)` | `--glass-border: oklch(1 0 0 / 10%)` | oklch |
| 强调 | `--accent: #ff66ab` | `--osu-pink: oklch(0.65 0.25 350)` | oklch |
| 强调 | `--accent-muted: rgba(255,102,171,0.3)` | `--osu-pink` (+ Tailwind opacity) | oklch |
| 模糊 | `--blur-amount: 12px` | `--glass-blur: 12px` | px |
| 基础 | (无) | `--background: oklch(0.145 0 0)` | oklch |
| 基础 | (无) | `--card: oklch(0.145 0 0)` | oklch |
| 基础 | (无) | `--primary: oklch(0.922 0 0)` | oklch |
| 基础 | (无) | `--secondary: oklch(0.269 0 0)` | oklch |
| 基础 | (无) | `--muted: oklch(0.269 0 0)` | oklch |
| 基础 | (无) | `--accent: oklch(0.371 0 0)` | oklch |
| 基础 | (无) | `--destructive: oklch(0.704 0.191 22.216)` | oklch |
| 基础 | (无) | `--border: oklch(1 0 0 / 10%)` | oklch |
| 基础 | (无) | `--input: oklch(1 0 0 / 15%)` | oklch |
| 基础 | (无) | `--ring: oklch(0.556 0 0)` | oklch |

---

## E2: UI 组件映射

### Shadcn CLI 安装组件 (覆盖手写版)

| # | 组件 | 当前文件 | CLI 命令 | 安装后自定义 |
|---|------|---------|---------|------------|
| 1 | Button | `src/components/ui/button.tsx` | `shadcn add button` | 添加 `glass` 和 `accent` 变体 |
| 2 | Input | `src/components/ui/input.tsx` | `shadcn add input` | 修改默认样式为半透明 |
| 3 | Select | `src/components/ui/select.tsx` | `shadcn add select` | Content 使用玻璃态背景 |
| 4 | Dialog | `src/components/ui/dialog.tsx` | `shadcn add dialog` | Content + Overlay 使用玻璃态 |
| 5 | Progress | `src/components/ui/progress.tsx` | `shadcn add progress` | Indicator 使用 osu-pink 色 |
| 6 | ScrollArea | `src/components/ui/scroll-area.tsx` | `shadcn add scroll-area` | 无额外自定义 |
| 7 | Card | `src/components/ui/card.tsx` | `shadcn add card` | 修改默认样式为玻璃态 |
| 8 | Badge | `src/components/ui/badge.tsx` | `shadcn add badge` | 添加 ranked/approved/qualified/loved/pending/graveyard/accent 变体 |
| 9 | Skeleton | `src/components/ui/skeleton.tsx` | `shadcn add skeleton` | 修改为半透明动画 |
| 10 | Separator | `src/components/ui/separator.tsx` | `shadcn add separator` | **新组件** |
| 11 | Tooltip | `src/components/ui/tooltip.tsx` | `shadcn add tooltip` | **新组件**，玻璃态样式 |

### 保留的自定义组件 (不使用 Shadcn CLI)

| # | 组件 | 文件 | 原因 |
|---|------|-----|------|
| 1 | Pagination | `src/components/ui/pagination.tsx` | 业务组件（"加载更多"按钮），非标准分页 |

---

## E3: 布局组件样式映射

### Sidebar.tsx

| 属性 | 当前实现 | 目标实现 |
|------|---------|---------|
| 容器类名 | `app-sidebar glass-sidebar` | `w-18 shrink-0 flex flex-col bg-white/4 backdrop-blur-xl border-r border-white/10` |
| 活跃项颜色 | `var(--accent-muted)` | `bg-[var(--osu-pink)]/20 text-[var(--osu-pink)]` |
| 悬停背景 | `var(--glass-bg-hover)` | `hover:bg-white/10` |
| 非活跃文字 | `var(--text-secondary)` | `text-muted-foreground` |

### PageContainer.tsx

| 属性 | 当前实现 | 目标实现 |
|------|---------|---------|
| 容器类名 | `app-content` + `glass-panel` 子元素 | `flex-1 overflow-hidden p-4` |
| 内容面板 | `glass-panel` 子 div | `bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl h-full overflow-auto` |

### ErrorBoundary.tsx

| 属性 | 当前实现 | 目标实现 |
|------|---------|---------|
| 面板 | `glass-panel` | `bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl p-8` |
| 标题颜色 | `var(--text-primary)` | `text-foreground` |
| 描述颜色 | `var(--text-secondary)` | `text-muted-foreground` |

### App.tsx

| 属性 | 当前实现 | 目标实现 |
|------|---------|---------|
| 根容器 | `app-background` + `app-layout` | 背景移至 `body` CSS, 布局用 `flex h-screen overflow-hidden` |

---

## E4: 业务组件 CSS 变量引用清单

### beatmap/ 目录

| 组件 | 需替换的 CSS 引用 |
|------|-----------------|
| BeatmapCard.tsx | `var(--text-primary)` → `text-foreground`, `var(--text-secondary)` → `text-muted-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |
| BeatmapDetail.tsx | `var(--accent)` → `text-[var(--osu-pink)]`, `var(--text-primary)` → `text-foreground`, `var(--text-secondary)` → `text-muted-foreground`, `var(--text-muted)` → `text-muted-foreground/60`, `var(--glass-border)` → `border-white/10` |
| SearchBar.tsx | `var(--text-muted)` → `text-muted-foreground/60` |
| SearchResultList.tsx | `glass-card` → Card 组件, `var(--text-muted)` → `text-muted-foreground` |
| DifficultyList.tsx | `glass-card` → Card 组件, `var(--text-primary)` → `text-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |
| DownloadProgress.tsx | `var(--accent)` → `text-[var(--osu-pink)]`, `var(--text-secondary)` → `text-muted-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |

### batch/ 目录

| 组件 | 需替换的 CSS 引用 |
|------|-----------------|
| BatchFilterForm.tsx | `var(--text-primary)` → `text-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |
| BatchProgressPanel.tsx | `glass-card` → Card 组件, `var(--accent)` → `text-[var(--osu-pink)]`, `var(--text-primary)` → `text-foreground`, `var(--text-secondary)` → `text-muted-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |

### pages/ 目录

| 组件 | 需替换的 CSS 引用 |
|------|-----------------|
| SearchPage.tsx | `var(--text-primary)` → `text-foreground` |
| BatchDownloadPage.tsx | `glass-card` → Card 组件, `var(--text-primary)` → `text-foreground`, `var(--text-muted)` → `text-muted-foreground` |
| SettingsPage.tsx | `var(--accent)` → `text-[var(--osu-pink)]`, `var(--text-primary)` → `text-foreground`, `var(--text-muted)` → `text-muted-foreground/60` |

---

## E5: 依赖变更

### 新增

| 包名 | 版本 | 用途 |
|------|-----|------|
| `tw-animate-css` | latest | Shadcn 动画依赖 |
| `@radix-ui/react-separator` | latest | Separator 组件依赖（CLI 自动安装） |
| `@radix-ui/react-tooltip` | latest | Tooltip 组件依赖（CLI 自动安装） |

### 可能移除

无。现有 Radix UI 包（dialog, progress, scroll-area, select, slot）均被 Shadcn 组件继续使用。

---

## 验证规则

1. **零 `glass-` CSS 类**：迁移后 `src/` 中不得出现任何 `glass-panel`、`glass-card`、`glass-sidebar`、`glass-input`、`glass-button` 类引用
2. **零 `var(--text-*)` 引用**：迁移后 TSX 文件中不得出现 `var(--text-primary)`、`var(--text-secondary)`、`var(--text-muted)` 的 inline style 引用
3. **零 `var(--accent)` 引用**：替换为 `var(--osu-pink)` 或 Tailwind 类
4. **零自定义布局类**：`app-layout`、`app-sidebar`、`app-content`、`app-background` 不得出现
5. **类型检查通过**：`tsc --noEmit` 零错误
6. **构建成功**：`vite build` 零错误
7. **视觉一致**：保持磨砂玻璃效果
