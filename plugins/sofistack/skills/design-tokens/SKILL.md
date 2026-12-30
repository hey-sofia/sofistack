---
name: design-tokens
description: "Set up, use and look after design tokens: the named colors, sizes, type, shadows and motion a project shares between design and code. Use to audit styles, add or rename a token, plan a theme or dark mode, or bring code and a design file back in line."
---

# Design tokens

A token is a name for a design decision, so that it is made once and can be changed in one place. The aim is fewer decisions, not more names.

## Find what is there

Read the code before you suggest anything. Look at the theme or config file, the global styles, the components and the design file's variables. List:

- the tokens that exist, with how often each is used, and any that nothing uses
- values typed straight into components: colors, sizes, shadows, timings
- values that are nearly the same, and the same value under two names
- pairs that only work together, such as a light and a dark version repeated on every element
- values that are not valid, such as a color with a digit missing

Count with a search, not from memory. Look in config, stylesheets, markup, scripts and drawings.

Not every odd value is a problem. One-off artwork, a tint chosen by a game at run time, and a single nudge to line something up can stay as they are.

## Set them up

- **One source.** Code is the source unless the project says otherwise. The design file copies it. Say so where both can see it.
- **Use the project's way.** Tailwind 3 keeps them in its config, Tailwind 4 in CSS under `@theme`, and plain sites in CSS custom properties. A game or firmware can use constants. Do not add a build tool or change version for this.
- **Name by job when the job repeats.** `periwinkle-medium` says what a color is. `text-muted` says when to use it, and can change in dark mode. Keep the plain palette, and add job names for text, page, card, border, accent, focus and error only where they are used.
- **Stop at two layers**, palette and job. A small project may need only the first. Add names for single components only when several themes need them.
- **Few steps.** Take spacing and type sizes from what is used most, and round the strays to those. Changing a stray changes how the page looks, so show it.
- **States as a set.** A selected, hover or disabled state is a fill, a text color, an outline and a shadow together. Change them together, and look at the state in every place it appears.
- **Both themes at once.** Every job color has its light and dark value from the start. Check the pairs with the contrast checks in [ui-check](../ui-check/SKILL.md). Then look at both themes side by side, in case a color left in one now looks borrowed from the other.

## Move code over

1. Get a yes on the names, and on any value that will look different.
2. Add the tokens. Nothing should change on screen yet.
3. Replace values in small groups, one kind at a time. For a pure rename, [visual check](../build/references/playbooks/visual-check.md) should show no difference at all.
4. Delete the old names. Two ways to say one thing is how the drift starts again.

## Keep design and code in line

- In OpenPencil or Figma, use variables with the same names as in the code, and a mode for each theme. Compare names and values in both directions. Report what differs. Do not guess which side is right.
- When a mockup needs a value that does not exist, use the nearest token. If that is wrong for the design, propose a new token with its job and both theme values.
- Change a value at its source, then in the copy, in the same piece of work.
- Before you change or remove a token, find everything that uses it, and say what will look different.
- If stray values keep coming back, suggest a check that fails when a new one is added. Use the project's own lint or tests. Keep a short list of allowed exceptions, each with its reason.

**Reply:** what exists, what drifted (with counts), what you changed or suggest, what will look different, and what needs a decision.
