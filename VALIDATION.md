# v3.0.0 validation scope

Release checks performed on 2026-09-23. This file reports observed behaviour, not universal application support.

## Affinity

- Historical Designer 1.10.8 / macOS check: single-object colour edit through computer use, native save, close/reopen and visual check. Exact saved colour was not read back.
- Historical Affinity 3.3.0 / macOS check: single-object colour edit/save through an available structured interface, UI reopen, exact property readback and saved-file checks. That interface is not part of this package.
- Current Affinity 3.3.0 / macOS check: opened the included original SVG; selected its title, moved it horizontally by 10 pt, saved a native `.af` copy, closed/reopened it and exported an 800 × 600 PNG. The reopened document retained text layers and separate shapes. The exported image was visually inspected.
- Current Designer 1.10.8 supplemental SVG check encountered application accessibility timeouts after opening. No new successful result is claimed for this attempt; the earlier limited evidence remains the support scope. No existing user document was overwritten or force-closed.
- No claim of cross-version native-file interchange, Illustrator support, arbitrary complex edits, faster performance or identical interfaces.

## HTML

Test environment: Codex in-app browser on macOS, local HTTP server, current repository files.

Verified through actual UI: starter rendering, Chinese two-line text updates, undo/redo, locked-object deletion protection, protected-object inspector restrictions, reversible preview, JSON import, recovery from exported HTML data, disabled protected-object controls and rejection of an invalid project without changing the current design.

Save JSON and Export HTML populated the visible fallback source with the current edited content. That source was saved to test files and restored through the real file picker. The browser did not provide a reliable automatic-download event; unattended downloads are not claimed as verified in this environment. A visible copy-source fallback is included for browsers that block downloads.

Direct `file://` browser navigation was blocked by the test tool's URL policy. File-mode execution and direct viewing of the downloaded HTML were not visually verified here. The file-mode default is checked for equality with the HTTP default; exported HTML includes embedded design data and no editing controls. These static checks do not replace a browser file-mode test.

Public editor is a lightweight fixed-canvas tool. Mobile editing, third-party font loading, complex vector editing and every browser engine are outside this release's verified scope.

## Package

Run `python3 scripts/check_public.py`, `node --check web/app.js`, `node --check web/project-format.js` and `node --test tests/project-format.test.cjs`. These cover reference/resource integrity, default-data consistency, package privacy patterns and invalid project data. They do not certify visual taste or every external link.

All new examples are original neutral demonstration assets. No personal project files, private design methods or personal aesthetics were copied into this release.
