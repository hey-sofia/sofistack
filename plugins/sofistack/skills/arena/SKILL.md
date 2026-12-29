---
name: arena
description: "Give the same task to several agents in parallel, pick the best result, and fold in the good parts of the others. Use for /sofistack:arena, or when one attempt would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Read [subagents](../build/references/subagents.md) first. It names the models and the brief. This costs several times what one attempt does, so use it for choices that are hard to undo.

1. **Frame.** Say what each candidate must produce. Write three to six criteria you could grade. Keep them to yourself: candidates see only the task.
2. **Fan out.** Start every candidate in one message, each with the same task and its own worktree or scratch folder. Ask each for the result and a short note on what it considered and rejected. If one fails, carry on with the rest and say so.
3. **Judge.** Start one fresh judge with the candidates labelled only by letter, plus the criteria. Ask for a score per criterion and a recommended base. Meanwhile, read every candidate in full and score them yourself.
4. **Pick a base.** Choose the one that will be easiest to extend without breaking. If you and the judge disagree, find out why before you decide. When two are close, take the smaller one.
5. **Graft.** Take the one or two best ideas from each of the others, and work them in by hand so that the result reads as one design. If all the candidates agree, there is nothing to graft. If they are wildly different, the task was unclear: fix the brief and run it again.
6. **Verify.** Check the result like any other work.

**Reply:** the result, the base and why, what came from the others, what you rejected, and what you checked.
