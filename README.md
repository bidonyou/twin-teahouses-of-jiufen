# Twin Teahouses of Jiufen — a spot-the-difference hunt

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bidonyou/twin-teahouses-of-jiufen/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bidonyou/twin-teahouses-of-jiufen/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two paintings of the same lantern-lit hill town — but seven details have
quietly changed. A complete, original spot-the-difference game for the
[make.fun "Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400):
three hand-coded canvas scenes of a Taiwanese mountain town, each hiding
**7 differences** between the original and its twin.

## How to play

Open `game/index.html` in a desktop browser. Keyboard and mouse, no network,
no libraries — every brushstroke is drawn by code on two canvases.

- **Three scenes:** Teahouse Lane (a lantern turns gold, the cat vanishes,
  the sign changes its character…), Harbor Lanterns (the lighthouse beam
  swings, a sail loses its stripe, the crab raises a claw…), and Mountain
  Train (a fourth carriage appears, the station clock lies, the dog gains
  a scarf…).
- **Click either painting** to mark a difference; green rings and a live
  "differences remaining" counter track your hunt on both panels.
- **Keyboard play:** focus a painting, move the crosshair with arrow keys
  (Shift for fine steps), press Enter to pick.
- **Stakes:** 5 mistakes end the scene; streaks and fast finds score more;
  3 hints ring one hiding place for −50. Synthesized WebAudio chimes,
  mutable. Clear all three scenes to become the Lantern Keeper.

## Files

- `main.ts` — entrypoint: copies `game/` and `screenshots/` to `/output`
  and writes `dossier.json` with the vendored make.fun library.
- `game/index.html` — the whole game: scene painters, difference logic,
  HUD, sound. Self-test hook: open with `?test=1` (plays all 21
  differences), screenshot states via `?scene=0..2&found=0..7`.
- `screenshots/` — four real renders of the game's own code, showing
  side-by-side panels, found markers, several differences still unfound,
  and the remaining counter.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see `LICENSE`.
