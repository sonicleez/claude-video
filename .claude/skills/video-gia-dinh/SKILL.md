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
`lich30/kich_ban_*.txt` holds the scripts (one scene per line), `lich30/viet.py` the order; it writes `lich30/<key>/kich_ban.json` and `lich30/lich.json`. Look up a date in `lich.json`, run `python3 phim.py lich30/<key>`, then stills, clips, `phim.json`, `dung_phim.py`. See the calendar page or Drive for which films are finished. Avoid lines starting with "Còn mẹ": the voice can come out as "Con mẹ", which is rude. Tet films `tet01`, `tet03`-`tet06` follow after the plan, 4-11 Feb. An object the story depends on (calendar, bowls) must look the same in every shot: draw or pick one reference picture, put it in `lich30/dao_cu/` and list the shots in `PROPS` in `viet.py`. A scene starting with Same/Close/The/They inherits the place of the last full scene, objects included; start with a new place to drop them.

**Batch production.** In `lich30/`: `python3 san_xuat.py anh KEYS... --cho`, `san_xuat.py clip KEYS... --cho`, `san_xuat.py phim KEYS... --cho` run side by side. Clips are made only for films with an empty file `KEY/duyet`, created after looking at all five stills. Delete a still or clip to have it redone; `KEY/sua.json` holds per-scene cuts such as `{"c4": {"end": 2.6}}`. Check every film by speech-to-text and frames: a clip may babble after its line, cut it with `end`.

**Delivery.** `python3 dong_goi.py OUT 5 6` packs days 5 and 6 as `ngayNN/block1|2/video.mp4` + `caption.txt`, under the 7 MB per-file limit of the Drive connector. Upload to the Drive folder of that day and block (Block 1 = 10:00, Block 2 = 15:00) and give the user the day's link. Films and stills are not in git; approved stills are backed up in the Drive folder "Tư liệu dựng phim".

**Quota.** Muse video has a quota shared by its accounts. "All video accounts are cooling down, earliest recovery in ~Nm" means stop the clip stage and wait for that time; stills keep working.

## One long clip per film (user's preferred way, "element to video")
- One Muse clip of 25-30 s per film, not five short ones joined. References = each character's casting picture + ONE empty picture of the place (`boi_canh/`, no people). The prompt names every image (CHARACTER / LOCATION), says the whole film stays in that one place, one continuous take, who sits where, and a timeline with one line per slot.
- `KEY/lien_canh.json` holds place, look (describe what the location picture really shows), set_up, beats, changed lines, optional `end`. `ending` = what happens in the last 5 wordless seconds, `more` = an extra closing line. Then `lien_mach.py jobs KEY`, `muse.py batch lich30/KEY/lien.json lich30/KEY`, `lien_mach.py phim KEY`.
- Write scripts that happen in one place at one time of day. Avoid actions the clothes cannot do (short sleeves wiping eyes). Check the last seconds for flaws in hands and sleeves.
- The ending must feel complete and unhurried (user decision): 30 s in all, last line done by second 25 and it answers the story, then about 5 s without words where the two do something small together and the camera pulls back and rests, then a soft fade. Never stop right after a line.

## Narrated films of about one minute (two joined clips)
**Fixed format since 2/1/2027 (user decision): every new episode is a long one of about 50-60 s, made of exactly 2 continuous clips (up to 30 s each) that join without a visible cut.** No more single 30 s clips or films cut from short clips.
`ke_chuyen/lam.py KEY a|b` writes the Muse job from `KEY/canh.json`.
Pattern: `casting_vi/gia_dinh/ke_chuyen/k01` (scripts in `ke_chuyen/kich_ban.txt`).
1. Opening picture first (Muse image: character + location) so that people stand in the right place, e.g. in front of the counter; check it.
2. Clip a starts from that picture. Take its last frame (`cuoi_a.jpg`) and give it to clip b as FIRST FRAME; the join is then invisible. Clip b needs about 3 silent seconds at the start.
3. Clips contain only the spoken lines of the characters; the narrator is one ITERA voice for the whole film, chosen by the user: Nữ B Hiền (mother stories) or Nam A Dũng (father stories), ids in `ke_chuyen/giong_ke.json`, made with `gen.py`, checked with STT.
   Seam check: SSIM of `cuoi_a.jpg` and the first picture of clip b (`clip.sh` prints it). Good joins are about 0.98; 0.2 means clip b started from the location picture. Then make b again, or dissolve (0.6 s) into it when the action allows.
   Jump inside clip a (scene score > 0.12): stop clip a just before it if the line is finished, and continue clip b from that picture.
   Clip b starts a little closer than clip a ends (same view): `noi_may.py KEY END SCALE X Y` pushes in and blends, no visible join (see k04).
   User feedback 2/1/2027: the meaning must be clear from what people do and say (cause, turn, result); no imagined scenes where a person vanishes; the last narrator line states the message plainly. Vehicles must visibly drive forward from the first frame (opening picture with motion blur, camera driving ahead).
   Travelling shots (motorbike): `noi_xe.py KEY [MUTE_FROM MUTE_TO]` aligns the people, hides the join, lowers engine noise and can mute babble (see k02v2).
   Title covers a face: set `"title_until": 5` in phim.json so that it only shows at the start (see k11).
4. `ghep.py KEY/phim.json VOICE_DIR` joins, lowers the clip sound under the narrator, adds subtitles, title and AI note.

### No line said twice; films from pictures we already have
- User rule: a line spoken twice must go. After each clip listen for repeats; remove with `ke_chuyen/bo_lap.py` (still camera), or replace only the sound when the background moves (motorbike). The narrator must not repeat a character's line either.
- `ke_chuyen/ghep_canh.py KEY/canh.json VOICE_DIR`: narrated montage from existing clips and stills (no new Muse jobs), one picture per sentence, short dissolves, example `k12`. When the user sends a reel to "do the same", keep topic and storytelling form, write new wording and use our own family pictures.
- `ke_chuyen/ghep_khung.py KEY/canh.json VOICE_DIR`: the "framed picture" layout of the reference page (dark background, title on top, slow-zoom stills, dissolves, short subtitle phrases), example `k12b`. Follow the reference beat by beat (scene order, pace), own pictures, narration reworded.
- User decision: content follows the reference beat by beat (as `k12b`), but the picture is FULL SCREEN with moving clips (`ghep_canh.py`, example `k12c`), not the framed layout.
