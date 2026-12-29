---
name: embedded-change
description: "Plan, write or review firmware for small devices such as the ESP32: RAM, flash, power, timing, tasks and failure handling. Use for SofiPoint Reader, FreeInk, pocket-world firmware, and other C or C++ that runs on a board."
---

# Embedded change

## Start with the project

Read the project's own guide first. It wins over this skill.

- **SofiPoint Reader** (`~/Code/crosspoint-reader`): follow `AGENTS.md`, which points to the rules and skills in `.agents`. Allocation goes through `heap-discipline`. Finished firmware changes go through `firmware-handoff`. It also says who may commit, push, and open a pull request.
- **pocket-world:** the rules of the world are plain C++ with nothing specific to the board, and the simulator runs the same code. Keep it that way, and test there first.
- **Anything else:** find the exact board, chip, RAM, flash and SDK version before you assume any of them.

## Before you write

Answer these in a few lines:

1. **What does it need?** Tie the change to something Sofia asked for. Check whether the firmware or SDK already does it.
2. **RAM.** The worst case in bytes, what else is in memory at that moment, and the largest single block. Free memory in total does not prove that a block will fit.
3. **Flash.** What it adds to every build, including builds that do not use it. Templates and per-item fields multiply.
4. **Time.** What it blocks, and for how long. Screens and SD cards usually cost far more than the CPU does.
5. **Power.** Does it keep the chip awake, wake it more often, or leave something switched on?
6. **Failure.** What happens when memory runs out, the card is missing, the write is cut off, the network drops, or the battery dies half way.

## While you write

- Prefer fixed or reused storage. Allocate once, not in a loop or on every frame. Check every allocation that can fail.
- Name the owner of each buffer, task and handle, and the place where it is released.
- Keep interrupts short. Protect what tasks share, or better, do not share it.
- Use the hardware layer that the project already has. Do not reach around it.
- Keep logic that does not need the board separate from code that does, so that it can be tested on a computer.
- Save by writing a new file and then renaming it. Do not write to storage more often than you need to.
- In a fork, keep changes small and in few upstream files. Before you touch a library, check whether the change belongs in the library's fork.

## Check

Run the project's own build, tests and static checks. Compare flash and RAM use with the build before the change. A passing build and passing tests say nothing about sleep, display, buttons, battery or USB. For those, use [device-test](../device-test/SKILL.md). For screen changes, read [eink-display](../eink-display/SKILL.md).

**Reply:** what changed, the cost in RAM, flash and time (measured or estimated), what happens when it fails, and what only the device can show.
