# PolyTrack Editor Toolkit (prototype)

A browser PolyModLoader mod scaffold for PolyTrack **0.6.3**.

## Included in this first build

- Native PML setting: **Enable Editor Toolkit**.
- Native PML keybind: **F8** to show/hide the toolkit panel (editable in PML's keybind settings).
- A small panel with Overview, Layers, and Diagnostics tabs.
- A read-only runtime snapshot that reports loaded JavaScript resources, canvas dimensions/containers, relevant `window` property names, and the PML/game version.

## Not implemented yet

This prototype deliberately does **not** yet select, move, copy, cut, paste, or delete track pieces, and it does not draw a real minimap or enumerate actual editor layers. Those features need the actual 0.6.3 editor chunk and its track-piece data contract. The public PML API overview mentions `EditorExtras`, but the accessible summary does not specify enough method signatures to safely call it. Do not treat the placeholder panels as completed features.

## Compatibility

- Target game version: `0.6.3`
- PML API used: base `PolyMod` lifecycle, settings and keybinds.
- PML API optional dependency: not included yet; it will be added only after the exact `pmlapi` version and `EditorExtras` signatures are verified.

## Project layout

```text
polytrack-editor-toolkit/
├── manifest.json
└── 1.0.0/
    ├── version.json
    └── main.mod.js
```

## Browser PML installation

PML's browser mod manager imports mods from a hosted repository. It does not install this ZIP directly.

1. Create a public GitHub or Codeberg repository.
2. Upload the contents of this project so `manifest.json` is at the repository root.
3. In PML's mod manager, add the repository using the documented CDN form:
   - GitHub: `https://cdn.polymodloader.com/gh/OWNER/REPOSITORY/main/`
   - Codeberg: `https://cdn.polymodloader.com/cb/OWNER/REPOSITORY/main/`
4. Apply/reload in PML. Open PolyTrack and press **F8**.

Replace `OWNER` and `REPOSITORY` with the actual repository owner and name. The CDN URL format is documented by PML; this project has not been published to a remote repository by me.

## Diagnostics workflow

1. Open the track editor.
2. Press F8 and select **Diagnostics**.
3. Click **Capture snapshot**, then **Copy JSON**.
4. Send that JSON back for analysis. It is read-only and helps identify which editor chunks are loaded while the editor is open.

## Development notes

- PML 0.6.0+ moved editor and garage code into separate Webpack chunks. Their chunk names must be observed at runtime before registering chunk mixins.
- PML documentation notes that some Three.js-related class/function mixins do not work through ordinary class/function mixin registration after 0.6.0. The actual editor integration should be based on verified chunk/source evidence, not guessed class names or token strings.
- The toolkit panel is isolated in a Shadow DOM so its styles do not leak into the game UI.
