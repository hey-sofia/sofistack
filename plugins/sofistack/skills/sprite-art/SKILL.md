---
name: sprite-art
description: "Draw or edit sprites, characters, icons and animation frames so that they match a project's existing drawings. Use for game art, mascots, sleep-screen art, and sets of poses or frames."
---

# Sprite art

## Find the style

Use the project's own art rules first. Then `~/.claude/sofistack/art-style.md`, if the user keeps one and it covers this project. Otherwise work it out from the drawings that exist, and say what you found:

- **Line:** color, weight, how even it is, and whether it looks drawn by hand or built from shapes
- **Fill:** flat, shaded or left plain. A plain white body often means that the game tints it
- **Detail:** how much there is at the size it is really seen
- **What it leaves out:** gradients, texture, outlines, realism

New work follows all of it. Do not mix in a generic icon set. When a drawing looks busy, remove detail.

If the style allows more than one line weight, use it to show what matters: the subject bold, and the ground, veins, shading and background lines faint. Use the same rule across a set.

## How to work

1. Look at the current drawings first, and at how the project loads and tints them. A project's own art rules win.
2. Reuse the original artist's lines wherever you can, such as a face or a hand. Draw new parts to match.
3. Never edit an original. Work on a copy, beside it, on a page or in a folder marked as drafts. In Figma, save a version first.
4. For a set of poses, keep the proportions, line weight and ground line the same, so that swapping frames does not make the character jump.
5. Think about where it will sit. If the game draws it inside a circle, pose it for the circle. If the game spins it, a pose that rests on the ground will look wrong.
6. Do not stretch a drawing to fit a space, because it warps the shape and the line. Redraw it or move it.
7. Natural things are not perfect. Give rings, leaves and stones a slight bend, and let neighboring lines follow each other. Exact circles and even spacing look like a machine drew them.
8. Look at it at its real size, on several tints and in light and dark, next to the originals. If people can zoom in, check that curves stay smooth there too.
9. Show the user before anything goes into a game.

Use OpenPencil unless the art already lives in Figma. See [mockup](../mockup/SKILL.md) for how to work in each.

## Export

- SVG with real strokes and no hidden guide layers, editor leftovers, embedded images or fonts.
- Keep the same view box and anchor point across a set.
- If the game tints the art, leave the plain body and the line color as they are.
- For an e-ink screen, export at the exact pixel size in pure black and white, and see [eink-display](../eink-display/SKILL.md).

**Reply:** what you drew, which lines are original and which are new, and what to judge.
