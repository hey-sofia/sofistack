# Visual check

If the project has its own visual check, use that.

1. Capture "before" first, or name the design it should match. With no baseline there is no claim.
2. List what should stay still. Watch it during the interaction, for movement, size and animation, and not only where it ends up.
3. Capture "after" at the same sizes: phone and desktop, light and dark, and each state that changed.
4. Compare images, not memories. Open each one that differs. A tiny percentage can be a missing heading.
5. For each difference, say whether it was intended. For a refactor or an upgrade, expect none.
6. Never change the baseline or the check to make it pass.
7. Screenshots do not show behavior. Try the interaction too.
8. Keep the script if you will need it again. When you write a second throwaway script to drive the same app, or a second pretend version of the same device or service, stop and put one shared version in the repo. Offer `/sofistack:create-verification-skill` for it. Scripts in a temporary folder are lost, and the next session writes them again.

**Reply:** what changed on screen, whether it was meant to, and anything that needs the user's eye.
