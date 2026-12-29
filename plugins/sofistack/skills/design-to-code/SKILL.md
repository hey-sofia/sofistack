---
name: design-to-code
description: "Build a Figma or OpenPencil design as real code in a project. Reads the design for measurements and writes the code by hand to fit the project. Use when turning a mockup, frame or design link into code."
---

# Design to code

A design export is a source of measurements. It is not code to paste. When we compared both tools on one section, each gave fixed positions, no real heading tags, and classes that did not suit the project.

## Read the design

1. Look at a picture of the whole design first, then at each part.
2. Take the sizes, spacing, type, colors, variables and images.
   - **Figma:** load `figma:figma-design-to-code` first and follow it, then use `get_design_context`.
   - **OpenPencil:** use `get_node`, `describe` and `export_code` as references. The export fails when a section holds large photos, so ask for smaller parts and take the photos from the repo.
3. Read how the project already does this: components, tokens, framework version, breakpoints and font loading.

## Build it

- Use what the project has. Map design colors to its existing tokens. Add a token only when nothing fits, as [design-tokens](../design-tokens/SKILL.md) describes, and add a dependency or font only with a yes.
- Work out how it behaves between the sizes that were drawn. The design will not tell you.
- Use real elements: headings in order, buttons, links, lists, labels and alt text. Keep it usable by keyboard, and respect reduced motion.
- Cover dark mode, long text and missing images, even if they were not drawn.
- Keep the design's words. For text it does not have, such as errors and alt text, follow [voice](../voice/SKILL.md).
- Match the project's Tailwind version, if it uses Tailwind. sofiaa was on version 3 when we last looked, and the exports assumed 4.

## Check it

Compare a screenshot with the design at the same width, then try the widths in between. Follow [visual check](../build/references/playbooks/visual-check.md) to make sure that nothing else moved. For a new screen or control, finish with [ui-check](../ui-check/SKILL.md).

**Reply:** what matches, where you left the design and why, and what the design did not answer.
