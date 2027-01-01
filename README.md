# PolyTrack Editor Toolkit 0.4.0

PolyTrack 0.6.3 / PolyModLoader 0.6.3.

## Install

PML repository URL:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/v3-clean-install/`

The manifest points PolyTrack 0.6.3 to release **0.4.0**.

## Features

- F8 toggles the toolkit panel. The shortcut is registered in PML Keybinds and can be changed there.
- Top-down X/Z minimap using the actual rotated tile footprint of each part.
- Filter the map by an individual Y-height layer or All.
- Part list and inspector with ID, category, position, rotation, axis, color, checkpoint order and start order.
- Drag a rectangle on the minimap to select track pieces.
- Copy or cut that selection using PolyTrack's own internal selection/clipboard routines, including its undo bookkeeping.
- Paste at the current 3D cursor using PolyTrack's native paste routine. Clicking the 3D view after Copy/Cut also follows the game's normal paste flow.
- Focus the 3D camera on an inspected part.
- Undo/Redo buttons delegate to PolyTrack's native editor toolbar.
- Automatic refresh while the panel is open.

## Use

1. Open a track editor and press F8.
2. Select a height layer or All.
3. Choose **Drag to select**, then draw a rectangle over the minimap.
4. Use **Copy selected** or **Cut selected**.
5. Move the pointer over the desired location in the 3D view and click there to paste, or move the pointer to the desired 3D position then use **Place at 3D cursor**.
6. Click a piece in the list or a map tile to inspect it. Use **Focus in 3D** to move the camera toward it.

## Important scope notes

- The minimap selection is a top-down rectangular volume. If **All heights** is active, it spans the track's complete Y range; selecting one Y layer limits the selection to that height.
- Copy/Cut/Paste call the game's native private editor routines through a version-specific constructor bridge. This preserves the editor's clipboard and undo stack, but it is tied to PolyTrack 0.6.3 internals.
- Layer buttons filter the minimap and inspector. They do not hide track meshes in the 3D viewport.
- The editor remains the source of truth for track data. This add-on does not mutate track pieces directly.
- This build has been source-checked but not yet runtime-tested in the user's browser. Test on a duplicate track before relying on Cut/Paste.

## Rollback

Version 0.3.0 remains in this repository as the previously working minimap baseline.
