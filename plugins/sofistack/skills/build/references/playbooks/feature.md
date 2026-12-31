# Feature

1. Trace the part of the system it touches. See [how](../../../how/SKILL.md).
2. Name the data shape before you write logic. If it crosses a module boundary, use [architect](../../../architect/SKILL.md).
3. Where the feel matters more than the logic, [prototype](prototype.md) first and let the user try it.
4. Build in small steps. Each one ends in a check that passes. If the pieces are independent, they can go to subagents, each in its own worktree.
5. Run it the way a user would. An unclear result is not a pass.
6. Look for what a user meets at the edges: empty, slow, offline, small screen, dark mode, keyboard only.
7. When the work is checked, and the user has seen anything that is a matter of taste, follow [pull request](pull-request.md).

## If it changes a real account

For anything that writes to a live service, such as a task list, a calendar or a shop:

1. Build it with sending switched off, and show what it would send.
2. Test the rules against a pretend service. Drop the connection at every request, before and after it arrives. Nothing should be sent twice, skipped or lost.
3. Get a yes before you send to the real account. Then use made-up items, never the user's own, and delete them afterwards.
4. Look at the account itself, not only at the reply. Services have side effects, such as closing the parts of an item along with it.
5. Try items that repeat, items that were changed somewhere else in the meantime, and an undo.

**Reply:** what it does now, the choices you made and why, how to try it, and what is still open.
