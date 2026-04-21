const { Plugin } = require("obsidian");
const { webFrame } = require("electron");

const STEP = 0.1;
const MIN = 0.3;
const MAX = 3.0;

module.exports = class CtrlWheelZoomPlugin extends Plugin {
  onload() {
    this.registerDomEvent(
      window,
      "wheel",
      (e) => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        e.stopPropagation();
        const cur = webFrame.getZoomFactor();
        const delta = e.deltaY < 0 ? STEP : -STEP;
        const next = Math.max(MIN, Math.min(MAX, cur + delta));
        webFrame.setZoomFactor(next);
      },
      { passive: false, capture: true }
    );
  }
};
