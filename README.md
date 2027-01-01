# PolyTrack Editor Toolkit 1.0.1

PolyTrack 0.6.3 / PolyModLoader 0.6.3.

## Install

PML repository URL:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/fresh-rebuild-v4/`

Latest release: **1.0.1**.

## Features

- F8 toggles the toolkit panel. The shortcut is registered through PML Keybinds.
- Live top-down X/Z minimap using rotated tile footprints.
- Always-visible adaptive grid: individual tile boundaries at normal zoom and grouped boundaries on very large tracks.
- Live editor connection indicator in the panel header. It reports connected when the track snapshot can be read and disconnected on read failures.
- Filter the map by an individual Y-height layer or All.
- Part list and inspector with ID, category, position, rotation, axis, color, checkpoint order and start order.
- Drag a rectangle on the minimap to select track pieces.
- Copy/cut selected regions through PolyTrack's native selection and clipboard routines.
- Paste at the current 3D cursor using PolyTrack's native paste routine.
- Focus the 3D camera on an inspected piece.
- Undo/redo buttons call PolyTrack's native toolbar controls.
- Automatic refresh while the panel is open.

## Use

1. Open a track editor and press F8.
2. Check the header indicator says **Editor connected**.
3. The minimap grid remains visible at any track size; on large tracks it groups grid lines to avoid an unreadable dense mesh.
4. Filter by height, select a region on the minimap, or click a piece to inspect it.

For copy/cut, use a duplicate track until the in-game behavior is confirmed. The native clipboard bridge depends on private PolyTrack 0.6.3 editor internals.

## Scope

Height buttons filter the minimap and part list; they do not hide track meshes in the 3D viewport. The minimap and object inspector are read-only apart from the selection workflow that delegates edits to PolyTrack's native editor methods.

This source is based on the PolyTrack 0.6.3 editor bundle. The new grid and connection indicator are source-checked; continue to test editor actions in-game.
