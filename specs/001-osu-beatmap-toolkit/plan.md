# Implementation Plan: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移

**Branch**: `001-osu-beatmap-toolkit` | **Date**: 2026-02-09 | **Spec**: [spec.md](spec.md)
**Input**: 用户要求：将所有自定义 CSS 玻璃态样式替换为纯 Tailwind CSS 工具类，将所有手写 UI 组件替换为真正的 Shadcn UI 官方组件。

## Summary

当前项目使用了大量自定义 CSS 类（`.glass-panel`、`.glass-input`、`.glass-button`、`.glass-card`、`.glass-sidebar` 等）和手工编写的 Shadcn 风格组件。用户要求：

1. **UI 组件**：使用 `pnpm dlx shadcn@latest add` 安装真正的 Shadcn UI 官方组件，覆盖当前手写版
2. **CSS 策略**：移除所有自定义 CSS 类，改用纯 Tailwind CSS 工具类实现玻璃态效果
3. **主题系统**：从自定义 CSS 变量迁移到 Shadcn UI 标准的 CSS 变量体系（`--background`、`--foreground`、`--card` 等），通过 `@theme inline` 桥接到 Tailwind

## Technical Context

**Language/Version**: TypeScript 5.9.3 (frontend), Rust 1.91.0 (backend)  
**Primary Dependencies**: React 19.2.4, Tailwind CSS 4.1.18, Shadcn UI (new-york), Tauri v2, Zustand 5.0.11  
**Storage**: tauri-plugin-store (settings persistence)  
**Testing**: tsc --noEmit + vite build + cargo check  
**Target Platform**: Windows 10+ (Tauri desktop app)  
**Project Type**: web (Tauri: Rust backend + WebView frontend)  
**Performance Goals**: 首屏 < 3s，搜索 < 5s，页面切换 60fps 无卡顿  
**Constraints**: 所有 UI 必须呈现一致的玻璃态视觉效果，暗色模式为唯一模式  
**Scale/Scope**: 3 页面，~25 组件文件，~10 个 Shadcn UI 组件

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Frontend-Backend Separation | ✅ PASS | 不影响，迁移仅涉及前端 UI 层 |
| II. Glassmorphism Design Language | ✅ PASS | 迁移后仍保持玻璃态，但通过 Tailwind 工具类实现而非自定义 CSS |
| III. Three-Page Layout | ✅ PASS | 布局结构不变，仅样式实现方式迁移 |
| IV. API Contract Fidelity | ✅ PASS | 不影响，后端代码零修改 |
| V. Download Reliability | ✅ PASS | 不影响，下载逻辑零修改 |
| VI. Simplicity & YAGNI | ✅ PASS | 使用官方 Shadcn 组件比手写更简单、可维护性更好 |

所有门禁通过，无违规。

## Constitution Re-Check (Post-Design)

*Re-evaluated after Phase 1 design artifacts completed.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Frontend-Backend Separation | ✅ PASS | 设计确认：零后端修改，所有变更限于 `src/` 前端目录 |
| II. Glassmorphism Design Language | ✅ PASS | 设计确认：通过 `bg-white/6 backdrop-blur-xl border-white/10` 等 Tailwind 工具类保持完整玻璃态效果；自定义 `--osu-pink` 变量保持品牌色 |
| III. Three-Page Layout | ✅ PASS | 设计确认：三页面 + 侧边栏布局不变；页面过渡动画通过 `@keyframes page-enter` 保留 |
| IV. API Contract Fidelity | ✅ PASS | 不涉及 |
| V. Download Reliability | ✅ PASS | 不涉及 |
| VI. Simplicity & YAGNI | ✅ PASS | 设计确认：使用 Shadcn CLI 官方安装，仅添加必要的玻璃态变体；无多余新组件（separator/tooltip 为官方推荐辅助组件） |

所有门禁二次通过，无违规。

## Project Structure

### Documentation (this feature)

```text
specs/001-osu-beatmap-toolkit/
├── plan.md              # This file
├── research.md          # Phase 0: Shadcn + Tailwind v4 migration research
├── data-model.md        # Phase 1: Component inventory & migration mapping
├── quickstart.md        # Phase 1: Migration execution guide
├── contracts/           # Phase 1: Component API contracts
│   └── ui-components.md # Shadcn component interface contracts
└── tasks.md             # Phase 2 output (NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src-tauri/               # Rust backend (NO CHANGES in this migration)
├── src/
│   ├── commands/
│   ├── models/
│   └── services/
└── Cargo.toml

src/                     # React frontend (MIGRATION TARGET)
├── index.css            # REWRITE: Shadcn CSS variables + @theme inline
├── main.tsx             # Minor: add dark class to html
├── App.tsx              # REWRITE: replace CSS layout classes with Tailwind
├── components/
│   ├── ui/              # REPLACE ALL: use real Shadcn components via CLI
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   ├── progress.tsx
│   │   ├── scroll-area.tsx
│   │   ├── badge.tsx
│   │   ├── card.tsx
│   │   ├── skeleton.tsx
│   │   ├── separator.tsx      # NEW
│   │   └── tooltip.tsx        # NEW
│   ├── layout/          # REWRITE: CSS classes → Tailwind utilities
│   │   ├── Sidebar.tsx
│   │   ├── PageContainer.tsx
│   │   └── ErrorBoundary.tsx
│   ├── beatmap/         # UPDATE: remove glass-*/var() CSS refs → Tailwind
│   │   ├── BeatmapCard.tsx
│   │   ├── BeatmapDetail.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SearchResultList.tsx
│   │   ├── DifficultyList.tsx
│   │   └── DownloadProgress.tsx
│   └── batch/           # UPDATE: remove glass-*/var() CSS refs → Tailwind
│       ├── BatchFilterForm.tsx
│       └── BatchProgressPanel.tsx
├── pages/               # UPDATE: remove var() refs → Tailwind utilities
│   ├── SearchPage.tsx
│   ├── BatchDownloadPage.tsx
│   └── SettingsPage.tsx
└── lib/
    └── utils.ts         # No changes needed (cn() already correct)
```

**Structure Decision**: Tauri 双层结构（frontend + backend）。此次迁移仅影响 `src/` 前端目录。Rust 后端 (`src-tauri/`) 不做任何修改。

## Generated Artifacts

| Artifact | Path | Status |
|----------|------|--------|
| Plan | `specs/001-osu-beatmap-toolkit/plan.md` | ✅ Complete |
| Research | `specs/001-osu-beatmap-toolkit/research.md` | ✅ Complete |
| Data Model | `specs/001-osu-beatmap-toolkit/data-model.md` | ✅ Complete |
| Contracts | `specs/001-osu-beatmap-toolkit/contracts/ui-components.md` | ✅ Complete |
| Quickstart | `specs/001-osu-beatmap-toolkit/quickstart.md` | ✅ Complete |
| Agent Context | `.github/agents/copilot-instructions.md` | ✅ Updated |
| Tasks | `specs/001-osu-beatmap-toolkit/tasks.md` | ⏳ Phase 2 (via `/speckit.tasks`) |

## Complexity Tracking

无门禁违规，无需填写。
