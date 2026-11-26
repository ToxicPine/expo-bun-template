- Bun: use the pinned latest canary for local checks; EAS native builds use stable Bun from `eas.json` and do not run fmt/lint. Commands: `bun install`, `bunx`, `bun run`; built-in `bun check` and `bun lint`. No tsc, ESLint, or Oxlint. Never use `npx`, use `bunx` instead.
- Formatting: `bun fmt` to write; `bun fmt --check` to verify. Do not add standalone formatters. Retain formatters used internally by dependencies (e.g. Convex codegen's Prettier).
- Layout: Bun workspace (hoisted `node_modules`); the Expo app at `apps/mobile` is the only workspace package. Run `bun install`, `bun check`, `bun lint`, `bun fmt` from this root; run app scripts (`start`, `convex:dev`, `doctor`, `export:*`) in `apps/mobile`. Agent skills live in the repository root's `.agents/` and `.claude/`, linked into the app.
- Type safety: run `bun check` from the workspace root after TypeScript changes and before committing; it checks each project the root `tsconfig.json` references, with its own config; add a reference for each new package. Types are proven, never asserted: `bun lint` refuses `as` (but `as const`), `!` and `any`. Make a narrower value with what makes it (a brand's schema, a type guard, a closed list), and fix a library mismatch at the call, not with a cast. Convex dev/codegen skip typechecking; use `bun run convex:dev` or `bun run convex:codegen` to refresh generated types.
- `nix develop`; native tools: `nix develop .#native`. macOS requires local Xcode.
- Force Bun per verified CLI with `bunx --bun`; retain Node for native builds. `bun install` applies `patches/`: native Bun TS loading, project-local Sharp/Jimp fallback, symlink-aware skill syncing. No global `node` alias.
- Expo SDK 58; Router in `apps/mobile/src/app`; CNG. Prefer stable native Stack/NativeTabs/toolbars; loaders/SSR/middleware when useful. Handle window resizing and horizontal safe-area insets.
- Custom Swift/Kotlin: Expo Modules 2.0 beta annotation APIs; prefer inline modules for app-local code and generated TS interfaces where supported. Verify SDK APIs/autolinking.
- UI: `@expo/ui` native/universal > Tamagui > RN styles. Respect Host/RNHostView boundaries. Consider `useNativeState`/`useWorkletCallback` for responsive native controls.
- Before UI work, run `bun run read:list-expo-ui-primitives` (installed component/modifier names only). Know the available families; consistently choose suitable `@expo/ui` primitives first.
- Large lists: prefer SDK 58 recycling `List.ForEach`/`Lazy*Stack.ForEach` (iOS), `LazyColumn.Items`/`LazyRow.Items` (Android), with `data`/stable keys/renderers; reset recycled row state. FlashList supports native and web; FlatList for simpler needs.
- Tamagui: aligned versions, v6 config, tokens, system themes. Colours are theme values only (`color-8` for secondary text, the `red`/`yellow`/`green`/`accent` sub-themes for tones); no hex in components.
- Expo: `bunx @expo/agent-cli`; read `expo-overview` and applicable skills. Docs: `bun run read:search-expo-docs "NativeTabs"`. Restore: `bun run agents:setup`; sync skills/SDK docs after installs: `bun run agents:sync`.
- Prefer TanStack libraries when useful and platform-compatible. Docs: `bun run read:search-tanstack-docs "column definitions" --library table`; change query/library as needed.
- TanStack skills: `bun run read:list-tanstack-skills`; `bunx @tanstack/intent@latest load '<package>#<skill>'` before implementation.
- Verify Bun checks, Expo Doctor, React Compiler output, web/native exports, available runtimes. Report blocked checks.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`apps/mobile/convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`bunx convex ai-files install`.

<!-- convex-ai-end -->
