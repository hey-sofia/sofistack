# Refactor

The structure changes. The behavior does not. If you find a bug or a missing feature, say so and keep it out of this change.

1. Pin the behavior first with a test, a snapshot or a recorded output. Type checks and lint are not a pin.
2. Say what the shape would be if you built it today, and which branches or invalid states it removes. If it removes none, leave the code alone.
3. Delete dead code and wrappers with one caller before you add anything.
4. Move in small steps and keep the pin passing. Move every caller and delete the old way in the same change. Search strings, docs and comments for old names.
5. Compare old and new behavior on the real thing.
6. If the result is not easier to read, undo it.
7. Follow [pull request](pull-request.md).

In a fork that syncs with an upstream project, every restructured file is a future merge conflict. Do it only when the gain is worth that.

**Reply:** what moved, what held it in place, the proof that behavior is the same, and what is simpler.
