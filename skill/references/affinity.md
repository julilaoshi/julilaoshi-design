# Affinity

Use the installed application and its current tool interface. “Computer use” means operating the real application UI; it does not imply that Affinity ships an MCP server.

## Capability scope

| Environment previously tested | Evidence scope |
|---|---|
| Affinity Designer 1.10.8 on macOS | Single-object colour edit through computer use, save, close/reopen and visual check |
| Affinity 3.3.0 on macOS with a separately configured interface | Single-object colour edit/save through that interface, UI reopen and exact property readback |

These are limited maintenance observations, not a promise for every version, operating system or operation. A structured interface is optional and is not bundled. Native file compatibility between versions must be tested on copies. See the repository's validation notes for release-specific checks.

## Workflow

- Confirm the actual app, version, document and selected object. Use available structured tools for precise operations when appropriate, or computer use when no such interface is available.
- Open or create a task copy. Preserve the only native master and any manually adjusted regions.
- Edit only the intended text, geometry, fill or grouping. Re-read selection after opening another file; do not select everything in a complex document to recover a single target.
- Save a native file using the app (`.afdesign` in older Designer workflows, `.af` in the currently tested newer app). Keep editable text unless outlining is requested. Do not rename SVG to `.afdesign` and call it a native file.
- Export the requested format and inspect its actual dimensions, text, clipping and transparency. For persistence checks, reopen the saved copy and check the target object. Report whether values were read exactly or only checked visually.
- If the tool loses its session, refresh the application/document state using the current tool's documented recovery. Do not reuse another session's handles or invent an API.

If access or a required operation is unavailable, explain that specific limitation, continue independent preparation, and preserve completed work. Do not claim an untested fallback has passed.
