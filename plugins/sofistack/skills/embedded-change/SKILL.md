---
name: embedded-change
description: "Plan, write or review changes to small devices: firmware for boards such as the ESP32 (RAM, flash, power, timing, tasks and failure handling), and system changes on embedded Linux such as a reMarkable or a Raspberry Pi (services, systemd units, mounts, boot files, updates). Use for C or C++ that runs on a board, and for any change to how a device starts, including a config file edited over SSH."
---

# Embedded change

## Start with the project

Read the project's own guide first. It wins over this skill.

- **Its own rules:** follow its `AGENTS.md`, `CLAUDE.md` and skills for memory, reviews and handover.
- **A project with a simulator:** keep the rules in plain C++ with nothing specific to the board, so that the simulator runs the same code. Test there first.
- **Every project:** find the exact board, chip, RAM, flash and SDK version before you assume any of them.

## If the device runs Linux

For a change to services, mounts, boot files, network or updates, follow "System changes on embedded Linux" in [device-test](../device-test/SKILL.md) before you write to the device. The work there is finding a way back in and checking the start-up order. The rest of this skill is mostly about firmware, but questions 5 and 6 below still apply.

## Before you write

Answer these in a few lines:

1. **What does it need?** Tie the change to something the user asked for. Check whether the firmware or SDK already does it.
2. **RAM.** The worst case in bytes, what else is in memory at that moment, and the largest single block. Free memory in total does not prove that a block will fit. Count the stack too: big local variables, and several large objects alive in one function, can overflow a task that has only a few kilobytes.
3. **Flash.** What it adds to every build, including builds that do not use it. Templates and per-item fields multiply.
4. **Time.** What it blocks, and for how long. Screens and SD cards usually cost far more than the CPU does.
5. **Power.** Does it keep the chip awake, wake it more often, or leave something switched on? If the chip sleeps, even for milliseconds, list the pins that must keep their level through it, as below.
6. **Failure.** What happens when memory runs out, the card is missing, the write is cut off, the network drops, or the battery dies half way.

## Pins that keep the device on

On some boards one pin connects the battery, and it may also power a card or a sensor. If it drops during sleep, the device switches off. On a cable, nothing seems wrong.

- Find every pin that must hold its level in sleep, what it powers, and what happens if it drops. Check the schematic, the board profile and other firmware for the same board. A comment that names one job for a pin may have missed the other.
- Search the libraries for code that sets or releases those pins. Starting a card or a display can undo a hold that you set at startup.
- Set the level and the hold just before each sleep, not once at startup.

## If it uses the network

A secure connection can need tens of kilobytes at once, on top of what Wi-Fi takes. An estimate made on a computer can be badly wrong.

- Before you build the feature, make the smallest version that connects to the real service on the device. Log the lowest free memory and the largest free block during the connection.
- If it does not fit, look for a big buffer that can be given up for those seconds, such as a spare screen, and taken back afterwards. Never turn off the certificate check to save memory.
- Run it several times in a row, and on each network it will use. One good run does not show the lowest point, or a leak.
- Measure how long the radio stays on, because that is the battery cost.
- Let the user type keys and passwords into the device themselves. Keep them out of the code, the logs and the commits.
- If it changes a real account, follow "If it changes a real account" in the [feature](../build/references/playbooks/feature.md) playbook.

## While you write

- Prefer fixed or reused storage. Allocate once, not in a loop or on every frame. Check every allocation that can fail.
- Name the owner of each buffer, task and handle, and the place where it is released.
- Keep interrupts short. Protect what tasks share, or better, do not share it.
- Use the hardware layer that the project already has. Do not reach around it.
- Keep logic that does not need the board separate from code that does, so that it can be tested on a computer.
- Save by writing a new file and then renaming it. Do not write to storage more often than you need to.
- In a fork, keep changes small and in few upstream files. Before you touch a library, check whether the change belongs in the library's fork.

## Check

Run the project's own build, tests and static checks. Compare flash and RAM use with the build before the change. Tests on a computer cannot show a stack overflow, because a computer has far more stack. After a change to drawing, parsing or anything else with large locals, log the least stack left on the device, in the heaviest case. A passing build and passing tests say nothing about sleep, display, buttons, battery or USB. For those, use [device-test](../device-test/SKILL.md). For screen changes, read [eink-display](../eink-display/SKILL.md).

**Reply:** what changed, the cost in RAM, flash and time (measured or estimated), what happens when it fails, and what only the device can show.
