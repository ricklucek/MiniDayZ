# Changelog

## 0.6.1 — Player movement speed

- Apply the multiplier from the first walking step, including WASD acceleration, tap and stick input, and braking.
- Follow the player's pinned movement base when continuing a game. Show the measured peak speed beside the control.
- Keep the game's movement and save values in native units. Restoring 1× releases the modifier.
- Download the offline update in batches so browsers with 0.6.0 cached can finish installing 0.6.1.

## 0.6.0 — Progression editor

- Inspect global score, experience, perk cost, learned perks and karma through native event variable getters.
- Add or set experience and set score independently using guarded native setters.
- Leave perk purchase, costs, effects and counters under original game control.
- Bump offline cache version; preserve all other game and trainer mechanisms.
- Pin the loader and trainer URLs in the entry page and offline manifest. Check the installed trainer version before reporting readiness and show it on every panel tab.
- Revalidate the entry page on launch and fall back to the cached game when offline. Keep existing sessions and browser saves intact.
- Verified XP and SCORE editing in a browser, a native perk purchase, and persistence through returning to the menu, reloading and continuing the game.


## 0.5.1 — Initial repository integration

- Preserve the Plus 1.2 runtime, game assets, original and Reloaded builds.
- Integrate the validated trainer baseline with automatic runtime detection and compatibility checks.
- Start with all modifiers disabled and the F8 panel hidden.
- Allow a vanilla session using `?mods=off`.
- Include mod scripts in the offline cache manifest and increment its version.
- Existing limitations: vest storage, perk editing, negative-condition immunity and teleportation are not yet supported. Hammer remains labeled experimental.

Browser integration and Pages deployment require validation.
