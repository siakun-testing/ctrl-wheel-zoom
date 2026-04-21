# Ctrl Wheel Zoom

Obsidian plugin that binds `Ctrl + MouseWheel` to **proportional UI zoom** — like Notion, Chrome, or VS Code.

By default, Obsidian's `Ctrl + =` / `Ctrl + -` already trigger a proportional zoom (via Electron `webFrame`), but the wheel shortcut is not wired up. This plugin fills that gap.

## Behavior

| Input | Action |
|---|---|
| `Ctrl` + wheel up | Zoom in (+0.1) |
| `Ctrl` + wheel down | Zoom out (-0.1) |
| `Ctrl` + `0` (built-in) | Reset to 100% |

Range: `0.3x` to `3.0x`. Zoom scales the entire UI (sidebar, tabs, content) as a single unit — not just the editor font size.

## Install via BRAT

1. Install the [BRAT](https://github.com/TfTHacker/obsidian42-brat) plugin in Obsidian.
2. Open BRAT settings → **Add Beta Plugin**.
3. Paste: `siakun-testing/ctrl-wheel-zoom`
4. Enable **Ctrl Wheel Zoom** under Community Plugins.

## Manual install

1. Download `manifest.json` and `main.js` from the latest [release](https://github.com/siakun-testing/ctrl-wheel-zoom/releases).
2. Drop them into `<vault>/.obsidian/plugins/ctrl-wheel-zoom/`.
3. Enable the plugin in `Settings → Community plugins`.

## Configuration

No settings UI. To tune the step/limits, edit the constants at the top of `main.js`:

```js
const STEP = 0.1;   // wheel tick delta
const MIN = 0.3;    // min zoom factor
const MAX = 3.0;    // max zoom factor
```

## Notes

- Desktop only. Mobile Obsidian has no wheel events.
- The wheel listener uses `capture: true` and `preventDefault()`, so Obsidian's default editor font-size adjustment on `Ctrl + wheel` (if any) is suppressed in favor of proportional zoom.
- If you also use a plugin that zooms images on `Ctrl + wheel`, there may be a conflict — open an issue if so.

## License

MIT
