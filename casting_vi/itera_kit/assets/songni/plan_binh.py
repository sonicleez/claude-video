"""Bộ 30 bài Thầy Bình (chủ đề theo khảo sát TikTok triệu view 30/12/2026). python3 plan_binh.py -> plan_binh.json
Công thức cố định: gọi tên một nhóm người -> 3 điều -> câu hỏi bình luận -> chữ ký (clip dùng chung, KHÔNG viết vào voice)."""
import json, os
def b(theme, hook, pill, h, items, close): return dict(theme=theme, hook=hook, pill=pill, items=[dict(icon=i, title=t, sub=s) for i, t, s, _ in items], voice=[h] + [x[3] for x in items] + [close])
def menh(ten, icon, nam, vs, vs_v, mau, mau_v, tranh, hop_v): return b("tai", [f"MỆNH {ten.upper()}", "NĂM 2027 NHỚ KỸ"], f"Nhà ai mệnh {ten}?", f"Nhà ai có người mệnh {ten} thì nghe kỹ ba điều này cho năm hai không hai bảy.",
    [(icon, f"Ai là mệnh {ten}?", nam, "Xem năm sinh trên màn hình, có tên bạn hay người nhà không?"),
     ("🌊", vs, "Năm 2027 mệnh Thủy", vs_v), ("👛", mau, tranh, mau_v)], hop_v)
def tuoi(ten, icon, nam, quanhe, qv, hop, hv, viec, vsub, vv, hook2, h, close): return b("do", [f"NHÀ CÓ NGƯỜI TUỔI {ten.upper()}", hook2], f"Gọi tên người tuổi {ten}", h,
    [(icon, quanhe, nam, qv), ("🤝", "Hợp làm ăn, kết bạn", hop, hv), ("✅", viec, vsub, vv)], close)
A = [
 b("do", ["TẾT 2027", "KHÔNG CÓ NGÀY 30"], "Gửi người lo sắm Tết", "Tết năm hai không hai bảy không có ngày ba mươi đâu nhé!",
  [("🏮","29 tháng Chạp","Thứ Sáu, 5/2: giao thừa","Tháng Chạp này chỉ có hai mươi chín ngày. Giao thừa là tối thứ Sáu, mùng năm tháng hai."),
   ("🧧","Mùng 1 Tết","Thứ Bảy, 6/2/2027","Mùng một là thứ Bảy, mùng sáu tháng hai dương lịch."),
   ("🐐","Năm Đinh Mùi","Mệnh Thiên Hà Thủy","Năm mới là Đinh Mùi, tuổi con Dê, mệnh Thiên Hà Thủy, nghĩa là nước trên trời.")],
  "Gửi ngay cho người lo sắm Tết trong nhà, kẻo chuẩn bị muộn nhé!"),
 b("do", ["TAM TAI 2027", "GỌI TÊN 3 TUỔI NÀY"], "Nhà bạn có ai không?", "Tam tai năm hai không hai bảy gọi tên ba tuổi: Hợi, Mão, Mùi.",
  [("🐷","Tuổi Hợi","1959 1971 1983 · 1995 2007","Tuổi Hợi, xem năm sinh trên màn hình nhé."),
   ("🐱","Tuổi Mão","1963 1975 1987 · 1999 2011","Tuổi Mão cũng vậy, tìm xem có năm sinh của người nhà mình không."),
   ("🐐","Tuổi Mùi","1955 1967 1979 · 1991 2003","Và tuổi Mùi. Tin vui là đây đã là năm cuối của ba năm tam tai. Cứ giữ sức khỏe, bớt vay mượn, đừng quá lo.")],
  "Nhà bạn có ai trong ba tuổi này? Bình luận năm sinh nhé!"),
 b("do", ["SAO HẠN 2027", "AI GẶP 3 SAO NÀY?"], "Lưu lại để xem", "Ba sao hạn các cụ hay nhắc năm hai không hai bảy, xem có tên bạn không.",
  [("🌑","Sao La Hầu","Nam 1973 1982 1991 2000 · Nữ 1968 1977 1986 1995","Sao La Hầu, các cụ dặn giữ lời ăn tiếng nói."),
   ("☄️","Sao Kế Đô","Nam 1967 1976 1985 1994 · Nữ 1973 1982 1991 2000","Sao Kế Đô, dặn giữ hòa khí trong nhà."),
   ("⭐","Sao Thái Bạch","Nam 1970 1979 1988 1997 · Nữ 1966 1975 1984 1993","Sao Thái Bạch, dặn giữ tiền, đừng cho vay lớn.")],
  "Sao nào cũng có cách sống cho nhẹ. Bạn gặp sao gì? Bình luận nhé!"),
 b("tai", ["ĐEO VÀNG HAY ĐEO BẠC?", "XEM MỆNH ĐÃ"], "Bạn mệnh gì?", "Đeo vàng hay đeo bạc, xem mệnh mình trước đã nhé.",
  [("💍","Kim, Thủy, Thổ","Kim: cả hai · Thủy: bạc · Thổ: vàng","Mệnh Kim đeo vàng hay bạc đều hợp. Mệnh Thủy hợp bạc, mệnh Thổ hợp vàng."),
   ("🌿","Mệnh Mộc","Chọn đá xanh, vòng gỗ","Mệnh Mộc nên đeo ít kim loại, chọn đá xanh hoặc vòng gỗ."),
   ("🔥","Mệnh Hỏa","Thêm đá đỏ, đá tím","Mệnh Hỏa thì đeo món nhỏ, thêm đá đỏ hoặc đá tím.")],
  "Bạn mệnh gì, đang đeo vàng hay bạc? Bình luận cho vui nhé!"),
 b("tai", ["THẦN TÀI, ÔNG ĐỊA", "AI BÊN TRÁI?"], "Nhà bạn đặt đúng chưa?", "Nhà ai thờ Thần Tài, Ông Địa, kiểm tra ngay ba chỗ này.",
  [("🙏","Đứng ngoài nhìn vào","Trái: Thần Tài · Phải: Ông Địa","Đứng ngoài nhìn vào, Thần Tài bên trái, Ông Địa bên phải."),
   ("🚪","Lưng tựa tường","Mặt nhìn ra cửa","Bàn thờ dựa lưng vào tường, mặt nhìn ra cửa."),
   ("🧼","Chỗ đặt sạch sẽ","Tránh sát nhà vệ sinh","Chỗ đặt phải sạch, sáng, tránh sát nhà vệ sinh.")],
  "Nhà bạn đặt đúng chưa? Xem lại rồi bình luận nhé!"),
 menh("Kim","⚪","1962 1963 1970 1971 1984 · 1985 1992 1993 2000 2001","Kim sinh Thủy","Năm nay mệnh Thủy, mà Kim sinh Thủy. Các cụ nói là mình dễ cho đi nhiều, nhớ giữ lại một phần.","Trắng, vàng, nâu","Ví nên chọn màu trắng, vàng hoặc nâu, bớt màu đỏ.","Bớt màu đỏ","Mệnh Kim đâu, điểm danh năm sinh nào!"),
 menh("Mộc","🌳","1958 1959 1972 1973 1980 · 1981 1988 1989 2002 2003","Thủy sinh Mộc","Năm nay mệnh Thủy, mà Thủy sinh Mộc. Như cây gặp nước, hợp để học nghề, mở việc mới.","Xanh lá, xanh dương","Ví nên chọn màu xanh lá, xanh dương hoặc đen, bớt màu trắng.","Bớt màu trắng","Mệnh Mộc đâu, điểm danh năm sinh nào!"),
 b("tai", ["THÙNG GẠO ĐỂ ĐÂY", "LÀ PHẢI DỜI NGAY"], "Nhà bạn để ở đâu?", "Thùng gạo nhà bạn mà để ba chỗ này thì nên dời ngay.",
  [("🚽","Gần nhà vệ sinh","Ẩm, mùi, kém sạch","Một, gần nhà vệ sinh. Vừa ẩm mùi, vừa bị kiêng."),
   ("🧱","Sát nền đất","Kê cao một chút","Hai, sát nền nhà. Nên kê cao lên cho khỏi ẩm mốc."),
   ("🍚","Để cạn đáy","Còn một phần thì đong thêm","Ba, để cạn tới đáy. Còn một phần là đong thêm, nhất là trước giao thừa.")],
  "Thùng gạo nhà bạn đang để ở đâu? Bình luận nhé!"),
 menh("Thủy","💧","1966 1967 1974 1975 1982 · 1983 1996 1997 2004 2005","Thủy gặp Thủy","Năm nay cũng mệnh Thủy, hai dòng nước gặp nhau. Các cụ nói dễ có bạn đồng hành, nhưng đừng cả nể.","Đen, xanh dương, trắng","Ví nên chọn màu đen, xanh dương hoặc trắng, bớt màu vàng, nâu.","Bớt màu vàng, nâu","Mệnh Thủy đâu, điểm danh năm sinh nào!"),
 menh("Hỏa","🔥","1964 1965 1978 1979 1986 · 1987 1994 1995 2008 2009","Thủy khắc Hỏa","Năm nay mệnh Thủy, mà nước thì khắc lửa. Các cụ dặn bớt nóng, việc lớn cứ bàn kỹ rồi hãy làm.","Đỏ, tím, xanh lá","Ví nên chọn màu đỏ, tím hoặc xanh lá, bớt màu đen.","Bớt màu đen","Mệnh Hỏa đâu, điểm danh năm sinh nào!"),
 menh("Thổ","⛰️","1968 1969 1976 1977 1990 · 1991 1998 1999 2006 2007","Thổ khắc Thủy","Năm nay mệnh Thủy, mà Thổ khắc Thủy. Mình ở thế giữ được nước, nhưng tốn sức, nên làm từng việc một.","Vàng, nâu, đỏ","Ví nên chọn màu vàng, nâu hoặc đỏ, bớt màu xanh lá.","Bớt màu xanh lá","Mệnh Thổ đâu, điểm danh năm sinh nào!"),
 b("cam", ["3 THỨ TRONG VÍ", "BỎ NGAY TRƯỚC TẾT"], "Mở ví ra xem!", "Mở ví ra xem, có ba thứ này thì bỏ ngay trước Tết.",
  [("🧾","Hóa đơn cũ","Chật ví, rối chi tiêu","Một là hóa đơn cũ, để lâu vừa chật ví vừa rối."),
   ("💳","Thẻ hết hạn","Cắt đôi rồi bỏ","Hai là thẻ hết hạn, cắt đôi rồi hãy bỏ."),
   ("💵","Tiền rách, nhàu","Đổi ở ngân hàng","Ba là tiền rách, đem ra ngân hàng đổi, rồi vuốt phẳng xếp gọn.")],
  "Ví bạn có mấy thứ trong ba thứ này? Bình luận thật nhé!"),
 b("do", ["BÌNH HOA, ĐĨA QUẢ", "ĐẶT BÊN NÀO?"], "Lưu lại trước Tết", "Bình hoa, đĩa quả trên bàn thờ, bạn đặt bên nào?",
  [("💐","Đứng nhìn vào","Phải: bình hoa · Trái: đĩa quả","Các cụ có câu đông bình tây quả. Đứng nhìn vào, bình hoa bên phải, đĩa quả bên trái."),
   ("🧣","Khăn sạch dùng riêng","Thắp hương xin phép trước","Trước khi lau dọn thì thắp hương xin phép, dùng khăn sạch để riêng."),
   ("🪔","Bát hương để yên","Lau nhẹ xung quanh","Bát hương giữ yên một chỗ, chỉ lau nhẹ xung quanh.")],
  "Mỗi vùng một nếp, nhà bạn đặt thế nào? Bình luận nhé!"),
 b("cam", ["TIỄN ÔNG TÁO 2027", "NHỚ ĐÚNG NGÀY NÀY"], "Thứ Bảy, 30/1/2027", "Tiễn ông Táo năm nay rơi vào thứ Bảy, ba mươi tháng một dương lịch.",
  [("🕛","Trước 12 giờ trưa","Ngày 23 tháng Chạp","Theo lệ, nên cúng xong trước mười hai giờ trưa."),
   ("🐟","Thả cá nhẹ tay","Không vứt túi ni lông","Thả cá thì nhẹ tay, sát mặt nước, đừng vứt túi ni lông."),
   ("🍲","Mâm cúng vừa đủ","Sạch sẽ, thành tâm","Mâm cúng vừa đủ thôi, cốt sạch sẽ và thành tâm.")],
  "Ông Táo nhà bạn sẽ báo cáo chuyện gì? Bình luận nhé!"),
 b("do", ["ĐÊM GIAO THỪA", "NHỚ LÀM 3 VIỆC"], "Gửi cả nhà cùng làm", "Đêm giao thừa, cả nhà nhớ làm ba việc nhỏ này.",
  [("👛","Ví có chút tiền","Đừng để ví trống","Một, để chút tiền trong ví, các cụ kiêng ví trống lúc sang năm."),
   ("🏮","Bật đèn sáng nhà","Chào đón năm mới","Hai, bật đèn sáng nhà để chào năm mới."),
   ("🤗","Ôm người thân","Nói một lời chúc","Ba, ôm người thân và nói một lời chúc. Lộc lớn nhất là còn có nhau.")],
  "Bạn sẽ đón giao thừa cùng ai? Bình luận nhé!")]
T = [
 tuoi("Hợi","🐷","1959 1971 1983 · 1995 2007","Tam hợp, tam tai cuối","Vừa là tuổi tam hợp với năm Mùi, vừa là năm cuối tam tai. Có người giúp, nhưng đừng chủ quan.","Mão, Mùi, Dần","Hợp với người tuổi Mão, Mùi và Dần.","Khám sức khỏe","Làm ngay đầu năm","Việc nên làm là đi khám sức khỏe ngay đầu năm.","TIN VUI TRƯỚC, LO SAU","Nhà ai có vợ hay chồng tuổi Hợi, nghe tin vui trước nhé.","Người tuổi Hợi nhà bạn sinh năm nào? Bình luận nhé!"),
 tuoi("Mùi","🐐","1955 1967 1979 · 1991 2003","Năm tuổi, tam tai cuối","Năm nay vừa là năm tuổi, vừa là năm cuối tam tai. Cứ đi chậm mà chắc.","Hợi, Mão, Ngọ","Hợp với người tuổi Hợi, Mão và Ngọ.","Giữ sức khỏe trước","Việc lớn bàn cả nhà","Việc nên làm là giữ sức khỏe trước, việc lớn thì bàn với cả nhà.","NĂM TUỔI PHẢI NHỚ","Nhà ai có người tuổi Mùi, năm nay là năm tuổi đấy.","Người tuổi Mùi nhà bạn sinh năm nào? Bình luận nhé!"),
 tuoi("Tuất","🐶","1958 1970 1982 · 1994 2006","Hình Thái Tuế","Tuất với Mùi là hình nhau, dễ va chạm lời nói, nhất là trong nhà.","Dần, Ngọ, Mão","Hợp với người tuổi Dần, Ngọ và Mão.","Đếm tới mười","Rồi hãy trả lời","Việc nên làm là đang giận thì đếm tới mười rồi hãy trả lời.","ĐỪNG CHÊ VỘI","Ai có chồng hay vợ tuổi Tuất thì đừng chê vội nhé.","Người tuổi Tuất nhà bạn thế nào? Kể nghe với!"),
 tuoi("Dần","🐯","1962 1974 1986 · 1998 2010","Bình hòa với năm Mùi","Năm nay bình hòa, không xung cũng không hợp, được hay không là do mình.","Ngọ, Tuất, Hợi","Hợp với người tuổi Ngọ, Tuất và Hợi.","Chọn một mục tiêu","Làm cho tới cùng","Việc nên làm là chọn một mục tiêu và làm cho tới cùng.","HỢP VỚI AI NHẤT?","Tuổi Dần hợp với ai nhất, vợ chồng nghe thử nhé.","Tuổi Dần đang ở cùng tuổi gì? Bình luận nhé!"),
 tuoi("Mão","🐱","1963 1975 1987 · 1999 2011","Tam hợp, tam tai cuối","Tam hợp với năm Mùi, nhưng cũng là năm cuối tam tai. Có quý nhân thì cũng phải tự giữ mình.","Hợi, Mùi, Tuất","Hợp với người tuổi Hợi, Mùi và Tuất.","Đọc kỹ giấy tờ","Trước khi đặt bút ký","Việc nên làm là đọc kỹ giấy tờ trước khi ký.","CÓ QUÝ NHÂN KHÔNG?","Nhà ai có người tuổi Mão, năm nay có hợp mà cũng có lo.","Người tuổi Mão nhà bạn sinh năm nào? Bình luận nhé!"),
 tuoi("Sửu","🐮","1961 1973 1985 · 1997 2009","Xung Thái Tuế","Sửu với Mùi xung nhau, nên năm nay hay có thay đổi: chỗ ở, công việc, đi lại.","Tỵ, Dậu, Tý","Hợp với người tuổi Tỵ, Dậu và Tý.","Chậm lại một nhịp","Việc lớn chờ ba ngày","Việc nên làm là việc lớn cứ chờ ba ngày rồi hãy quyết.","ĐỪNG QUYẾT VỘI","Nhà ai có người tuổi Sửu, năm nay dặn họ đừng quyết vội.","Người tuổi Sửu nhà bạn có đang định đổi gì không?"),
 tuoi("Ngọ","🐴","1966 1978 1990 · 2002 2014","Lục hợp với năm Mùi","Năm tuổi đã qua, năm nay lại lục hợp với Mùi. Các cụ coi là dễ gặp người hợp ý.","Dần, Tuất, Mùi","Hợp với người tuổi Dần, Tuất và Mùi.","Làm lại việc bỏ dở","Bắt đầu từ việc nhỏ","Việc nên làm là làm lại một việc năm ngoái còn bỏ dở.","QUA NĂM TUỔI RỒI!","Người tuổi Ngọ ơi, qua năm tuổi rồi, thở phào được rồi đấy!","Năm qua của bạn thế nào? Kể một câu nhé!"),
 tuoi("Tý","🐭","1960 1972 1984 · 1996 2008","Hại Thái Tuế","Tý với Mùi là hại nhau, nghĩa là dễ hiểu lầm, nhất là chuyện tiền nong.","Thân, Thìn, Sửu","Hợp với người tuổi Thân, Thìn và Sửu.","Nói rõ, ghi lại","Kể cả với người thân","Việc nên làm là chuyện tiền thì nói rõ và ghi lại, kể cả với người thân.","TIỀN BẠC PHẢI RÕ","Nhà ai có người tuổi Tý, năm nay chuyện tiền bạc phải rõ.","Tuổi Tý nhà bạn giữ tiền có giỏi không? Bình luận nhé!"),
 tuoi("Thân","🐵","1956 1968 1980 · 1992 2004","Bình hòa với năm Mùi","Năm nay bình hòa, việc đến đều đều. Cái khó là tuổi Thân hay ôm nhiều việc một lúc.","Tý, Thìn, Tỵ","Hợp với người tuổi Tý, Thìn và Tỵ.","Bớt ôm việc","Bỏ một việc trong tuần","Việc nên làm là mỗi tuần bỏ bớt một việc không cần.","BỚT ÔM VIỆC LẠI","Nhà ai có người tuổi Thân, nhắc họ bớt ôm việc nhé.","Tuổi Thân nhà bạn có hay ôm việc không? Bình luận nhé!"),
 tuoi("Thìn","🐲","1964 1976 1988 · 2000 2012","Bình hòa với năm Mùi","Năm nay bình hòa, tiền vào đều thì cũng dễ ra đều.","Thân, Tý, Dậu","Hợp với người tuổi Thân, Tý và Dậu.","Để dành trước","Rồi mới tiêu","Việc nên làm là có tiền thì để dành trước một phần, rồi mới tiêu.","AI GIỮ TIỀN ĐÂY?","Nhà có người tuổi Thìn, năm nay ai giữ tiền đây?","Nhà bạn ai giữ tiền? Bình luận nhé!"),
 tuoi("Dậu","🐔","1957 1969 1981 · 1993 2005","Bình hòa với năm Mùi","Năm nay bình hòa, hợp để làm cho gọn, cho kỹ những việc đang có.","Tỵ, Sửu, Thìn","Hợp với người tuổi Tỵ, Sửu và Thìn.","Chia việc rõ ràng","Mỗi người một phần","Việc nên làm là chia việc nhà cho rõ, mỗi người một phần.","KỸ TÍNH MÀ THƯƠNG","Ai có vợ hay chồng tuổi Dậu chắc hiểu, kỹ tính mà thương.","Tuổi Dậu nhà bạn kỹ tính chuyện gì nhất? Kể nghe với!"),
 b("cam", ["MÙNG 1 TẾT", "3 ĐIỀU KIÊNG KỴ"], "Nhà bạn kiêng gì?", "Mùng một Tết, các cụ dặn kiêng ba điều này.",
  [("🧹","Quét nhà, đổ rác","Sợ quét mất lộc","Một, kiêng quét nhà đổ rác, vì sợ quét luôn lộc ra ngoài."),
   ("💢","Cãi nhau, nói lời xui","Đầu năm giữ hòa khí","Hai, kiêng cãi nhau, nói lời xui. Đầu năm giữ hòa khí cho vui."),
   ("💸","Đòi nợ, vay tiền","Xong trước giao thừa","Ba, kiêng đòi nợ, vay tiền. Chuyện này tính xong trước giao thừa.")],
  "Nhà bạn còn kiêng gì nữa? Bình luận nhé!"),
 b("do", ["AI XÔNG ĐẤT", "NĂM ĐINH MÙI?"], "Nhà bạn nhờ ai?", "Năm Đinh Mùi này nên nhờ ai xông đất?",
  [("🐐","Tuổi hợp năm Mùi","Hợi · Mão · Ngọ","Các cụ hay chọn người tuổi Hợi, Mão, Ngọ, vì hợp với năm Mùi."),
   ("😄","Tính vui vẻ","Gia đình êm ấm","Nhưng quan trọng hơn là người vui tính, nhà cửa êm ấm."),
   ("📱","Hẹn trước","Đừng để khách bất ngờ","Và nhớ hẹn trước, đừng để người ta bất ngờ.")],
  "Nhà bạn năm nay nhờ ai xông đất? Bình luận nhé!")]
T.insert(8, tuoi("Tỵ","🐍","1965 1977 1989 · 2001 2013","Tam hội Tỵ Ngọ Mùi","Tỵ, Ngọ, Mùi là tam hội, cùng một nhóm, nên năm nay hợp đi cùng bạn bè, anh em.","Dậu, Sửu, Thân","Hợp với người tuổi Dậu, Sửu và Thân.","Học thêm một nghề","Mỗi ngày 20 phút","Việc nên làm là học thêm một nghề nhỏ, mỗi ngày hai mươi phút.","NĂM NAY AI GIÚP?","Nhà ai có người tuổi Tỵ, xem năm nay ai giúp được mình.","Tuổi Tỵ nhà bạn đang muốn học gì? Bình luận nhé!"))
_x = next(o for o in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "plan.json"), encoding="utf-8")) if o["id"] == "v30")
T.append(dict(theme=_x["theme"], hook=["XUẤT HÀNH MÙNG 1", "GIỜ NÀO, HƯỚNG NÀO?"], pill="Lưu lại cho mùng 1", items=_x["items"], voice=["Mùng một Tết hai không hai bảy, xuất hành giờ nào, hướng nào?"] + _x["voice"][1:4] + ["Mùng một bạn đi đâu đầu tiên? Bình luận nhé!"]))
out = []
for i in range(30):
    p = (A if i % 2 == 0 else T)[i // 2]
    out.append(dict(n=i+1, id=f"b{i+1:02d}", day=i//2+1, slot=i%2+1, old=None, sig=True, **p))
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "plan_binh.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(out), "bài,", sum(len(v) for o in out for v in o["voice"]), "ký tự")
