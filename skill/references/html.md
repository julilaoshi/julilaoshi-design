# HTML

HTML is an independent primary route. No Affinity or Pencil installation is required. Build HTML/CSS directly when that fits the task; use the bundled editor for simple layer editing.

## Bundled editor

The full repository contains `web/index.html`, `web/app.js`, `web/styles.css`, `web/design.json` and `web/default-design.js`. Installing only the `skill/` directory installs these instructions, not the editor. Locate the downloaded repository or obtain its public `web/` folder before claiming the editor is available.

Open `web/index.html` locally, or serve the repository with a local static server. File mode loads the embedded default; HTTP mode loads `design.json`. Keep both defaults consistent when changing the starter.

Use Save JSON for an editable project backup, Open project to restore JSON or an exported HTML file, and Export HTML for a viewing copy. Preview hides editing controls temporarily; it does not publish or save the page. Edits are held in memory until saved. If downloads are blocked, use the visible generated-source fallback and verify the resulting file.

## Checks

- Use stable object IDs; preserve locks and `protectedElements` across edits and import/export.
- Check long text, Chinese wrapping, positioning, undo/redo and locked objects in the actual browser.
- Open the exported file separately. Confirm the current content and layout appear without editing controls.
- Keep asset paths portable. A standalone claim requires embedded or packaged assets, not references to a personal workspace.
- Import files as data, never execute imported scripts. If the file is invalid, keep the current project intact and explain the error.
- Browser compatibility and responsive behaviour are measured capabilities, not consequences of valid HTML syntax.
