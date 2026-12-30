---
name: device-test
description: "Get firmware onto a real device and find out whether it works: permission to flash, serial logs, timings, and a short list for the user to try by hand. Use when a firmware change needs testing on hardware such as an ESP32 board or an e-reader, or when a device freezes, restarts or stops responding."
---

# Device test

## Flash only when asked

It is the user's own device. Finishing a change is not a request to flash it. A request covers the commit you named and no later one. Ask again if the code changes, if there is uncommitted work, or if more than one board is connected.

If the project has its own flashing skill or script, use that, and do not call the upload tools yourself. Then show the exact command, the port and the commit, and wait for a yes.

- Check which device is on the port. One ESP32 looks much like another.
- Ask what is on the device that would be missed, such as settings, saved progress or a card, and suggest a backup.
- Let a build or an upload finish. If an upload fails, stop and ask the user to look at the device before you try again.
- "Uploaded" is not "working". Wait until the device restarts and reports the right build.
- If the device can fall back to an older build, let the new one finish its first start before you open the port. A restart at that moment can look like a failed update.
- A sleeping device may vanish from USB. Ask the user to wake it before you suspect the cable. A yes to flash that build still stands.
- Keep the last good build, so that you can put it back.
- If two sessions share one device, agree which one uses the port and which one gives the user steps. The user should only ever have one list.

## Record

- Opening the serial port can restart the device. Say so first.
- Save logs outside the repo. They can hold book titles, searches, network names or keys, so do not publish them.
- Only one program can use the port. Close the recorder when you finish.
- Measure before and after in the same way: same book, same screen, same steps. Read [benchmark-checklist](../benchmark-checklist/SKILL.md) before you quote a number.

## The list for the user

Write a short list, with the riskiest check first. For each one, give what to do, what should happen, and what a problem would look like. Keep it to what this change could affect:

- **On battery, unplugged.** Many devices do not sleep while a computer is connected, so a test on the cable can miss the point. An earlier pass no longer counts once code for power, sleep, storage or pins has changed, or a library that uses them was added. Do this check before the change is merged.
- Sleep and wake, several times, from each place it can happen
- Plug in and unplug while it is in use
- Leave it alone for five minutes or more, then press a button once
- Open something that needs the storage card after a long idle
- Quick repeated presses
- Whatever the change touched, in each orientation it supports

Say which checks can wait. Some things take a night or a few days to show, such as ghosting, battery life and slow leaks. Put those on their own line, and ask for the result later.

## When it "froze"

"Nothing responds" has at least four causes, and they can look the same. Find out which one it is before you explain it:

- **Off:** it lost power. The next start reports a power-on, and nothing kept only in RAM survives.
- **Asleep:** only the wake button works, as designed.
- **Crashed or stuck:** look for a watchdog or panic as the reset reason, or a saved crash report.
- **Running, but ignoring input:** a mode, a flag or a wrong sensor reading drops the presses.

1. Ask what still works, what is on the screen, and whether it was on the cable. Ask the user not to restart it yet.
2. Copy any saved crash report before you flash. Check which build wrote it, because it may be an old one.
3. Compare with the last build that worked in the same conditions. Read every change that touches power, pins, sleep or storage, and what the libraries behind it do.
4. If it only fails unplugged, a serial log cannot see it. Build a version that keeps notes where they survive a restart: the reset reason, whether the loop runs, each sleep and its length, and raw button readings. If the notes are kept in RAM, finding them gone is a clue that power was lost.
5. Give one short test with one thing changed, and say what each result would mean.

After the fix, repeat the exact test that failed.

## Afterwards

Write down what was tried, on which commit, and what the user saw, in their words. "Looks good" covers what was tried and nothing else. Do not say that the hardware was checked when only the build was.
