---
name: device-test
description: "Change a real device without losing it, and find out whether it works. Use before flashing firmware, and before changing services, systemd units, mounts, boot files, network or updates on an embedded Linux device such as a reMarkable or Raspberry Pi, including over SSH. Also before writing settings to a USB or MIDI device, to test on hardware, or when a device freezes or stops responding."
---

# Device test

## Flash only when asked

It is the user's own device. Finishing a change is not a request to flash it, restart it or change its system files. A request covers the commit you named and no later one. Ask again if the code changes, if there is uncommitted work, or if more than one board is connected.

If the project has its own flashing skill or script, use that, and do not call the upload tools yourself. Then show the exact command, the port and the commit, and wait for a yes.

- Check which device is on the port. One ESP32 looks much like another.
- Ask what is on the device that would be missed, such as settings, saved progress or a card, and suggest a backup.
- Let a build or an upload finish. If an upload fails, stop and ask the user to look at the device before you try again.
- "Uploaded" is not "working". Wait until the device restarts and reports the right build.
- If the device can fall back to an older build, let the new one finish its first start before you open the port. A restart at that moment can look like a failed update.
- A sleeping device may vanish from USB. Ask the user to wake it before you suspect the cable. A yes to flash that build still stands.
- Keep the last good build, so that you can put it back.
- If two sessions share one device, agree which one uses the port and which one gives the user steps. The user should only ever have one list. When you hand the device over, say what you installed and where, whether it is awake, and which buttons now do something real, such as ticking off a task in an account.

## Settings on USB and MIDI devices

Keyboards, decks, lights and audio gear often store the user's own setups. Writing to them is a change to the device, even when nothing is flashed.

- Read and save everything on it first, and check that the copy can be read back.
- Write to temporary memory where there is some. Name the slots that hold the user's setups, and make the code unable to write to them.
- Try one harmless change first, such as one label. Ask the user what changed on the device, including things you did not mean to touch.
- Check what each write resets, such as knob positions or an octave.
- Formats that the maker has not published are guesses until the real device answers. Read a reply before you trust a layout.

For how the controls should behave, see [live-controls](../live-controls/SKILL.md).

## System changes on embedded Linux

A small config file can lock the user out as surely as a bad flash. This covers services, mounts, boot files, network, SSH and system updates on a device that runs Linux. Copying a document or an app's own settings does not need it.

**Before you change anything:**

1. **Find the way back in.** Ask: if this stops the network, SSH and the screen, how does the user get back in? It must not rely on anything the change could break. Wi-Fi and SSH over Wi-Fi are one way in, not two. A USB network connection that needs the same system to start is not separate either. A serial console, a recovery mode or a card that can be read in a computer may be.
2. **Test that way** before the change, as far as is safe. If there is none, or it is untested, say so plainly: "If this goes wrong, you may not be able to get back into the device." Get a yes to that risk, apart from the yes to the change.
3. **Do not count on a factory reset** until you know what it restores. Many clear the user's data and leave the system partition, with your change still on it.
4. **Copy the files you will touch off the device**, with the steps to put them back. Read the copy now, not after something breaks.
5. **Read what is there.** For systemd, read the whole unit with its drop-ins (`systemctl cat`), the units that it names, and every `fstab` line for a mount involved. Options such as `x-systemd.after=` in `fstab` add ordering too.
6. **Look for loops.** Write out what waits for what, including the lines you will add. If A waits for B and B already waits for A, systemd drops one of them to break the loop, and it may not drop the same one each time. That could be a mount that the network or SSH needs. Run `systemd-analyze verify` if it is there, but it can miss mounts made from `fstab`, so a clean result is not proof.

**Then try it where it can fail safely:**

- Use a spare device or a virtual copy first. If there is neither, say so before you ask to go ahead.
- Where possible, make it temporary, such as a drop-in in `/run/systemd/system`, so that a restart removes it. This shows whether the service works. It cannot show whether the device starts properly, because it is gone by then.
- Make one change at a time.

**One good restart proves very little.** A start-up fault can pass the first time and fail the next. Do several restarts and a full power-off. Cut the power only on a spare or virtual copy. After each one, check that the network, SSH and the screen came back, and search that start's log for `ordering cycle`, such as with `journalctl -b`. If you find one, undo the change while you can still get in, even if everything seems to work.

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
