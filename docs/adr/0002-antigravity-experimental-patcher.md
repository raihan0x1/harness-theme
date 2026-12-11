# Antigravity ships as an experimental patcher, not a normal port

Antigravity's desktop app exposes no theming surface, so its only route is patching the Electron archive — injecting into `dist/preload.js`, `dist/main.js` and `dist/utils.js`, then rebuilding `app.asar` with fresh integrity hashes, the technique of the unofficial ASCII-wallpaper mod. It stays, but quarantined: the compiler still emits CSS and motif for Antigravity, while a separate patcher applies them outside the default flow, keeps a verified backup, restores on demand, and refuses to run when the asar integrity fuse is enabled.

**Considered Options**: dropping Antigravity; targeting the Antigravity IDE instead (a VS Code fork); CDP injection at runtime.

**Consequences**: every Antigravity update needs re-patching; if Google enables the integrity fuse, a patched app will not launch; the patcher is a different artifact class with its own support burden, and is not what "sanctioned only" means for the other three harnesses.
