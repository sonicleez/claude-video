#!/usr/bin/env python3
"""30-day plan, two films a day: kich_ban_*.txt + LICH -> <key>/kich_ban.json and lich.json"""
import datetime, json, re
from pathlib import Path
HERE = Path(__file__).resolve().parent
START = datetime.date(2026, 12, 31)
WHO = dict(B="bo", M="me", O="ong", A="ba", T="con_trai", G="con_gai")
# 10:00, 15:00 Vietnam time (all 8 films over 1M views on the studied page went up between 9:00 and 17:00). phim01 and tet02 already exist
LICH = """phim01 c01|c02 c03|04a 03b|c09 05b|06a 06b|05a 02b|03a c19|02a c21|c05 07b|c13 c24|10a c18|07a 13b|c06 c17|
c14 08b|c16 c20|c10 04b|c15 c26|09a c23|c11 c25|08a c22|c07 14b|13a 10b|c12 09b|11a tet02|12a c28|14a 12b|15a 01b|c04 15b|c08 c27|c29 c30"""
OLD = {"phim01": ("../phim01", "Tình huống", "Con làm sai, câu đầu tiên bạn nói là gì?"),
       "tet02": ("../tet2027/tet02", "Tết", "Bố mẹ bảo \"bận thì thôi\", nhưng đã mua sẵn bát cho cả nhà. Tết này bạn về ngày nào?")}

CAL = {"ref": "lich30/dao_cu/lich_thang_2.jpg", "look": "the paper wall calendar: red header, four rows of dates, one hand-drawn red circle around the 6 in the first row"}
PROPS = {("c03", 1): CAL, ("c03", 2): CAL, ("c03", 5): CAL}   # (film, scene) -> object kept the same across shots

# (film, scene): (earlier scene, object). Object None = same room
LIKE = {("13a", 5): (3, "the woven basket with the black mobile phones"), ("c25", 3): (1, None), ("c25", 4): (1, None), ("09a", 5): (3, None), ("15b", 5): (1, None), ("04a", 4): (2, None), ("03b", 3): (1, None), ("03b", 5): (1, None), ("06b", 5): (1, "the test paper"),
        ("02a", 3): (2, "the small round kitchen timer"), ("02a", 4): (2, "the small round kitchen timer"), ("02b", 5): (1, "the thick grey coat"),
        ("05a", 2): (1, None), ("05a", 4): (3, None), ("05a", 3): (1, None), ("12a", 5): (2, "the small peach blossom branch"), ("12b", 5): (3, "the red dress"),
        ("15a", 4): (3, "the glass jars"), ("c04", 4): (3, "the small old teddy bear"), ("c13", 4): (3, "the boy's new uneven haircut"),
        ("c13", 5): (3, None), ("c21", 2): (1, "the blue raincoat"), ("c21", 5): (1, "the blue raincoat"),
        ("c27", 5): (3, "the very small peach branch"), ("c29", 2): (1, None), ("10a", 5): (1, None), ("09a", 4): (3, None)}


def read():
    films, cur = {}, None
    for f in sorted(HERE.glob("kich_ban_*.txt")):
        for l in f.read_text().splitlines():
            if not l or l[0] == "#": continue
            if re.match(r"\w{3}\|", l):
                k, kind, a, b, cap = l.split("|"); cur = films[k] = dict(kind=kind, title=[a, b], caption=cap, scenes=[])
                continue
            m = re.fullmatch(r"([BMOATG]+) ([BMOATG]): (.+?) // (.+?) // (.+)", l)
            assert m and m[2] in m[1], l
            cur["scenes"].append(dict(cast=[WHO[c] for c in m[1]], speaker=WHO[m[2]], line=m[3], scene=m[4], action=m[5], name=f"c{len(cur['scenes']) + 1}"))
    return films


def main():
    films, plan = read(), []
    for (k, n), p in PROPS.items():
        films[k]["scenes"][n - 1]["prop"] = p
    for (k, n), (m, what) in LIKE.items():
        films[k]["scenes"][n - 1].update(like=f"c{m}", **({"like_what": what} if what else {}))
    for k, x in films.items():
        d = HERE / k; d.mkdir(exist_ok=True)
        (d / "kich_ban.json").write_text(json.dumps({"title": x["title"], "scenes": x["scenes"]}, ensure_ascii=False, indent=1) + "\n")
    for k, (p, kind, cap) in OLD.items():
        films[k] = dict(json.loads((HERE / p / "kich_ban.json").read_text()), kind=kind, caption=cap)
    days = [d.split() for d in LICH.replace("\n", "").split("|")]
    used = [k for d in days for k in d]
    assert len(days) == 30 and len(used) == 60 == len(set(used)) and set(used) == set(films), (len(days), len(used), set(films) ^ set(used))
    for i, d in enumerate(days):
        for k, slot in zip(d, ("10:00", "15:00")):
            x = films[k]
            plan.append(dict(date=str(START + datetime.timedelta(i)), slot=slot, key=k, kind=x["kind"], title=x["title"], caption=x["caption"], done=k in OLD,
                             lines=[[s["speaker"], s["line"]] for s in x["scenes"]]))
    (HERE / "lich.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
