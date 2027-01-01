import { PolyMod, MixinType } from "https://cdn.polymodloader.com/pml/PolyModLoader/0.6.3/PolyTypes.js";

const MOD_ID = "polytrack-editor-toolkit-v4";
const PANEL_ID = "ptet-v5-panel";
const STYLE_ID = "ptet-v5-style";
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
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = [
    "#" + PANEL_ID + "{position:fixed;top:56px;right:14px;z-index:2147483600;width:min(410px,calc(100vw - 24px));max-height:calc(100vh - 72px);overflow:auto;padding:12px;color:#edf2f8;background:rgba(15,22,37,.97);border:1px solid #536984;border-radius:11px;box-shadow:0 12px 38px #0009;font:12px/1.45 system-ui,Arial,sans-serif;pointer-events:auto;backdrop-filter:blur(8px)}",
    "#" + PANEL_ID + "[hidden]{display:none!important}#" + PANEL_ID + " *{box-sizing:border-box}#" + PANEL_ID + " button{font:inherit;color:inherit;cursor:pointer;border:1px solid #53647b;border-radius:6px;background:#29384e;padding:5px 8px}#" + PANEL_ID + " button:hover{background:#3a506d}#" + PANEL_ID + " button:disabled{opacity:.35;cursor:not-allowed}#" + PANEL_ID + " button:focus-visible{outline:2px solid #9dc8ff;outline-offset:1px}",
    "#" + PANEL_ID + " .head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:9px}#" + PANEL_ID + " .title{font-size:14px;font-weight:700}#" + PANEL_ID + " .sub{font-size:10px;color:#aab8ca}#" + PANEL_ID + " .head-right{display:flex;align-items:center;gap:9px}#" + PANEL_ID + " .connection{display:inline-flex;align-items:center;gap:5px;font-size:10px;white-space:nowrap;color:#c4cfdf}#" + PANEL_ID + " .connection-dot{width:8px;height:8px;border-radius:50%;background:#d5a74e;box-shadow:0 0 7px currentColor}#" + PANEL_ID + " .connection[data-state=connected]{color:#86d6a0}#" + PANEL_ID + " .connection[data-state=connected] .connection-dot{background:#55d889}#" + PANEL_ID + " .connection[data-state=disconnected]{color:#f18a8a}#" + PANEL_ID + " .connection[data-state=disconnected] .connection-dot{background:#f06464}#" + PANEL_ID + " .section{margin-top:11px}#" + PANEL_ID + " .label{display:flex;justify-content:space-between;gap:8px;margin-bottom:5px;font-weight:700;color:#e3eaf4}#" + PANEL_ID + " .muted{font-size:10px;color:#aab8ca;font-weight:400}",
    "#" + PANEL_ID + " canvas{display:block;width:100%;height:230px;border:1px solid #3c4d64;border-radius:7px;background:#0b111b;touch-action:none;cursor:crosshair}#" + PANEL_ID + " .stats{margin-top:5px;color:#afbdd0;font-size:10px}",
    "#" + PANEL_ID + " .row{display:flex;flex-wrap:wrap;gap:5px}#" + PANEL_ID + " .row button{font-size:10px}#" + PANEL_ID + " .layers{display:flex;flex-wrap:wrap;gap:5px;max-height:88px;overflow:auto}#" + PANEL_ID + " .layer{padding:5px 7px;font-size:10px}#" + PANEL_ID + " .layer[aria-pressed=true]{background:#456d99;border-color:#94bce8;color:#fff}",
    "#" + PANEL_ID + " .parts{display:flex;flex-direction:column;gap:4px;max-height:150px;overflow:auto}#" + PANEL_ID + " .part{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:5px 7px}#" + PANEL_ID + " .part[aria-pressed=true]{border-color:#9dc8ff;background:#344d6d}#" + PANEL_ID + " .part-name{display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#" + PANEL_ID + " .swatch{flex:0 0 8px;width:8px;height:8px;border-radius:2px}#" + PANEL_ID + " .count{color:#bdcada;font-variant-numeric:tabular-nums}",
    "#" + PANEL_ID + " .details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}#" + PANEL_ID + " .detail{padding:6px 7px;background:#ffffff0b;border-radius:5px;min-width:0}#" + PANEL_ID + " .detail-label{display:block;color:#9eafc5;font-size:9px}#" + PANEL_ID + " .detail-value{display:block;color:#e3eaf4;overflow-wrap:anywhere;font-size:11px}",
    "#" + PANEL_ID + " .status{min-height:17px;margin-top:6px;color:#91c9df;font-size:10px}#" + PANEL_ID + " .empty{padding:9px;color:#aab8ca;text-align:center}#" + PANEL_ID + " .footer{margin-top:10px;padding-top:8px;border-top:1px solid #ffffff20;color:#97a9c1;font-size:10px}",
    "#" + PANEL_ID + " .map-controls{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:5px 0}#" + PANEL_ID + " .map-controls button{min-width:28px;padding:3px 7px;font-size:11px}#" + PANEL_ID + " .zoom-label{min-width:42px;text-align:center;color:#bfccdc;font-size:10px;font-variant-numeric:tabular-nums}",
    "#" + PANEL_ID + ".expanded{width:min(1100px,calc(100vw - 32px));max-height:calc(100vh - 32px);top:16px;right:16px}#" + PANEL_ID + ".expanded canvas{height:min(68vh,750px)}"
  ].join("\n");
  document.head.appendChild(style);
}

function readTrackSnapshot(trackManager, partCatalog) {
  const trackData = trackManager && typeof trackManager.getTrackData === "function" ? trackManager.getTrackData() : null;
  if (!trackData || typeof trackData.forEachPart !== "function") throw new Error("The editor did not provide a readable track snapshot.");
  const parts = [];
  const cells = [];
  trackData.forEachPart((x, y, z, id, rotation, rotationAxis, color, checkpointOrder, startOrder) => {
    const part = {
      key: parts.length, id: String(id), x: Number(x) || 0, y: Number(y) || 0, z: Number(z) || 0,
      rotation, rotationAxis, color, checkpointOrder, startOrder, category: "Other", cells: []
    };
    let configuration = null;
    try {
      const definition = partCatalog && typeof partCatalog.getPart === "function" ? partCatalog.getPart(id) : null;
      configuration = definition && definition.configuration ? definition.configuration : null;
      if (configuration && configuration.category != null) part.category = String(configuration.category);
    } catch (error) { console.warn("[" + MOD_ID + "] Could not read part definition for " + id + ".", error); }
    let footprintRead = false;
    try {
      const footprint = configuration && configuration.tiles && typeof configuration.tiles.rotated === "function"
        ? configuration.tiles.rotated(rotation, rotationAxis) : null;
      if (footprint && typeof footprint.forEach === "function") {
        footprint.forEach((dx, dy, dz) => {
          if (![dx, dy, dz].every(Number.isFinite)) return;
          const cell = { x: part.x + dx, y: part.y + dy, z: part.z + dz, part };
          part.cells.push(cell); cells.push(cell); footprintRead = true;
        });
      }
    } catch (error) { console.warn("[" + MOD_ID + "] Could not calculate tile footprint for " + id + ".", error); }
    if (!footprintRead) {
      const cell = { x: part.x, y: part.y, z: part.z, part };
      part.cells.push(cell); cells.push(cell);
    }
    parts.push(part);
  });
  return { parts, cells };
}

function mountEditorPanel(editor, trackManager, partCatalog) {
  addStyles();
  document.getElementById(PANEL_ID)?.remove();

  const panel = document.createElement("aside");
  panel.id = PANEL_ID;
  panel.hidden = true;
  panel.innerHTML = [
    '<div class="head"><div><div class="title">PolyTrack Editor Toolkit</div><div class="sub">Minimap · selection · object inspector · native clipboard</div></div><div class="head-right"><div class="connection" data-role="connection" data-state="connecting" aria-live="polite"><span class="connection-dot"></span><span data-role="connection-label">Connecting…</span></div><button type="button" data-action="hide" title="Hide panel">×</button></div></div>',
    '<section class="section"><div class="label"><span>Track map</span><span class="muted" data-role="active-layer">All heights</span></div><div class="map-controls"><button type="button" data-action="zoom-out" title="Zoom out">−</button><span class="zoom-label" data-role="zoom">100%</span><button type="button" data-action="zoom-in" title="Zoom in">+</button><button type="button" data-action="zoom-fit" title="Fit map">Fit</button><button type="button" data-action="expand-map">Expand</button><span class="muted">Wheel zoom · Middle-drag or Shift-drag to pan</span></div><canvas data-role="map" aria-label="Top-down track map"></canvas><div class="stats" data-role="stats">Waiting for track data…</div></section>',
    '<section class="section"><div class="label"><span>Area selection</span><span class="muted" data-role="selection-count">No selection</span></div><div class="row"><button type="button" data-action="select-mode" aria-pressed="false">Drag to select</button><button type="button" data-action="clear-selection">Clear</button><button type="button" data-action="copy" disabled>Copy selected</button><button type="button" data-action="cut" disabled>Cut selected</button><button type="button" data-action="paste" disabled>Place at 3D cursor</button></div><div class="status" data-role="status">Choose Drag to select, then drag a rectangle on the minimap.</div></section>',
    '<section class="section"><div class="label"><span>Height layers</span><span class="muted">Map filter</span></div><div class="layers" data-role="layers"></div></section>',
    '<section class="section"><div class="label"><span data-role="parts-title">Track pieces</span><span class="muted">Select an item to inspect it</span></div><div class="parts" data-role="parts"></div></section>',
    '<section class="section"><div class="label"><span>Selected object</span><button type="button" data-action="focus" disabled>Focus in 3D</button></div><div class="details" data-role="details"></div><div class="row" style="margin-top:6px"><button type="button" data-action="undo">Undo</button><button type="button" data-action="redo">Redo</button></div></section>',
    '<div class="footer">F8 toggles the panel · Wheel zooms · Middle-drag or Shift-drag pans · Drag to select · Fit resets map view.</div>'
  ].join("");
  document.body.appendChild(panel);

  const canvas = panel.querySelector('[data-role="map"]');
  const connectionNode = panel.querySelector('[data-role="connection"]');
  const connectionLabelNode = panel.querySelector('[data-role="connection-label"]');
  const statsNode = panel.querySelector('[data-role="stats"]');
  const zoomLabelNode = document.createElement("span");
  zoomLabelNode.dataset.role = "zoom";
  zoomLabelNode.textContent = "100%";
  const layersNode = panel.querySelector('[data-role="layers"]');
  const partsNode = panel.querySelector('[data-role="parts"]');
  const detailsNode = panel.querySelector('[data-role="details"]');
  const activeLayerNode = panel.querySelector('[data-role="active-layer"]');
  const partsTitleNode = panel.querySelector('[data-role="parts-title"]');
  const selectionCountNode = panel.querySelector('[data-role="selection-count"]');
  const statusNode = panel.querySelector('[data-role="status"]');
  const selectModeButton = panel.querySelector('[data-action="select-mode"]');
  const copyButton = panel.querySelector('[data-action="copy"]');
  const cutButton = panel.querySelector('[data-action="cut"]');
  const pasteButton = panel.querySelector('[data-action="paste"]');
  const focusButton = panel.querySelector('[data-action="focus"]');

  let parts = [];
  let cells = [];
  let layers = [];
  let activeLayer = null;
  let visible = false;
  let disposed = false;
  let refreshTimer = null;
  let resizeObserver = null;
  let selectMode = false;
  let dragStart = null;
  let dragCurrent = null;
  let selectionBounds = null;
  let selectedParts = [];
  let selectedPart = null;
  let mapLayout = null;
  let mapZoom = 1;
  let mapPanX = 0;
  let mapPanY = 0;
  let panStart = null;
  let statusMessage = "";
  let connectionState = "connecting";

  function setConnectionState(nextState, message) {
    connectionState = nextState;
    connectionNode.dataset.state = nextState;
    connectionLabelNode.textContent = message;
    connectionNode.title = message;
  }

  function setStatus(message) { statusMessage = message || ""; statusNode.textContent = statusMessage; }

  function visibleParts() {
    return activeLayer === null ? parts : parts.filter(part => part.cells.some(cell => cell.y === activeLayer));
  }

  function partWithinSelection(part, bounds) {
    return part.cells.some(cell =>
      cell.x >= bounds.minX && cell.x <= bounds.maxX &&
      cell.z >= bounds.minZ && cell.z <= bounds.maxZ &&
      cell.y >= bounds.minY && cell.y <= bounds.maxY
    );
  }

  function updateSelection() {
    selectedParts = selectionBounds ? parts.filter(part => partWithinSelection(part, selectionBounds)) : [];
    if (selectedPart && !parts.includes(selectedPart)) selectedPart = null;
    selectionCountNode.textContent = selectionBounds
      ? selectedParts.length + " pieces selected"
      : "No selection";
    copyButton.disabled = selectedParts.length === 0;
    cutButton.disabled = selectedParts.length === 0;
    const shownCells = activeLayer === null ? cells : cells.filter(cell => cell.y === activeLayer);
    statsNode.textContent = parts.length + " pieces · " + cells.length + " occupied tiles · " + layers.length + " heights · " + shownCells.length + " visible tiles";
    renderParts();
    renderDetails();
    drawMap();
  }

  function mapPoint(event) {
    if (!mapLayout) return null;
    const rect = canvas.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const pz = event.clientY - rect.top;
    const x = Math.floor((px - mapLayout.originX) / mapLayout.scale + mapLayout.minX);
    const z = Math.floor((pz - mapLayout.originZ) / mapLayout.scale + mapLayout.minZ);
    return {
      x: Math.max(mapLayout.minX, Math.min(mapLayout.maxX, x)),
      z: Math.max(mapLayout.minZ, Math.min(mapLayout.maxZ, z))
    };
  }

  function drawMap() {
    if (!canvas.isConnected) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const context = canvas.getContext("2d");
    if (!context) return;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.fillStyle = "#0b111b";
    context.fillRect(0, 0, width, height);

    if (cells.length === 0) {
      mapLayout = null;
      context.fillStyle = "#aab8ca";
      context.font = "12px system-ui, sans-serif";
      context.textAlign = "center";
      context.fillText("Track is empty", width / 2, height / 2);
      return;
    }

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const cell of cells) {
      minX = Math.min(minX, cell.x); maxX = Math.max(maxX, cell.x);
      minZ = Math.min(minZ, cell.z); maxZ = Math.max(maxZ, cell.z);
    }
    const spanX = Math.max(1, maxX - minX + 1);
    const spanZ = Math.max(1, maxZ - minZ + 1);
    const pad = 14;
    const fitScale = Math.max(0.1, Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanZ));
    const scale = fitScale * mapZoom;
    const mapWidth = spanX * scale;
    const mapHeight = spanZ * scale;
    const originX = (width - mapWidth) / 2 + mapPanX;
    const originZ = (height - mapHeight) / 2 + mapPanY;
    mapLayout = { minX, maxX, minZ, maxZ, scale, originX, originZ };

    // Keep a visible tile grid at every zoom level. For very large tracks,
    // group minor tile boundaries so the grid stays legible instead of vanishing.
    const gridStep = scale >= 3 ? 1 : Math.max(1, Math.ceil(3 / scale));
    const drawGridLine = (x, z, major) => {
      context.strokeStyle = major ? "rgba(220,235,255,.28)" : "rgba(220,235,255,.15)";
      context.lineWidth = major ? 1 : 0.7;
      context.beginPath();
      if (x !== null) { const px = originX + x * scale; context.moveTo(px, originZ); context.lineTo(px, originZ + mapHeight); }
      else { const pz = originZ + z * scale; context.moveTo(originX, pz); context.lineTo(originX + mapWidth, pz); }
      context.stroke();
    };
    const shownCells = activeLayer === null ? cells : cells.filter(cell => cell.y === activeLayer);
    for (const cell of shownCells) {
      const px = originX + (cell.x - minX) * scale;
      const pz = originZ + (cell.z - minZ) * scale;
      context.fillStyle = activeLayer === null ? layerColor(cell.y) : partColor(cell.part.id);
      context.fillRect(px, pz, Math.max(1, scale - (scale >= 5 ? 1 : 0)), Math.max(1, scale - (scale >= 5 ? 1 : 0)));
    }

    // Draw grid lines over tile colors so cell boundaries remain visible.
    for (let x = 0; x <= spanX; x += gridStep) drawGridLine(x, null, x % (gridStep * 4) === 0);
    if (spanX % gridStep !== 0) drawGridLine(spanX, null, true);
    for (let z = 0; z <= spanZ; z += gridStep) drawGridLine(null, z, z % (gridStep * 4) === 0);
    if (spanZ % gridStep !== 0) drawGridLine(null, spanZ, true);

    if (selectedPart) {
      context.strokeStyle = "#ffffff";
      context.lineWidth = 2;
      for (const cell of selectedPart.cells) {
        if (activeLayer !== null && cell.y !== activeLayer) continue;
        const px = originX + (cell.x - minX) * scale;
        const pz = originZ + (cell.z - minZ) * scale;
        context.strokeRect(px + 1, pz + 1, Math.max(1, scale - 2), Math.max(1, scale - 2));
      }
    }

    if (selectionBounds) {
      const left = originX + (selectionBounds.minX - minX) * scale;
      const top = originZ + (selectionBounds.minZ - minZ) * scale;
      const w = (selectionBounds.maxX - selectionBounds.minX + 1) * scale;
      const h = (selectionBounds.maxZ - selectionBounds.minZ + 1) * scale;
      context.fillStyle = "rgba(105,174,255,.20)";
      context.fillRect(left, top, w, h);
      context.strokeStyle = "#a5d0ff";
      context.lineWidth = 2;
      context.setLineDash([5, 3]);
      context.strokeRect(left, top, w, h);
      context.setLineDash([]);
    } else if (dragStart && dragCurrent) {
      const leftCell = Math.min(dragStart.x, dragCurrent.x);
      const topCell = Math.min(dragStart.z, dragCurrent.z);
      const rightCell = Math.max(dragStart.x, dragCurrent.x);
      const bottomCell = Math.max(dragStart.z, dragCurrent.z);
      const left = originX + (leftCell - minX) * scale;
      const top = originZ + (topCell - minZ) * scale;
      const w = (rightCell - leftCell + 1) * scale;
      const h = (bottomCell - topCell + 1) * scale;
      context.fillStyle = "rgba(105,174,255,.16)";
      context.fillRect(left, top, w, h);
      context.strokeStyle = "#a5d0ff";
      context.lineWidth = 2;
      context.setLineDash([5, 3]);
      context.strokeRect(left, top, w, h);
      context.setLineDash([]);
    }

    context.fillStyle = "rgba(225,235,248,.72)";
    context.font = "9px system-ui, sans-serif";
    context.textAlign = "left";
    context.fillText("X " + minX + " to " + maxX, 7, height - 7);
    context.textAlign = "right";
    context.fillText("Z " + minZ + " to " + maxZ, width - 7, height - 7);
  }

  function renderLayers() {
    layersNode.replaceChildren();
    const allButton = document.createElement("button");
    allButton.type = "button";
    allButton.className = "layer";
    allButton.dataset.layer = "all";
    allButton.setAttribute("aria-pressed", String(activeLayer === null));
    allButton.textContent = "All (" + parts.length + ")";
    layersNode.appendChild(allButton);
    for (const layer of layers) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "layer";
      button.dataset.layer = String(layer.y);
      button.setAttribute("aria-pressed", String(activeLayer === layer.y));
      button.textContent = "Y " + layer.y + " · " + layer.parts;
      button.style.borderLeft = "4px solid " + layerColor(layer.y);
      layersNode.appendChild(button);
    }
  }

  function renderParts() {
    partsNode.replaceChildren();
    const filtered = visibleParts();
    partsTitleNode.textContent = activeLayer === null ? "Track pieces (" + filtered.length + ")" : "Pieces on Y " + activeLayer + " (" + filtered.length + ")";
    const sorted = filtered.slice().sort((a,b) => a.y - b.y || a.z - b.z || a.x - b.x || a.id.localeCompare(b.id));
    if (sorted.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "No pieces to show on this height.";
      partsNode.appendChild(empty);
      return;
    }
    for (const part of sorted.slice(0, 120)) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "part";
      button.dataset.partKey = String(part.key);
      button.setAttribute("aria-pressed", String(selectedPart === part));
      const name = document.createElement("span");
      name.className = "part-name";
      const swatch = document.createElement("span");
      swatch.className = "swatch";
      swatch.style.background = partColor(part.id);
      const label = document.createElement("span");
      label.textContent = part.id + " · (" + part.x + ", " + part.y + ", " + part.z + ")";
      name.append(swatch, label);
      const count = document.createElement("span");
      count.className = "count";
      count.textContent = part.category;
      button.append(name, count);
      partsNode.appendChild(button);
    }
    if (sorted.length > 120) {
      const more = document.createElement("div");
      more.className = "muted";
      more.textContent = "Showing first 120 of " + sorted.length + " pieces. Use layer filters to narrow the list.";
      partsNode.appendChild(more);
    }
  }

  function detail(label, value) {
    const cell = document.createElement("div");
    cell.className = "detail";
    const title = document.createElement("span");
    title.className = "detail-label";
    title.textContent = label;
    const content = document.createElement("span");
    content.className = "detail-value";
    content.textContent = value == null ? "—" : String(value);
    cell.append(title, content);
    detailsNode.appendChild(cell);
  }

  function renderDetails() {
    detailsNode.replaceChildren();
    if (!selectedPart) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Select a piece in the list or on the minimap.";
      detailsNode.appendChild(empty);
      focusButton.disabled = true;
      return;
    }
    detail("Part ID", selectedPart.id);
    detail("Category", selectedPart.category);
    detail("Position", selectedPart.x + ", " + selectedPart.y + ", " + selectedPart.z);
    detail("Rotation", selectedPart.rotation);
    detail("Rotation axis", selectedPart.rotationAxis);
    detail("Color", selectedPart.color);
    detail("Checkpoint order", selectedPart.checkpointOrder);
    detail("Start order", selectedPart.startOrder);
    focusButton.disabled = !editor || typeof editor.__ptetFocusAt !== "function";
  }

  function render() {
    const shownCells = activeLayer === null ? cells : cells.filter(cell => cell.y === activeLayer);
    activeLayerNode.textContent = activeLayer === null ? "All heights" : "Y " + activeLayer;
    statsNode.textContent = parts.length + " pieces · " + cells.length + " occupied tiles · " + layers.length + " heights · " + shownCells.length + " visible tiles";
    zoomLabelNode.textContent = Math.round(mapZoom * 100) + "%";
    const zoomLabelInHeader = panel.querySelector('[data-role="zoom"]');
    if (zoomLabelInHeader) zoomLabelInHeader.textContent = zoomLabelNode.textContent;
    renderLayers();
    renderParts();
    renderDetails();
    drawMap();
  }

  function refresh() {
    if (disposed) return;
    try {
      const snapshot = readTrackSnapshot(trackManager, partCatalog);
      setConnectionState("connected", "Editor connected");
      parts = snapshot.parts;
      cells = snapshot.cells;
      const perLayer = new Map();
      for (const cell of cells) {
        if (!perLayer.has(cell.y)) perLayer.set(cell.y, new Set());
        perLayer.get(cell.y).add(cell.part);
      }
      layers = Array.from(perLayer.entries()).map(entry => ({ y: entry[0], parts: entry[1].size })).sort((a,b) => a.y - b.y);
      if (activeLayer !== null && !perLayer.has(activeLayer)) activeLayer = null;
      if (selectedPart) {
        selectedPart = parts.find(part => part.id === selectedPart.id && part.x === selectedPart.x && part.y === selectedPart.y && part.z === selectedPart.z) || null;
      }
      if (selectionBounds) updateSelection();
      else render();
    } catch (error) {
      console.error("[" + MOD_ID + "] Track refresh failed:", error);
      setConnectionState("disconnected", "Editor data unavailable");
      statsNode.textContent = "Could not read the track snapshot. Check Console.";
    }
  }

  function setVisible(nextVisible) {
    visible = Boolean(nextVisible);
    panel.hidden = !visible;
    if (visible) {
      refresh();
      if (refreshTimer === null) refreshTimer = window.setInterval(refresh, 1200);
    } else if (refreshTimer !== null) {
      window.clearInterval(refreshTimer);
      refreshTimer = null;
    }
  }

  function clearSelection() {
    selectionBounds = null;
    selectedParts = [];
    selectedPart = null;
    dragStart = null;
    dragCurrent = null;
    selectionCountNode.textContent = "No selection";
    setStatus("Selection cleared.");
    render();
  }

  function setSelectMode(enabled) {
    selectMode = Boolean(enabled);
    selectModeButton.setAttribute("aria-pressed", String(selectMode));
    selectModeButton.textContent = selectMode ? "Selection mode ON" : "Drag to select";
    canvas.style.cursor = selectMode ? "crosshair" : "pointer";
    setStatus(selectMode ? "Drag a rectangle across the minimap to select track pieces." : "Selection mode off. Click a map tile or a piece in the list to inspect it.");
  }

  function finishAreaSelection(start, end) {
    if (!mapLayout) return;
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    const minZ = Math.min(start.z, end.z);
    const maxZ = Math.max(start.z, end.z);
    let minY, maxY;
    if (activeLayer !== null) {
      minY = activeLayer;
      maxY = activeLayer;
    } else if (cells.length) {
      minY = cells.reduce((minimum, cell) => Math.min(minimum, cell.y), Infinity);
      maxY = cells.reduce((maximum, cell) => Math.max(maximum, cell.y), -Infinity);
    } else {
      minY = 0; maxY = 0;
    }
    selectionBounds = { minX, maxX, minY, maxY, minZ, maxZ };
    selectedPart = null;
    updateSelection();
    setSelectMode(false);
    setStatus(selectedParts.length + " pieces selected in X " + minX + "–" + maxX + ", Y " + minY + "–" + maxY + ", Z " + minZ + "–" + maxZ + ".");
  }

  canvas.addEventListener("wheel", event => {
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const oldZoom = mapZoom;
    const nextZoom = Math.max(0.25, Math.min(8, oldZoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15)));
    const ratio = nextZoom / oldZoom;
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    mapPanX = px - rect.width / 2 - (px - rect.width / 2 - mapPanX) * ratio;
    mapPanY = py - rect.height / 2 - (py - rect.height / 2 - mapPanY) * ratio;
    mapZoom = nextZoom;
    render();
  }, { passive: false });

  canvas.addEventListener("pointerdown", event => {
    if (event.button === 1 || (event.button === 0 && event.shiftKey)) {
      event.preventDefault();
      panStart = { x: event.clientX, y: event.clientY, panX: mapPanX, panY: mapPanY };
      try { canvas.setPointerCapture(event.pointerId); } catch {}
      return;
    }
    if (event.button !== 0) return;
    const point = mapPoint(event);
    if (!point) return;
    if (selectMode) {
      event.preventDefault();
      dragStart = point;
      dragCurrent = point;
      try { canvas.setPointerCapture(event.pointerId); } catch {}
      drawMap();
    } else {
      const cell = (activeLayer === null ? cells : cells.filter(item => item.y === activeLayer))
        .find(item => item.x === point.x && item.z === point.z);
      if (cell) {
        selectedPart = cell.part;
        renderParts();
        renderDetails();
        drawMap();
      }
    }
  });
  canvas.addEventListener("pointermove", event => {
    if (panStart) {
      mapPanX = panStart.panX + event.clientX - panStart.x;
      mapPanY = panStart.panY + event.clientY - panStart.y;
      drawMap();
      return;
    }
    if (!dragStart) return;
    dragCurrent = mapPoint(event);
    drawMap();
  });
  canvas.addEventListener("pointerup", event => {
    if (panStart) {
      panStart = null;
      drawMap();
      return;
    }
    if (!dragStart) return;
    const end = mapPoint(event) || dragCurrent || dragStart;
    const start = dragStart;
    dragStart = null;
    dragCurrent = null;
    finishAreaSelection(start, end);
  });
  canvas.addEventListener("pointercancel", () => {
    panStart = null;
    dragStart = null;
    dragCurrent = null;
    drawMap();
  });
  canvas.addEventListener("auxclick", event => {
    if (event.button === 1) event.preventDefault();
  });

  function selectToolBounds(cut) {
    if (!selectionBounds || selectedParts.length === 0) {
      setStatus("Select an area on the minimap first.");
      return;
    }
    if (!editor || typeof editor.__ptetSelectBounds !== "function") {
      setStatus("Native area selection is not connected to the editor.");
      return;
    }
    try {
      const b = selectionBounds;
      const selectedCount = selectedParts.length;
      editor.__ptetSelectBounds(b.minX, b.minY, b.minZ, b.maxX, b.maxY, b.maxZ, Boolean(cut));
      if (cut) {
        setStatus("Cut " + selectedCount + " selected pieces. PolyTrack added the cut to its undo history; move the pointer over the 3D view and click to paste.");
        selectionBounds = null;
        selectedParts = [];
        selectedPart = null;
      } else {
        setStatus("Copied " + selectedCount + " selected pieces. Move the pointer over the 3D view and click to place, or use Place at 3D cursor.");
      }
      refresh();
      updatePasteAvailability();
    } catch (error) {
      console.error("[" + MOD_ID + "] Native selection failed:", error);
      setStatus("Copy/cut failed. See Console for details.");
    }
  }

  function updatePasteAvailability() {
    try {
      pasteButton.disabled = !(editor && typeof editor.__ptetHasClipboard === "function" && editor.__ptetHasClipboard());
    } catch { pasteButton.disabled = true; }
  }

  function pasteAtCursor() {
    if (!editor || typeof editor.__ptetPasteAtCursor !== "function") {
      setStatus("Native paste is not connected.");
      return;
    }
    try {
      if (editor.__ptetHasClipboard && !editor.__ptetHasClipboard()) {
        setStatus("Nothing is copied or cut yet.");
        return;
      }
      editor.__ptetPasteAtCursor();
      setStatus("Paste command sent to PolyTrack at the last 3D cursor position.");
      window.setTimeout(refresh, 120);
      updatePasteAvailability();
    } catch (error) {
      console.error("[" + MOD_ID + "] Paste failed:", error);
      setStatus("Paste failed. See Console for details.");
    }
  }

  function focusSelected() {
    if (!selectedPart || !editor || typeof editor.__ptetFocusAt !== "function") return;
    try {
      editor.__ptetFocusAt(selectedPart.x, selectedPart.y, selectedPart.z);
      setStatus("3D camera focused on " + selectedPart.id + ".");
    } catch (error) {
      console.error("[" + MOD_ID + "] Camera focus failed:", error);
      setStatus("Camera focus failed. See Console for details.");
    }
  }

  function clickNativeToolbar(iconName, label) {
    const root = document.getElementById("ui") || document;
    const images = root.querySelectorAll(".mini-toolbar-container img");
    for (const image of images) {
      const src = image.getAttribute("src") || "";
      if (src.endsWith(iconName)) {
        const button = image.closest("button");
        if (button && !button.disabled) {
          button.click();
          setStatus(label + " activated in PolyTrack.");
          return;
        }
      }
    }
    setStatus("Could not find the native " + label.toLowerCase() + " button.");
  }

  panel.addEventListener("click", event => {
    const button = event.target && event.target.closest ? event.target.closest("button") : null;
    if (!button || !panel.contains(button)) return;
    const action = button.dataset.action;
    if (button.dataset.layer !== undefined) {
      activeLayer = button.dataset.layer === "all" ? null : Number(button.dataset.layer);
      selectionBounds = null;
      selectedParts = [];
      selectedPart = null;
      render();
      setStatus(activeLayer === null ? "Showing all height layers on the map." : "Showing height Y " + activeLayer + " on the map.");
      return;
    }
    if (button.dataset.partKey !== undefined) {
      const key = Number(button.dataset.partKey);
      selectedPart = parts.find(part => part.key === key) || null;
      renderParts();
      renderDetails();
      drawMap();
      return;
    }
    if (action === "hide") setVisible(false);
    else if (action === "zoom-in") { mapZoom = Math.min(8, mapZoom * 1.25); render(); }
    else if (action === "zoom-out") { mapZoom = Math.max(0.25, mapZoom / 1.25); render(); }
    else if (action === "zoom-fit") { mapZoom = 1; mapPanX = 0; mapPanY = 0; render(); }
    else if (action === "expand-map") {
      const expanded = panel.classList.toggle("expanded");
      button.textContent = expanded ? "Compact" : "Expand";
      if (resizeObserver) window.requestAnimationFrame(() => drawMap());
      else window.setTimeout(drawMap, 0);
    }
    else if (action === "select-mode") setSelectMode(!selectMode);
    else if (action === "clear-selection") clearSelection();
    else if (action === "copy") selectToolBounds(false);
    else if (action === "cut") selectToolBounds(true);
    else if (action === "paste") pasteAtCursor();
    else if (action === "focus") focusSelected();
    else if (action === "undo") clickNativeToolbar("undo.svg", "Undo");
    else if (action === "redo") clickNativeToolbar("redo.svg", "Redo");
  });

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(() => { if (visible) drawMap(); });
    resizeObserver.observe(canvas);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (refreshTimer !== null) window.clearInterval(refreshTimer);
    if (resizeObserver) resizeObserver.disconnect();
    panel.remove();
  }
  return {
    show: () => setVisible(true),
    hide: () => setVisible(false),
    toggle: () => setVisible(!visible),
    refresh,
    dispose
  };
}

class PolyTrackEditorToolkit extends PolyMod {
  init = async (pml) => {
    const state = {
      initialized: true,
      version: "1.0.2",
      editorAttached: false,
      panel: null,
      editor: null,
      attach: (editor, trackManager, partCatalog) => {
        console.info("[" + MOD_ID + "] Editor constructor hook fired.", {
          hasTrackManager: !!(trackManager && typeof trackManager.getTrackData === "function"),
          hasPartCatalog: !!(partCatalog && typeof partCatalog.getPart === "function")
        });
        try {
          state.panel && state.panel.dispose();
          state.editor = editor;
          state.panel = mountEditorPanel(editor, trackManager, partCatalog);
          state.editorAttached = true;
          console.info("[" + MOD_ID + "] Editor attached. F8 opens the toolkit.");
        } catch (error) {
          state.editorAttached = false;
          console.error("[" + MOD_ID + "] Could not attach toolkit:", error);
        }
      },
      toggle: () => {
        if (!state.panel) {
          console.info("[" + MOD_ID + "] Open a track in the editor before using the toolkit.");
          return;
        }
        state.panel.toggle();
      }
    };
    window.__polyTrackEditorToolkit = state;

    try {
      pml.registerBindCategory("PolyTrack Editor Toolkit");
      pml.registerKeybind(
        "Toggle toolkit panel",
        "PTETv4_TogglePanel",
        "keydown",
        "F8",
        null,
        () => state.toggle()
      );
      console.info("[" + MOD_ID + "] PML keybind registered. Change it in PML Keybinds.");
    } catch (error) {
      console.warn("[" + MOD_ID + "] PML keybind registration failed; using F8 fallback.", error);
      this.fallbackKeyHandler = event => {
        if (event.code !== "F8" || event.repeat) return;
        const target = event.target;
        if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input,textarea,select,[role='textbox']"))) return;
        event.preventDefault();
        event.stopPropagation();
        state.toggle();
      };
      document.addEventListener("keydown", this.fallbackKeyHandler, true);
    }

    const injected = [
      "this.__ptetSelectBounds=(x0,y0,z0,x1,y1,z1,cut)=>qn.call(this,x0,y0,z0,x1,y1,z1,!!cut);",
      "this.__ptetPasteAtCursor=()=>On.call(this);",
      "this.__ptetHasClipboard=()=>null!=(0,i.gn)(this,Cn,'f')||null!=(0,i.gn)(this,Wn,'f');",
      "this.__ptetFocusAt=(x,y,z)=>{const target=new w.Pq0(x*W.A.partSize,y*W.A.partSize,z*W.A.partSize);const camera=(0,i.gn)(this,qe,'f');const controls=(0,i.gn)(this,De,'f');const offset=camera.position.clone().sub(controls.target);controls.target.copy(target);camera.position.copy(target.clone().add(offset));controls.update();};",
      "window.__polyTrackEditorToolkit && window.__polyTrackEditorToolkit.attach(this,o,a);"
    ].join("");
    pml.registerChunkMixin(EDITOR_CHUNK, {
      type: MixinType.INSERT,
      token: EDITOR_ATTACH_TOKEN,
      func: "(()=>{" + injected + "})(),"
    });
    console.info("[" + MOD_ID + "] INIT_OK — minimap, selection, clipboard, inspector, and camera tools registered.");
  };
}

export let polyMod = new PolyTrackEditorToolkit();
