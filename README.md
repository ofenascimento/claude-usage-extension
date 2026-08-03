# Claude Usage Badge

A lightweight Firefox extension that shows your Claude.ai session usage and reset countdown in a small floating badge — right on the page, always in view.

![status](https://img.shields.io/badge/status-personal%20project-D97757)
![platform](https://img.shields.io/badge/platform-Firefox-orange)
![manifest](https://img.shields.io/badge/manifest-v3-blue)

---

## ✨ Features

- **Live usage tracking** — see your current session usage as a percentage, updated automatically.
- **Reset countdown** — always know exactly how long until your session resets.
- **Manual refresh** — pull the latest numbers on demand.
- **Show / hide toggle** — control the badge's visibility from the extension popup.
- **Severity states** — the progress bar shifts color as usage climbs, so you notice before you run out.

---

## 📦 Installation (unpacked, for personal use)

This extension is not published on any store — it's meant to be loaded manually.

1. Clone or download this repository.
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`.
3. Click **"Load Temporary Add-on…"**.
4. Select the `manifest.json` file inside the project folder.
5. Visit [claude.ai](https://claude.ai) — the badge will appear in the bottom-right corner.

> ⚠️ Temporary add-ons are removed when Firefox restarts. To keep it permanently without publishing, sign it as "unlisted" via [addons.mozilla.org/developers](https://addons.mozilla.org/developers/).

---

## ⚙️ How it works

1. On page load, `content.js` fetches your organization ID automatically via `claude.ai/api/organizations`.
2. It then polls `claude.ai/api/organizations/{id}/usage` every 60 seconds to keep the badge current.
3. The countdown text updates every second locally, without extra network calls.
4. Visibility state is stored in `browser.storage.local` and synced live across every open tab via `storage.onChanged`.

No data ever leaves your browser — every request goes directly to `claude.ai` using your existing authenticated session.

---

## 🚧 Notes & limitations

- This is an **unofficial, personal project** — not affiliated with or endorsed by Anthropic.
- It relies on an internal, undocumented Claude.ai endpoint, which may change without notice.
- Built and tested for Firefox (`browser.*` API). A Chromium version would need minor adjustments (`chrome.*` API, `manifest` tweaks).

---

## 📄 License

Personal use only. Not intended for distribution or publication on any extension store.