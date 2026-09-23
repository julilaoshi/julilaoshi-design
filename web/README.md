# julilaoshi-design HTML editor

Open index.html directly (embedded default) or use a static server (design.json). No package installation or build step.

Edits are kept in memory. Save JSON downloads an editable project. Open project reads saved JSON or an exported HTML's design-data block without executing its scripts. Export HTML downloads a viewing copy with embedded design data. Preview can be exited; it does not publish or save.

The starter is an original neutral event poster with no external assets. When updating it, regenerate default-design.js from design.json. Imported projects are validated before replacing the current one. Protected objects cannot be edited or unlocked in the inspector; ordinary locked objects can be explicitly unlocked.

Use the full repository for the editor. Installing only skill/ provides instructions, not this application. See ../VALIDATION.md for tested behaviour.

If browser downloads are blocked, expand the visible file-contents fallback after Save or Export and save its contents with the displayed extension.
