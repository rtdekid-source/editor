import { PolyMod } from "https://cdn.polymodloader.com/pml/PolyModLoader/0.6.3/PolyTypes.js";

const MOD_ID = "polytrack-editor-toolkit-v2";
const PANEL_ID = "ptet-reset-test-panel";

class PolyTrackEditorToolkit extends PolyMod {
  pml = null;
  panel = null;
  keyHandler = null;

  preInit = (pml) => {
    this.pml = pml;
    console.info(`[${MOD_ID}] preInit reached.`);
  };

  init = async (pml) => {
    this.pml = pml;

    // Expose an unmistakable diagnostic marker so initialization can be checked
    // directly from Firefox's Console.
    window.__polyTrackEditorToolkit = {
      initialized: true,
      version: "0.1.0",
      toggle: () => this.togglePanel()
    };

    this.keyHandler = (event) => {
      if (event.code !== "F8" || event.repeat) return;

      const target = event.target;
      if (target instanceof HTMLElement && (
        target.isContentEditable ||
        target.matches("input, textarea, select, [role='textbox']")
      )) return;

      event.preventDefault();
      event.stopPropagation();
      this.togglePanel();
    };

    document.addEventListener("keydown", this.keyHandler, true);
    console.info(`[${MOD_ID}] INIT_OK — press F8 to open the reset test panel.`);
  };

  postInit = () => {
    console.info(`[${MOD_ID}] postInit reached.`);
  };

  togglePanel() {
    if (!document.body) {
      console.warn(`[${MOD_ID}] document.body is not ready yet.`);
      return;
    }

    if (!this.panel || !this.panel.isConnected) {
      this.panel = document.createElement("section");
      this.panel.id = PANEL_ID;
      Object.assign(this.panel.style, {
        position: "fixed",
        top: "56px",
        right: "16px",
        zIndex: "2147483647",
        width: "290px",
        padding: "16px",
        color: "#f3f6fb",
        background: "rgba(17, 26, 48, 0.97)",
        border: "1px solid #7186ad",
        borderRadius: "10px",
        boxShadow: "0 12px 36px rgba(0,0,0,.4)",
        font: "13px/1.5 system-ui, sans-serif"
      });
      this.panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
          <strong>PolyTrack Editor Toolkit</strong>
          <button type="button" data-close style="padding:4px 9px;cursor:pointer">×</button>
        </div>
        <p style="margin:10px 0 4px;color:#a8c9ff">Mod initialized successfully.</p>
        <p style="margin:0">Reset test build 0.1.0</p>
        <p style="margin:8px 0 0;color:#bdc9dc;font-size:11px">This is a clean loader test. The minimap and editor tools will be reintroduced after initialization is confirmed.</p>
      `;
      this.panel.querySelector("[data-close]").addEventListener("click", () => {
        this.panel.hidden = true;
      });
      document.body.appendChild(this.panel);
      this.panel.hidden = false;
      console.info(`[${MOD_ID}] Panel created.`);
      return;
    }

    this.panel.hidden = !this.panel.hidden;
  }
}

export let polyMod = new PolyTrackEditorToolkit();
