---
name: device-test
description: "Get firmware onto a real device and find out whether it works: permission to flash, serial logs, timings, and a short list for Sofia to try by hand. Use when a firmware change needs testing on hardware such as the Xteink X3 or an ESP32 board."
---

# Device test

## Flash only when asked

It is Sofia's own device. Finishing a change is not a request to flash it. A request covers the commit you named and no later one. Ask again if the code changes, if there is uncommitted work, or if more than one board is connected.

In SofiPoint Reader, use the project's `flash-x3` skill and its script. Do not call the upload tools yourself. Elsewhere, find the project's own way first. Then show the exact command, the port and the commit, and wait for a yes.

- Check which device is on the port. One ESP32 looks much like another.
- Ask what is on the device that would be missed, such as settings, saved progress or a card, and suggest a backup.
- Let a build or an upload finish. If an upload fails, stop and ask Sofia to look at the device before you try again.
- "Uploaded" is not "working". Wait until the device restarts and reports the right build.

## Record

- Opening the serial port can restart the device. Say so first.
- Save logs outside the repo. They can hold book titles, searches, network names or keys, so do not publish them.
- Only one program can use the port. Close the recorder when you finish.
- Measure before and after in the same way: same book, same screen, same steps. Read [benchmark-checklist](../benchmark-checklist/SKILL.md) before you quote a number.

## The list for Sofia

Write a short list, with the riskiest check first. For each one, give what to do, what should happen, and what a problem would look like. Keep it to what this change could affect:

- **On battery, unplugged.** On the X3, light sleep is off and auto-sleep waits while a computer is connected, so a test on the cable misses the point.
- Sleep and wake, several times, from each place it can happen
- Plug in and unplug while it is in use
- Leave it alone for five minutes or more, then press a button once
- Open something that needs the storage card after a long idle
- Quick repeated presses
- Whatever the change touched, in each orientation it supports

Say which checks can wait. Some things take a night or a few days to show, such as ghosting, battery life and slow leaks. Put those on their own line, and ask for the result later.

## Afterwards

Write down what was tried, on which commit, and what Sofia saw, in Sofia's words. "Looks good" covers what was tried and nothing else. Do not say that the hardware was checked when only the build was.
