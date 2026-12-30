---
name: eink-display
description: "Work on e-ink screens: refresh modes, ghosting, sleep screens, waiting time, and layouts or art for black-and-white panels. Use for any display change on an e-reader or another e-ink device."
---

# E-ink display

The project's own display rules and the pinned library source come first. Panels differ, so do not carry a result from one to another. What follows was learned on the Xteink X3.

## Refresh and ghosting

- A fast refresh leaves traces. A full, flashing one clears them. Each change trades speed for cleanness.
- Look for one in between. Some panels have a firmer refresh that drives every pixel without a flash. On the X3, a fast refresh for the press and then a firmer one cleared the traces of button shapes.
- Count the refreshes for each press. If the user presses quickly, draw each new screen once, and clean up after the presses stop. Tune that pause on the device: too short feels busy, too long leaves things hanging around.
- **Be wary of one short refresh after waking.** On the X3 it was tried and undone. The sleep screen showed through on Home and on book pages, even after short sleeps. Black areas were the cause, not the time asleep.
- Dark areas are the worst case. Test with the darkest screen going to the lightest page.
- Ghosting can only be judged by eye, on the device. No test, log or screenshot shows it. Ask the user, and say where to look: margins, between lines, and light covers.
- Keep the regular full refresh while reading, unless the user asks to change it.

## The picture is not proof of life

The panel keeps its last picture without power. Running, asleep, crashed and switched off can all look the same. Make sleep and pauses visible on the screen. When someone reports a freeze, use the steps in [device-test](../device-test/SKILL.md).

## Speed

- Time the whole wait before you blame the panel. In one e-reader, going to sleep from a book took 5.7 seconds. The screen was white for 3.4 of those, and 2.3 of the 3.4 went on reading the cover from the SD card three times.
- Do slow work while the panel is busy or while something useful is on screen, not while it is blank.
- Do not trust a comment about how long a refresh takes. Measure it.
- A press during a refresh may have to wait for it to end. Measure that wait for the longest refresh too, such as the one after waking.
- Look for passes that prepare for a quick update when a full repaint comes next.
- A blank screen feels broken. Show something at once, even something small, when a button is held or a wait begins.

## Memory and power

- There may be room for only one screen buffer. Check who owns it before you borrow it, and put back what you changed.
- The panel keeps its picture without power. Do not redraw what has not changed.
- Check that the chip can sleep during a refresh, and that nothing cuts the panel's power half way through.

## Layout and art

- Draw for the panel's exact size, in pure black and white, unless the project supports grays on that panel. The X3 is 792 by 528.
- Suit line weight and type to how sharp the panel is. Work out its pixels per inch. A sharp panel can carry lines of 1 to 3 pixels and small type, and heavy lines look clumsy on it. A coarse one needs more weight.
- Thin lines can look fainter on the panel than on a computer. Have the user check them there, at normal reading distance.
- Avoid large black areas on screens that stay up for hours. Outlines leave fewer traces than filled shapes.
- No animation, unless each frame earns its flash.
- For characters and scenes, follow [sprite-art](../sprite-art/SKILL.md).

Use [device-test](../device-test/SKILL.md) for the check on the real screen.

**Reply:** what will look different, measured times before and after, and exactly what to look for on the device.
