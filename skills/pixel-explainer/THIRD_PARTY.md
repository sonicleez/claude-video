# Third-party material in pixel-explainer

- **Be Vietnam Pro** fonts — SIL Open Font License 1.1, see `remotion/public/fonts/OFL-BeVietnamPro.txt`.
- **pixelfx** sprite sheets (coin-drop, coin-spin, coin-collect, confetti) — MIT, © 2026 Patch, see `remotion/public/fx/pixel/LICENSE-pixelfx-MIT.txt`. The pixel characters' outline/flat-palette look follows pixelfx's stock hero; the rig and sprites here are new code.
- **vendor/** submodules are fetched from their own repositories and keep their own licenses:
  - `vendor/pixelfx` — MIT
  - `vendor/video-shotcraft` — Apache-2.0
  - `vendor/lemo-opuscar` — mixed licenses incl. CC-BY-NC-4.0 parts; check its `LICENSES/` and `REUSE.toml` before commercial use.
- **librosa** (installed via pip) — ISC.

- `remotion/src/PixelfxSkit.tsx` embeds the stock HERO sprite rows from pixelfx `src/core/actor.js` (MIT), with
  recoloured variants; `remotion/public/fx/pixel/{confused,stunned,charmed,rage,cartoon-pow,poof,coin-drop}.png` are
  sprite sheets exported from pixelfx with `node tools/sheets.mjs` (MIT, see LICENSE-pixelfx-MIT.txt).
