# PolyTrack Editor Toolkit — clean reset

This repository has been reset to a small diagnostic build to verify that PolyModLoader can fetch, import, and initialize the mod cleanly.

## Install

Paste this repository URL into PML's mod manager:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/main/`

Target game version: PolyTrack `0.6.3`.

## Reset test

1. Remove any older PolyTrack Editor Toolkit entry from PML.
2. Add the repository URL above again.
3. Confirm the mod card shows version `0.1.0`.
4. Reload PolyTrack.
5. Open Firefox Console and look for:
   - `[polytrack-editor-toolkit-v2] INIT_OK`
6. Press `F8`. A small diagnostic panel should appear.

You can also run this Console check:

```js
window.__polyTrackEditorToolkit
```

It should return an object with `initialized: true`.

## Why this build is deliberately small

The previous releases combined several unverified editor hooks with the initial loader setup. This reset first verifies the actual PML module lifecycle and key handling. Once this baseline works, the minimap, layer inspector, and native area-tool integration can be added incrementally and tested separately.
