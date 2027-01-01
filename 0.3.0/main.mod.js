import { PolyMod, MixinType } from "https://cdn.polymodloader.com/pml/PolyModLoader/0.6.3/PolyTypes.js";

const MOD_ID = "polytrack-editor-toolkit-v3";
const PANEL_ID = "ptet-v2-panel";
const EDITOR_CHUNK = "112.bundle.js";
const EDITOR_ATTACH_TOKEN = '(0, i.GG)(this, Jt, a, "f"),';
const PART_COLORS = ["#67b7c8", "#e4ad62", "#a493e4", "#80bd8d", "#d9859b", "#d0c65f", "#6e9bd7", "#c78cce", "#78b8a5", "#d58d68"];
const LAYER_COLORS = ["#6ec0d0", "#e6b35f", "#aa9ae8", "#82c28e", "#d987a0", "#c8c65b", "#70a4df", "#c88bd0"];

function hashText(value) {
  let hash = 0;
  for (const char of String(value)) hash = ((hash << 5) - hash + char.charCodeAt(0)) | 0;
  return Math.abs(hash);
}
function partColor(id) { return PART_COLORS[hashText(id) % PART_COLORS.length]; }
function layerColor(y) { return LAYER_COLORS[((Math.trunc(y) % LAYER_COLORS.length) + LAYER_COLORS.length) % LAYER_COLORS.length]; }

function addStyles() {
  if (document.getElementById("ptet-v2-style")) return;
  const style = document.createElement("style");
  style.id = "ptet-v2-style";
  style.textContent = `
    #${PANEL_ID}{position:fixed;top:58px;right:16px;z-index:2147483600;width:min(360px,calc(100vw - 24px));max-height:calc(100vh - 76px);overflow:auto;padding:12px;color:#edf2f8;background:rgba(15,22,37,.97);border:1px solid #536984;border-radius:11px;box-shadow:0 12px 38px #0009;font:12px/1.45 system-ui,Arial,sans-serif;pointer-events:auto;backdrop-filter:blur(8px)}
    #${PANEL_ID}[hidden]{display:none!important}#${PANEL_ID} *{box-sizing:border-box}#${PANEL_ID} button{font:inherit;color:inherit;cursor:pointer;border:1px solid #53647b;border-radius:6px;background:#29384e;padding:5px 8px}#${PANEL_ID} button:hover{background:#3a506d}#${PANEL_ID} button:focus-visible{outline:2px solid #9dc8ff;outline-offset:1px}
    #${PANEL_ID} .ptet-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}#${PANEL_ID} .ptet-title{font-size:14px;font-weight:700}#${PANEL_ID} .ptet-sub{font-size:10px;color:#aab8ca}#${PANEL_ID} .ptet-section{margin-top:11px}#${PANEL_ID} .ptet-label{display:flex;justify-content:space-between;gap:8px;margin-bottom:5px;font-weight:700;color:#e3eaf4}#${PANEL_ID} .ptet-muted{font-size:10px;color:#aab8ca;font-weight:400}
    #${PANEL_ID} canvas{display:block;width:100%;height:220px;border:1px solid #3c4d64;border-radius:7px;background:#0b111b}#${PANEL_ID} .ptet-stats{margin-top:5px;color:#afbdd0;font-size:10px}#${PANEL_ID} .ptet-layers{display:flex;flex-wrap:wrap;gap:5px;max-height:90px;overflow:auto}#${PANEL_ID} .ptet-layer{padding:5px 7px;font-size:10px}#${PANEL_ID} .ptet-layer[aria-pressed=true]{background:#456d99;border-color:#94bce8;color:#fff}#${PANEL_ID} .ptet-list{display:flex;flex-direction:column;gap:4px;max-height:140px;overflow:auto}#${PANEL_ID} .ptet-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px;background:#ffffff0b;border-radius:5px}#${PANEL_ID} .ptet-name{display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#${PANEL_ID} .ptet-swatch{flex:0 0 8px;width:8px;height:8px;border-radius:2px}#${PANEL_ID} .ptet-count{color:#bdcada;font-variant-numeric:tabular-nums}#${PANEL_ID} .ptet-empty{padding:9px;color:#aab8ca;text-align:center}#${PANEL_ID} .ptet-footer{margin-top:10px;padding-top:8px;border-top:1px solid #ffffff20;color:#97a9c1;font-size:10px}
  `;
  document.head.appendChild(style);
}

function readTrackSnapshot(trackManager, partCatalog) {
  const trackData = trackManager?.getTrackData?.();
  if (!trackData || typeof trackData.forEachPart !== "function") throw new Error("The editor did not provide a readable track snapshot.");
  const parts = [];
  const cells = [];
  trackData.forEachPart((x, y, z, id, rotation, rotationAxis, color, checkpointOrder, startOrder) => {
    const part = { key: parts.length, id: String(id), x: Number(x) || 0, y: Number(y) || 0, z: Number(z) || 0, rotation, rotationAxis, color, checkpointOrder, startOrder, category: "Other", cells: [] };
    let configuration = null;
    try {
      const definition = partCatalog?.getPart?.(id);
      configuration = definition?.configuration ?? null;
      if (configuration?.category != null) part.category = String(configuration.category);
    } catch (error) { console.warn(`[${MOD_ID}] Could not read part definition for ${id}.`, error); }
    let footprintRead = false;
    try {
      const footprint = configuration?.tiles?.rotated?.(rotation, rotationAxis);
      if (footprint && typeof footprint.forEach === "function") {
        footprint.forEach((dx, dy, dz) => {
          if (![dx, dy, dz].every(Number.isFinite)) return;
          const cell = { x: part.x + dx, y: part.y + dy, z: part.z + dz, part };
          part.cells.push(cell); cells.push(cell); footprintRead = true;
        });
      }
    } catch (error) { console.warn(`[${MOD_ID}] Could not calculate tile footprint for ${id}.`, error); }
    if (!footprintRead) {
      const cell = { x: part.x, y: part.y, z: part.z, part };
      part.cells.push(cell); cells.push(cell);
    }
    parts.push(part);
  });
  return { parts, cells };
}

function mountEditorPanel(trackManager, partCatalog) {
  addStyles();
  document.getElementById(PANEL_ID)?.remove();
  const panel = document.createElement("aside");
  panel.id = PANEL_ID;
  panel.hidden = true;
  panel.innerHTML = `
    <div class="ptet-head"><div><div class="ptet-title">PolyTrack Editor Toolkit</div><div class="ptet-sub">Live track overview · PolyTrack 0.6.3</div></div><button type="button" data-action="hide" title="Hide panel">×</button></div>
    <section class="ptet-section"><div class="ptet-label"><span>Top-down minimap</span><span class="ptet-muted" data-role="active-layer">All heights</span></div><canvas data-role="map" aria-label="Top-down track minimap"></canvas><div class="ptet-stats" data-role="stats">Waiting for track data…</div></section>
    <section class="ptet-section"><div class="ptet-label"><span>Height layers</span><span class="ptet-muted">Filter by Y coordinate</span></div><div class="ptet-layers" data-role="layers"></div></section>
    <section class="ptet-section"><div class="ptet-label"><span data-role="parts-title">Track pieces</span><span class="ptet-muted">Part type counts</span></div><div class="ptet-list" data-role="parts"></div></section>
    <div class="ptet-footer">F8 toggles this panel · Map is read-only · Refreshes while open</div>
  `;
  document.body.appendChild(panel);
  const canvas = panel.querySelector('[data-role="map"]');
  const statsNode = panel.querySelector('[data-role="stats"]');
  const layersNode = panel.querySelector('[data-role="layers"]');
  const partsNode = panel.querySelector('[data-role="parts"]');
  const activeLayerNode = panel.querySelector('[data-role="active-layer"]');
  const partsTitleNode = panel.querySelector('[data-role="parts-title"]');
  let parts = [], cells = [], layers = [], activeLayer = null, visible = false, disposed = false, refreshTimer = null, resizeObserver = null;

  function drawMap() {
    if (!canvas.isConnected) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.floor(rect.width)), height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    const context = canvas.getContext("2d"); if (!context) return;
    context.setTransform(dpr, 0, 0, dpr, 0, 0); context.fillStyle = "#0b111b"; context.fillRect(0, 0, width, height);
    const shownCells = activeLayer === null ? cells : cells.filter(cell => cell.y === activeLayer);
    if (shownCells.length === 0) {
      context.fillStyle = "#aab8ca"; context.font = "12px system-ui, sans-serif"; context.textAlign = "center";
      context.fillText(parts.length ? "No occupied cells on this height" : "Track is empty", width / 2, height / 2); return;
    }
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const cell of cells) { minX = Math.min(minX, cell.x); maxX = Math.max(maxX, cell.x); minZ = Math.min(minZ, cell.z); maxZ = Math.max(maxZ, cell.z); }
    const spanX = Math.max(1, maxX - minX + 1), spanZ = Math.max(1, maxZ - minZ + 1), pad = 14;
    const scale = Math.max(0.1, Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanZ));
    const mapWidth = spanX * scale, mapHeight = spanZ * scale, originX = (width - mapWidth) / 2, originZ = (height - mapHeight) / 2;
    if (scale >= 10) {
      context.strokeStyle = "rgba(255,255,255,.07)"; context.lineWidth = 1;
      for (let x = 0; x <= spanX; x++) { const px = originX + x * scale; context.beginPath(); context.moveTo(px, originZ); context.lineTo(px, originZ + mapHeight); context.stroke(); }
      for (let z = 0; z <= spanZ; z++) { const pz = originZ + z * scale; context.beginPath(); context.moveTo(originX, pz); context.lineTo(originX + mapWidth, pz); context.stroke(); }
    }
    for (const cell of shownCells) {
      context.fillStyle = activeLayer === null ? layerColor(cell.y) : partColor(cell.part.id);
      const px = originX + (cell.x - minX) * scale, pz = originZ + (cell.z - minZ) * scale;
      const size = Math.max(1, scale - (scale >= 5 ? 1 : 0));
      context.fillRect(px, pz, size, size);
    }
    context.fillStyle = "rgba(225,235,248,.72)"; context.font = "9px system-ui, sans-serif"; context.textAlign = "left";
    context.fillText(`X ${minX} to ${maxX}`, 7, height - 7); context.textAlign = "right"; context.fillText(`Z ${minZ} to ${maxZ}`, width - 7, height - 7);
  }

  function renderLayers() {
    layersNode.replaceChildren();
    const allButton = document.createElement("button"); allButton.type = "button"; allButton.className = "ptet-layer"; allButton.dataset.layer = "all";
    allButton.setAttribute("aria-pressed", String(activeLayer === null)); allButton.textContent = `All (${parts.length})`; layersNode.appendChild(allButton);
    for (const layer of layers) {
      const button = document.createElement("button"); button.type = "button"; button.className = "ptet-layer"; button.dataset.layer = String(layer.y);
      button.setAttribute("aria-pressed", String(activeLayer === layer.y)); button.textContent = `Y ${layer.y} · ${layer.parts}`;
      button.style.borderLeft = `4px solid ${layerColor(layer.y)}`; layersNode.appendChild(button);
    }
  }

  function renderParts() {
    partsNode.replaceChildren();
    const filtered = activeLayer === null ? parts : parts.filter(part => part.cells.some(cell => cell.y === activeLayer));
    const counts = new Map();
    for (const part of filtered) { const label = `${part.category} / ${part.id}`; const current = counts.get(label) || { count: 0, id: part.id }; current.count++; counts.set(label, current); }
    const rows = [...counts.entries()].sort((a,b) => b[1].count - a[1].count || a[0].localeCompare(b[0]));
    partsTitleNode.textContent = activeLayer === null ? "Track pieces" : `Pieces on Y ${activeLayer}`;
    if (!rows.length) { const empty = document.createElement("div"); empty.className = "ptet-empty"; empty.textContent = "No pieces on this layer."; partsNode.appendChild(empty); return; }
    for (const [label, info] of rows.slice(0, 24)) {
      const row = document.createElement("div"); row.className = "ptet-item";
      const name = document.createElement("span"); name.className = "ptet-name";
      const swatch = document.createElement("span"); swatch.className = "ptet-swatch"; swatch.style.background = partColor(info.id);
      const text = document.createElement("span"); text.textContent = label; text.title = label; name.append(swatch, text);
      const count = document.createElement("span"); count.className = "ptet-count"; count.textContent = String(info.count);
      row.append(name, count); partsNode.appendChild(row);
    }
    if (rows.length > 24) { const more = document.createElement("div"); more.className = "ptet-muted"; more.textContent = `And ${rows.length - 24} more part types.`; partsNode.appendChild(more); }
  }

  function render() {
    const visibleCells = activeLayer === null ? cells : cells.filter(cell => cell.y === activeLayer);
    activeLayerNode.textContent = activeLayer === null ? "All heights" : `Y ${activeLayer}`;
    statsNode.textContent = `${parts.length} pieces · ${cells.length} occupied cells · ${layers.length} height layers · ${visibleCells.length} cells shown`;
    renderLayers(); renderParts(); drawMap();
  }

  function refresh() {
    if (disposed) return;
    try {
      const snapshot = readTrackSnapshot(trackManager, partCatalog); parts = snapshot.parts; cells = snapshot.cells;
      const perLayer = new Map();
      for (const cell of cells) { if (!perLayer.has(cell.y)) perLayer.set(cell.y, new Set()); perLayer.get(cell.y).add(cell.part); }
      layers = [...perLayer.entries()].map(([y, layerParts]) => ({ y, parts: layerParts.size })).sort((a,b) => a.y - b.y);
      if (activeLayer !== null && !perLayer.has(activeLayer)) activeLayer = null;
      render();
    } catch (error) { console.error(`[${MOD_ID}] Minimap refresh failed:`, error); statsNode.textContent = "Could not read the current track. See Console for details."; }
  }

  function setVisible(nextVisible) {
    visible = Boolean(nextVisible); panel.hidden = !visible;
    if (visible) { refresh(); if (refreshTimer === null) refreshTimer = window.setInterval(refresh, 1200); }
    else if (refreshTimer !== null) { window.clearInterval(refreshTimer); refreshTimer = null; }
  }

  panel.addEventListener("click", event => {
    const button = event.target?.closest?.("button"); if (!button || !panel.contains(button)) return;
    if (button.dataset.action === "hide") { setVisible(false); return; }
    if (button.dataset.layer !== undefined) { activeLayer = button.dataset.layer === "all" ? null : Number(button.dataset.layer); render(); }
  });
  if (typeof ResizeObserver !== "undefined") { resizeObserver = new ResizeObserver(() => { if (visible) drawMap(); }); resizeObserver.observe(canvas); }

  function dispose() {
    if (disposed) return; disposed = true;
    if (refreshTimer !== null) window.clearInterval(refreshTimer);
    resizeObserver?.disconnect(); panel.remove();
  }
  return { show: () => setVisible(true), hide: () => setVisible(false), toggle: () => setVisible(!visible), refresh, dispose };
}

class PolyTrackEditorToolkit extends PolyMod {
  init = async (_pml) => {
    const state = {
      initialized: true, version: "0.3.0", editorAttached: false, panel: null,
      attach: (_editor, trackManager, partCatalog) => {
        console.info(`[${MOD_ID}] Editor constructor hook fired.`, { hasTrackManager: typeof trackManager?.getTrackData === "function", hasPartCatalog: typeof partCatalog?.getPart === "function" });
        try {
          state.panel?.dispose?.();
          state.panel = mountEditorPanel(trackManager, partCatalog);
          state.editorAttached = true;
          console.info(`[${MOD_ID}] Editor attached. F8 opens the live minimap.`);
        } catch (error) { state.editorAttached = false; console.error(`[${MOD_ID}] Could not attach minimap to editor:`, error); }
      },
      toggle: () => {
        if (!state.panel) { console.info(`[${MOD_ID}] Open a track in the editor before using the minimap.`); return; }
        state.panel.toggle();
      }
    };
    window.__polyTrackEditorToolkit = state;
    this.keyHandler = (event) => {
      if (event.code !== "F8" || event.repeat) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select, [role='textbox']"))) return;
      event.preventDefault(); event.stopPropagation(); state.toggle();
    };
    document.addEventListener("keydown", this.keyHandler, true);

    // In PolyTrack 0.6.3 the editor constructor stores its track manager in `o`
    // and the part catalog in `a`. Insert after both fields are assigned.
    const injected = "window.__polyTrackEditorToolkit && window.__polyTrackEditorToolkit.attach(this, o, a),";
    _pml.registerChunkMixin(EDITOR_CHUNK, { type: MixinType.INSERT, token: EDITOR_ATTACH_TOKEN, func: injected });
    console.info(`[${MOD_ID}] INIT_OK — editor minimap integration registered; press F8 in the editor.`);
  };
}

export let polyMod = new PolyTrackEditorToolkit();
