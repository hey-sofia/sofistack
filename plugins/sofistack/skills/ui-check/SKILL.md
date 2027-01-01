---
name: ui-check
description: "Rules and tests for controls that people can use. Open it before you add, move or change a button, menu, toolbar, gesture, shortcut or navigation, in an app, a game or on a device, and again when it is built. Also for UX reviews, accessibility and contrast: can people finish the task, read it, reach it by keyboard, and recover from mistakes."
---

# UI check

Before you build a control, read section 3 and plan for it. Afterwards, run the check.

Report problems. Do not fix them unless the user asked for that too, or the change being checked is your own. To find out whether something moved, use [visual check](../build/references/playbooks/visual-check.md) instead.

You are not a user. These checks find known kinds of problem. They do not show that people understand or like it.

## 1. Set the scope

Name the screens, the sizes, and one to three tasks that a person comes to do. Use the sizes of the screens that this user really has, from the smallest to the biggest, and ask if you do not know them. If they keep a `~/.claude/sofistack/ui-style.md` and the project is their own, check against that too. Use the running app if there is one. A mockup can only answer the checks marked **M**. List the rest as not checked.

If the project has its own accessibility or browser tests, run them first. Automatic tools miss a lot, so a clean result is a start. Use what is installed, and ask before you add a tool.

## 2. Walk the tasks (M)

Go through each task one step at a time as someone who has never seen it. At each step ask:

- Would they know what to do next?
- Would they notice the control, and expect it to do this?
- After they act, can they tell that it worked?

Then try it badly: wrong input, the back button, a double press, a slow or lost connection, nothing to show, far too much to show.

## 3. Try every control that changed

- **One press does one thing.** If one screen closes on the press and the next one acts on the release, a single press counts twice. Pick one of the two and use it everywhere.
- **A hold does not set off the tap first.** If a button has both, wait for the release before the tap acts. Show at once that the press was noticed.
- **Back goes up one level,** to the screen the person came from, with the item they opened still selected. Check each way out: back, cancel, finished and failed.
- **Both ends hold.** Drag, type and scroll past each end of every range. The value stops there, and nothing breaks.
- **Nothing else moves.** Using a control should not shift, resize or animate the parts it does not change.
- **One way to do each thing.** Two buttons or modes that end in the same place should usually be one. An option that comes and goes should have a reason that people can see.

Open every panel and section at once, at each size. Note what has to be scrolled to or is hidden. On a big screen, look for controls that are tucked away with empty space beside them.

Count the controls on the smallest screen at each stage of the task, not only at the start. If the number jumps, split the stages or put the extras behind one button.

## 4. Look for the usual problems (M)

- It does not show what is happening, or how far along it is.
- It ignores input without saying so. If something is unavailable, paused, asleep or missing, show that and say why, and what would change it.
- It acts by itself without warning. If the system is about to take a turn or move on, show that it is coming and let people stop it.
- A number or label could belong to more than one thing, such as "1 of 3" beside two things that can be counted.
- It uses the system's words and not the reader's.
- There is no way out, no undo, or a dangerous action sits beside a common one.
- The same thing looks or behaves differently in two places, or unlike what people know from elsewhere.
- People must remember something from an earlier screen.
- An error does not say what went wrong and how to fix it.
- Everything asks for attention, so nothing stands out.

## 5. Measure

These come from WCAG 2.2, levels A and AA. Measure them. Do not judge them by eye.

| Check | Pass |
| --- | --- |
| Text contrast (**M**) | 4.5:1, or 3:1 for large text: 24px, or about 18.7px in bold |
| Contrast of controls, icons and focus outlines that carry meaning (**M**) | 3:1 |
| Color (**M**) | never the only sign of a state, link or error |
| Size of targets (**M**) | 24 by 24 CSS pixels, or enough space around them. Aim for 44 on touch screens |
| Narrow screens | at 320 CSS pixels wide, nothing is lost and the page does not scroll sideways |
| Bigger text | at 200%, nothing is cut off or overlaps |
| Keyboard | everything can be reached and used, in a sensible order, with no traps |
| Focus | always visible, and not hidden behind a sticky header |
| Names | every control, field and meaningful image has a name that a screen reader can read. A visible label is part of that name |
| Structure | headings in order, landmarks, real lists and buttons, page language and title set |
| Forms | labels that stay visible, errors in text and tied to their field |
| Messages | status changes are announced without moving focus |
| Motion | anything that moves by itself for more than five seconds can be paused, and nothing flashes more than three times a second |

Also check that the project respects reduced motion. Check contrast in light and dark, for hover and disabled states, and where text sits on a picture. Use the colors that are really drawn, after opacity.

WCAG has more than this. Passing the table does not make something "WCAG compliant", so do not say that it does.

E-ink and game screens need their own judgment, but section 3 applies to both. See [eink-display](../eink-display/SKILL.md) for panels, and [live-controls](../live-controls/SKILL.md) for knobs, pads, gamepads and lights. In a game, check the menus and text in full, and for play check that it can be paused, read, and controlled in the ways it promises.

## 6. Suggest a test with people

When the open question is whether people will get it, say so, and write a test the user can run in ten minutes with three to five people:

- **First look:** show it for five seconds, take it away, and ask what it was and what they could do there.
- **One task:** give the goal without using words from the screen. Then stay quiet and watch. Note where they stop, go back or guess.

Do not invent answers from pretend users.

## Report

Put each problem under one heading:

- **Blocks people:** someone cannot finish the task.
- **Slows people down:** they can, with trouble.
- **Polish**

For each one, give where it is, who it affects, the evidence (a measurement, the steps, or a picture), and the smallest fix. If one cause shows up in ten places, report it once. Separate what you measured from what is your opinion.

**Reply:** whether the tasks can be done, the problems in order, what passed in one line, and what was not checked.
