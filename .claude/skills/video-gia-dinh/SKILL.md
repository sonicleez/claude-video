---
name: video-gia-dinh
description: Make vertical Vietnamese family and parenting videos with real-looking, consistent AI characters using Muse (muse.itera103.space) - casting portraits, scene stills, talking clips, then title and subtitles. Use when the user asks for a family/parenting video, "video gia đình", "dạy con", new characters or casting.
---

# Family video: casting → stills → clips → film

Work in `casting_vi/gia_dinh/`. Muse needs no key in this environment (the proxy adds it).

1. **Casting.** `build_casting.py` holds the character descriptions; `python3 build_casting.py && python3 muse.py batch casting.json casting`. The chosen cast is in `cast_da_chon.json`. If that file is missing, ask the user to choose before making scenes.
2. **Script.** 6-8 scenes of 4-8 s, 35-60 s in all. Every scene: child does something → parent's unexpected, kind answer. Strongest situation first. One line per clip, at most ~12 words, one speaker. Write original lines; never copy another page's script. Save as `phimNN/kich_ban.json` (see `phim01/`), then `python3 phim.py phimNN` writes the still jobs (`anh.json`) and clip jobs (`clip.json`) with the chosen cast's looks and voices filled in: `python3 muse.py batch phimNN/anh.json phimNN`, check, then `clip.json`.
3. **Stills** (`kind: image`, 9:16). `refs` = the casting portraits of everyone in the scene (2-3 at most). Name in the prompt which reference is who, and repeat clothes and hair. Look at every still before animating: faces, hands, number of people. Without "nobody looks at the camera" people pose like a photo; `phim.py` adds it unless the scene sets `to_camera`.
4. **Clips** (`kind: video`, `refs: [still]`). Start with "Animate this exact image as the first frame; keep faces, clothes and room unchanged", then one camera move, one action, the exact Vietnamese line, who speaks, "no music, no subtitles, no on-screen text". Output is 720x1280, 24 fps, with voice.
5. **Check** each clip: contact sheet for face drift, speech-to-text for the line. Regenerate with `--only NAME --force`.
6. **Film.** `python3 dung_phim.py phim.json out.mp4` adds the fixed title, subtitles and the AI note, and outputs 1080x1920. The note sits at the very bottom (y 1850), as the user asked; do not raise it.

`phim01/` is a complete 6-scene film (34 s). Chosen by the user on 2026-12-31: Bố B, Mẹ A, Ông A, Bà B, Con trai A, Con gái A.

## Rules
- Keep the on-screen note that characters and voices are AI, and turn on the platform's AI label. Never present them as real people, real parents, doctors or teachers.
- Children: everyday modest clothes, ordinary family situations, no injury or humiliation shown.
- Never use a real person's face as a reference unless the user confirms they have that person's consent.
- Muse runs on a pool of accounts. "Session expired" or "disabled on this account" means that account needs a new sign-in in the Muse admin page; `muse.py` retries those on another account. Never resend after a timeout: check the task id first.
- Generated media stays out of git, except the casting portraits.

## Tết 2027 scripts
`tet2027/viet.py` holds six original 6-scene scripts (`tet01`-`tet06`) and writes their `kich_ban.json`; edit lines there, rerun it, then `python3 phim.py tet2027/tetNN`. The cast speaks Northern Vietnamese: use peach blossoms (hoa đào), not yellow apricot (hoa mai).

Lessons from `tet2027/tet02` (finished film): a prop the story turns on must be visible in the stills and counted at full zoom; to fix a count, edit the still with itself as the reference. State the time of day and the emotion ("not smiling") in every scene, or people grin in daylight. In `phim.json` use `start` to cut silence before the first line and `subs_y` to keep subtitles off the prop.

## 30-day plan (31 Dec 2026 - 29 Jan 2027, two films a day)
`lich30/kich_ban_*.txt` holds the scripts (one scene per line), `lich30/viet.py` the order; it writes `lich30/<key>/kich_ban.json` and `lich30/lich.json`. Look up a date in `lich.json`, run `python3 phim.py lich30/<key>`, then stills, clips, `phim.json`, `dung_phim.py`. `c01`-`c03` (to 1 Jan) are finished. Avoid lines starting with "Còn mẹ": the voice can come out as "Con mẹ", which is rude. Tet films `tet01`, `tet03`-`tet06` follow after the plan, 4-11 Feb. An object the story depends on (calendar, bowls) must look the same in every shot: draw or pick one reference picture, put it in `lich30/dao_cu/` and list the shots in `PROPS` in `viet.py`. A scene starting with Same/Close/The/They inherits the place of the last full scene, objects included; start with a new place to drop them.
