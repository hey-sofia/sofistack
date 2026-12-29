# sofistack

sofistack is a personal set of skills for Claude Code, covering coding, design and embedded work. It is based on [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, and most of the coding skills started there. It is not an official pstack release.

pstack is shared under the MIT licence, which is kept in [THIRD_PARTY_LICENSES.md](plugins/sofistack/THIRD_PARTY_LICENSES.md). [PROVENANCE.md](PROVENANCE.md) lists where every skill file came from and how much it changed.

## How it differs from pstack

This compares sofistack with pstack 0.15.48, the version it was adapted from.

### What sofistack adds

- **Design**: `mockup` draws screens in OpenPencil, or in Figma when asked. `design-to-code` builds them by hand to fit the project. `sprite-art` keeps new drawings in the lil fella and doggo style.
- **Embedded**: `embedded-change` covers memory, flash and power. `device-test` covers flashing and testing on a real device. `eink-display` covers refreshes and ghosting, from work on SofiPoint Reader.
- **Voice**: `voice` sets how buttons, messages and pages should sound. pstack's writing skills cover documents, not the words on a screen.

### What works differently

- **Made for Claude Code**: pstack is written for Cursor, with a guide that translates it for Claude Code. sofistack has no translation step.
- **Asks first**: pstack lets most outside actions go ahead without asking. sofistack asks before it merges, publishes, flashes a device, deletes or installs anything.
- **Loads by itself**: Claude can pick up 16 of the 30 skills when they fit. Most of pstack's have to be typed.
- **One main workflow**: `build` replaces `poteto-mode`, with nine shorter playbooks. The 24 principle skills are now one file.
- **Model choices in the repo**: one table sets which model does which job, instead of a setup command and a rules file.
- **Updates by hand**: nothing is fetched from pstack, so its fixes and new skills don't arrive here unless someone reads them and copies them in.

### What was left out

- **Cursor and Grok features**: `make-bot-ui`, `setup-pstack`, `poteto-help` and the Bugbot guide.
- **Long unattended runs**: the autopilot, autonomous run and shipping playbooks, and `show-me-your-work`.
- **Formal verification**: `statechart` and the two formal verification skills.
- **Scripts**: `watch-pr` and the worktree audit. sofistack's skills are Markdown only.
- **Smaller extras**: `automate-me`, `ketchup-video`, `sharpen`, `bro`, `in-your-own-words` and the more specialised playbooks.

If you want any of those, or something that is kept up to date for you, use pstack.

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
