---
name: how
description: "Explain how a part of the code works: its structure, what happens at runtime, and where something should live. Use for 'how does X work', a walkthrough before a change, or 'which module owns this'. Use why for reasons and history."
---

# How

If the question could mean more than one thing, say how you read it and carry on.

For a few files, read them yourself. For a whole subsystem, send one `Explore` subagent (see [subagents](../build/references/subagents.md)) with the question and this brief:

> Explain this to a senior engineer who has never seen this area, so that they could start working in it with confidence. Cover what the pieces are, what happens at runtime from start to finish, who owns the state, and what is surprising. Cite `file:line`. Do not change any files.

Check its main claims against the code before you pass them on. Answer the question first, then the detail.
