---
name: build
description: "The main workflow for code: pick a playbook, make the smallest change that works, prove it on the real thing, and stop where the user decides. Use for /sofistack:build."
disable-model-invocation: true
---

# Build

Start by restating the goal and the smallest change that meets it. Then pick a playbook and follow it.

## Whose rules win

1. What the user says in this conversation.
2. A rule in `~/.claude/rules` that names this project.
3. The project's own `CLAUDE.md`, `AGENTS.md` and skills.
4. The user's other rules in `~/.claude/rules`.
5. This plugin.

## Ask first

Get a yes in this conversation before you do any of these, unless one of the user's own rules in `~/.claude/rules` already gives it:

- release, deploy or publish anything, or push straight to the default branch
- merge, except where [hands-off-prs](../hands-off-prs/SKILL.md) allows it
- flash or restart a device, or change its system files
- delete data, or force-push
- install software, or add a dependency, skill, plugin or MCP server
- send a message or post a comment as the user
- spend money, or start more than four subagents at once

A standing yes covers only the project and the actions it names. Any other yes covers what was asked and nothing later. "Merge it if the checks pass" covers that one merge. Everything else that can be undone goes ahead without asking.

## Playbooks

| Task | Playbook |
| --- | --- |
| Add behavior | [feature](references/playbooks/feature.md) |
| Something is broken | [bug fix](references/playbooks/bug-fix.md) |
| Change structure, keep behavior | [refactor](references/playbooks/refactor.md) |
| Too slow, too big, or uses too much power | [performance](references/playbooks/performance.md) |
| A question about the code, with no change | [investigation](references/playbooks/investigation.md) |
| A choice that is quicker to try than to argue about | [prototype](references/playbooks/prototype.md) |
| It must look the same, or look like the design | [visual check](references/playbooks/visual-check.md) |
| Carry on work from an earlier session | [session pickup](references/playbooks/session-pickup.md) |
| Ready to share | [pull request](references/playbooks/pull-request.md) |

Nothing fits, or the work is large: [figure-it-out](../figure-it-out/SKILL.md).

## When to reach for another skill

- The change crosses a module boundary: [architect](../architect/SKILL.md).
- It touches firmware: open [embedded-change](../embedded-change/SKILL.md) before you write any, including in a new project. Open [device-test](../device-test/SKILL.md) before the first flash.
- It changes how a device starts, such as a service, a mount or a boot file, even over SSH: open [device-test](../device-test/SKILL.md) before you touch the device.
- It starts from a design: [design-to-code](../design-to-code/SKILL.md).
- It adds or changes a button, a menu, navigation or any other interface that people use, on a screen or a device: [ui-check](../ui-check/SKILL.md).
- It adds or changes shared colors, sizes or type: [design-tokens](../design-tokens/SKILL.md).
- A small diff could break something far away: [blast-radius](../blast-radius/SKILL.md).
- You are about to report a speed, size or battery number: [benchmark-checklist](../benchmark-checklist/SKILL.md).
- You are writing words that people will see, such as a button, an error, a caption or a page: [voice](../voice/SKILL.md).
- The work is finished and ready for a pull request: [hands-off-prs](../hands-off-prs/SKILL.md).
- You are writing docs, a commit message or a pull request: [technical-writing](../technical-writing/SKILL.md).

Offer [design-directions](../design-directions/SKILL.md), [arena](../arena/SKILL.md), [swarm](../swarm/SKILL.md) or [interrogate](../interrogate/SKILL.md) when the decision is worth the extra usage. The user can also ask for them.

## Principles

[The principles](references/principles.md) say how to judge a choice. Read the entry before you apply one. The four that matter most often:

- Make the smallest change that solves the problem.
- Fix the cause, not the place where it showed up.
- Check the real thing. "It compiles" is not a check.
- Remove what is dead before you add.

## A shared computer

Other sessions may be building or testing on the same machine.

- If tests time out or fail in new places, check the load first with `uptime`. If the machine is busy, run the failures again alone before you look for a bug. Until they pass, say that they have not.
- Never run two builds or checkers in the same folder at once, because they overwrite each other's files. Run them in turn, or in separate worktrees.
- Do not stop another session's work. Ask the user, or ask that session.

## Subagents

Do the work yourself unless pieces are independent or the reading would flood this conversation. Before you start one, read [subagents](references/subagents.md).

## The reply

Write it the way you would say it to a colleague: plain words, no pep, no stock phrases. Lead with what changed for the user. Say what you checked, how, and what you did not check. Label a number as measured or estimated. Never hand over a check that you could run yourself. End with the one thing that needs an answer, if there is one.
