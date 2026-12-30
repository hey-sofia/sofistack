---
name: ui-check
description: "Test a screen, page or mockup for usability and accessibility: can people finish the task, read it, reach it by keyboard, and recover from mistakes. Use for UX reviews, accessibility checks, contrast, and before a new interface ships."
---

# UI check

Report problems. Do not fix them unless the user asked for that too. To find out whether something moved, use [visual check](../build/references/playbooks/visual-check.md) instead.

You are not a user. These checks find known kinds of problem. They do not show that people understand or like it.

## 1. Set the scope

Name the screens, the sizes, and one to three tasks that a person comes to do. Use the running app if there is one. A mockup can only answer the checks marked **M**. List the rest as not checked.

If the project has its own accessibility or browser tests, run them first. Automatic tools miss a lot, so a clean result is a start. Use what is installed, and ask before you add a tool.

## 2. Walk the tasks (M)

Go through each task one step at a time as someone who has never seen it. At each step ask:

- Would they know what to do next?
- Would they notice the control, and expect it to do this?
- After they act, can they tell that it worked?

Then try it badly: wrong input, the back button, a double press, a slow or lost connection, nothing to show, far too much to show.

## 3. Look for the usual problems (M)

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

## 4. Measure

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

E-ink and game screens need their own judgment. See [eink-display](../eink-display/SKILL.md) for panels. In a game, check the menus and text in full, and for play check that it can be paused, read, and controlled in the ways it promises.

## 5. Suggest a test with people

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
