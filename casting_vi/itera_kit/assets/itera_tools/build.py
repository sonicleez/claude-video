"""python3 assets/itera_tools/build.py, from casting_vi/itera_kit after gen.py (both job files) + prep.py -> public/itera_tools/*.wav + src/itera_tools.data.json
Clause times come from the pauses in each clip. v1/v2 are cut from the user's own Dung Dung take, a voice cloned in ITERA."""
import json, subprocess as sp
A = "assets/itera_tools/"
P = {"h0": [("Một mình, mà làm được", .162, 1.468), ("cả cuộc trò chuyện!", 1.468, 2.384), ("Ba cách này,", 2.967, 3.621), ("có sẵn trong ITERA.", 3.868, 4.997)],
     "a0": [("Cách một,", .175, .557), ("tạo hội thoại.", 1.013, 1.782), ("Mở menu,", 2.324, 3.045), ("chọn hội thoại.", 3.325, 4.074)],
     "a1": [("Mỗi dòng ghi tên nhân vật,", .159, 1.501), ("hai chấm,", 1.858, 2.323), ("rồi tới lời thoại.", 2.855, 3.82)],
     "a2": [("Bấm cài đặt,", .141, .745), ("chọn giọng cho từng người.", 1.152, 2.356), ("Rồi bấm tạo giọng nói.", 3.113, 4.224), ("Nghe thử nè!", 5.007, 5.506)],
     "d1": [("Em ơi, cơm chín chưa?", .147, 1.444)], "d2": [("Chín rồi anh...", .134, .901), ("mà chín bên nhà hàng xóm!", 1.256, 2.655)],
     "d3": [("Ủa, vậy nhà mình ăn gì?", .172, 1.896)], "d4": [("Ăn năn đi anh!", .154, .93), ("Ai biểu không chịu rửa chén!", 1.255, 2.567)],
     "b0": [("Cách hai,", .145, .602), ("biến phụ đề thành giọng nói.", .933, 2.373), ("Mở menu,", 3.041, 3.708), ("chọn SRT thành giọng nói.", 3.921, 5.575)],
     "b1": [("Dán phụ đề vào,", .161, 1.121), ("hoặc tải file lên.", 1.584, 2.483), ("Giọng sẽ đọc theo đúng mốc thời gian.", 3.24, 4.966)],
     "b2": [("Chọn giọng trong cài đặt,", .171, 1.296), ("rồi bấm tạo giọng nói.", 1.852, 3.03), ("Nghe thử nha!", 3.773, 4.36)],
     "f1": [("Alo shop ơi, áo này còn size không?", .05, 2.239)], "f2": [("Dạ còn chị! Còn đúng một size...", .05, 1.9), ("của em bé!", 1.9, 2.85)], "f3": [("Thôi, để chị nhịn ăn tối!", .182, 1.77)],
     "c0": [("Cách ba,", .172, .645), ("nhân bản giọng nói.", 1.087, 2.146), ("Mở menu,", 2.992, 3.658), ("chọn nhân bản giọng nói,", 3.949, 5.115), ("rồi bấm nút đỏ này.", 5.469, 6.452)],
     "c1": [("Tải file ghi âm lên,", .184, 1.31), ("dài từ 10 giây tới 5 phút.", 1.765, 3.569), ("Đặt tên,", 4.288, 4.837), ("chọn ngôn ngữ, và giới tính.", 5.125, 6.707)],
     "c2": [("Mỗi giọng tốn 1.000 credit.", .16, 1.765), ("Khi nào hiện sẵn sàng,", 2.43, 3.529), ("thì bấm sử dụng.", 3.82, 4.68)],
     "k1": [("Ủa, Dung đang thu âm hả?", .137, 1.893)], "v1": [("Ê ê ê...", .02, .62), ("Giọng này hay nha!", 1.1, 2.2)], "k2": [("Trời ơi, giọng nhân bản đó hả?", .05, 1.909)], "v2": [("Ủa... diễn thôi mà, đừng sợ!", 32.74, 34.72)],
     "c3": [("Nhớ nha,", .16, .651), ("chỉ nhân bản giọng của mình,", 1.223, 2.444), ("hoặc của người đã đồng ý.", 2.972, 4.153)],
     "e0": [("Ba cách này,", .168, .755), ("bạn thử cách nào trước?", 1.118, 2.021), ("Bình luận cho mình biết nha!", 2.734, 3.812)]}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .09; d = b - a; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", "assets/itera_emotion/dung.mp3" if k[0] == "v" else f"{A}{k}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/itera_tools/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d, 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_tools.data.json", "w"), ensure_ascii=False)
