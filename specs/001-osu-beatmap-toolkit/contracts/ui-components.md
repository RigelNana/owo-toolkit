# UI Component Contracts: Shadcn 组件接口规范

**Date**: 2026-02-09  
**Feature**: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移

---

## 概述

以下定义了每个 Shadcn 组件安装后需要进行的玻璃态自定义。所有组件先通过 CLI 安装原版，再按照本文档修改。

---

## C1: Button

**CLI**: `pnpm dlx shadcn@latest add button`

### 变体定义 (CVA)

```typescript
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20",
        outline: "border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // ★ 自定义玻璃态变体
        glass: "bg-white/8 hover:bg-white/12 backdrop-blur-sm border border-white/10 text-foreground shadow-xs",
        // ★ 自定义 osu 强调色变体
        accent: "bg-[var(--osu-pink)] hover:bg-[var(--osu-pink-hover)] text-white shadow-xs",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### 使用示例
```tsx
<Button variant="glass">普通按钮</Button>
<Button variant="accent">搜索</Button>
<Button variant="ghost" size="icon"><X /></Button>
```

---

## C2: Input

**CLI**: `pnpm dlx shadcn@latest add input`

### 样式修改

将官方默认的 `border-input bg-transparent` 替换为玻璃态样式：

```typescript
// 将默认 className 中的:
//   "border-input bg-transparent"
// 替换为:
//   "bg-white/8 backdrop-blur-sm border-white/10"
```

### 完整样式
```
flex h-9 w-full rounded-md border bg-white/8 backdrop-blur-sm border-white/10 px-3 py-1 text-base shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm
```

---

## C3: Select

**CLI**: `pnpm dlx shadcn@latest add select`

### 自定义点

| 子组件 | 修改 |
|--------|------|
| SelectTrigger | `bg-white/8 backdrop-blur-sm border-white/10` |
| SelectContent | `bg-zinc-900/95 backdrop-blur-xl border-white/10` |
| SelectItem | `focus:bg-white/10 focus:text-foreground` |

---

## C4: Dialog

**CLI**: `pnpm dlx shadcn@latest add dialog`

### 自定义点

| 子组件 | 修改 |
|--------|------|
| DialogOverlay | `bg-black/60 backdrop-blur-sm` |
| DialogContent | `bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-2xl` |

---

## C5: Progress

**CLI**: `pnpm dlx shadcn@latest add progress`

### 自定义点

| 子组件 | 修改 |
|--------|------|
| Progress (root) | `bg-white/10` (track 背景) |
| ProgressIndicator | `bg-[var(--osu-pink)]` (进度条颜色) |

---

## C6: Card

**CLI**: `pnpm dlx shadcn@latest add card`

### 样式修改

```typescript
// Card 根组件默认 className:
//   "bg-card text-card-foreground ..."
// 替换为:
//   "bg-white/6 backdrop-blur-lg border border-white/10 text-card-foreground ..."
```

---

## C7: Badge

**CLI**: `pnpm dlx shadcn@latest add badge`

### 变体定义 (CVA)

保留官方变体 (default, secondary, destructive, outline)，添加谱面状态变体：

```typescript
// ★ 添加自定义变体
ranked: "bg-blue-500/20 text-blue-300 border-blue-500/30",
approved: "bg-green-500/20 text-green-300 border-green-500/30",
qualified: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
loved: "bg-pink-500/20 text-pink-300 border-pink-500/30",
pending: "bg-orange-500/20 text-orange-300 border-orange-500/30",
graveyard: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
accent: "bg-[var(--osu-pink)]/20 text-[var(--osu-pink)] border-[var(--osu-pink)]/30",
```

---

## C8: Skeleton

**CLI**: `pnpm dlx shadcn@latest add skeleton`

### 样式修改

```typescript
// 默认: "bg-accent animate-pulse"
// 替换为: "bg-white/10 animate-pulse"
```

---

## C9: ScrollArea

**CLI**: `pnpm dlx shadcn@latest add scroll-area`

### 自定义点

无需修改，官方默认样式兼容暗色主题。

---

## C10: Separator

**CLI**: `pnpm dlx shadcn@latest add separator`

### 自定义点

无需修改，使用 `bg-border` 即可（`--border` 已定义为 `oklch(1 0 0 / 10%)`）。

---

## C11: Tooltip

**CLI**: `pnpm dlx shadcn@latest add tooltip`

### 自定义点

| 子组件 | 修改 |
|--------|------|
| TooltipContent | `bg-zinc-900/95 backdrop-blur-lg border-white/10` |

---

## C12: Pagination (业务组件 — 不使用 CLI)

### 接口保持不变

```typescript
interface PaginationProps {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
}
```

### 样式更新

- 按钮使用 `<Button variant="glass">` 替代自定义样式
- loading 状态使用 `<Skeleton>` 替代自定义动画

---

## 通用接口约定

### CSS 变量引用方式

在 Tailwind 类中引用自定义 CSS 变量的标准方式：

```
✅ text-[var(--osu-pink)]
✅ bg-[var(--osu-pink)]
✅ border-[var(--osu-pink)]/30
❌ style={{ color: 'var(--accent)' }}   // 禁止 inline style 引用旧变量
❌ style={{ color: 'var(--text-primary)' }} // 禁止
```

### 颜色透明度

```
✅ bg-white/6     → 6% 透明度
✅ bg-white/10    → 10% 透明度
✅ text-muted-foreground/60  → 60% 透明度
❌ rgba(255,255,255,0.06)   // 禁止 rgba
```
