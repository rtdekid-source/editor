# PolyTrack Editor Toolkit 1.0.2

PolyTrack 0.6.3 / PolyModLoader 0.6.3.

## Install

PML repository URL:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/fresh-rebuild-v4/`

Latest release: **1.0.2**.

## In-game track map

- Live top-down X/Z track map.
- Adaptive grid drawn over the tile cells so it remains visible at all zoom levels.
- Live connection indicator; reports connected when editor track data can be read.
- Zoom in/out buttons, mouse-wheel zoom centered at the pointer, and Fit to reset.
- Pan with middle mouse drag or Shift + left drag.
- Expand / Compact the map inside PolyTrack.
- Filter by Y height or view all heights.
- Click a map tile or part-list entry to inspect a piece.
- Drag a selection rectangle on the map.
- Copy/cut/paste through PolyTrack's native editor clipboard routines.
- Focus the 3D camera on an inspected piece.
- Undo/redo buttons delegate to PolyTrack's native editor toolbar.

## Controls

- F8 toggles the toolkit panel (configurable in PML Keybinds).
- Mouse wheel: zoom.
- Middle mouse drag: pan.
- Shift + left drag: pan.
- + / −: zoom in/out.
- Fit: reset zoom and pan.
- Expand / Compact: enlarge or restore the map panel.

## Compatibility and notes

- PolyTrack: `0.6.3`
- PolyModLoader: `0.6.3`
- The map is embedded in the PolyTrack editor UI as a mod panel; it does not open a separate website.
- The Codeberg repository supplied by the user could not be fetched in this environment. This implementation was checked against the accessible PolyModLoader 0.6.3 source mirror and its matching editor bundle, so exact parity with the linked Codeberg head is not confirmed.
- Height buttons filter the map and object list, not the actual 3D viewport.
- Test copy/cut/paste on a duplicate track before using them on important work; those commands bridge to version-specific private editor methods.
