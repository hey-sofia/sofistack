# sofistack

sofistack is a set of skills for Claude Code, covering coding, design and embedded work. It is based on [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, and most of the coding skills started there. It is not an official pstack release.

The skills work in any project. They read its own rules, styles and tools first, and follow those.

pstack is shared under the MIT licence, which is kept in [THIRD_PARTY_LICENSES.md](plugins/sofistack/THIRD_PARTY_LICENSES.md). [PROVENANCE.md](PROVENANCE.md) lists where every skill file came from and how much it changed.

## How it differs from pstack

This compares sofistack with pstack 0.15.48, the version it was adapted from.

### What sofistack adds

- **Design**: `mockup` draws screens in OpenPencil, or in Figma when asked. `design-directions` has several agents design the same thing from different starting points. `ui-check` tests usability and accessibility. `design-tokens` sets up shared colors and sizes, and keeps design and code in line. `design-to-code` builds a design by hand to fit the project. `sprite-art` matches new drawings to the ones a project already has.
- **Embedded**: `embedded-change` covers memory, flash and power. `device-test` covers flashing and testing on a real device, and system changes on embedded Linux. `eink-display` covers refreshes and ghosting.
- **Live controls**: `live-controls` covers MIDI keyboards, decks, gamepads and lights, from recording what they send to showing it on the screen.
- **Sharing a project**: `shared-repo` helps sessions work in one repo without overwriting or interrupting each other.
- **Sharing a computer**: `heavy-jobs` lets sessions leave each other notes about builds, tests and training, so that they don't slow each other down.
- **Voice**: `voice` helps buttons, messages and pages sound like the people behind the project. pstack's writing skills cover documents, not the words on a screen.

### What works differently

- **Made for Claude Code**: pstack is written for Cursor, with a guide that translates it for Claude Code. sofistack has no translation step.
- **Asks first**: pstack lets most outside actions go ahead without asking. sofistack asks before it publishes, flashes a device, deletes or installs anything. Pull requests and merges depend on the work, as described below.
- **Loads by itself**: Claude can pick up 22 of the 37 skills when they fit. Most of pstack's have to be typed.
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

**Claude uses these when they fit:** `architect`, `how`, `why`, `tdd`, `blast-radius`, `benchmark-checklist`, `technical-writing`, `typescript-best-practices`, `recall`, `voice`, `mockup`, `design-to-code`, `design-tokens`, `ui-check`, `hands-off-prs`, `sprite-art`, `embedded-change`, `device-test`, `eink-display`, `live-controls`, `heavy-jobs`, `shared-repo`.

**These run only when you type them:** `build`, `figure-it-out`, `design-directions`, `arena`, `swarm`, `interrogate`, `no-comments`, `unslop`, `teach`, `reframe`, `ketchup`, `reflect`, `correct`, `create-verification-skill`, `maintain-verification-skill`.

Type them with the prefix, such as `/sofistack:build`. That one is the main workflow, and the best place to start.

## Pull requests and merges

**sofistack can open and merge pull requests without asking.** It opens one when the work was agreed and checked: any mockup approved, tests passing, and the change tried for real. It merges when checks that build or test the code pass on the latest commit. If merging publishes your site, that publishes it.

It asks before merging if the repo has no such checks, if something could not be tested, if the change edits the checks or adds a dependency, or if the repo belongs to someone else.

To always be asked, say so in the project's `CLAUDE.md`, or in `~/.claude/rules` for every project. The full list is in [hands-off-prs](plugins/sofistack/skills/hands-off-prs/SKILL.md).

## Make it yours

These files are optional, and stay on your computer:

- `~/.claude/sofistack/voice.md`: a few lines you wrote, and what you like and dislike. `voice` follows it in your own projects.
- `~/.claude/sofistack/art-style.md`: how your drawings look. `sprite-art` follows it.
- `~/.claude/sofistack/ui-style.md`: how you like interfaces to look and behave. `mockup` and `ui-check` follow it in your own projects.
- `~/.claude/sofistack/last-review.md`: the date of your last review across sessions. `reflect` keeps it.

## If you run several sessions at once

`heavy-jobs` keeps notes in `~/.claude/sofistack/running/`. To make every session check them, even when it doesn't open the skill, save this as `~/.claude/rules/heavy-jobs.md`:

> Before a build, a full test run, training or any other job that will keep the computer busy for more than a minute, check `~/.claude/sofistack/running/` for notes from other sessions. Follow sofistack's `heavy-jobs` skill if there is a note, or if your own job is long.

If they often work in the same project, `shared-repo` has a rule like this too.

It is still advice. A session can miss it, and nothing here blocks a command.

## Install

```sh
claude plugin marketplace add hey-sofia/sofistack
claude plugin install sofistack@sofistack
```

Claude then runs a saved copy. Leave auto-update off for this marketplace, so that the copy changes only when you update it in `/plugin`.

## Change a skill

1. Edit it here, on a branch.
2. Run `node scripts/check.mjs`, and `node --test scripts/check.test.mjs` if you changed the check itself. If you added a file, give it a row in `PROVENANCE.md`.
3. Try it without installing: `claude --plugin-dir plugins/sofistack`.
4. Raise `version` in `plugins/sofistack/.claude-plugin/plugin.json`. The installed copy ignores changes until you do.
5. Read the diff, merge it, then update the plugin in `/plugin`.
6. Restart any Claude Code sessions that are open. Until then they keep using the old skills, even for days.

Which model does which job is set in one place: `plugins/sofistack/skills/build/references/subagents.md`.

## What keeps it safe

- The plugin holds only Markdown. The check refuses scripts, hooks, MCP servers, commands that run when a skill loads, pre-approved tools, installers, unknown links, hidden characters and symbolic links. It also refuses email addresses, home folder paths and the maintainer's own project names, so that the skills stay general.
- The check runs before each push, on exactly what is being pushed. After a fresh clone, turn it on with `git config core.hooksPath .githooks`.
- The skills are advice, not a lock. Claude may not open one when it should, and nothing here can stop a command from running. Before Claude changes how a device starts, make sure you have a way back in that doesn't need its network or SSH.
- The check finds known tricks. It cannot tell whether a sentence is good advice, so read every change.

## Contributing

Pull requests aren't accepted, because everything here becomes instructions to an agent on people's computers. If you spot a mistake, open an issue.

## Licence

[MIT](LICENSE). The parts from pstack are © Lauren Tan, under [the same licence](plugins/sofistack/THIRD_PARTY_LICENSES.md).
