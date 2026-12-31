#!/usr/bin/env python3
"""dong_goi.py OUT 3 4 ...   collect days of the plan for Drive: OUT/Ngày NN/Block 1|2/<video>.mp4 + caption .txt, prints sha256 lines"""
import datetime, hashlib, json, re, shutil, subprocess, sys, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
FILE = {"phim01": "../phim01/con_lam_sai.mp4", "tet02": "../tet2027/tet02/tet_nay_con_ban.mp4", "c01": "c01/ngay_cuoi_nam.mp4",
        "c02": "c02/muc_tieu_nam_moi.mp4", "c03": "c03/to_lich_nha_ba.mp4"}
W = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"]
LIMIT = 6.4e6      # the Drive connector refuses files over about 7 MB


def pack(src, dst):
    n = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src], capture_output=True, text=True).stdout)
    rate = int(LIMIT * 8 / n - 112e3)
    with tempfile.TemporaryDirectory() as t:
        base = ["ffmpeg", "-v", "error", "-y", "-i", src, "-c:v", "libx264", "-preset", "medium", "-b:v", str(rate), "-passlogfile", t + "/p"]
        subprocess.run(base + ["-pass", "1", "-an", "-f", "null", "-"], check=True)
        subprocess.run(base + ["-pass", "2", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", t + "/v.mp4"], check=True)
        shutil.move(t + "/v.mp4", dst)          # a stopped run leaves no half file


plan, out = json.loads((HERE / "lich.json").read_text()), Path(sys.argv[1])
for n in map(int, sys.argv[2:]):
    d = datetime.date.fromisoformat(plan[2 * n - 2]["date"])
    print(f"## Ngày {n:02d} - {d:%d-%m-%Y} ({W[d.weekday()]})")
    for b in (1, 2):
        x = plan[2 * n - 3 + b]
        name = re.sub(r'[\\/:*?"<>|]', "", " - ".join(t.capitalize() for t in x["title"])).strip()
        folder = out / f"ngay{n:02d}" / f"block{b}"
        folder.mkdir(parents=True, exist_ok=True)
        v, t = folder / "video.mp4", folder / "caption.txt"
        src = HERE / FILE.get(x["key"], f"{x['key']}/film.mp4")
        if not src.exists():
            print(f"Block {b}: {x['key']} not finished")
            continue
        if not v.exists() or v.stat().st_mtime < src.stat().st_mtime:
            pack(src, v)
        tag = "#giadinh #bome #concai" + (" #tet2027" if x["kind"] == "Tết" else "")
        t.write_text(f"Giờ đăng: {x['slot']} ngày {d:%d/%m/%Y}\nTên phim: {' / '.join(x['title'])}\nDạng: {x['kind']}\n\nCaption:\n{x['caption']}\n{tag}\n\n"
                     "Khi đăng: bật nhãn nội dung AI của nền tảng, thêm nhạc nền nhỏ dưới lời thoại.\n")
        print(f"Block {b} - {x['slot'].replace(':', 'h')} - {name}")
        for f in (v, t):
            print("  sha256:" + hashlib.sha256(f.read_bytes()).hexdigest() + ":" + str(f), f.stat().st_size // 1024, "KB")
