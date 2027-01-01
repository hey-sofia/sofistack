---
name: architect
description: "Work out the shape of a change before writing it: types, signatures, module boundaries, and who owns each piece of state. Use before code that crosses a module boundary, adds a subsystem, or keeps needing workarounds."
---

# Architect

Before writing code, trace every system the change touches. Then sketch two different shapes for it: types, signatures and module boundaries.

Pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know the least. If workarounds keep repeating, redesign instead of patching.

- On a device, count the cost of each shape in RAM, flash and wake-ups. See [embedded-change](../embedded-change/SKILL.md).
- In a fork, prefer the shape that touches fewer upstream files.
- If the choice is hard to undo, get a [second opinion](../build/references/subagents.md#second-opinion) before you settle on a shape.
- If the two shapes are still close, offer to run an [arena](../arena/SKILL.md).

Show the sketch you chose, the one you rejected and why, and the first step to build. If the user asked for a plan, stop there.
