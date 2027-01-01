import { PolyMod, MixinType } from "https://cdn.polymodloader.com/pml/PolyModLoader/0.6.3/PolyTypes.js";

const MOD_ID = "object-contact-highlight";
const EDITOR_CHUNK = "112.bundle.js";
const EDITOR_CONSTRUCTOR_TOKEN = '(0, i.GG)(this, Jt, a, "f"),';
const EDITOR_REFRESH_TOKEN = '(0, i.gn)(this, jt, "f").refreshMeshes(),';

function cellKey(x, y, z) {
  return x + "," + y + "," + z;
}

function disposeGroup(group) {
  if (!group) return;
  for (const child of [...group.children]) {
    group.remove(child);
    child.geometry?.dispose?.();
    if (Array.isArray(child.material)) {
      for (const material of child.material) material?.dispose?.();
    } else {
      child.material?.dispose?.();
    }
  }
}

function makeInstancedHighlight(THREE, group, positions, size, axis, color, opacity) {
  if (!positions.length) return;
  const thickness = Math.max(size * 0.035, 0.025);
  let geometry;
  if (axis === "x") geometry = new THREE.iNn(thickness, size, size);
  else if (axis === "y") geometry = new THREE.iNn(size, thickness, size);
  else if (axis === "z") geometry = new THREE.iNn(size, size, thickness);
  else geometry = new THREE.iNn(size * 0.18, size * 0.18, size * 0.18);

  const material = new THREE.V9B({
    color,
    transparent: true,
    opacity,
    depthTest: false,
    depthWrite: false
  });
  const mesh = new THREE.ZLX(geometry, material, positions.length);
  mesh.renderOrder = 10000;
  mesh.frustumCulled = false;
  for (let index = 0; index < positions.length; index++) {
    const point = positions[index];
    const matrix = new THREE.kn4().makeTranslation(point.x, point.y, point.z);
    mesh.setMatrixAt(index, matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  group.add(mesh);
}

function rebuildHighlights(state) {
  if (!state.enabled || !state.editor || !state.trackManager || !state.partCatalog || !state.renderer?.scene) return;

  const trackData = state.trackManager.getTrackData();
  if (!trackData || typeof trackData.forEachPart !== "function") return;

  const size = state.partSize;
  const THREE = state.THREE;
  if (!Number.isFinite(size) || size <= 0 || !THREE?.YJl || !THREE?.ZLX) return;

  const occupied = new Map();
  let partIndex = 0;
  trackData.forEachPart((x, y, z, id, rotation, rotationAxis) => {
    const definition = state.partCatalog.getPart(id);
    const tiles = definition?.configuration?.tiles;
    if (!tiles || typeof tiles.rotated !== "function") {
      partIndex++;
      return;
    }

    const owner = partIndex++;
    tiles.rotated(rotation, rotationAxis).forEach((dx, dy, dz) => {
      if (![x, y, z, dx, dy, dz].every(Number.isFinite)) return;
      const key = cellKey(x + dx, y + dy, z + dz);
      let owners = occupied.get(key);
      if (!owners) occupied.set(key, owners = new Set());
      owners.add(owner);
    });
  });

  const contacts = { x: [], y: [], z: [], overlap: [] };
  const directions = [
    { axis: "x", dx: 1, dy: 0, dz: 0 },
    { axis: "y", dx: 0, dy: 1, dz: 0 },
    { axis: "z", dx: 0, dy: 0, dz: 1 }
  ];

  for (const [key, owners] of occupied) {
    const [x, y, z] = key.split(",").map(Number);
    if (owners.size > 1) {
      contacts.overlap.push({
        x: (x + 0.5) * size,
        y: (y + 0.5) * size,
        z: (z + 0.5) * size
      });
    }

    for (const direction of directions) {
      const neighbourOwners = occupied.get(cellKey(x + direction.dx, y + direction.dy, z + direction.dz));
      if (!neighbourOwners) continue;
      let differentPartsTouch = false;
      for (const firstOwner of owners) {
        for (const secondOwner of neighbourOwners) {
          if (firstOwner !== secondOwner) {
            differentPartsTouch = true;
            break;
          }
        }
        if (differentPartsTouch) break;
      }
      if (!differentPartsTouch) continue;

      if (direction.axis === "x") {
        contacts.x.push({ x: (x + 1) * size, y: (y + 0.5) * size, z: (z + 0.5) * size });
      } else if (direction.axis === "y") {
        contacts.y.push({ x: (x + 0.5) * size, y: (y + 1) * size, z: (z + 0.5) * size });
      } else {
        contacts.z.push({ x: (x + 0.5) * size, y: (y + 0.5) * size, z: (z + 1) * size });
      }
    }
  }

  if (!state.group) {
    state.group = new THREE.YJl();
    state.group.name = "Object Contact Highlight overlay";
    state.renderer.scene.add(state.group);
  }
  disposeGroup(state.group);
  state.group.visible = true;

  makeInstancedHighlight(THREE, state.group, contacts.x, size, "x", 0x35e6ff, 0.9);
  makeInstancedHighlight(THREE, state.group, contacts.y, size, "y", 0x35e6ff, 0.9);
  makeInstancedHighlight(THREE, state.group, contacts.z, size, "z", 0x35e6ff, 0.9);
  makeInstancedHighlight(THREE, state.group, contacts.overlap, size, "overlap", 0xff684d, 0.55);

  state.lastStats = {
    touchingFaces: contacts.x.length + contacts.y.length + contacts.z.length,
    overlappingTiles: contacts.overlap.length,
    occupiedTiles: occupied.size
  };
}

function clearOverlay(state) {
  if (state.group) {
    state.renderer?.scene?.remove(state.group);
    disposeGroup(state.group);
    state.group = null;
  }
}

class ObjectContactHighlight extends PolyMod {
  init = (pml) => {
    const state = {
      enabled: true,
      editor: null,
      trackManager: null,
      partCatalog: null,
      renderer: null,
      THREE: null,
      partSize: 0,
      group: null,
      lastStats: { touchingFaces: 0, overlappingTiles: 0, occupiedTiles: 0 },
      attach: (editor, trackManager, partCatalog, renderer, THREE, partSize) => {
        if (state.editor && state.editor !== editor) clearOverlay(state);
        state.editor = editor;
        state.trackManager = trackManager;
        state.partCatalog = partCatalog;
        state.renderer = renderer;
        state.THREE = THREE;
        state.partSize = partSize;
        console.info("[" + MOD_ID + "] Editor attached; contact highlighting is enabled.");
      },
      refresh: (editor, trackManager, partCatalog, renderer, THREE, partSize) => {
        state.attach(editor, trackManager, partCatalog, renderer, THREE, partSize);
        if (!state.enabled) return;
        try {
          rebuildHighlights(state);
        } catch (error) {
          console.error("[" + MOD_ID + "] Could not update contact highlights:", error);
        }
      },
      toggle: () => {
        state.enabled = !state.enabled;
        if (state.group) state.group.visible = state.enabled;
        if (state.enabled && state.editor) {
          try { rebuildHighlights(state); }
          catch (error) { console.error("[" + MOD_ID + "] Could not enable contact highlights:", error); }
        }
        console.info("[" + MOD_ID + "] Contact highlights " + (state.enabled ? "ON" : "OFF"), state.lastStats);
      },
      dispose: () => clearOverlay(state)
    };

    window.__objectContactHighlight = state;

    pml.registerBindCategory("Object Contact Highlight");
    pml.registerKeybind(
      "Toggle contact highlights",
      "OCH_ToggleHighlights",
      "keydown",
      "F9",
      null,
      () => state.toggle()
    );

    pml.registerChunkMixin(EDITOR_CHUNK, {
      type: MixinType.INSERT,
      token: EDITOR_CONSTRUCTOR_TOKEN,
      func: "window.__objectContactHighlight && window.__objectContactHighlight.attach(this,o,a,n,w,W.A.partSize),"
    });

    pml.registerChunkMixin(EDITOR_CHUNK, {
      type: MixinType.INSERT,
      token: EDITOR_REFRESH_TOKEN,
      func: "window.__objectContactHighlight && window.__objectContactHighlight.refresh(this,(0,i.gn)(this,jt,\"f\"),(0,i.gn)(this,Jt,\"f\"),(0,i.gn)(this,Zt,\"f\"),w,W.A.partSize),"
    });

    console.info("[" + MOD_ID + "] INIT_OK — F9 toggles tile-contact highlights in the editor.");
  };
}

export let polyMod = new ObjectContactHighlight();
