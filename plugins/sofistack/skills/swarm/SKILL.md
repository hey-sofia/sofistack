---
name: swarm
description: "Split a job across several agents in parallel and return one report. Use for /sofistack:swarm, for covering many files or ideas at once, or for racing several attempts."
disable-model-invocation: true
---

# Swarm

Read [subagents](../build/references/subagents.md) first. It names the models and the brief.

1. **Frame.** Say what done looks like and what the report must contain. Choose the shape: split the work into slices, or give every agent the same job and race them. For a race, decide now how you will pick a winner.
2. **Size it.** Use as few agents as cover the work. More than four needs a yes from the user.
3. **Fan out.** Start them all in one message. Each brief stands alone. An agent that writes gets its own worktree or folder. An agent that checks or measures a commit is told the exact commit and method, and reports both. Results are `PASS`, `ISSUES` or `BLOCKED`, with evidence.
4. **Collect.** Every slice needs a result. Retry a missing or unusable one once, then report it as a gap. A gap is not a pass. Check surprising claims yourself.

**Reply:** one report in your own words: what was found, what matters most, and any gaps. Do not paste the raw reports.
