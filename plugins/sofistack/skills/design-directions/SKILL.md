---
name: design-directions
description: "Have several agents design the same thing, each from a different starting point, then compare the results side by side. Use for /sofistack:design-directions, when a screen or feature could go several ways."
disable-model-invocation: true
---

# Design directions

One designer asked for three options tends to draw one idea three times. Here each agent starts from a different question and does not see the others' work. It costs several times what one [mockup](../mockup/SKILL.md) does, so use it while the shape is still open, not to polish.

## 1. Write one brief

Read the project first, as [mockup](../mockup/SKILL.md) describes. Then write half a page that every agent gets:

- who it is for, what they came to do, and what they know when they arrive
- what must be on it, with the real words and pictures
- what is fixed: tokens, fonts, existing components, sizes, light and dark
- what is open
- how the result will be judged, in three to five points

If you cannot say what the person came to do, ask the user before you spend anything.

## 2. Pick the starting points

Choose three that would pull this design in different directions. Four is the most without a yes.

| Start from | The question it asks |
| --- | --- |
| The task | What is the shortest way for someone who came to do one thing? |
| The content | If the words and pictures did all the work, what else would be needed? |
| The character | What could only belong to this project? |
| The hard case | What works on the smallest screen, with the longest text, by keyboard and screen reader? Start there, then widen. |
| The regular | What would someone want on their fiftieth visit? |
| Less | What can go before it stops working? |
| Another form | How would a field guide, a game menu or a shop window solve this? Name one that fits. |

Swap in a better one if the problem suggests it. Say which you chose and why.

## 3. Send them out

Read [subagents](../build/references/subagents.md) for the model and the brief. Start them together. Each gets the brief, its one starting point, and [mockup](../mockup/SKILL.md) to follow.

**Ideas first.** Ask each agent for its idea before it draws: one sentence, the layout in a few words, and what people see first. Then compare them. Different starting points can still end in the same layout, such as two picture cards with text underneath. If two match, send one back to find a different layout, and say which layout is taken. Do not say what else the others are doing. When all the ideas differ, tell the same agents to draw.

- **Its own space.** In OpenPencil, make one document, with one page for each before you start, and give each agent its document id and page id to pass on every call. In Figma, give each its own page. Without a canvas, use one self-contained HTML file each, in the scratch folder.
- **The same frames.** Every agent draws the same screens at the same sizes, so that they can be compared.
- **What comes back:** the idea in one sentence, what it gives up, what it made up, and anything in the brief that got in the way.

## 4. Compare

1. Look at an image of every direction yourself. Do not judge from the agents' descriptions.
2. If two are the same idea, say so and count them as one. Do not dress them up as a choice.
3. Go through the brief's points for each, then the parts of [ui-check](../ui-check/SKILL.md) that a picture can answer. A direction that cannot be made to pass is out, however good it looks.
4. Recommend one. Name an idea worth taking from another, if it fits without turning the design into a mixture.

Do not merge them into one design before the user has seen them apart.

**Reply:** where they are, each direction in one line with what it is best at and what it costs, your pick and why, and the one decision you need. Then carry on with [mockup](../mockup/SKILL.md) for the chosen one.
