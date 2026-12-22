# Marblehorn

Marble racing with ink, for Android. Tilt to roll, tap to splash your own ink down the track ahead, and turn every race into a sheet of marbled paper. Win marbles at keepsies, draw your own tracks with jumps, loops and a tune that plays as you roll, and send a friend your ghost to race. Sister game to [Doodlehorn](https://github.com/theboyjones-oss/doodlehorn).

**Download the latest version:** https://github.com/theboyjones-oss/marblehorn/releases/latest/download/Marblehorn.apk

## What is where

- `www/js/plan.js`: the shape of a track, from a seed or a finger drawing
- `www/js/run.js`: the 3D run, rolling, collisions, rivals and racing. No screen code
- `www/js/leagues.js`: the five leagues and 20 tracks
- `www/js/world.js`, `www/js/looks.js`: glass, wood, ink and palettes
- `www/js/controls.js`: tilt, touch and keys
- `www/js/print.js`: the marbled print made from each race
- `www/js/marbles.js`, `www/js/extras.js`: marbles to win, keepsies, the bag and challenges
- `www/js/share.js`: packs a track and a ghost into a short message, and checks what comes back
- `www/js/main.js`, `www/js/designer.js`: screens, leagues, saving and the track designer
- `app/`: the Android app

`build.sh 3 1.2` bundles `www` into the app and makes a signed `Marblehorn.apk` with version code 3, version 1.2. Pushing a new `Marblehorn.apk` to `main` publishes it as a release.

The signing key is private and must never be added here: anyone holding it could publish fake updates.
