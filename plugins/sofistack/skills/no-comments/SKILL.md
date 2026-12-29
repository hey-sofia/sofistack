---
name: no-comments
description: "Remove comments that only repeat the code, and fix the code that needed explaining. Use for /sofistack:no-comments, usually before a review."
disable-model-invocation: true
---

# No comments

Look at the comments that the current change adds, or in the files the user names. Leave the rest of the repo alone, and leave upstream's comments alone in a fork. If the project has a comment style, it wins.

Keep a comment only if it is:

- a licence or legal notice
- the reason for something odd that a library, device, platform or protocol forces on us, and is still true
- public API documentation
- a link to an issue or spec that explains a limit the code cannot express
- a formatter or lint directive that is really needed

Delete narration, section banners, commented-out code, and explanations of what the next line does.

A comment that explains a surprise in our own code is a sign that the code needs work. Rename, extract, or use a type so that the surprise goes away, then delete the comment. If that is bigger than this change, keep the comment and report it.

Before you delete a warning such as "do not remove", trace what it protects or check its history with [why](../why/SKILL.md). If a type, test or check could enforce it, offer that instead.

Turned-off lint rules and type errors get the same treatment. If the rule catches real bugs, fix the code.

**Reply:** how many you removed, what code you changed, and what you left and why.
