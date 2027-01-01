# PolyTrack Editor Toolkit

PolyTrack 0.6.3 / PolyModLoader 0.6.3.

## Install

PML repository URL:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/main/`

Latest release: **0.3.0**. This release has a new mod ID (`polytrack-editor-toolkit-v3`) to avoid PML reusing the previously installed v2 cache entry.

## Features

- F8 opens and hides the toolkit while in the editor.
- Read-only top-down X/Z map of the current track.
- Uses the rotated tile footprint of each track piece.
- Filters by individual Y-height layer or All.
- Lists part-type counts for the selected height.
- Refreshes while the panel is visible.

## Install/update steps

1. Remove the older **PolyTrack Editor Toolkit** entry with ID v2 from PML.
2. Reload the game.
3. Add this repository URL again.
4. Confirm the new mod card says **0.3.0**.
5. Open a track editor and press **F8**.

## Diagnostic checks

In Firefox Console:
```js
window.__polyTrackEditorToolkit
```
The object should show version `0.3.0`. After opening the editor, `editorAttached` should become `true`.

Console markers:
- `[polytrack-editor-toolkit-v3] INIT_OK`
- `[polytrack-editor-toolkit-v3] Editor constructor hook fired.`
- `[polytrack-editor-toolkit-v3] Editor attached. F8 opens the live minimap.`

The minimap is read-only. Track editing, new rectangle selection, and viewport layer visibility are not implemented in this release.
