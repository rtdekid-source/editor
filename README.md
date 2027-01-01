# PolyTrack Editor Toolkit

A PolyModLoader mod for PolyTrack **0.6.3**.

## Install

Paste this repository URL into PML's mod manager:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/main/`

The manifest points PolyTrack 0.6.3 to release **0.2.0**.

## Version 0.2.0

- Keeps the working F8 show/hide shortcut.
- Adds a live top-down X/Z minimap.
- Shows occupied track cells using the actual rotated tile footprint for each part.
- Adds Y-height filters (All or an individual height).
- Shows part-type counts for the selected height.
- Refreshes the track snapshot while the panel is open.

## How to use

1. Open a track in the PolyTrack editor.
2. Press **F8** to open or hide the toolkit.
3. Choose **All** or a **Y** layer to filter the map and piece counts.
4. The map refreshes automatically while visible.

## Compatibility and implementation

- PolyTrack: `0.6.3`
- PolyModLoader API: `0.6.3`
- Editor integration: `112.bundle.js` constructor hook for the editor's track manager and part catalog.
- Track data: read-only `getTrackData().forEachPart(...)` snapshots and each part's rotated tile footprint.

The minimap is read-only. It does not yet change the track, implement a new selection rectangle, or change layer visibility in the 3D viewport. Those will be separate features after the minimap is confirmed working in-game.

Version `0.1.0` is retained as the known-good loader/F8 diagnostic fallback.
