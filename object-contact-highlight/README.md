# Object Contact Highlight

PolyTrack 0.6.3 / PolyModLoader 0.6.3.

## Install

Add this URL in PML:

`https://cdn.polymodloader.com/gh/rtdekid-source/editor/object-contact-highlight/object-contact-highlight/`

## Controls

- Contact highlighting is enabled by default in the editor.
- Press **F9** to toggle it. The key can be changed in PML Keybinds.
- Cyan slabs mark face-to-face contact between occupied editor tiles.
- Red translucent markers indicate tiles occupied by more than one object.

## Detection scope

This version uses PolyTrack's rotated editor tile footprints. It marks exact shared tile boundaries and overlapping occupied tiles; it does not calculate triangle-level mesh intersections or edge-only/corner-only contact. Highlights are an editor overlay and do not modify track data.

## Compatibility

- PolyTrack: `0.6.3`
- PolyModLoader: `0.6.3`
- Editor render hooks target the matching `112.bundle.js` from the PML 0.6.3 source.
