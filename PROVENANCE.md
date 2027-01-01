# Where each skill came from

Borrowed files come from pstack 0.15.48 by Lauren Tan, commit `b7b93c36be9bcc36a74db438e0fd385d660bc559` of https://github.com/cursor/plugins/tree/main/pstack, under the MIT licence in `plugins/sofistack/THIRD_PARTY_LICENSES.md`. Claude read each one in full on 2026-12-29 before adapting it.

Nothing is fetched from there again. To borrow something new, read all of it, copy in only what is needed, add a row here, and commit it as a change that can be reviewed.

The safety check fails if a skill file has no row.

| File | Source | Change |
| --- | --- | --- |
| `architect/SKILL.md` | `skills/architect/SKILL.md` | rewritten |
| `arena/SKILL.md` | `skills/arena/SKILL.md` | rewritten |
| `benchmark-checklist/SKILL.md` | `skills/benchmark-checklist/SKILL.md` | light edits |
| `blast-radius/SKILL.md` | `skills/blast-radius/SKILL.md` | light edits |
| `build/SKILL.md` | `skills/poteto-mode/SKILL.md` | rewritten; asks before anything that cannot be undone |
| `build/references/playbooks/bug-fix.md` | `skills/poteto-mode/playbooks/bug-fix.md` | rewritten |
| `build/references/playbooks/feature.md` | `skills/poteto-mode/playbooks/feature.md` | rewritten |
| `build/references/playbooks/investigation.md` | `skills/poteto-mode/playbooks/investigation.md` | rewritten |
| `build/references/playbooks/performance.md` | `skills/poteto-mode/playbooks/perf-issue.md` | rewritten |
| `build/references/playbooks/prototype.md` | `skills/poteto-mode/playbooks/prototype.md` | rewritten |
| `build/references/playbooks/pull-request.md` | `skills/poteto-mode/playbooks/opening-a-pr.md` | rewritten |
| `build/references/playbooks/refactor.md` | `skills/poteto-mode/playbooks/refactoring.md` | rewritten |
| `build/references/playbooks/session-pickup.md` | `skills/poteto-mode/playbooks/session-pickup.md` | rewritten |
| `build/references/playbooks/visual-check.md` | `skills/poteto-mode/playbooks/visual-parity.md` | rewritten |
| `build/references/principles.md` | all 24 `skills/principle-*/SKILL.md` | merged; "Never block on the human" rewritten |
| `build/references/subagents.md` | `skills/poteto-mode/worker.md`, `agents/poteto-agent.md`, `docs/harness/claude-code.md` | rewritten; one table of models |
| `correct/SKILL.md` | `skills/correct/SKILL.md` | light edits |
| `create-verification-skill/SKILL.md` | `skills/create-verification-skill/SKILL.md` | light edits |
| `create-verification-skill/references/feature-map-example/README.md` | `skills/create-verification-skill/references/feature-map-example/README.md` | unchanged |
| `create-verification-skill/references/feature-map-example/create-note.md` | `skills/create-verification-skill/references/feature-map-example/create-note.md` | unchanged |
| `create-verification-skill/references/feature-map-example/search.md` | `skills/create-verification-skill/references/feature-map-example/search.md` | unchanged |
| `design-directions/SKILL.md` | new | written for this repo |
| `design-to-code/SKILL.md` | new | written for this repo |
| `design-tokens/SKILL.md` | new | written for this repo |
| `device-test/SKILL.md` | new | written for this repo |
| `eink-display/SKILL.md` | new | written for this repo |
| `embedded-change/SKILL.md` | new | written for this repo |
| `figure-it-out/SKILL.md` | `skills/figure-it-out/SKILL.md` | rewritten |
| `hands-off-prs/SKILL.md` | new | written for this repo |
| `heavy-jobs/SKILL.md` | new | written for this repo |
| `how/SKILL.md` | `skills/how/SKILL.md` | rewritten |
| `interrogate/SKILL.md` | `skills/interrogate/SKILL.md` | rewritten |
| `ketchup/SKILL.md` | `skills/ketchup/SKILL.md` | light edits |
| `live-controls/SKILL.md` | new | written for this repo |
| `maintain-verification-skill/SKILL.md` | `skills/maintain-verification-skill/SKILL.md` | light edits |
| `mockup/SKILL.md` | new | written for this repo |
| `no-comments/SKILL.md` | `skills/no-comments/SKILL.md`, `agents/comment-sicko.md` | rewritten as one skill |
| `recall/SKILL.md` | `skills/recall/SKILL.md` | rewritten |
| `reflect/SKILL.md` | `skills/reflect/SKILL.md` | rewritten |
| `reframe/SKILL.md` | `skills/reframe/SKILL.md` | unchanged |
| `shared-repo/SKILL.md` | new | written for this repo |
| `sprite-art/SKILL.md` | new | written for this repo |
| `swarm/SKILL.md` | `skills/swarm/SKILL.md` | rewritten |
| `tdd/SKILL.md` | `skills/tdd/SKILL.md` | unchanged, except that Claude may load it by itself |
| `teach/SKILL.md` | `skills/teach/SKILL.md` | rewritten |
| `technical-writing/SKILL.md` | `skills/technical-writing/SKILL.md` | light edits |
| `typescript-best-practices/SKILL.md` | `skills/typescript-best-practices/SKILL.md` | light edits |
| `typescript-best-practices/references/patterns.md` | `skills/typescript-best-practices/references/patterns.md` | light edits |
| `ui-check/SKILL.md` | new | written for this repo |
| `unslop/SKILL.md` | `skills/unslop/SKILL.md` | unchanged |
| `voice/SKILL.md` | new | written for this repo |
| `why/SKILL.md` | `skills/why/SKILL.md` | unchanged, except that Claude may load it by itself |
