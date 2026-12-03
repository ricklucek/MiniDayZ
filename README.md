# MiniDayZ (Plus)

###### The Browser (and PC) port of Bohemia Interactive's mobile game

[![Survivor](./survivor.png)](https://nextdev56.github.io/MiniDayZ/)

## Notes
* Current build is **Plus 1.2**
* You can change controls from stick to tap/draw (better for PC)
* Try to F11/Fullscreen before the game loads

___
## [Original 1.4.1](https://raw.githack.com/NextDev65/MiniDayZ/main/original_docs/index.html) by [Bohemia Interactive](https://minidayz.com/home)
  * https://minidayz.com/blog/mini-dayz-browser-version-will-no-longer-be-supported (bohemia stopped hosting)
## Mods
  * ### [Reloaded 1.1](https://raw.githack.com/NextDev65/MiniDayZ/main/reloaded_docs/index.html) by [Kev3232](https://discord.gg/CSktjeQWtC)
  * ### [Plus 1.2](https://nextdev65.github.io/MiniDayZ/) by [Altero](https://discord.gg/CSktjeQWtC)
    * Exported to apk by [meterpreter](https://github.com/MeterPreter57/)


## Unofficial Mod Pack — v0.6.1

This fork preserves the original Plus 1.2 game and its upstream credits. The optional trainer is loaded automatically after a compatible Construct 2 runtime is available. Press **F8** during gameplay. All continuous modifiers are off at startup; the panel starts hidden.

- Items, ammunition, equipment storage, player attributes, calibrated infinite ammunition, vehicles and movement speed (0.5–5×).
- To start without the mod pack, append `?mods=off` to the game URL.
- Local development: run `python -m http.server 8080 --directory docs`, then visit `http://localhost:8080/`.
- GitHub Pages target: `main` / `docs`, subject to redistribution permissions. The fork is unofficial and does not imply endorsement or a license to distribute the original game assets. Keep upstream attribution intact.
- Saves remain local to the browser origin; no save migration or personal save data is included.

See [CHANGELOG.md](CHANGELOG.md) for mod pack releases.

### Progression editor
Open **F8 → Personagem → Progressão / Perks** during a game to read the current values, add or set XP, or set SCORE independently. Buy perks from the character portrait in the game.

The trainer version appears above all three tabs. In the browser console, `MDZ_TRAINER.version` identifies the running trainer and `MDZ_MODPACK.state` reports `ready` once the loader verifies it. If a tab still shows an older release, save the game and open the [v0.6.1 launch URL](https://ricklucek.github.io/MiniDayZ/index.html?trainer=0.6.1) in the same browser profile.

### Player movement speed
In **F8 → Personagem**, set the movement multiplier from 0.5× to 5×. After walking, the control shows the measured peak in world units per game second. Returning to the menu and selecting **Continue** retains the multiplier in the same tab. **Restaurar velocidade normal** and a full page reload start at 1×.

With the local server running and Python Playwright's Chromium installed, run `python tests/player_speed.py` to compare the initial acceleration and steady walking speed at 1×, 3× and restored 1×.
