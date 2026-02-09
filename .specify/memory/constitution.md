<!--
  Sync Impact Report
  ==================================================
  Version change: 0.0.0 → 1.0.0 (initial ratification)
  Modified principles: N/A (initial version)
  Added sections:
    - Core Principles (6 principles)
    - Technology Stack & Constraints
    - Development Workflow
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md        ✅ compatible (no changes needed)
    - .specify/templates/spec-template.md         ✅ compatible (no changes needed)
    - .specify/templates/tasks-template.md        ✅ compatible (no changes needed)
    - .specify/templates/checklist-template.md    ✅ compatible (no changes needed)
    - .specify/templates/agent-file-template.md   ✅ compatible (no changes needed)
  Follow-up TODOs: None
  ==================================================
-->

# owo-toolkit Constitution

## Core Principles

### I. Frontend-Backend Separation (NON-NEGOTIABLE)

- All UI rendering, state management, and user interaction logic MUST
  reside in the React frontend (`src/`).
- All network I/O, file system access, and download operations MUST be
  handled by the Tauri Rust backend (`src-tauri/`).
- The frontend MUST communicate with the backend exclusively through
  Tauri `invoke` commands and event listeners.
- Direct `fetch` calls to external APIs from the frontend are FORBIDDEN;
  all HTTP requests to Sayobot API MUST be proxied through Tauri commands
  to avoid CORS issues and enable download progress tracking.

**Rationale**: Tauri's security model prohibits arbitrary network access
from the webview. Centralizing I/O in Rust ensures security, performance,
and reliable download management.

### II. Glassmorphism Design Language

- Every visible panel, card, modal, and sidebar MUST use a consistent
  semi-transparent frosted-glass aesthetic (backdrop-filter: blur,
  translucent backgrounds, subtle borders).
- Shadcn UI components MUST be customized via Tailwind CSS to conform to
  the glassmorphism theme; default opaque styles are NOT acceptable.
- Color palette MUST be cohesive: use a single accent color family
  (e.g., purple/pink gradient inspired by osu!) with neutral glass layers.
- All interactive elements MUST provide visual feedback (hover glow,
  press scale, transition animations) consistent with the glass theme.
- Dark mode MUST be the default and primary supported mode.

**Rationale**: The project's core identity is a beautiful, modern,
glassmorphism osu! tool. Visual consistency is a product requirement,
not optional polish.

### III. Three-Page Layout Architecture

- The application MUST consist of exactly three top-level views:
  **Search (搜索)**, **Batch Download (批量下载)**, and
  **Settings (设置)**.
- Navigation MUST be a fixed left sidebar with icon + label buttons for
  each view; the active view MUST be visually highlighted.
- Page transitions MUST be smooth (fade or slide); abrupt DOM swaps
  are NOT acceptable.
- Each page MUST be a lazy-loaded React component to minimize initial
  bundle size.

**Rationale**: A focused three-page structure prevents feature creep and
ensures the tool remains simple and purpose-driven.

### IV. API Contract Fidelity

- All interactions with the Sayobot API (`api.sayobot.cn`) MUST strictly
  follow the documented request/response schemas (beatmaplist, v2/beatmapinfo).
- Parameter encoding MUST use the documented key names (either key1 or key2
  form, chosen consistently throughout the codebase).
- Response parsing MUST handle all documented fields; unknown fields MUST
  be ignored (forward compatibility).
- API error states (non-zero `status`, network failures, timeouts) MUST
  be caught and surfaced to the user with clear, localized messages.
- Pagination MUST use the `endid` / `offset` mechanism exactly as
  documented; client-side must never assume total count accuracy.

**Rationale**: The Sayobot API is the sole data source. Incorrect
parameter encoding or response handling will silently return wrong results.

### V. Download Reliability

- Every download operation MUST be managed by the Tauri backend with
  progress reporting via Tauri events.
- Downloads MUST support: progress percentage, speed display, pause/resume
  (where feasible), and cancellation.
- Batch download MUST process items sequentially or with a configurable
  concurrency limit (default: 3) to avoid overwhelming the API server.
- Failed downloads MUST be retried up to 3 times with exponential backoff
  before being marked as failed.
- The download destination folder MUST be user-configurable via Settings.

**Rationale**: Downloading hundreds of beatmaps is the primary use case.
Unreliable downloads with no progress feedback render the tool unusable.

### VI. Simplicity & YAGNI

- Features not described in the specification MUST NOT be implemented
  without explicit approval.
- Prefer flat file structures over deeply nested directories.
- State management MUST use React hooks (useState, useContext, useReducer)
  or Zustand; heavier solutions (Redux, MobX) are FORBIDDEN unless
  complexity demonstrably requires them.
- Component files SHOULD contain fewer than 200 lines; extract sub-components
  when this limit is exceeded.

**Rationale**: A focused toolkit must stay lean. Over-engineering delays
delivery and increases maintenance burden.

## Technology Stack & Constraints

- **Runtime**: Tauri v2 (Rust backend + WebView frontend)
- **Frontend**: React 18+ with TypeScript (strict mode)
- **UI Library**: Shadcn UI + Tailwind CSS v4+
- **Language**: TypeScript for frontend; Rust for backend
- **Build Tool**: Vite
- **Package Manager**: pnpm (preferred) or npm
- **API**: Sayobot API (`api.sayobot.cn`) — GET and POST endpoints
- **Minimum OS Support**: Windows 10+
- **Node.js**: v18+ LTS
- **Rust**: stable toolchain (latest)
- All dependencies MUST be explicitly declared in `package.json` (frontend)
  and `Cargo.toml` (backend); implicit global installs are FORBIDDEN.
- TypeScript `strict: true` MUST be enabled; `any` type usage MUST be
  justified with an inline comment.

## Development Workflow

- **Branching**: Feature branches named `<issue#>-<short-description>`
  off `main`.
- **Commits**: Conventional Commits format (`feat:`, `fix:`, `docs:`,
  `chore:`, `style:`, `refactor:`).
- **Code Style**: Prettier + ESLint (frontend), `cargo fmt` + `cargo clippy`
  (backend). All formatters MUST pass before commit.
- **PR Requirements**: Description with screenshots/recordings for any
  UI changes; all linters green; build succeeds on clean install.
- **Spec-Driven**: New features MUST have a specification in
  `.specify/` before implementation begins. Specs follow the templates
  in `.specify/templates/`.

## Governance

- This constitution supersedes all ad-hoc decisions. Conflicts between
  implementation and constitution MUST be resolved in favor of the
  constitution or by amending it first.
- Amendments require:
  1. A written proposal describing the change and rationale.
  2. Version bump following semantic versioning (MAJOR for principle
     removal/redefinition, MINOR for additions, PATCH for clarifications).
  3. Update of the `Last Amended` date.
  4. Propagation check across all `.specify/templates/` files.
- Compliance reviews SHOULD occur at the start of each new feature
  specification to verify alignment with current principles.

**Version**: 1.0.0 | **Ratified**: 2026-02-09 | **Last Amended**: 2026-02-09
