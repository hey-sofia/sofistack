---
name: interrogate
description: "Have several agents try to break a change or a design, and keep only the problems that a real run proves. Use for /sofistack:interrogate, 'stress test this', or 'find the blind spots'."
disable-model-invocation: true
---

# Interrogate

Report problems. Do not fix them.

1. **Scope.** Use what Sofia named. Otherwise take the branch's changes since it left the base branch, with uncommitted work included.
2. **Intent.** Write one or two sentences on what the change is meant to do. If you cannot tell, ask.
3. **Fan out.** Read [subagents](../build/references/subagents.md). Start the reviewers in one message, each in its own worktree with the uncommitted changes copied in. Add the scope, the intent and this brief:

   > Break this change. Prove each problem by running the real code: a failing test, a script, or output that shows the wrong behavior. For a design, build a small prototype or probe the current code. Give a title, the exact command, what it printed, and what it should have printed. Leave out anything you did not run, along with style, naming, and risks that need some future change to matter. Finding nothing is a valid result.

   If the project does not let reviewers run code, as in SofiPoint Reader, follow its own review steps instead.
4. **Verify.** Run each command yourself. Keep a finding only if it fails for you and goes against the intent. Merge findings with the same cause.

**Reply:** the intent, each proven problem with its command and output, how many you dropped and why, or "no proven problems".
