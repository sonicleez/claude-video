---
name: pixel-explainer
version: "0.1.0"
description: Make a 9:16 Vietnamese money/finance explainer as a pixel-art world — rigged pixel characters (walk, cheer, shrug, slump, point, think, wave, relax, blink, moods), a painted setting per scene, crisp numbers and charts, ITERA AI narration, an original lo-fi bed and scene cuts snapped to music beats with librosa. Use when asked for a pixel / stick-figure explainer video ("video giải thích", "người que", "nhân vật pixel"), especially comparisons like saving early vs late.
argument-hint: "<topic or spec.json>"
allowed-tools: Bash, Read, Write, Edit, AskUserQuestion
user-invocable: true
---

# /pixel-explainer

Turns a short narration (one line per scene) into a finished vertical explainer:
**ITERA TTS → STT check → trimmed clips → music + librosa beats → beat-snapped timeline → ducked mix → Remotion render → MP4.**

Reference build: `examples/tiet-kiem-som-vs-muon.json` ("Tiết kiệm sớm vs muộn", 75 s, voice Minh Sơn on ElevenLabs v4).

## Resolve `SKILL_DIR` first

`SKILL_DIR` = the absolute directory of this SKILL.md (the path your harness showed when you Read it).
Everything below is relative to it: `SKILL_DIR/scripts/…`, `SKILL_DIR/remotion/…`, `SKILL_DIR/vendor/…`.

## One-time setup

```bash
pip install -r "$SKILL_DIR/requirements.txt"          # librosa, numpy
npm install --prefix "$SKILL_DIR/remotion"             # Remotion 4 (pinned)
git submodule update --init --depth 1 "$SKILL_DIR/vendor"   # optional: full reference repos (see below)
```
Needs `ffmpeg`/`ffprobe` and an ITERA key in the environment as `API_Itera` (or `ITERA_API_KEY`). Never write the key into files.
If Chrome is preinstalled, export `REMOTION_BROWSER_EXECUTABLE=/path/to/chrome-headless-shell`.

## Workflow

1. **Script.** One narration line per scene (the template has 9 scenes + an end card). Write your own words and
   compute every number yourself; label figures as illustrations ("Số liệu minh hoạ…", shown in the footer).
   Never copy another channel's script, and never state laws, decrees or rates you cannot verify.
2. **Voice.** Pick with the user. Good finance voices tested on ITERA: Minh Sơn `ObhtJZSfI8Ps4i8lwyVx`
   (explainer, northern male), Ryan Ho `TL42ohM8ZRzX24Ys6qbV`, Thanh Ngọc `Na15FlRRkMEDtEW4nVVP`, Đức
   `XBDAUT8ybuJTTCoOLSUj` — ElevenLabs `eleven_v4`, `{"stability":0.3,"similarity_boost":0.8,"speed":1.0}`.
   MiniMax works too: `provider:"minimax"`, `model_id:"speech-2.8-hd"`, `language_code:"Vietnamese"`.
   List more with `GET /v1/shared-voices?language=vi&search=…` and `GET /v1/minimax/system-voices`.
3. **Spec.** Copy `examples/tiet-kiem-som-vs-muon.json`, change `id`, `voice`, `lines`.
4. **Adapt the scenes** (new topic only): in `remotion/src/PixelExplainer.tsx`, `paint()` sets each scene's
   setting and what the characters do, `Overlay` holds the scene's text, counters and chart. Settings available:
   `street, room, cafe, bank, vault, billboard, beach, sunrise, night`; character states:
   `idle, walk, cheer, shrug, sad, point, coin, think, wave, relax`; faces `smile, o, sad, flat`; `old: true` greys the hair.
   Numbers come from `lanAt/hungAt/money` in `StickExplainer.tsx` — change the model there.
5. **Build.** `python3 "$SKILL_DIR/scripts/make_explainer.py" spec.json` → `explainer-out/<id>/<id>.mp4`.
   Read every printed STT line; if a word comes back wrong, re-word that line, delete its `v<k>.mp3`, rerun.
   (Southern/northern accents make STT swap tui/tôi, Lan/Làn, chồng/trồng — listen before re-generating.)
6. **Check** stills before shipping: `npx remotion still src/index.ts PixelExplainer out/f.png --props=<work>/props.json --frame=N --scale=0.3`
   (run inside `remotion/`). Look for text over faces and low-contrast text on light settings.

`StickExplainer` is the same story with line-drawn stick figures on a night city (set `"template":"StickExplainer"`).

## What is bundled, and from where

| Path | What | License |
|---|---|---|
| `remotion/src/*` | templates, rig, settings (written for this skill) | repo license |
| `remotion/public/fonts/` | Be Vietnam Pro | SIL OFL 1.1 (`OFL-BeVietnamPro.txt`) |
| `remotion/public/fx/pixel/*.png` | coin-drop, coin-spin, coin-collect, confetti sheets exported from pixelfx (`node tools/sheets.mjs`) | MIT (`LICENSE-pixelfx-MIT.txt`) |
| `vendor/pixelfx` | submodule → github.com/patch-gg/pixelfx — 244 pixel effects; export more sheets with `node tools/sheets.mjs <category/name>` and add them to `SHEETS` in `StickExplainer.tsx` | MIT |
| `vendor/lemo-opuscar` | submodule → github.com/lemomo-ai/lemo-opuscar — 99 film styles; the stick figures follow `styles/stick-explainer/STYLE.md` | mixed, includes CC-BY-NC parts: read its `LICENSES/` before commercial use |
| `vendor/video-shotcraft` | submodule → github.com/sonicleez/video-shotcraft — shot cards (counters, bars, text pops) and SFX/beat-sync guides | Apache-2.0 |
| librosa (pip) | beat tracking | ISC |

The submodules are pinned references, not copies; update with `git submodule update --remote vendor/<name>`.

## Dialogue skit (PixelfxSkit)

A short skit in the "Khi X đi …" format: a title card, a meter that moves after each line, captions with the
speaker's name, and pixelfx emotions over the characters. The cast is pixelfx's stock HERO (src/core/actor.js)
recoloured per role (`ROLES` in `remotion/src/PixelfxSkit.tsx`: `boss` suit + sunglasses, `hr` long hair, `kid` backwards
cap + hoodie (one row shorter), `heir` white blazer + gold chain, `hero` stock), upscaled 4x with EPX, outline thinned to 2px and given eyes, mouths, tie and collar detail; pixelfx sheets
are drawn at 2x to match. One 270 x 480 raster (x4) holds the office set; renders use --crf 12. `pos` is in raster x.

```bash
python3 "${SKILL_DIR}/scripts/make_skit.py" "${SKILL_DIR}/examples/tong-tai-phong-van.json"
```

Sets (`set`): `office` (window, WE'RE HIRING poster, wooden desk) or `startup` (brick wall, THINK BIG neon,
pendant lamps, whiteboard, white desk). Spec fields: `cast` (role → name, ITERA voice_id, settings), `lines` (who, say with optional [audio tags],
meter after the line, fx `{on, name}` with name confused | stunned | charmed | rage | pow), `pos`, `behindDesk`,
`title`, `meterLabel`, `meter0`, `endTop`, `endBig`, `music`. Write an original script: borrow a format,
not another creator's lines.

## Topic template: HuiExplainer

`remotion/src/HuiExplainer.tsx` is a second explainer built on the same pixel world (exported settings, rig and
`dad` third character from PixelExplainer): "chơi hụi hay gửi tiết kiệm", nine scenes. Run it with
`make_explainer.py examples/choi-hui-hay-gui-tiet-kiem.json` (spec `"template": "HuiExplainer"`). The spec's
`notes` hold the arithmetic behind every number on screen; keep numbers illustrative and labelled as such.

Rendering detail: PixelExplainer's raster `R` is 2x the 216 x 384 logical grid (`SS = 2`, shown x2.5): shapes keep
their 5 px blocks, while circles, dithered gradients and the characters (EPX-smoothed, re-outlined at 1 raster px)
come out finer. `make_explainer.py` renders with `--crf 12 --x264-preset slow`.

OtoTaxiExplainer: "500 triệu: mua ô tô hay đi taxi 5 năm?" in the same pixel world, with a side-view pixel car (`car()`, taxi variant),
showroom, garage, night road and gas-pump settings. Spec: examples/oto-hay-taxi.json (notes hold the arithmetic).

Raster detail (update): PixelExplainer's raster is now 540x960 (SS = 2.5), shown at exactly 2x, and drawChar takes `sc`
(character scale). Characters are outlined, EPX-upscaled twice (4x) and resampled, so sc 1.5 gives bigger, smooth people.
OtoTaxiExplainer now has 13 scenes (hook, setup, fuel illusion/iceberg, 3 cost layers, cost per km, 400 km, break-even,
1.500 km, car-loan trap, taxi + rental combo, 3 checks); car() takes `sc`.

SchoolExplainer: "Trường công hay trường tư 10 triệu/tháng: 12 năm ai lợi hơn?" (13 scenes, public/private school sets,
school bus, classroom, 12-year bar chart, income-share meters). Characters gained school kids: who 'boy' | 'girl'
(white uniform, red scarf; use sc 1.0 next to parents at 1.5). Spec: examples/truong-cong-hay-tu.json.
