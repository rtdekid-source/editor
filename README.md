# PolyTrack Editor Toolkit 1.0.0

A clean rebuild for PolyTrack 0.6.3 and PolyModLoader 0.6.3.

## Install

Paste this repository URL into PML:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/fresh-rebuild-v4/`

This branch contains only one release: **1.0.0**. It uses a fresh PML mod ID, `polytrack-editor-toolkit-v4`, so PML should treat it as a new mod rather than updating the repeatedly cached previous entry.

## Features

- F8 toggles the toolkit panel. The shortcut is registered through PML Keybinds.
- Live top-down X/Z minimap using rotated tile footprints.
- Filter the map by an individual Y-height layer or All.
- Part list and inspector with ID, category, position, rotation, axis, color, checkpoint order and start order.
- Drag a rectangle on the minimap to select track pieces.
- Copy/cut selected regions through PolyTrack's native selection and clipboard routines.
- Paste at the current 3D cursor using PolyTrack's native paste routine.
- Focus the 3D camera on an inspected piece.
- Undo/redo buttons call PolyTrack's native toolbar controls.
- Automatic refresh while the panel is open.

## Use

1. Remove or disable the previous PolyTrack Editor Toolkit entries in PML.
2. Add the repository URL above.
3. Confirm the card shows **1.0.0**.
4. Open a track editor and press F8.
5. Filter by height, select a region on the minimap, or click a piece to inspect it.

For copy/cut, use a duplicate track until the in-game behavior is confirmed. The native clipboard bridge depends on private PolyTrack 0.6.3 editor internals.

## Scope

Height buttons filter the minimap and part list; they do not hide track meshes in the 3D viewport. The minimap and object inspector are read-only apart from the selection workflow that delegates edits to PolyTrack's native editor methods.

This source has been structurally checked against the PolyTrack 0.6.3 editor bundle. It still requires in-browser testing for selection/cut/paste behavior.
