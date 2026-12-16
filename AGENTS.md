# Endless Prototyping Playground

A prototyping sandbox for the Endless team, built in Nuxt and Vue. [ADR 0003](docs/adr/0003-rewrite-in-vue-as-an-independent-studio.md) records the independent studio's architecture.

Read [working context](src/platform/context/working-in-studio.md) at the start of each session. Use the [platform index](src/platform/README.md) for shared guidance. For product or architecture decisions read [Principles](src/platform/context/principles.md) and [Personas](src/platform/context/personas.md). For Studio interface copy read [UI copy](src/platform/context/ui-copy.md).

For configuration use [configure-studio](src/platform/skills/configure-studio/SKILL.md); registration uses [setup-contributor](src/platform/skills/setup-contributor/SKILL.md). For module or system availability use [manage-modules](src/platform/skills/manage-modules/SKILL.md). Context and skills use [maintain-context](src/platform/skills/maintain-context/SKILL.md); README or guidance audits use [maintain-documentation](src/platform/skills/maintain-documentation/SKILL.md). Explicit design-system audits use [check-design-system](src/platform/skills/check-design-system/SKILL.md).

Edit this file directly outside the `studio:modules` markers. `yarn studio sync` owns only that block and generated adapters. `yarn studio sync --check` verifies drift without writing. Module instructions remain canonical in `src/modules/`.

## Layout

- `app/`: the Nuxt 4 app (client-rendered). `nuxt.config.ts` and `app/app.config.ts` configure it; interface strings live in `i18n/locales/en.json`. The frame is Nuxt UI's dashboard (`app/layouts/default.vue`): the rail (`AppRail.vue`), then the page. A section page puts its navigation first with `AppSectionNav.vue`, which owns hiding (⌘;), resizing and remembering. Shared pieces: `AppNotFound`, `AppFileBoundary` (a crash in one file's page), `HomeBlock`, `useStudioToast`, `shortcutLabel` (⌘ on Apple computers, Ctrl elsewhere), `menuGroups` and `afterMenuCloses` for menus, `requestJson` for the dev server. Markdown readers share one pipeline (`app/markdown/`: Nuxt's MDC with the studio's plugins) and reader (`app/components/markdown/`), with `MermaidDiagram`, artifacts embedded in documents (`app/components/artifacts/`, resolved by `app/utils/artifactReference.ts`) and the accent palette for code and diagrams (`app/utils/contentPalette.ts`). Preferences this browser remembers use keys starting with `design-studio:`.
- `tooling/`: Node scripts in TypeScript, run directly by Node 22.18+ (type stripping): the `studio` command (`tooling/studio/`), the module registry and the Nuxt module that builds modules into the app (`tooling/modules/`), the system registry and each system's catalog for the Systems area (`tooling/systems/`), the manifest of prototypes and artifacts (`tooling/manifest/`), the preview documents views render in (`tooling/preview/`; `dev-documents.ts` serves them in development), prototypes' gallery pictures: their files, staleness and capture (`tooling/thumbnails/`), contributors, identity and roles (`tooling/contributors/`), permanent IDs of prototypes and artifacts: the audit, `identify` and the dev server's assignment (`tooling/identity/`), the dev-only file service behind source editing, the file tree and creating prototypes (`tooling/files/`), the dev-server registry (`tooling/dev-server/`), restarts: the dev server's restart trigger and light check, and the restart handoff every page resumes from its head script to wait, reload and finish after one (`tooling/restart/`), the catalog of Platform and module guidance behind Documentation → Context & Skills (`tooling/guidance/`, shown by `app/pages/documentation/`), build inspection, the static server behind `yarn preview`, the Node version check, deployment settings, and the parity harness (`tooling/parity/`).
- `src/modules/<id>/`: studio modules, all in one folder. `module.ts` declares the module (`tooling/modules/contract.ts` lists the fields): label, rail button (top, bottom or none), Vue pages under `/<id>` (a page may hold child pages, which keep it on screen while they change), a Home block, `localOnly` (left out of the deployed site), command palette entries (`palette`, each with hidden search `keywords`; `paletteSource` lists the manifest's prototypes or systems, and `paletteOrder` places the module's group), agent skills, a content folder, file types (such as views and canvases; a type's `embedIn` names where its preview shows, documents, canvases or both when left out, and it shows as a card elsewhere; `embedPending` names a small component, bundled with the studio, shown while the preview loads), reference repair adapters (`references`, retained while the module is disabled; an adapter's optional `copy` rewrites a duplicated prototype's permanent IDs its own way instead of as text), items for a prototype's menu (`prototypeActions`, a browser file returning `{ label, icon?, onSelect }` for a prototype, shown only to whoever may change it), a public `library` prototypes import as `@module/<id>`, named build data (its loader knows whether it runs for the dev server or the build), contributor preferences, handlers on the local dev server (`server`, answering at `_studio/modules/<id>/<name>`, never on the deployed site), a hidden folder kept in each prototype (`prototypeFolder`, such as comments; the platform carries it on renames, leaves it out of copies, counts it before deletion and lets anyone registered commit to it, even while the module is off), and a tool drawn over every artifact page while the studio runs locally (`artifactTool`, a .vue component given the prototype, the artifact, the page's artifact surface from `app/utils/artifactSurface.ts` and the end of the page's top bar for its controls, which a file type's page offers through `useArtifactSurfaceProvider`). React is used only by the canvas module's Excalidraw island (`src/modules/canvas/island/`), loaded when a canvas opens. `studio.config.json` turns each one on or off; the dev server reads both when it starts, so a switch takes a restart.
- `tests/unit`, `tests/integration`, `tests/e2e`: the Vitest projects. E2E scenarios drive Chromium through Playwright against the dev server and against the static build.
- `tests/parity/`: parity scenarios, run by `yarn parity` (its own Vitest config, `vitest.parity.config.ts`, outside `test:full`) against this studio and the React studio on `main`, each with the fixtures in `tests/fixtures/parity/`. They find elements by accessible role and name only, so one script drives both studios.
- Content stays apart from the app: `src/prototypes/`, `src/systems/` (each system is a yarn workspace package that declares its Vue app, its libraries and its Overview's texts in `system.ts`, with `context/` and `skills/` for agents; the Systems area shows them, see `src/modules/systems/README.md`), `contributors/` and `studio.config.json`.
- Views render in their system's preview document, a same-origin iframe built by a Vite pipeline of its own beside the Nuxt app, so it holds only the system's app and never the studio's styles or Nuxt runtime. Prototype and system code is never compiled by the studio's Nuxt build.

## Commands

Use yarn 4 through corepack and Node 22 (`mise.toml`). `yarn install` installs the Git hooks and prepares Nuxt.

- `yarn dev`: the studio in development. `yarn dev --host` also serves it at the computer's network address, to open it from a phone or tablet over plain http.
- `yarn new "Prototype Name" [--system <id> | --no-system]`: creates a prototype in your own space, with the default system unless you choose another or none, and prints its folder and address.
- `yarn studio`: lists the studio commands. Commands that change files print a preview and change nothing until rerun with `--yes`; `enable` and `disable` apply right away. Shared changes (modules, configuration) need an Admin; restart the dev server after them.
  - Inspect: `status`, `whoami` (the contributor your Git identity resolves to), `context src/prototypes/<key>/<id> --json` (owner, system, pending rebuild, `role`, `canEdit`), `list`.
  - Contributors: `join`, `profile`, `preferences` (see `src/modules/contributors/README.md`). `--as <key>` runs one command as your own profile after a Git email change.
  - Prototypes: `delete-prototype src/prototypes/<key>/<id> [--yes] [--json]` previews what would break or be lost, then deletes the folder for good (owner or Admin). Renaming, duplicating, archiving and restoring follow `src/modules/prototypes/skills/organize-prototype/SKILL.md`.
  - Versions: `versions src/prototypes/<key>/<id>/<view> [next|make] [--yes] [--json]` lists a versioned view's versions, statuses and directions; `next` previews the next version (a copy of the picked one, else the newest, carrying the Next direction) and `make`, given a plain view's file, previews making it versioned (`<view>/v01.vue` beside `versions.json`, keeping its ID); `--yes` applies either (owner or Admin). See `src/modules/prototypes/README.md`, "Versions".
  - Permanent IDs: `identify src/prototypes/<key>/<id> [--yes] [--json]` (after writing files directly; previews first, works in your own prototypes, never replaces an ID) and `identity-audit [--json]` (counts resources, reports missing, malformed and duplicate IDs; exits 1 on any).
  - Gallery pictures: `thumbnails [src/prototypes/<key>/<id>…] [--missing] [--stale] [--yes] [--json]` previews which of your prototypes would get a new picture of their first view and why, then takes them with `--yes` (headless Chromium; uses the running dev server's preview documents or starts its own). See `src/modules/prototypes/README.md`, "Thumbnails".
  - Modules: `enable`, `disable`, `remove`, `create-module`.
  - Systems (Admins; renaming also the system's maintainers): `create-system <key> [--label <name>]`, `rename-system <key> --label <name>`, `archive-system <key>`, `restore-system <key> [--restore-prototypes]`, `delete-system <key>`, and `remove <key>` for a system nothing uses. Each previews the change, the prototypes it touches and any folder another program holds, applies under one marker (`.studio-system-operation`) with `--yes` and rolls back on failure; see `src/modules/systems/README.md`, "System lifecycle".
  - Dev server: `dev status`, `dev restart`, `dev stop`. The running server records itself in `.studio/runtime/`, and a second one is refused unless `STUDIO_DEV_FORCE=1`. Restart or stop the studio's server only through these commands, never by port or process name.
  - Settings: `configure --name <name> --tagline <text> --system <key|id|none> --admins <key,key> --maintainers <system=key,key>` previews JSON changes and existing pinned prototypes; `--yes` applies. Repeated maintainer flags preserve other systems. `--recovery` restores Admin access using repository access. The local Settings page and CLI share `tooling/settings/service.ts`; JSON edits preserve unrelated lines and reject comments and duplicate keys. Configuration and system declaration edits automatically restart the local Nuxt child behind the Applying changes screen.
- `yarn lint`, `yarn format:check` (or `yarn format`), `yarn typecheck`.
- `yarn test` (unit and integration), `yarn test:e2e`, `yarn test:full` (everything). CI runs `yarn test` on every push and pull request. The browser tests run there only on demand, as `yarn test:e2e --shard=N/6` on six runners: from "Run workflow", or on a pull request labelled `run-browser-tests`. Otherwise run `yarn test:e2e` locally before pushing.
- `yarn parity [file filter]`: runs the parity scenarios against both studios and writes screenshot pairs side by side to `.scratch/parity/runs/<time>/index.html`. The React side is a copy of `main` in `~/.cache/studio-parity` (`STUDIO_PARITY_CACHE`), installed once per commit with the Node and pnpm its `mise.toml` names (mise must be on PATH), started with its own `pnpm dev` and stopped with its own `pnpm studio dev stop`. `STUDIO_PARITY_REF` picks another commit; `STUDIO_PARITY_SIDES=vue` runs one side.
- `yarn parity:coverage [--checklist <file>]`: lists the checklist rows named by tests, those with a recorded visual check (`tests/parity/visual-checks.json`) and those with neither, in `.scratch/parity/coverage.md`.
- `yarn build`: the static site in `.output/public`. It stops when any resource is missing its permanent ID or shares one, or a file type's check finds a broken file (a canvas holding an image), naming the file. `STUDIO_BASE_PATH` sets the sub-path it is served under and `STUDIO_PUBLIC_URL` its public address. `yarn preview` serves it the way a static host does, and `yarn build:inspect` reports its startup weight and checks every file reference.

Before creating content, run `yarn studio whoami`; before editing a prototype, run `yarn studio context` on it and respect `canEdit`.

Save verbose check output to a log, read the exit status, and report results concisely.

## Code conventions

Follow the Endless Studios frontend: `<script setup lang="ts">`, explicit imports of the studio's own components (component auto-import is off; Nuxt UI components are global), `[Context][Presentation].vue` names, state in the feature through composables and provide/inject, computed over watchers, routes over in-page switches, `UModal` through `useOverlay`, `UForm` for forms, Tailwind utilities instead of `<style>` blocks, theming through `app.config.ts`, and no hardcoded interface text. Comments explain why, not what.

Tests drive the studio the way a person or agent does and name the checklist rows they cover, such as `[CL-111]`.

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature>/`, which is gitignored and stays on this machine. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

<!-- studio:modules -->

When the person asks for a canvas (a page of views, documents, and notes arranged together), read [Canvases: use-canvas](src/modules/canvas/skills/use-canvas/SKILL.md).
When the person asks to read, answer or resolve comments on a prototype, read [Comments: address-comments](src/modules/comments/skills/address-comments/SKILL.md).
When the person asks to join the studio, change their profile, or assign or review Admin and system-maintainer roles, read [Contributors & Permissions: use-contributors](src/modules/contributors/skills/use-contributors/SKILL.md).
When the person asks for a standalone diagram inside a prototype, read [Diagrams: create-diagram](src/modules/diagrams/skills/create-diagram/SKILL.md).
When the person asks for a document inside a prototype, read [Documents: write-document](src/modules/document/skills/write-document/SKILL.md).
When the person asks to add or change the human Manual, read [Manual: write-manual](src/modules/documentation/skills/write-manual/SKILL.md).
When the person is new to the studio, asks for a tour, or wants help making a first prototype, read [Welcome: get-started](src/modules/onboarding/skills/get-started/SKILL.md).
When the person asks to create a prototype, or to create or edit its interactive views, read [Prototypes: build-prototype](src/modules/prototypes/skills/build-prototype/SKILL.md).
When the person asks to rename, move, duplicate, archive, restore or delete a prototype, read [Prototypes: organize-prototype](src/modules/prototypes/skills/organize-prototype/SKILL.md).
When the person asks for a new version of a view, to make a view versioned, or to write a direction for, pick, reject, compare or delete its versions, read [Prototypes: iterate-versions](src/modules/prototypes/skills/iterate-versions/SKILL.md).
When the person asks to document a system component, or add its page and examples, read [Systems: document-component](src/modules/systems/skills/document-component/SKILL.md).
When the person asks to set up a new design system by bringing a Vue app in or starting from Nuxt UI, or to adapt, replace or retire one, read [Systems: setup-design-system](src/modules/systems/skills/setup-design-system/SKILL.md).
<!-- /studio:modules -->
