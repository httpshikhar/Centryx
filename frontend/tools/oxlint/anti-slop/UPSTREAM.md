# Anti-slop plugin provenance

- Source: `dmmulroy/anti-slop`, bundled copy in the `install-anti-slop` skill pinned by `skills-lock.json`.
- Source commit: `63dbb09f73438e550a6991dc6d778f979ffbf183` (exact upstream revision is not recorded in the bundle; this is the pinned skill revision the bundle shipped with).
- Installed path: `frontend/tools/oxlint/anti-slop/`.
- Installer: `.agents/skills/install-anti-slop/scripts/install.mjs`, run from `frontend/`.
- Dependencies: `oxlint@1.99.0`, `@oxlint/plugins@1.99.0` (exact, devDependencies).
- Deviations: none. The generic plugin is registered; the opt-in Effect plugin is not because the project does not depend on `effect`. Configuration lives in `frontend/.oxlintrc.json`.
