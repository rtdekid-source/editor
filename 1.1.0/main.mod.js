import { PolyMod, MixinType, SettingType } from "https://cdn.polymodloader.com/cb/PolyTrackMods/PolyModLoader/0.6.3/PolyTypes.js";

const MOD_ID = "polytrack-editor-toolkit";
const PANEL_ID = "ptet-panel";
const CHUNK = "112.bundle.js";
const ATTACH_TOKEN = '(0, i.GG)(this, Jt, a, "f"),';
const COLORS = ["#65b9c9", "#e4a95c", "#9b8de1", "#7dbb83", "#db829a", "#d2c65c", "#6e9bd7", "#c78cce"];

function hash(value) {
  let n = 0;
  for (const c of String(value)) n = (n * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(n);
}
function partColor(part) { return COLORS[hash(part.id) % COLORS.length]; }
function nativeButton(icon) {
  for (const img of (document.getElementById("ui") || document).querySelectorAll(".mini-toolbar-container img")) {
    if ((img.getAttribute("src") || "").endsWith(icon)) return img.closest("button");
  }
  return null;
}

function addStyle() {
  if (document.getElementById("ptet-style")) return;
  const s = document.createElement("style");
  s.id = "ptet-style";
  s.textContent = `
    #${PANEL_ID}{position:fixed;top:52px;right:14px;z-index:2147483000;width:min(310px,calc(100vw - 20px));max-height:82vh;overflow:auto;padding:11px;border:1px solid #53647b;border-radius:10px;background:rgba(17,22,32,.97);color:#edf2f8;font:12px/1.4 Arial,sans-serif;box-shadow:0 10px 32px #0008;pointer-events:auto}
    #${PANEL_ID}[hidden]{display:none!important}#${PANEL_ID} *{box-sizing:border-box}#${PANEL_ID} button{color:inherit;font:inherit;cursor:pointer;border:1px solid #46576d;border-radius:6px;background:#283548;padding:5px 7px}#${PANEL_ID} button:hover{background:#3a506c}#${PANEL_ID} button:disabled{opacity:.35;cursor:not-allowed}
    #${PANEL_ID} .head,#${PANEL_ID} .line{display:flex;align-items:center;justify-content:space-between;gap:7px}#${PANEL_ID} .head{margin-bottom:9px}#${PANEL_ID} .title{font-size:14px;font-weight:700}#${PANEL_ID} .muted{color:#aab8ca;font-size:10px}#${PANEL_ID} .section{margin-top:10px}#${PANEL_ID} .label{margin-bottom:5px;font-weight:700;color:#dce5f1}
    #${PANEL_ID} canvas{display:block;width:100%;height:180px;border:1px solid #344255;border-radius:7px;background:#0b111a}#${PANEL_ID} .chips{display:flex;flex-wrap:wrap;gap:4px;max-height:72px;overflow:auto}#${PANEL_ID} .chips button.active{background:#426b99;border-color:#85b2e3}#${PANEL_ID} .items{max-height:100px;overflow:auto}#${PANEL_ID} .item{display:flex;justify-content:space-between;padding:3px 5px;margin:3px 0;background:#ffffff0d;border-radius:4px;gap:7px}#${PANEL_ID} .swatch{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px}#${PANEL_ID} .tools{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}#${PANEL_ID} .status{min-height:16px;margin-top:5px;color:#90c7dc;font-size:10px}
  `;
  document.head.appendChild(s);
}

function snapshotParts(trackManager, catalog) {
  const data = trackManager.getTrackData();
  if (!data || typeof data.forEachPart !== "function") throw new Error("Track snapshot is not available");
  const parts = [], cells = [];
  data.forEachPart((x, y, z, id, rotation, rotationAxis, color, checkpointOrder, startOrder) => {
    const part = { key: parts.length, x: +x || 0, y: +y || 0, z: +z || 0, id: String(id), color, checkpointOrder, startOrder, category: "Parts", cells: [] };
    let cfg = null;
    try { cfg = catalog.getPart(id)?.configuration || null; if (cfg?.category !== undefined) part.category = String(cfg.category); } catch {}
    let occupied = false;
    try {
      const offsets = cfg?.tiles?.rotated?.(rotation, rotationAxis);
      if (offsets?.forEach) offsets.forEach((dx, dy, dz) => {
        if (typeof dx !== "number" || typeof dy !== "number" || typeof dz !== "number") return;
        const cell = { x: part.x + dx, y: part.y + dy, z: part.z + dz, key: part.key, part };
        part.cells.push(cell); cells.push(cell); occupied = true;
      });
    } catch (e) { console.warn(`[${MOD_ID}] Tile footprint unavailable for ${part.id}`, e); }
    if (!occupied) { const cell = { x: part.x, y: part.y, z: part.z, key: part.key, part }; part.cells.push(cell); cells.push(cell); }
    parts.push(part);
  });
  return { parts, cells };
}

function createPanel(trackManager, catalog, showOnEntry) {
  addStyle();
  document.getElementById(PANEL_ID)?.remove();
  const panel = document.createElement("aside");
  panel.id = PANEL_ID;
  panel.hidden = true;
  panel.innerHTML = `
    <div class="head"><div><div class="title">PolyTrack Editor Toolkit</div><div class="muted">Top-down map · Y layers</div></div><div><button data-act="refresh" title="Refresh">↻</button> <button data-act="hide" title="Hide">×</button></div></div>
    <div class="section"><div class="label line"><span>Track map</span><span class="muted" data-el="layerName">All layers</span></div><canvas data-el="map" aria-label="Top-down track map"></canvas><div class="muted" data-el="stats">Reading track…</div></div>
    <div class="section"><div class="label">Height layers</div><div class="chips" data-el="layers"></div></div>
    <div class="section"><div class="label" data-el="itemsTitle">Pieces</div><div class="items" data-el="items"></div></div>
    <div class="section"><div class="label">Area copy / cut</div><div class="tools"><button data-act="copy">Copy area</button><button data-act="cut">Cut area</button><button data-act="paste" disabled>Paste</button></div><div class="muted">Copy or cut activates PolyTrack’s native area tool. Click two opposite corners in the 3D view, then paste with this button or Ctrl+V.</div><div class="status" data-el="status"></div></div>
  `;
  const root = document.getElementById("ui") || document.body;
  const map = panel.querySelector('[data-el="map"]');
  const stats = panel.querySelector('[data-el="stats"]');
  const layersEl = panel.querySelector('[data-el="layers"]');
  const itemsEl = panel.querySelector('[data-el="items"]');
  const layerName = panel.querySelector('[data-el="layerName"]');
  const itemsTitle = panel.querySelector('[data-el="itemsTitle"]');
  const status = panel.querySelector('[data-el="status"]');
  const pasteBtn = panel.querySelector('[data-act="paste"]');
  let activeLayer = null, parts = [], cells = [], layers = [], visible = false, timer = null, observer = null, disposed = false;

  function say(message) { status.textContent = message || ""; }
  function draw() {
    if (!map.isConnected) return;
    const box = map.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.floor(box.width)), h = Math.max(1, Math.floor(box.height));
    map.width = Math.floor(w * dpr); map.height = Math.floor(h * dpr);
    const ctx = map.getContext("2d"); if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#0b111a"; ctx.fillRect(0, 0, w, h);
    const shown = activeLayer === null ? cells : cells.filter(c => c.y === activeLayer);
    if (!shown.length) { ctx.fillStyle = "#9eacbf"; ctx.font = "12px Arial"; ctx.textAlign = "center"; ctx.fillText("No pieces on this layer", w / 2, h / 2); return; }
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const c of cells) { minX = Math.min(minX, c.x); maxX = Math.max(maxX, c.x); minZ = Math.min(minZ, c.z); maxZ = Math.max(maxZ, c.z); }
    const sx = Math.max(1, maxX - minX + 1), sz = Math.max(1, maxZ - minZ + 1), pad = 10;
    const scale = Math.max(1, Math.min((w - 2 * pad) / sx, (h - 2 * pad) / sz));
    const ox = (w - sx * scale) / 2, oz = (h - sz * scale) / 2;
    for (const c of shown) { ctx.fillStyle = partColor(c.part); ctx.fillRect(ox + (c.x - minX) * scale, oz + (c.z - minZ) * scale, Math.max(1, scale - 1), Math.max(1, scale - 1)); }
  }
  function render() {
    layersEl.replaceChildren();
    const all = document.createElement("button"); all.textContent = `All (${parts.length})`; all.dataset.layer = "all"; all.className = activeLayer === null ? "active" : ""; layersEl.appendChild(all);
    for (const layer of layers) { const b = document.createElement("button"); b.textContent = `Y ${layer.y} · ${layer.count}`; b.dataset.layer = layer.y; b.className = activeLayer === layer.y ? "active" : ""; layersEl.appendChild(b); }
    const visibleParts = activeLayer === null ? parts : parts.filter(p => p.cells.some(c => c.y === activeLayer));
    const counts = new Map(); for (const p of visibleParts) { const k = `${p.category} / ${p.id}`; counts.set(k, (counts.get(k) || 0) + 1); }
    itemsEl.replaceChildren(); itemsTitle.textContent = activeLayer === null ? "Track pieces" : `Pieces on Y ${activeLayer}`;
    const rows = [...counts.entries()].sort((a,b) => b[1] - a[1]);
    if (!rows.length) { const e = document.createElement("div"); e.className = "muted"; e.textContent = "No pieces to show."; itemsEl.appendChild(e); }
    for (const [label, count] of rows.slice(0, 18)) { const row = document.createElement("div"); row.className = "item"; const name = document.createElement("span"); const p = visibleParts.find(v => `${v.category} / ${v.id}` === label); const sw = document.createElement("i"); sw.className = "swatch"; sw.style.background = p ? partColor(p) : "#8fa6c3"; name.append(sw, document.createTextNode(label)); const n = document.createElement("span"); n.textContent = count; row.append(name, n); itemsEl.appendChild(row); }
    layerName.textContent = activeLayer === null ? "All layers" : `Y ${activeLayer}`;
    stats.textContent = `${parts.length} pieces · ${layers.length} layers · ${activeLayer === null ? cells.length : cells.filter(c => c.y === activeLayer).length} occupied cells shown`;
    draw(); const pb = nativeButton("paste.svg"); pasteBtn.disabled = !pb || pb.disabled;
  }
  function refresh() {
    if (disposed) return;
    try {
      const data = snapshotParts(trackManager, catalog); parts = data.parts; cells = data.cells;
      const mapByY = new Map(); for (const c of cells) { if (!mapByY.has(c.y)) mapByY.set(c.y, new Set()); mapByY.get(c.y).add(c.key); }
      layers = [...mapByY.entries()].map(([y, keys]) => ({ y, count: keys.size })).sort((a,b) => a.y - b.y);
      if (activeLayer !== null && !mapByY.has(activeLayer)) activeLayer = null;
      render(); say(`Updated ${new Date().toLocaleTimeString()}`);
    } catch (e) { console.error(`[${MOD_ID}] Map refresh failed`, e); stats.textContent = "Waiting for editor track data…"; say("The map will retry automatically."); }
  }
  function setVisible(v) {
    visible = !!v; panel.hidden = !visible;
    if (visible) { refresh(); if (timer === null) timer = window.setInterval(() => { if (!panel.isConnected) dispose(); else if (visible) refresh(); }, 1400); }
    else if (timer !== null) { window.clearInterval(timer); timer = null; }
  }
  function tool(icon, message) { const b = nativeButton(icon); if (!b) return say("Native editor toolbar not found; retry after loading finishes."); if (b.disabled) return say("That native editor action is unavailable."); b.click(); say(message); }
  function dispose() { if (disposed) return; disposed = true; if (timer !== null) window.clearInterval(timer); if (observer) observer.disconnect(); panel.remove(); }

  panel.addEventListener("click", e => {
    const b = e.target?.closest?.("button"); if (!b || !panel.contains(b)) return;
    if (b.dataset.layer !== undefined) { activeLayer = b.dataset.layer === "all" ? null : Number(b.dataset.layer); render(); return; }
    if (b.dataset.act === "refresh") refresh();
    else if (b.dataset.act === "hide") setVisible(false);
    else if (b.dataset.act === "copy") tool("copy.svg", "Copy mode: click two opposite corners in the 3D view.");
    else if (b.dataset.act === "cut") tool("cut.svg", "Cut mode: click two opposite corners in the 3D view.");
    else if (b.dataset.act === "paste") tool("paste.svg", "Paste mode activated. Move to the destination and click.");
  });
  if (typeof MutationObserver !== "undefined") { observer = new MutationObserver(() => { if (!panel.isConnected) dispose(); }); observer.observe(root, { childList: true, subtree: true }); }
  let open = true; try { open = !!showOnEntry(); } catch (e) { console.warn(`[${MOD_ID}] Could not read panel setting`, e); }
  window.setTimeout(() => { if (disposed || panel.isConnected) return; (document.querySelector("#ui .editor-ui") || root).appendChild(panel); setVisible(open); }, 0);
  return { toggle: () => setVisible(!visible), dispose };
}

class EditorToolkitMod extends PolyMod {
  init(pml) {
    const state = { panel: null, attach: (_editor, manager, catalog) => { state.panel?.dispose?.(); state.panel = createPanel(manager, catalog, () => { const v = pml.getSetting("ShowToolkitOnEntry"); return v === "true" || v === true; }); }, toggle: () => state.panel?.toggle?.() };
    window.__polyTrackEditorToolkit = state;
    pml.registerSettingCategory("PolyTrack Editor Toolkit");
    pml.registerSetting("Show panel when entering the editor", "ShowToolkitOnEntry", SettingType.BOOL, true);
    pml.registerBindCategory("PolyTrack Editor Toolkit");
    pml.registerKeybind("Toggle toolkit panel", "ToggleToolkitPanel", "keydown", "F8", null, () => window.__polyTrackEditorToolkit?.toggle?.());
    pml.registerChunkMixin(CHUNK, { type: MixinType.INSERT, token: ATTACH_TOKEN, func: "window.__polyTrackEditorToolkit && window.__polyTrackEditorToolkit.attach(this, o, a);" });
    console.info(`[${MOD_ID}] Registered PolyTrack 0.6.3 editor integration.`);
  }
}
export let polyMod = new EditorToolkitMod();
