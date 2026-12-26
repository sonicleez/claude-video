"""python3 assets/itera_guide/build.py, from casting_vi/itera_kit after gen.py + prep.py -> public/itera_guide/*.wav + src/itera_guide.data.json
Clause times come from the pauses in each clip. el/mm/fun/sad are real voice samples: two ITERA test takes and the user's Dung Dung take."""
import json, subprocess as sp
A = "assets/itera_guide/"
P = {"g0": [("Mới dùng ITERA hả?", .162, 1.308), ("Xem hết video này,", 1.839, 2.908), ("là biết chọn giọng,", 3.353, 4.241), ("thêm cảm xúc,", 4.53, 5.19), ("và lồng tiếng.", 5.545, 6.3)],
     "g1": [("Phần một,", .05, .516), ("chọn giọng.", .951, 1.52), ("Bấm cài đặt,", 2.32, 2.91), ("là thấy các nhà cung cấp giọng.", 3.421, 4.95)],
     "g2": [("Muốn giọng diễn cảm,", .149, 1.141), ("bấm ElevenLabs.", 1.475, 2.635), ("Nghe thử nè.", 3.209, 3.723)],
     "el": [("“Ừm, thật ra hồi đầu", .04, 1.5), ("mình cũng không tin đâu.”", 1.5, 3.017)],
     "g3": [("Thích MiniMax,", .189, .996), ("thì bấm qua đây.", 1.357, 2.007), ("Chỉnh được tốc độ,", 2.877, 3.931), ("cao độ,", 4.155, 4.763), ("âm lượng.", 4.973, 5.501)],
     "mm": [("“Ừm, thật ra hồi đầu", .04, 1.5), ("mình cũng không tin đâu.”", 1.5, 3.003)],
     "g4": [("Bấm ô chọn giọng nói,", .146, 1.52), ("rồi chọn giọng mình thích.", 2.079, 3.151), ("Nhớ để ngôn ngữ là tiếng Việt.", 3.919, 5.389)],
     "g5": [("Chưa ưng hả?", .05, .739), ("Bấm xem giọng cộng đồng,", 1.408, 2.492), ("gõ tên vào ô tìm kiếm là ra.", 2.766, 4.608)],
     "g6": [("Phần hai,", .177, .745), ("thẻ cảm xúc.", 1.147, 1.757), ("Dán chữ vào,", 2.599, 3.422), ("bấm thêm thẻ cảm xúc,", 3.74, 4.803), ("máy tự chèn giúp bạn.", 5.226, 6.445)],
     "g7": [("Muốn tự chèn,", .153, .942), ("thì gõ thẻ trong ngoặc vuông,", 1.38, 2.73), ("đặt ngay trước câu cần diễn.", 3.079, 4.401), ("Nghe thử nha.", 5.051, 5.65)],
     "fun": [("“Em nói em ăn kiêng,", 11.467, 12.75), ("chứ em đâu có nói...", 12.75, 14.05), ("là kiêng tới mấy giờ!”", 14.05, 15.106)],
     "sad": [("“Mình vẫn để dành phần cơm cho anh...", 6.745, 8.36), ("mà anh đâu có về nữa.”", 8.36, 9.786)],
     "g8": [("Nút này chỉ có ở ElevenLabs.", .158, 2.009), ("Còn MiniMax 2.8,", 2.616, 4.34), ("thì gõ thẻ trong ngoặc tròn.", 4.612, 6.003)],
     "g9": [("Kéo sự ổn định xuống thấp,", .19, 1.319), ("giọng sẽ biến đổi nhiều hơn.", 1.842, 3.279), ("Xong thì bấm tạo giọng nói.", 3.919, 5.72)],
     "g10": [("Phần ba,", .154, .714), ("lồng tiếng.", .934, 1.537), ("Mở menu,", 2.139, 2.848), ("chọn lồng tiếng.", 3.083, 3.867)],
     "g11": [("Bấm tải file,", .16, .952), ("rồi chọn video của bạn.", 1.352, 2.738)],
     "g12": [("Vào cài đặt,", .155, .768), ("chọn ngôn ngữ gốc,", 1.489, 2.377), ("ngôn ngữ muốn lồng,", 2.927, 3.884), ("và số người nói.", 4.34, 5.266)],
     "g13": [("Nhớ coi chi phí trước nha,", .161, 1.426), ("3.000 credit một phút.", 1.668, 2.877), ("Rồi bấm tạo lồng tiếng.", 3.592, 4.632)],
     "g14": [("Vậy là đủ nghề rồi đó!", .126, 1.223), ("Bạn muốn thử cái nào trước?", 1.781, 2.763), ("Bình luận cho mình biết nha!", 3.188, 4.25)]}
SRC = {"el": A + "sample_el.mp3", "mm": A + "sample_mm.mp3", "fun": "assets/itera_emotion/dung.mp3", "sad": "assets/itera_emotion/dung.mp3"}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .08; d = b - a; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", SRC.get(k, f"{A}{k}.mp3"), "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .04}:d=0.04,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/itera_guide/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d, 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_guide.data.json", "w"), ensure_ascii=False)
