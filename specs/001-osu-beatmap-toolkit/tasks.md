# Tasks: 真正的 Shadcn UI + 纯 Tailwind CSS 迁移

**Input**: Design documents from `/specs/001-osu-beatmap-toolkit/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ui-components.md ✅, quickstart.md ✅

**Tests**: 不包含测试任务（功能规范未要求 TDD）。验证通过 `tsc --noEmit` + `vite build` + 视觉检查。

**Organization**: 任务按用户故事分组。由于此次是纯样式迁移（功能逻辑不变），用户故事映射为"哪些组件与该故事相关"。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (基础设施)

**Purpose**: 安装依赖、重写 CSS 变量系统、配置暗色模式

- [x] T001 Install tw-animate-css dependency via `pnpm add tw-animate-css`
- [x] T002 Rewrite CSS variable system and Tailwind v4 theme in src/index.css (complete replacement per quickstart.md Phase A2)
- [x] T003 Add `class="dark"` to `<html>` tag in index.html

**Checkpoint**: CSS 变量系统就绪，`@theme inline` 桥接配置完成，暗色模式激活

---

## Phase 2: Foundational (Shadcn 组件安装与自定义)

**Purpose**: 通过 Shadcn CLI 安装官方组件并添加玻璃态自定义。此阶段 MUST 完成后才能开始用户故事阶段。

**⚠️ CRITICAL**: 所有 UI 组件必须先安装再自定义，否则业务组件编译会失败

- [x] T004 Run Shadcn CLI to install all components: `pnpm dlx shadcn@latest add button input select dialog progress scroll-area badge card skeleton separator tooltip`
- [x] T005 [P] Customize button.tsx: add `glass` and `accent` variants per contracts/ui-components.md C1 in src/components/ui/button.tsx
- [x] T006 [P] Customize input.tsx: replace default bg with `bg-white/8 backdrop-blur-sm border-white/10` per contracts/ui-components.md C2 in src/components/ui/input.tsx
- [x] T007 [P] Customize select.tsx: apply glass styles to SelectTrigger/SelectContent/SelectItem per contracts/ui-components.md C3 in src/components/ui/select.tsx
- [x] T008 [P] Customize dialog.tsx: apply glass styles to DialogOverlay/DialogContent per contracts/ui-components.md C4 in src/components/ui/dialog.tsx
- [x] T009 [P] Customize progress.tsx: set track to `bg-white/10` and indicator to `bg-[var(--osu-pink)]` per contracts/ui-components.md C5 in src/components/ui/progress.tsx
- [x] T010 [P] Customize card.tsx: replace default bg with `bg-white/6 backdrop-blur-lg border border-white/10` per contracts/ui-components.md C6 in src/components/ui/card.tsx
- [x] T011 [P] Customize badge.tsx: add ranked/approved/qualified/loved/pending/graveyard/accent variants per contracts/ui-components.md C7 in src/components/ui/badge.tsx
- [x] T012 [P] Customize skeleton.tsx: replace default bg with `bg-white/10 animate-pulse` per contracts/ui-components.md C8 in src/components/ui/skeleton.tsx
- [x] T013 Update pagination.tsx: replace glass-button CSS classes with `<Button variant="glass">` usage in src/components/ui/pagination.tsx
- [x] T014 Verify type check passes after component customization: run `npx tsc --noEmit`

**Checkpoint**: 所有 Shadcn 组件安装完毕并已添加玻璃态自定义，类型检查通过

---

## Phase 3: User Story 5 — 磨砂玻璃视觉体验 (Priority: P1) 🎯 MVP

**Goal**: 迁移布局骨架组件，确保应用整体视觉框架使用纯 Tailwind 工具类实现玻璃态效果

**Independent Test**: 启动应用后三个页面间切换，验证侧边栏、内容区、页面过渡均呈现磨砂玻璃效果，无任何 `glass-*` CSS 类残留

### Implementation for User Story 5

- [x] T015 [P] [US5] Migrate App.tsx: remove `app-background` and `app-layout` CSS classes, replace with `flex h-screen overflow-hidden` Tailwind layout, move background gradient to body CSS in src/App.tsx
- [x] T016 [P] [US5] Migrate Sidebar.tsx: remove `app-sidebar glass-sidebar` classes, replace with `w-18 shrink-0 flex flex-col bg-white/4 backdrop-blur-xl border-r border-white/10`, replace all `var(--*)` inline styles with Tailwind classes in src/components/layout/Sidebar.tsx
- [x] T017 [P] [US5] Migrate PageContainer.tsx: remove `app-content` and `glass-panel` classes, replace with Tailwind flex layout + glass utility classes in src/components/layout/PageContainer.tsx
- [x] T018 [P] [US5] Migrate ErrorBoundary.tsx: remove `glass-panel` class and `var(--text-*)` inline styles, replace with Tailwind glass + text classes in src/components/layout/ErrorBoundary.tsx

**Checkpoint**: 应用布局骨架完全使用 Tailwind 工具类，视觉效果与迁移前一致

---

## Phase 4: User Story 1 — 搜索谱面 (Priority: P1)

**Goal**: 迁移搜索页面相关组件的所有自定义 CSS 引用为 Tailwind 工具类

**Independent Test**: 输入关键词搜索，验证搜索栏、结果卡片列表、空结果提示均使用 Tailwind 类渲染且视觉正确

### Implementation for User Story 1

- [x] T019 [P] [US1] Migrate SearchBar.tsx: remove `var(--text-muted)` inline style, replace with `text-muted-foreground/60` Tailwind class in src/components/beatmap/SearchBar.tsx
- [x] T020 [P] [US1] Migrate BeatmapCard.tsx: remove all `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)` inline styles, replace with `text-foreground`, `text-muted-foreground`, `text-muted-foreground/60` in src/components/beatmap/BeatmapCard.tsx
- [x] T021 [P] [US1] Migrate SearchResultList.tsx: remove `glass-card` class from SkeletonCard, replace `var(--text-muted)` with `text-muted-foreground` in src/components/beatmap/SearchResultList.tsx
- [x] T022 [US1] Migrate SearchPage.tsx: remove `var(--text-primary)` inline style, replace with `text-foreground`, add page-enter animation class in src/pages/SearchPage.tsx

**Checkpoint**: 搜索功能视觉完整，所有搜索相关组件零自定义 CSS 引用

---

## Phase 5: User Story 2 — 查看谱面详情 (Priority: P2)

**Goal**: 迁移谱面详情弹窗和难度列表组件的所有自定义 CSS 引用

**Independent Test**: 点击任意搜索结果卡片，验证详情弹窗、难度列表、下载进度条均使用 Tailwind 类渲染

### Implementation for User Story 2

- [x] T023 [P] [US2] Migrate BeatmapDetail.tsx: remove all `var(--accent)`, `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`, `var(--glass-border)` inline styles, replace with Tailwind classes per data-model.md E4 in src/components/beatmap/BeatmapDetail.tsx
- [x] T024 [P] [US2] Migrate DifficultyList.tsx: remove `glass-card` class and `var(--text-primary)`, `var(--text-muted)` inline styles, replace with Card component and Tailwind classes in src/components/beatmap/DifficultyList.tsx
- [x] T025 [P] [US2] Migrate DownloadProgress.tsx: remove `var(--accent)`, `var(--text-secondary)`, `var(--text-muted)` inline styles, replace with `text-[var(--osu-pink)]`, `text-muted-foreground`, `text-muted-foreground/60` in src/components/beatmap/DownloadProgress.tsx

**Checkpoint**: 详情弹窗和难度列表视觉完整，零自定义 CSS 引用

---

## Phase 6: User Story 3 — 批量下载谱面 (Priority: P3)

**Goal**: 迁移批量下载页面相关组件的所有自定义 CSS 引用

**Independent Test**: 打开批量下载页面，验证筛选表单和进度面板使用 Tailwind 类渲染

### Implementation for User Story 3

- [x] T026 [P] [US3] Migrate BatchFilterForm.tsx: remove `var(--text-primary)`, `var(--text-muted)` inline styles, replace with `text-foreground`, `text-muted-foreground/60` in src/components/batch/BatchFilterForm.tsx
- [x] T027 [P] [US3] Migrate BatchProgressPanel.tsx: remove `glass-card` class and all `var(--*)` inline styles, replace with Card component and Tailwind classes per data-model.md E4 in src/components/batch/BatchProgressPanel.tsx
- [x] T028 [US3] Migrate BatchDownloadPage.tsx: remove `glass-card` class and `var(--text-primary)`, `var(--text-muted)` inline styles, replace with Tailwind classes, add page-enter animation in src/pages/BatchDownloadPage.tsx

**Checkpoint**: 批量下载功能视觉完整，零自定义 CSS 引用

---

## Phase 7: User Story 4 — 应用设置 (Priority: P4)

**Goal**: 迁移设置页面的所有自定义 CSS 引用

**Independent Test**: 打开设置页面，验证所有表单控件和标签使用 Tailwind 类渲染

### Implementation for User Story 4

- [x] T029 [US4] Migrate SettingsPage.tsx: remove `var(--accent)`, `var(--text-primary)`, `var(--text-muted)` inline styles, replace with `text-[var(--osu-pink)]`, `text-foreground`, `text-muted-foreground/60`, add page-enter animation in src/pages/SettingsPage.tsx

**Checkpoint**: 设置页面视觉完整，零自定义 CSS 引用

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: 清理残留、验证构建、确认视觉一致性

- [x] T030 Run grep validation: confirm zero `glass-panel|glass-card|glass-sidebar|glass-input|glass-button` references in src/**/*.tsx and src/**/*.css
- [x] T031 Run grep validation: confirm zero `var(--text-primary)|var(--text-secondary)|var(--text-muted)` references in src/**/*.tsx
- [x] T032 Run grep validation: confirm zero `app-layout|app-sidebar|app-content|app-background` references in src/**/*.tsx and src/**/*.css
- [x] T033 Run type check: `npx tsc --noEmit` must pass with zero errors
- [x] T034 Run production build: `pnpm vite build` must succeed with zero errors
- [ ] T035 Run quickstart.md Phase E4 visual validation checklist via `pnpm tauri dev`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US5 (Phase 3)**: Depends on Phase 2 — layout skeleton migration
- **US1 (Phase 4)**: Depends on Phase 2 — can run in PARALLEL with Phase 3, 5, 6, 7
- **US2 (Phase 5)**: Depends on Phase 2 — can run in PARALLEL with Phase 3, 4, 6, 7
- **US3 (Phase 6)**: Depends on Phase 2 — can run in PARALLEL with Phase 3, 4, 5, 7
- **US4 (Phase 7)**: Depends on Phase 2 — can run in PARALLEL with Phase 3, 4, 5, 6
- **Polish (Phase 8)**: Depends on ALL previous phases being complete

### User Story Dependencies

- **US5 — 磨砂玻璃视觉体验 (P1)**: After Phase 2 — Independent (layout only)
- **US1 — 搜索谱面 (P1)**: After Phase 2 — Independent (search components only)
- **US2 — 查看谱面详情 (P2)**: After Phase 2 — Independent (detail components only)
- **US3 — 批量下载谱面 (P3)**: After Phase 2 — Independent (batch components only)
- **US4 — 应用设置 (P4)**: After Phase 2 — Independent (settings page only)

### Within Each User Story

- All tasks within a story marked [P] can run in parallel (different files)
- Non-[P] tasks depend on prior tasks completing

### Parallel Opportunities

**After Phase 2 completes, ALL user stories can run in parallel:**

```
Phase 2 ✅
  ├── Phase 3 (US5): T015, T016, T017, T018 — all [P]
  ├── Phase 4 (US1): T019, T020, T021 [P] → T022
  ├── Phase 5 (US2): T023, T024, T025 — all [P]
  ├── Phase 6 (US3): T026, T027 [P] → T028
  └── Phase 7 (US4): T029
```

---

## Parallel Example: Phase 2 (Foundational)

```bash
# After T004 (CLI install) completes, all customizations can run in parallel:
Task T005: "Customize button.tsx" — src/components/ui/button.tsx
Task T006: "Customize input.tsx" — src/components/ui/input.tsx
Task T007: "Customize select.tsx" — src/components/ui/select.tsx
Task T008: "Customize dialog.tsx" — src/components/ui/dialog.tsx
Task T009: "Customize progress.tsx" — src/components/ui/progress.tsx
Task T010: "Customize card.tsx" — src/components/ui/card.tsx
Task T011: "Customize badge.tsx" — src/components/ui/badge.tsx
Task T012: "Customize skeleton.tsx" — src/components/ui/skeleton.tsx
```

## Parallel Example: User Stories (after Phase 2)

```bash
# All user story phases can run simultaneously since they touch different files:
Phase 3 (US5): App.tsx, Sidebar.tsx, PageContainer.tsx, ErrorBoundary.tsx
Phase 4 (US1): SearchBar.tsx, BeatmapCard.tsx, SearchResultList.tsx, SearchPage.tsx
Phase 5 (US2): BeatmapDetail.tsx, DifficultyList.tsx, DownloadProgress.tsx
Phase 6 (US3): BatchFilterForm.tsx, BatchProgressPanel.tsx, BatchDownloadPage.tsx
Phase 7 (US4): SettingsPage.tsx
```

---

## Implementation Strategy

### MVP First (US5 + US1)

1. Complete Phase 1: Setup (依赖安装 + CSS 重写)
2. Complete Phase 2: Foundational (Shadcn CLI 安装 + 组件自定义)
3. Complete Phase 3: US5 — 布局骨架迁移
4. Complete Phase 4: US1 — 搜索功能迁移
5. **STOP and VALIDATE**: 搜索页面应完全使用 Tailwind，视觉效果正确

### Incremental Delivery

1. Setup + Foundational → 组件库就绪
2. US5 (布局) → 应用骨架视觉正确
3. US1 (搜索) → 核心功能页面完整 → **MVP 可交付**
4. US2 (详情) → 详情弹窗完整
5. US3 (批量下载) → 批量下载页面完整
6. US4 (设置) → 设置页面完整
7. Polish → 全面验证通过

---

## Notes

- [P] tasks = different files, no dependencies — safe for parallel execution
- [Story] label maps task to specific user story for traceability
- 此次迁移不涉及功能逻辑变更，仅替换样式实现方式
- 后端 (src-tauri/) 零修改
- Commit after each phase or logical group
- Stop at any checkpoint to validate visual consistency
