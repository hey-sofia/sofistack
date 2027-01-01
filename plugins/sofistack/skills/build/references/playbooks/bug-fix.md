# Bug fix

Every line you ship traces back to evidence. A change that "might help" is a guess, and guesses do not ship.

1. Reproduce it yourself. If it needs a device or a person, say exactly what to do and what to watch for.
2. Look at the history with [why](../../../why/SKILL.md). It may have been fixed, or caused, before.
3. List the possible causes. Run the test that rules out the most, and repeat until one is left. If the state is unclear, log it rather than reasoning about it.
4. Confirm the cause with evidence from a run before you write the fix.
5. If there is a cheap test path, follow [tdd](../../../tdd/SKILL.md) so that the failing test comes first.
6. Make the smallest fix at the cause. Look for the same fault elsewhere. Undo anything you tried that did not turn out to matter.
7. Run the original reproduction again.
8. Follow [pull request](pull-request.md).

If two fixes fail in the same way, stop. Write down what both assumed, and test that. If that does not find the cause, get a [second opinion](../subagents.md#second-opinion).

**Reply:** what was wrong, why, the fix, and the check before and after.
