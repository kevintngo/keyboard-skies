# Keyboard Skies

[Play in your browser](https://kevintngo.github.io/keyboard-skies/)

A rabbit courier races over 15 floating keyboards. Collect winged sparks to build speed, weave between moving obstacles and reach the next arch. Each missed jump returns you to the start of that stage with your speed intact.

![A rabbit courier overlooking the first forest course](docs/social.jpg)

## License

The original Keyboard Skies source code, shaders and build scripts are available under the [MIT License](LICENSE). Artwork, branding, 3D models, textures, fonts and audio are outside the scope of this license. See [asset credits](Sources.md) and [third-party licenses](licenses/) for their respective terms.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Run and steer | Arrow keys or w, a, s, d | Drag the left stick |
| Slow down | Hold Shift | Tilt the stick gently |
| Jump | Space | Tap Jump with your right thumb |
| Upgrades | u | Backpack |
| Toggle sound | m | Speaker |
| Pause, training, settings and stage select | Escape or p | Pause |

Release the stick to brake. With automatic running enabled, push forward to start and pull back to brake. The game supports portrait and landscape. Sound starts after your first input. The pause menu lets you adjust music, key sounds and the speed limit.

## Reading the course

Gold chevrons mark the last safe row before a gap. Jump toward the blue landing lights. The keycaps move underfoot and spring back. You can wait on them safely. Watch for the red warning circles, leap over low rolls, and dodge tall blocks and clockwork wheels.

- **Evergreen valley** features the forest, a chocolate hall and climbing keyboards. The brass owl guards the fifth gate.
- **Lantern city** mixes piano keys, round typewriter keys and a clockwork loft. On stage ten, dodge the storm dragon in the rain.
- **Glacier crown** brings the crystal galleries, narrow platforms and the final run to the aurora.

Outrun the storm on every fifth stage. Gate rewards buy stronger steps, trails and auras. Rebirth exchanges speed and levels for a permanent multiplier. Wins, upgrades and records carry over.

Keyboard Skies is a local single-player game. A blue ghost can replay your fastest recorded run. Ghost recording is limited to two minutes per stage. Saves live in browser storage. Hosted and offline copies may keep different saves.

## Display and access

Use a WebGL 2 browser with hardware acceleration. The game respects the initial reduced motion preference. Reduce motion also suppresses rain streaks, lightning flashes, camera kicks and flying key fragments. The owl and dragon mark their strikes with rings. Dodge sideways or jump above the ring. Struck keycaps spring back into place and ordinary footsteps never break keys. Menus support keyboard navigation. Text contrast targets [WCAG 2.2 AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) over a changing 3D scene. Play requires timed movement and visual recognition. No formal accessibility certification is implied.

## Build

Use Node.js 22 or newer. Install with `npm ci`, run `npm test`, then `npm run build`. The build produces an offline `index.html` at the repository root and the static GitHub Pages site in `docs/`. Commit the latter when updating the site. Site assets are versioned by their contents.

The camera keeps the running path in focus and softens distant scenery. Reflected light, glow and shadows follow the action. If frame times rise, the renderer lowers its resolution and skips lens effects. The phone build simplifies the original meshes, compresses textures, limits the render resolution and refreshes the reflected scene less frequently. Both builds use the same simulation, course data, animation and collision tests.

- `src/` contains the game, procedural skies, material shaders, character rig, sound, score and controls.
- `art/` contains geometry, fonts, recordings, material maps, the runner animation and icon.
- `studio/Keyboard Skies.blend` is the editable Blender asset scene. The camera, course assembly and animation run in Three.js.
- `studio/model.py` and its companion scripts regenerate the Blender scene and `art/workshop.bin`. Back up manual changes before rebuilding.
- `studio/sprites.cjs` renders the progress character from the 3D rig in Chrome. Set `CHROME_PATH` if Chrome is outside the default macOS location.
- `studio/samples.py` packs the CC0 recordings using Python, NumPy, SciPy and SoundFile. Its argument is a directory containing the original files named in the script.

To regenerate the models and progress animation on macOS, run these commands in the project directory.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P studio/model.py
node studio/sprites.cjs
npm run build
```

See [sources and credits](Sources.md) for audio, textures and libraries. The sculpted key profile draws on [MT3 close-ups](https://drop.com/buy/drop-matt3o-mt3-3277-custom-keycap-set). [Keyboard runner screenshots](https://allthings.how/how-to-play-1-speed-keyboard-escape-in-roblox-beginner-s-guide/) informed the initial research. The characters, stage layouts, models, artwork and boss encounters were designed for this game.
