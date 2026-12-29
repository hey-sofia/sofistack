# sofistack

Sofia's own skills for Claude Code: coding, design and embedded work. The repo is private, and every file has been read before it went in.

## Skills

**Claude uses these when they fit:** `architect`, `how`, `why`, `tdd`, `blast-radius`, `benchmark-checklist`, `technical-writing`, `typescript-best-practices`, `recall`, `voice`, `mockup`, `design-to-code`, `sprite-art`, `embedded-change`, `device-test`, `eink-display`.

**These run only when you type them:** `build`, `figure-it-out`, `arena`, `swarm`, `interrogate`, `no-comments`, `unslop`, `teach`, `reframe`, `ketchup`, `reflect`, `correct`, `create-verification-skill`, `maintain-verification-skill`.

Type them with the prefix, such as `/sofistack:build`. That one is the main workflow, and the best place to start.

## Install

```sh
claude plugin marketplace add hey-sofia/sofistack
claude plugin install sofistack@sofistack
```

Claude then runs a saved copy. Leave auto-update off for this marketplace, so that the copy changes only when you update it in `/plugin`.

## Change a skill

1. Edit it here, on a branch.
2. Run `node scripts/check.mjs`, and `node --test scripts/check.test.mjs` if you changed the check itself. If you added a file, give it a row in `PROVENANCE.md`.
3. Try it without installing: `claude --plugin-dir ~/Code/sofistack/plugins/sofistack`.
4. Raise `version` in `plugins/sofistack/.claude-plugin/plugin.json`. The installed copy ignores changes until you do.
5. Read the diff, merge it, then update the plugin in `/plugin`.

Which model does which job is set in one place: `plugins/sofistack/skills/build/references/subagents.md`.

## What keeps it safe

- The plugin holds only Markdown. The check refuses scripts, hooks, MCP servers, commands that run when a skill loads, pre-approved tools, installers, unknown links, hidden characters and symbolic links.
- The check runs before each push, on exactly what is being pushed. After a fresh clone, turn it on with `git config core.hooksPath .githooks`.
- The check finds known tricks. It cannot tell whether a sentence is good advice, so read every change.
