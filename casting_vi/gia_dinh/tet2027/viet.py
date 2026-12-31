#!/usr/bin/env python3
"""Tet 2027 scripts for the chosen cast. Writes tetNN/kich_ban.json; then use ../phim.py."""
import json
from pathlib import Path
HERE = Path(__file__).resolve().parent
def s(cast, who, line, scene, action): return dict(cast=cast.split(), speaker=who, line=line, scene=scene, action=action)
TET = " Tet decorations: a branch of pink peach blossoms, no yellow flowers, red envelopes, a plate of five fruits."
FILMS = {
"tet01": (["MÙNG 1 TẾT NỘI", "MÙNG 2 TẾT AI?"], [
 s("me ba", "ba", "Mùng hai con đừng rửa bát nữa.", "Kitchen after a Tet meal, a stack of bowls in the sink. The mother is washing up, the grandmother stands beside her." + TET, "The grandmother takes the sponge from the mother's hand."),
 s("me ba", "me", "Dạ, con làm gì sai hả mẹ?", "Same kitchen, closer. The mother holds wet hands in the air, worried; the grandmother looks at her calmly.", "The mother lowers her hands and searches the grandmother's face."),
 s("ba me", "ba", "Sai. Cưới mười năm, chưa mùng hai nào con về ngoại.", "Living room, the grandmother holds a large red gift bag out to the mother." + TET, "The grandmother puts the bag into the mother's hands and pats them."),
 s("bo ong", "ong", "Xe bố rửa rồi. Chở vợ con về ngoại đi.", "Front yard, a clean motorbike, the grandfather hands a key to the father.", "The grandfather drops the key into the father's palm; the father smiles, moved."),
 s("me ba", "me", "Thế mùng hai mẹ ăn cơm với ai?", "At the front door, the mother holds the gift bag and turns back to the grandmother.", "The mother's eyes get wet; the grandmother tidies her collar."),
 s("ba ong", "ba", "Mẹ cũng từng là con gái, mẹ biết bên ấy đang chờ.", "Doorstep, the grandparents stand side by side looking toward the gate, warm morning light.", "The grandmother waves toward the gate; the grandfather puts a hand on her shoulder."),
]),
"tet02": (["TẾT NÀY CON BẬN", "ÔNG BÀ TRẢ LỜI SAO?"], [
 s("bo", "bo", "Bố ơi, Tết này con bận, chắc không về được.", "City apartment at night, the father alone at a desk with papers and a laptop, a phone at his ear, tired and guilty, not smiling. There is only one phone in the picture.", "He rubs his forehead while talking on the phone."),
 s("ong ba", "ong", "Ừ, bận thì thôi. Ở nhà có gì đâu.", "Old village house at night, one warm lamp. In front, on the wooden table, a neat stack of six brand-new white porcelain bowls with a blue rim, clearly visible. The grandfather holds a phone to his ear with a forced small smile. The grandmother sits beside him, a cloth in her hand, sad, looking down at the bowls, not smiling.", "The grandfather keeps smiling while the grandmother slowly stops wiping a bowl and lowers her eyes."),
 s("con_gai bo", "con_gai", "Bố, sao ông bà mua sáu cái bát mới?", "City apartment at night, dark window, lamp light. The daughter holds up a phone whose screen faces the viewer and shows a photo of a stack of six white bowls with a blue rim. The father looks at the screen, his smile gone, struck. The girl looks at him, puzzled.", "The girl points at the phone; the father leans in and goes still."),
 s("bo me", "me", "Hai ông bà thì cần gì sáu cái bát hả anh?", "City apartment at night, dark window with city lights, lamp light, an open laptop on the desk. The father sits at the desk, eyes wet, looking down. The mother stands behind his chair with a hand on his shoulder, looking at him with gentle concern, not smiling.", "The father closes his laptop and looks up at her."),
 s("ba bo", "ba", "Bảo bận cơ mà!", "Village gate at dusk, the grandmother stands with her hands on the father's arms, he carries a travel bag.", "The grandmother slaps his arm lightly, then hugs him."),
 s("ong ba bo me con_trai con_gai", "ong", "Đủ sáu cái bát là đủ Tết.", "New Year's Eve dinner at night in the old village house. The whole family sits around one low round tray. On the tray only six matching white bowls with a blue rim, one in front of each person, and two square green rice cakes in the centre; nothing else on the tray. The grandfather is placing the last bowl. A branch of pink peach blossoms behind them.", "The grandfather sets down the sixth bowl; everyone smiles at each other."),
]),
"tet03": (["MẸ GIỮ HỘ LÌ XÌ", "BAO GIỜ TRẢ?"], [
 s("me con_trai", "me", "Đưa đây mẹ giữ hộ cho.", "Living room, the mother holds out an open palm; the son hugs a bundle of red envelopes to his chest." + TET, "The boy hugs the envelopes tighter and leans back."),
 s("con_trai bo", "con_trai", "Bố ơi, mẹ giữ hộ là bao giờ trả ạ?", "Corner of the living room, the boy whispers to the father, who is peeling a pomelo.", "The father freezes and glances sideways."),
 s("bo con_trai", "bo", "Tiền bố, mẹ giữ hộ từ hồi cưới tới giờ.", "Same corner, the father leans close to the boy with a serious funny face.", "The father nods slowly; the boy's mouth falls open."),
 s("ba con_trai", "ba", "Ngày xưa bố cháu cũng khóc đòi bà y thế này.", "Kitchen, the grandmother laughs, the boy looks up at her with the envelopes.", "The grandmother laughs and strokes his hair."),
 s("me con_trai", "me", "Sổ của con đây. Mẹ chưa tiêu đồng nào.", "Table, the mother opens a small plain notebook in front of the boy.", "The mother turns a page; the boy leans in, surprised."),
 s("con_trai me", "con_trai", "Thế mẹ giữ tiếp đi. Giữ cả của bố nữa.", "Same table, the boy pushes the envelopes to the mother, both smiling.", "The boy pushes the envelopes over; the mother bursts out laughing."),
]),
"tet04": (["28 TẾT DỌN NHÀ", "ĐỪNG VỨT CÁI NÀY!"], [
 s("me ong", "me", "Bố ơi, cái ghế gãy này mình bỏ nhé?", "Storage corner, the mother holds a small broken wooden stool; the grandfather turns around.", "The mother lifts the stool; the grandfather raises a hand to stop her."),
 s("ong bo", "ong", "Đừng. Ghế thằng bố tập đứng đấy.", "The grandfather holds the small wooden stool, the adult father stands behind him.", "The grandfather strokes the stool; the father looks at it, surprised."),
 s("me ba", "me", "Thế cái áo rách này thì bỏ mẹ nhé?", "Bedroom, the mother holds up a tiny old baby shirt; the grandmother sits on the bed.", "The grandmother reaches out quickly and takes the shirt."),
 s("ba con_gai", "ba", "Áo bà may cho bố cháu, đêm ba mươi năm ấy.", "Bedroom, the grandmother shows the tiny old shirt to the granddaughter beside her.", "The girl touches the shirt gently."),
 s("con_gai me", "con_gai", "Mẹ có giữ cái gì của con không?", "Living room, the girl looks up at the mother, who holds a cardboard box.", "The mother smiles and opens the box."),
 s("me con_gai", "me", "Mẹ giữ hết. Nhà chật cũng giữ.", "The mother and daughter sit on the floor by an open box of tiny baby shoes and clothes.", "The girl holds up a tiny shoe; the mother hugs her."),
]),
"tet05": (["MÙNG 6 TẾT", "TÚI ĐỒ CỦA BÀ"], [
 s("ba bo", "ba", "Mang ít rau thôi, nhẹ ấy mà.", "Village yard, morning. The grandmother ties a bulging sack; the father stands beside her with a travel bag.", "The grandmother pulls the knot tight; the father looks at the huge sack."),
 s("bo ba", "bo", "Mẹ ơi, trên phố cái gì cũng có.", "Same yard, the father gently holds the grandmother's wrist over the sack.", "The father smiles helplessly; the grandmother shakes her head."),
 s("ong con_trai", "ong", "Có, nhưng không phải của bà trồng.", "Yard, the grandfather hands the boy a carton of eggs packed in rice husks.", "The boy takes the carton with both hands, very carefully."),
 s("me bo", "me", "Anh ơi, trong túi gạo có cái này.", "City kitchen at night, the mother pulls a red envelope out of a bag of rice; the father turns to her.", "The mother opens the envelope slowly; the father steps closer."),
 s("con_gai bo", "con_gai", "Tiền mình biếu ông bà mà bố?", "City kitchen, the girl looks at the red envelope in the father's hands.", "The father stares at the envelope and presses his lips together."),
 s("ba ong", "ba", "Nó giận cũng được, miễn là nó có.", "Village doorstep at dusk, the grandparents sit side by side on wooden stools, the yard empty.", "The grandmother looks toward the empty gate; the grandfather holds her hand."),
]),
"tet06": (["HỌ HÀNG HỎI ĐIỂM", "BỐ TRẢ LỜI THAY"], [
 s("ong con_trai", "ong", "Năm nay cháu xếp thứ mấy lớp?", "Living room, the grandfather holds a red envelope, the boy stands in front of him with his head down." + TET, "The boy twists the hem of his hoodie."),
 s("bo con_trai", "bo", "Cháu xếp thứ nhất khoản thương em đấy bố.", "Same room, the father puts an arm around the boy's shoulders.", "The boy looks up at his father in surprise."),
 s("ba con_gai", "ba", "Còn con bé này, sao gầy thế?", "Living room, the grandmother holds the granddaughter's cheeks.", "The girl puffs out her cheeks."),
 s("me con_gai", "me", "Dạ, gầy mà chạy nhanh nhất xóm đấy mẹ.", "The mother kneels beside the daughter with an arm around her.", "The girl grins and strikes a proud pose."),
 s("ong con_trai", "ong", "Thế ông hỏi lại. Năm nay cháu có vui không?", "The grandfather leans down to the boy's eye level and offers the red envelope.", "The grandfather smiles; the boy slowly smiles back."),
 s("con_trai ong", "con_trai", "Dạ vui. Vì có ông hỏi câu này ạ.", "The boy hugs the grandfather in the armchair, warm light.", "The boy hugs him tightly; the grandfather laughs and pats his back."),
]),
}
for k, (title, sc) in FILMS.items():
    d = HERE / k; d.mkdir(exist_ok=True)
    for i, x in enumerate(sc, 1): x["name"] = f"c{i}"
    (d / "kich_ban.json").write_text(json.dumps({"title": title, "scenes": sc}, ensure_ascii=False, indent=1) + "\n")
