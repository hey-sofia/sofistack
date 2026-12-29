---
name: eink-display
description: "Work on e-ink screens: refresh modes, ghosting, sleep screens, waiting time, and layouts or art for black-and-white panels. Use for any display change in SofiPoint Reader or FreeInk, or another e-ink project."
---

# E-ink display

The project's own display rules and the pinned library source come first. Panels differ, so do not carry a result from one to another. What follows was learned on the Xteink X3.

## Refresh and ghosting

- A fast refresh leaves traces. A full, flashing one clears them. Each change trades speed for cleanness.
- **Do not go back to one short refresh after waking.** SofiPoint tried it and undid it. The sleep screen showed through on Home and on book pages, even after short sleeps. Black areas were the cause, not the time asleep.
- Dark areas are the worst case. Test with the darkest screen going to the lightest page.
- Ghosting can only be judged by eye, on the device. No test, log or screenshot shows it. Ask Sofia, and say where to look: margins, between lines, and light covers.
- Keep the regular full refresh while reading, unless Sofia asks to change it.

## Speed

- Time the whole wait before you blame the panel. In SofiPoint, going to sleep from a book took 5.7 seconds. The screen was white for 3.4 of those, and 2.3 of the 3.4 went on reading the cover from the SD card three times.
- Do slow work while the panel is busy or while something useful is on screen, not while it is blank.
- Do not trust a comment about how long a refresh takes. Measure it.
- Look for passes that prepare for a quick update when a full repaint comes next.
- A blank screen feels broken. Show something at once, even something small, when a button is held or a wait begins.

## Memory and power

- There may be room for only one screen buffer. Check who owns it before you borrow it, and put back what you changed.
- The panel keeps its picture without power. Do not redraw what has not changed.
- Check that the chip can sleep during a refresh, and that nothing cuts the panel's power half way through.

## Layout and art

- Draw for the panel's exact size, in pure black and white, unless the project supports grays on that panel. The X3 is 792 by 528.
- Use thicker lines and larger type than on a phone. Avoid large black areas on screens that stay up for hours.
- No animation, unless each frame earns its flash.
- For characters and scenes, follow [sprite-art](../sprite-art/SKILL.md).

Use [device-test](../device-test/SKILL.md) for the check on the real screen.

**Reply:** what will look different, measured times before and after, and exactly what to look for on the device.
