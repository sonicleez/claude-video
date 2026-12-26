/**
 * BossHrToon — "Cắt giảm nhân sự": soft flat chibi style (round heads, pink cheeks, dot eyes, rounded outlines) and the
 * navy / orange / yellow palette of the reference cut. Hùng = boss (right), Lan = HR (left). Pure SVG, no bitmaps.
 */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ['hung','lan','hung','hung','lan','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung'];
const FACE: [string, string][] = [
  ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','angry'], ['smug','neutral'], ['smug','shocked'], ['nervous','angry'],
  ['nervous','angry'], ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','neutral'], ['nervous','neutral'], ['nervous','neutral'],
  ['neutral','neutral'], ['smug','neutral'], ['smug','shocked'], ['smug','shocked'], ['nervous','angry'], ['neutral','neutral'], ['neutral','shocked'],
  ['neutral','shocked'], ['shocked','shocked'], ['shocked','neutral'], ['shocked','neutral'],
];
const CAPS: string[][] = [["Cô bị điên à? Tôi bảo cô cắt giảm chi phí,", "nâng cao hiệu quả làm việc.", "Ai bảo cô đi đuổi thằng Nam bên phòng thu hồi công nợ hả?"], ["Ơ… nhưng mà riêng tháng trước,", "anh ấy bị khách hàng khiếu nại tận mười bảy lần sếp ạ.", "Điểm hài lòng của khách hàng thấp nhất cả công ty luôn đấy ạ."], ["Cô để cho con nợ chấm KPI của thằng đòi nợ à?", "Nó đi đòi nợ người ta thì người ta khiếu nại nó chứ sao."], ["Năm ngoái, khách nợ công ty hai mươi tám tỷ,", "một mình nó đòi về được hai mươi mốt tỷ.", "Cô đuổi nó đi,", "khéo mấy hôm nữa đám con nợ còn mang bằng khen đến tận công ty tặng cô đấy."], ["Thế còn bác Bình bảo vệ,", "suốt ngày ngồi phơi nắng ngoài cổng ấy ạ.", "Em cũng cho nghỉ luôn rồi."], ["Hơn sáu mươi tuổi,", "cả ngày chả làm gì mà tháng nào cũng lĩnh hai mươi triệu.", "Em tuyển được một cậu trẻ khỏe hơn,", "đẹp trai lắm, có tám triệu một tháng thôi."], ["Trời ơi,", "cô có biết cả cái nhà xưởng này là của ai không?", "Của ông ấy đấy. Ông ấy về hưu,", "ở nhà buồn quá nên mới sang đây làm bảo vệ cho vui.", "Còn cả cái nhà xưởng này,", "ông ấy cho công ty mình dùng miễn phí."], ["À,", "thảo nào lúc đi bác ấy còn dặn em báo một tiếng với phòng kế toán."], ["Thì đấy,", "từ tháng sau người ta bắt đầu thu tiền thuê xưởng chứ còn gì nữa.", "Tôi bỏ có hai mươi triệu một tháng,", "thuê được cả cái nhà xưởng,", "người ta còn khuyến mại thêm một ông bảo vệ.", "Cô lại đi cắt ông bảo vệ làm cái gì?"], ["Thế…", "thế anh Tuấn bên bảo trì thì chắc là cho nghỉ được chứ ạ?", "Lương tháng bảy mươi triệu,", "mà cả năm ngoái sửa máy có đúng ba lần."], ["Cô phải cầu cho nó cả năm không phải sửa lần nào ấy.", "Mấy cái máy nhập khẩu kia,", "mỗi lần mời chuyên gia nước ngoài sang sửa là mất ba bốn trăm triệu.", "Dây chuyền mà dừng một ngày,", "công ty mất cả tỷ bạc. Thằng Tuấn nó sang,", "loay hoay nửa tiếng là xong."], ["Thì em thấy ngày thường anh ấy cũng có việc gì làm đâu."], ["Tôi trả tiền cho nó là để mua bảo hiểm cho cả cái dây chuyền sản xuất này.", "Thế cô mua bảo hiểm ô tô,", "cuối năm không đâm phát nào thì cô thấy phí tiền à?"], ["Bị khách khiếu nại cũng không được đuổi,", "lương cao cũng không được đuổi,", "cả ngày ngồi không cũng không được đuổi.", "Thế thì em biết đuổi ai bây giờ?"], ["Thì cô tìm cho tôi cái đứa nào làm ở công ty lâu năm rồi,", "lương thì rõ cao,", "đóng góp thì chẳng được bao nhiêu,", "suốt ngày chỉ thấy nói nhiều hơn làm ấy."], ["À,", "thế thì cả công ty mình chỉ có đúng một người thôi sếp ạ."], ["Ai?"], ["Thì chính là sếp đấy ạ."], ["Thôi!", "Thế cô không tìm được đứa nào không có quan hệ,", "không có chuyên môn,", "lại mới vào công ty hay sao?"], ["Có chứ ạ.", "Ngoài sếp ra thì còn có con bé Linh,", "thực tập sinh mới vào tuần trước ấy.", "Đến cái Excel còn chẳng biết dùng.", "Sáng nay em đuổi luôn rồi."], ["Hả? Thế lúc đi nó có nói gì không?"], ["Nó bảo nó về mách bố.", "Em còn mắng cho nó một trận cơ.", "Lớn đầu rồi đi làm mà cứ động tí là về mách bố mách mẹ,", "tưởng công ty này là của nhà mình chắc."], ["Trời ơi! Sắp là của nhà nó rồi đấy.", "Bố nó đang chuẩn bị rót một trăm tỷ vào công ty mình.", "Người ta cho con gái sang đây trước để làm quen với công việc."], ["Hả? Thế sao lại cho nó làm thực tập sinh ạ?"], ["Nó đến đây thực tập làm sếp mà."]];
// shot list per line: [fraction, shot, sticker?]
const SEQ: [number, string, string?][][] = [
  [[0, 'two']], [[0, 'two'], [0.35, 'two', 'KHIẾU NẠI 17 LẦN']], [[0, 'two'], [0.6, 'nam']], [[0, 'nam'], [0.45, 'two'], [0.7, 'award']],
  [[0, 'two'], [0.25, 'old']], [[0, 'old'], [0.7, 'young']], [[0, 'two'], [0.15, 'HA', 'NHÀ XƯỞNG LÀ CỦA ÔNG ẤY!'], [0.55, 'rent0']], [[0, 'two']],
  [[0, 'two'], [0.3, 'rent20']], [[0, 'two', '70 TRIỆU · SỬA 3 LẦN/NĂM']], [[0, 'two'], [0.15, 'run'], [0.55, 'stop'], [0.82, 'fix']], [[0, 'two']],
  [[0, 'two'], [0.2, 'car']], [[0, 'two', 'KHIẾU NẠI ✗|LƯƠNG CAO ✗|NGỒI KHÔNG ✗']], [[0, 'two'], [0.2, 'check']], [[0, 'two']], [[0, 'two']], [[0, 'two']],
  [[0, 'two']], [[0, 'two'], [0.25, 'intern']], [[0, 'two']], [[0, 'two']], [[0, 'invest']], [[0, 'two', '?!']], [[0, 'two'], [0.4, 'HA', 'THỰC TẬP LÀM SẾP!']],
];

const INK = '#2a1f2e', SKIN = '#fbdcc4', CHEEK = '#f7a3a3', NAVY = '#1f2a44', SUIT = '#2e3a56', SUIT2 = '#24304a', TIE = '#f07a24', YEL = '#e2bb4e', RED = '#c8464f', CREAM = '#fff8ea', GREEN = '#3e9468';
const SW = 7;

type Look = {hair: 'boss' | 'bun' | 'beanie' | 'cap' | 'short'; glasses?: boolean; suit?: string; suit2?: string; tie?: string | null; badge?: string; grey?: boolean; mustache?: boolean; shirt?: string; vest?: boolean; blouse?: boolean; sleeve?: string; pants?: string};
const LOOKS: Record<string, Look> = {
  hung: {hair: 'boss', glasses: true, suit: '#1f2a44', suit2: '#18213a', tie: TIE, vest: true, shirt: '#a9cdf0', sleeve: '#a9cdf0', pants: '#1f2a44'},
  lan: {hair: 'bun', suit: '#f497b4', suit2: '#e27a9c', tie: null, blouse: true, badge: 'HR', sleeve: '#f497b4', pants: '#2e3a56'},
  binh: {hair: 'beanie', grey: true, mustache: true, suit: '#3e5a8c', suit2: '#33507e', tie: null, shirt: '#3e5a8c'},
  tre: {hair: 'cap', suit: '#3e5a8c', suit2: '#33507e', tie: null, shirt: '#3e5a8c'},
  nam: {hair: 'short', suit: '#6aa06a', suit2: '#5a8e5a', tie: null, shirt: '#6aa06a'},
};

const Eyes: React.FC<{e: string; blink: boolean}> = ({e, blink}) => (<>{[-38, 38].map((x) => {
  if (e === 'closed' || blink) return <path key={x} d={`M ${x - 13} 12 Q ${x} 22 ${x + 13} 12`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (e === 'smug') return <g key={x}><ellipse cx={x} cy={14} rx={13} ry={9} fill={INK} /><path d={`M ${x - 16} 8 L ${x + 16} 8`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>;
  const r = e === 'shocked' ? 10 : 15, ry = e === 'shocked' ? 10 : 19;
  return <g key={x}><ellipse cx={x} cy={14} rx={r} ry={ry} fill={INK} /><circle cx={x - 5} cy={6} r={e === 'shocked' ? 4 : 7} fill="#fff" /><circle cx={x + 5} cy={22} r={3} fill="#fff" /></g>;
})}</>);
const Brows: React.FC<{e: string}> = ({e}) => (<>{[-1, 1].map((s) => {
  const x = s * 38; let d = `M ${x - 15} -22 Q ${x} -28 ${x + 15} -22`;
  if (e === 'angry') d = s < 0 ? `M ${x - 16} -30 L ${x + 14} -16` : `M ${x - 14} -16 L ${x + 16} -30`;
  if (e === 'nervous') d = s < 0 ? `M ${x - 16} -18 L ${x + 14} -30` : `M ${x - 14} -30 L ${x + 16} -18`;
  if (e === 'shocked') d = `M ${x - 15} -34 Q ${x} -40 ${x + 15} -34`;
  return <path key={s} d={d} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
})}</>);
const Mouth: React.FC<{e: string; open: boolean}> = ({e, open}) => {
  if (open || e === 'shocked') {const big = e === 'angry' || e === 'shocked';
    return <g><ellipse cx={0} cy={58} rx={big ? 16 : 12} ry={big ? 15 : 10} fill="#a32a3a" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={big ? 65 : 63} rx={big ? 9 : 7} ry={big ? 5 : 4} fill="#f07a8a" /></g>;}
  if (e === 'angry') return <path d="M -14 62 Q 0 50 14 62" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (e === 'nervous') return <path d="M -16 58 L -8 52 L 0 58 L 8 52 L 16 58" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  if (e === 'smug') return <path d="M -12 56 Q 4 66 16 52" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
  return <path d="M -14 52 Q 0 64 14 52" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
};
const Hair: React.FC<{l: Look}> = ({l}) => {
  const hc = l.grey ? '#d8d8de' : '#22181f';
  if (l.hair === 'boss') return (<g><path d="M -106 22 C -114 -66, -70 -114, 0 -114 C 70 -114, 114 -66, 106 22 C 98 -8, 86 -28, 68 -40 C 50 -24, 20 -20, -8 -30 C -30 -16, -60 -14, -82 -26 C -94 -12, -102 4, -106 22 Z" fill={hc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M 30 -106 C 58 -154, 122 -150, 134 -110 C 110 -126, 76 -122, 54 -98 Z" fill={hc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -60 -90 C -40 -104, -10 -106, 12 -100" stroke="#4a3e52" strokeWidth={6} fill="none" strokeLinecap="round" /></g>);
  if (l.hair === 'bun') return (<g><circle cx={0} cy={-128} r={44} fill={hc} stroke={INK} strokeWidth={SW} /><path d="M -22 -150 C -10 -160, 10 -160, 20 -152" stroke="#4a3e52" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -108 44 C -116 -66, -70 -114, 0 -114 C 70 -114, 116 -66, 108 44 C 102 12, 94 -14, 80 -30 C 52 -50, 20 -54, 0 -42 C -20 -54, -52 -50, -80 -30 C -94 -14, -102 12, -108 44 Z" fill={hc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -96 -46 C -50 -104, 50 -104, 96 -46" stroke="#f4f1ea" strokeWidth={8} fill="none" strokeLinecap="round" /></g>);
  if (l.hair === 'beanie') return (<g><path d="M -104 20 C -104 -40, -60 -10, -96 -4 Z" fill={hc} /><path d="M 104 20 C 104 -40, 60 -10, 96 -4 Z" fill={hc} />
    <path d="M -100 -18 C -100 -120, 100 -120, 100 -18 Z" fill="#2c3e6a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <rect x={-106} y={-32} width={212} height={30} rx={14} fill="#22325a" stroke={INK} strokeWidth={SW} /><circle cx={0} cy={-114} r={12} fill="#2c3e6a" stroke={INK} strokeWidth={5} /></g>);
  if (l.hair === 'cap') return (<g><path d="M -104 20 C -110 -10, -100 -30, -90 -30 L -90 10 Z" fill="#22181f" /><path d="M 104 20 C 110 -10, 100 -30, 90 -30 L 90 10 Z" fill="#22181f" />
    <path d="M -100 -24 C -100 -118, 100 -118, 100 -24 Z" fill="#2c3e6a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -110 -24 L 130 -24 C 140 -14, 130 -4, 110 -6 L -106 -8 Z" fill="#1c2a4c" stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><circle cx={0} cy={-70} r={14} fill={YEL} stroke={INK} strokeWidth={4} /></g>);
  return (<path d="M -106 20 C -116 -156, 116 -156, 106 20 C 96 -20, 70 -44, 30 -46 C -20 -50, -70 -34, -106 20 Z" fill={hc} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />);
};
// a chibi: head radius 100 at scale 1, body below; full = legs + shoes
const Chibi: React.FC<{who: string; e: string; open?: boolean; x: number; y: number; s: number; t: number; full?: boolean; dim?: boolean}> = ({who, e, open = false, x, y, s, t, full, dim}) => {
  const l = LOOKS[who]; const bob = Math.sin(t * 2.6 + x) * 4; const blink = (t * 1.3 + x / 97) % 4 < 0.12 && e !== 'shocked';
  const shake = e === 'angry' && open ? Math.sin(t * 50) * 3 : 0;
  return (<g transform={`translate(${x + shake} ${y + bob}) scale(${s})`} style={{filter: dim ? 'brightness(0.94)' : undefined}}>
    {full && (<g>{[-1, 1].map((sx) => <g key={sx}>
        <path d={`M ${sx * 24} 300 L ${sx * 24} 440`} stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d={`M ${sx * 24} 300 L ${sx * 24} 440`} stroke={l.pants || '#1f2638'} strokeWidth={30} strokeLinecap="round" />
        <path d={`M ${sx * 28} 330 L ${sx * 28} 420`} stroke="rgba(0,0,0,.18)" strokeWidth={4} strokeLinecap="round" />
        <path d={sx < 0 ? 'M -58 468 C -58 446, -36 438, -10 442 L -4 452 L -4 470 L -58 470 Z' : 'M 58 468 C 58 446, 36 438, 10 442 L 4 452 L 4 470 L 58 470 Z'} fill="#3a2a2a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={sx < 0 ? -62 : 0} y={466} width={62} height={9} rx={4} fill="#f4f1ea" stroke={INK} strokeWidth={4} /></g>)}</g>)}
    {(() => {const sl = l.sleeve || l.suit2 || SUIT2;
      const arm = (sx: number) => full ? `M ${sx * 80} 116 C ${sx * 104} 180, ${sx * 108} 250, ${sx * 100} 288` : `M ${sx * 84} 124 C ${sx * 112} 160, ${sx * 108} 196, ${sx * 86} 204`;
      const hx = (sx: number) => full ? sx * 100 : sx * 82, hy = full ? 300 : 206;
      return [-1, 1].map((sx) => <g key={sx}><path d={arm(sx)} stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={arm(sx)} stroke={sl} strokeWidth={28} fill="none" strokeLinecap="round" />
        <path d={full ? `M ${sx * 88} 282 L ${sx * 112} 284` : `M ${sx * 74} 196 L ${sx * 96} 208`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" />
        <g transform={`translate(${hx(sx)} ${hy})`}><ellipse cx={0} cy={0} rx={19} ry={16} fill={SKIN} stroke={INK} strokeWidth={6} />
          <ellipse cx={-sx * 15} cy={-6} rx={7} ry={9} fill={SKIN} stroke={INK} strokeWidth={5} />
          {[-6, 1, 8].map((fx) => <path key={fx} d={`M ${fx} 4 L ${fx} 13`} stroke={INK} strokeWidth={3} strokeLinecap="round" />)}</g></g>);})()}
    <path d={`M -84 ${full ? 310 : 300} L -86 146 C -86 108, -58 92, -30 92 L 30 92 C 58 92, 86 108, 86 146 L 84 ${full ? 310 : 300} Z`} fill={l.vest ? l.shirt : l.suit} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {l.vest && <><path d="M -30 92 L 30 92 L 0 150 Z" fill={l.shirt} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -30 90 L -6 120 L -24 132 Z" fill="#d4e7fb" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 30 90 L 6 120 L 24 132 Z" fill="#d4e7fb" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -9 100 L 9 100 L 14 186 L 0 202 L -14 186 Z" fill={l.tie as string} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M -68 110 L -36 104 L 0 190 L 36 104 L 68 110 L 72 ${full ? 310 : 300} L -72 ${full ? 310 : 300} Z`} fill={l.suit} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -60 150 L -36 150" stroke="#3a4a6a" strokeWidth={5} strokeLinecap="round" /><path d="M 36 150 L 60 150" stroke="#3a4a6a" strokeWidth={5} strokeLinecap="round" />
      {[214, 246, 278].filter((y) => y < (full ? 308 : 298)).map((y) => <circle key={y} cx={0} cy={y} r={6} fill="#c9a24a" stroke={INK} strokeWidth={3} />)}</>}
    {!l.vest && l.tie && <><path d="M -30 92 L 30 92 L 0 160 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -9 100 L 9 100 L 14 186 L 0 202 L -14 186 Z" fill={l.tie} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -30 92 L -6 150 L -40 122 Z" fill={l.suit2} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 30 92 L 6 150 L 40 122 Z" fill={l.suit2} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></>}
    {l.blouse && <><path d="M -32 92 L 32 92 L 0 168 Z" fill="#ffffff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -20 96 Q 0 126 20 96" stroke="#e8c25a" strokeWidth={4} fill="none" /><circle cx={0} cy={118} r={6} fill="#ffe08a" stroke={INK} strokeWidth={3} />
      <path d="M -32 92 L -4 168 L -44 128 L -40 104 Z" fill={l.suit2} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 32 92 L 4 168 L 44 128 L 40 104 Z" fill={l.suit2} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[200, 236].map((y) => <circle key={y} cx={-6} cy={y} r={5} fill="#fff" stroke={INK} strokeWidth={3} />)}</>}
    {!l.tie && !l.blouse && <path d="M -28 94 Q 0 118 28 94" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {l.badge && <g><rect x={38} y={150} width={40} height={26} rx={5} fill="#fff" stroke={INK} strokeWidth={4} /><text x={58} y={170} fontSize={18} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>{l.badge}</text></g>}
    <g transform="translate(0 22) scale(0.76)">
    {[-1, 1].map((sx) => <circle key={sx} cx={sx * 98} cy={14} r={20} fill={SKIN} stroke={INK} strokeWidth={SW} />)}
    <circle cx={0} cy={0} r={100} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <Hair l={l} />
    <ellipse cx={-62} cy={46} rx={24} ry={14} fill={CHEEK} opacity={0.8} /><ellipse cx={62} cy={46} rx={24} ry={14} fill={CHEEK} opacity={0.8} />
    <Brows e={e} /><Eyes e={who === 'binh' && e !== 'shocked' ? 'closed' : e} blink={blink} />
    {l.glasses && <g fill="none" stroke={INK} strokeWidth={5.5}><circle cx={-38} cy={13} r={32} /><circle cx={38} cy={13} r={32} /><path d="M -7 10 Q 0 4 7 10" /><path d="M -70 8 L -96 2" /><path d="M 70 8 L 96 2" /></g>}
    {l.mustache && <path d="M -30 44 C -20 30, -4 34, 0 40 C 4 34, 20 30, 30 44 C 20 46, 8 44, 0 46 C -8 44, -20 46, -30 44 Z" fill="#d8d8de" stroke={INK} strokeWidth={4} />}
    <Mouth e={e} open={open} />
    {(e === 'nervous' || e === 'shocked') && <path d="M 96 -60 C 108 -40, 112 -26, 100 -20 C 88 -26, 90 -40, 96 -60 Z" fill="#7fd0ff" stroke={INK} strokeWidth={4} />}
    {e === 'angry' && <g stroke={RED} strokeWidth={8} strokeLinecap="round"><path d="M 70 -96 L 82 -84" /><path d="M 96 -96 L 84 -84" /><path d="M 70 -70 L 82 -82" /><path d="M 96 -70 L 84 -82" /></g>}
    </g>
  </g>);
};

// ---------- sets
const Office: React.FC<{t: number}> = ({t}) => {
  const bld = [[60, 560, 70, 300], [150, 620, 60, 240], [225, 520, 80, 340], [320, 600, 70, 260], [405, 470, 90, 390], [510, 580, 70, 280], [595, 500, 80, 360], [690, 560, 70, 300], [775, 450, 90, 410], [880, 590, 70, 270], [960, 520, 70, 340]];
  return (<g><rect width={W} height={H} fill={NAVY} /><rect x={40} y={300} width={1000} height={620} rx={8} fill="#18213a" stroke="#141b30" strokeWidth={10} />
    {bld.map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={6} fill={i % 2 ? '#2c3e66' : '#34487a'} />
      {Array.from({length: Math.floor(h / 60)}).map((_, r) => [0, 1].map((cc) => ((i * 7 + r * 3 + cc) % 4 !== 0) && <rect key={`${r}${cc}`} x={x + 14 + cc * (w - 42)} y={y + 22 + r * 56} width={14} height={18} rx={2} fill="#f5c86a" />))}</g>)}
    <rect x={530} y={300} width={14} height={620} fill="#141b30" /><rect x={40} y={590} width={1000} height={12} fill="#141b30" />
    <rect x={120} y={180} width={110} height={84} rx={6} fill={CREAM} stroke={INK} strokeWidth={6} /><path d="M 138 246 L 168 206 L 196 246 Z" fill="#4a9ad8" /><circle cx={206} cy={202} r={10} fill="#f08a4a" />
    <circle cx={900} cy={226} r={52} fill="#fff" stroke={INK} strokeWidth={7} /><path d={`M 900 226 L 900 192`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d={`M 900 226 L ${900 + Math.cos(t * 0.8) * 30} ${226 + Math.sin(t * 0.8) * 30}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>);
};
const Desk: React.FC = () => (<g><rect x={0} y={1390} width={W} height={530} fill="#4a3226" /><rect x={0} y={1390} width={W} height={26} fill="#6a4a36" />
  {[1480, 1580, 1680, 1780, 1880].map((y) => <rect key={y} x={0} y={y} width={W} height={5} fill="#3e2a20" />)}
  <rect x={0} y={1386} width={W} height={8} fill={INK} /></g>);
const DeskTop: React.FC<{t: number}> = ({t}) => (<g><rect x={420} y={1360} width={150} height={26} rx={4} fill="#fff" stroke={INK} strokeWidth={5} />
  <rect x={180} y={1300} width={70} height={84} rx={10} fill="#f07a24" stroke={INK} strokeWidth={6} /><path d="M 250 1320 C 280 1320, 280 1364, 250 1364" stroke={INK} strokeWidth={8} fill="none" />
  {[0, 1, 2].map((i) => <path key={i} d={`M ${196 + i * 18} ${1288 - ((t * 30 + i * 12) % 40)} q 6 -10 0 -20`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={4} fill="none" />)}</g>);
const Factory: React.FC<{t: number}> = ({t}) => (<g><rect width={W} height={H} fill="#7d9fb8" /><circle cx={840} cy={300} r={80} fill="#d9bf6e" />
  {[[150, 250], [520, 380]].map(([x, y], i) => <g key={i} transform={`translate(${(x + t * 12) % 1300 - 100} ${y})`} fill="#fff"><circle cx={0} cy={0} r={40} /><circle cx={50} cy={-16} r={52} /><circle cx={100} cy={0} r={40} /></g>)}
  <rect x={0} y={1140} width={W} height={780} fill="#7c8492" /><rect x={760} y={560} width={70} height={300} fill="#c0644a" stroke={INK} strokeWidth={7} />
  <path d="M 140 1140 L 140 760 L 330 640 L 330 760 L 520 640 L 520 760 L 710 640 L 710 760 L 880 760 L 880 1140 Z" fill="#c2a47a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[200, 380, 560, 730].map((x) => <rect key={x} x={x} y={860} width={110} height={70} rx={6} fill="#b9cddb" stroke={INK} strokeWidth={6} />)}
  <rect x={560} y={980} width={180} height={160} fill="#5a6070" stroke={INK} strokeWidth={6} /></g>);
const Rays: React.FC<{t: number; a: string; b: string}> = ({t, a, b}) => (<g><rect width={W} height={H} fill={a} />
  <g transform={`translate(540 820) rotate(${t * 10})`}>{Array.from({length: 18}).map((_, i) => <path key={i} d="M 0 0 L 1400 -120 L 1400 120 Z" fill={b} transform={`rotate(${i * 20})`} />)}</g>
  <circle cx={540} cy={820} r={420} fill={a} opacity={0.25} /></g>);
const Machines: React.FC<{t: number; stop: boolean}> = ({t, stop}) => (<g><rect width={W} height={H} fill="#2e3a56" />
  {[120, 580].map((x) => <g key={x}><rect x={x} y={560} width={380} height={520} rx={30} fill="#8a96b0" stroke={INK} strokeWidth={8} /><rect x={x + 40} y={600} width={300} height={90} rx={14} fill="#1c2436" stroke={INK} strokeWidth={6} />
    <circle cx={x + 90} cy={645} r={22} fill={stop ? RED : GREEN} />
    {[[x + 120, 860, 80, '#f07a24'], [x + 270, 840, 60, '#d8dce6']].map(([cx, cy, r, col], i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${stop ? 10 : t * (i ? -140 : 110)})`}>
      {Array.from({length: 8}).map((_, j) => <rect key={j} x={-12} y={-(r as number) - 22} width={24} height={34} rx={6} fill={col as string} stroke={INK} strokeWidth={5} transform={`rotate(${j * 45})`} />)}
      <circle r={r as number} fill={col as string} stroke={INK} strokeWidth={7} /><circle r={(r as number) * 0.35} fill="#2e3a56" stroke={INK} strokeWidth={5} /></g>)}</g>)}
  <rect x={0} y={1130} width={W} height={50} fill="#1c2436" stroke={INK} strokeWidth={6} />
  {Array.from({length: 14}).map((_, i) => <circle key={i} cx={((i * 80 + (stop ? 0 : t * 120)) % 1160) - 40} cy={1155} r={16} fill="#8a96b0" />)}</g>);
const Car: React.FC<{t: number}> = ({t}) => {const x = ((t * 240) % 1700) - 450;
  return (<g><rect width={W} height={H} fill="#7d9fb8" /><circle cx={820} cy={330} r={70} fill="#d9bf6e" />
    <path d="M -50 1060 L 300 700 L 650 1060 Z" fill="#6f8ea0" /><path d="M 400 1060 L 760 760 L 1130 1060 Z" fill="#628396" />
    <rect x={0} y={1060} width={W} height={860} fill="#5b8a62" /><rect x={0} y={1180} width={W} height={260} fill="#4a5060" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 40} y={1300} width={140} height={18} rx={8} fill="#fff" />)}
    <g transform={`translate(${x} 1090)`}><path d="M 20 110 L 20 70 C 20 50, 40 40, 70 40 L 110 0 L 280 0 L 330 40 L 380 50 C 400 54, 410 70, 410 90 L 410 110 Z" fill="#cf6e2a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 125 14 L 190 14 L 190 40 L 100 40 Z" fill="#cdebff" stroke={INK} strokeWidth={5} /><path d="M 210 14 L 270 14 L 305 40 L 210 40 Z" fill="#cdebff" stroke={INK} strokeWidth={5} />
      <circle cx={100} cy={116} r={36} fill={INK} /><circle cx={100} cy={116} r={16} fill="#d8dce6" /><circle cx={330} cy={116} r={36} fill={INK} /><circle cx={330} cy={116} r={16} fill="#d8dce6" /></g></g>);
};

// ---------- HTML bits
const pop = (t: number) => interpolate(t, [0, 0.15, 0.26], [0.4, 1.08, 1], clamp);
const Sign: React.FC<{t: number; text: string; sub?: string; color?: string; y?: number}> = ({t, text, sub, color = YEL, y = 380}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop(t)})`}}>
    <div style={{background: color, color: color === YEL ? INK : '#fff', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: T.sans, fontWeight: 900, fontSize: 60, padding: '10px 34px', transform: 'rotate(-3deg)', boxShadow: '0 10px 0 rgba(0,0,0,.25)'}}>{text}</div>
    {sub && <div style={{marginTop: 22, background: '#fff', color: INK, border: `5px solid ${INK}`, borderRadius: 16, fontFamily: T.sans, fontWeight: 800, fontSize: 34, padding: '6px 22px'}}>{sub}</div>}</div>);
const Card: React.FC<{t: number; children: React.ReactNode; w?: number; y?: number}> = ({t, children, w = 640, y = 420}) => (
  <div style={{position: 'absolute', left: (W - w) / 2, top: y, width: w, transform: `scale(${pop(t)}) rotate(-2deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28,
    boxShadow: '0 14px 0 rgba(0,0,0,.25)', padding: '30px 40px', fontFamily: T.sans, color: INK}}>{children}</div>);
const Sticker: React.FC<{t: number; text: string; y: number; rot: number}> = ({t, text, y, rot}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${pop(t)}) rotate(${rot}deg)`, background: RED, color: '#fff',
    border: `6px solid ${INK}`, borderRadius: 18, fontFamily: T.sans, fontWeight: 900, fontSize: 44, padding: '6px 24px', boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>{text}</div></div>);
const Tag: React.FC<{text: string; x: number; bg: string}> = ({text, x, bg}) => (
  <div style={{position: 'absolute', left: x, top: 1450, transform: 'translateX(-50%)', background: bg, color: INK, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 900, fontSize: 32, padding: '2px 18px'}}>{text}</div>);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;

const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; st: number; d: number}> = ({k, shot, sticker, t, st, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const lt = t - st;
  const [lf, hf] = FACE[k] || ['neutral', 'neutral'];
  switch (shot) {
    case 'two': {const parts = sticker ? sticker.split('|') : [];
      return (<><Svg><Office t={t} />
        <Chibi who="hung" e={hf} open={spk === 'hung' && talk} x={290} y={960} s={2.3} t={t} dim={spk !== 'hung'} />
        <Chibi who="lan" e={lf} open={spk === 'lan' && talk} x={790} y={960} s={2.3} t={t} dim={spk !== 'lan'} />
        <Desk />
        <rect x={500} y={1300} width={84} height={96} rx={12} fill={TIE} stroke={INK} strokeWidth={SW} /><path d="M 584 1322 C 620 1322, 620 1372, 584 1372" stroke={INK} strokeWidth={9} fill="none" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${520 + i * 20} ${1286 - ((t * 30 + i * 12) % 40)} q 7 -10 0 -20`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={5} fill="none" />)}
        <rect x={560} y={1372} width={130} height={24} rx={5} fill="#fff" stroke={INK} strokeWidth={5} transform="rotate(-4 625 1384)" />
</Svg>
        <Tag text="SẾP HÙNG" x={290} bg="#c8dcff" /><Tag text="LAN · HR" x={790} bg="#ffc8d6" />
        {parts.map((s, i) => <Sticker key={i} t={lt - i * 0.45} text={s} y={520 + i * 100} rot={i % 2 ? 3 : -4} />)}</>);}
    case 'HA': return (<><Svg><Rays t={t} a="#8e3b46" b="#9e4752" /><Chibi who="hung" e="angry" open={talk} x={540} y={1000} s={1.6} t={t} /></Svg>{sticker && <Sign t={lt} text={sticker} color={YEL} y={300} />}</>);
    case 'nam': {const got = interpolate(lt, [0.3, 2], [0, 21], clamp);
      return (<><Svg><rect width={W} height={H} fill="#465472" /><Chibi who="nam" e="nervous" x={300} y={880} s={1.1} t={t} full /></Svg>
        <div style={{position: 'absolute', left: 230, top: 0, width: W}}><Card t={lt} w={420} y={600}><div><div style={{fontSize: 38, fontWeight: 900, color: RED}}>Khiếu nại: 17</div><div style={{fontSize: 30, marginTop: 10}}>Đòi về</div>
          <div style={{height: 34, border: `5px solid ${INK}`, borderRadius: 18, marginTop: 6, overflow: 'hidden'}}><div style={{height: '100%', width: `${got / 28 * 100}%`, background: GREEN}} /></div>
          <div style={{fontSize: 50, fontWeight: 900, marginTop: 8}}>{Math.round(got)} / 28 tỷ</div></div></Card></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 900, fontSize: 32, padding: '4px 18px', color: INK}}>ANH NAM · THU HỒI CÔNG NỢ</span></div></>);}
    case 'award': return (<><Svg><Rays t={t} a="#8e3b46" b="#9e4752" /><Chibi who="lan" e="shocked" x={300} y={900} s={1.2} t={t} full />
      {[0, 1, 2].map((i) => <Chibi key={i} who="nam" e="smug" x={640 + i * 150} y={990 + (i % 2) * 20} s={0.62} t={t + i} full />)}
      <g transform={`translate(790 ${930 + Math.sin(t * 4) * 6}) rotate(-4)`}><rect x={-170} y={-70} width={340} height={140} rx={14} fill={YEL} stroke={INK} strokeWidth={8} />
        <text x={0} y={-8} fontSize={46} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>BẰNG KHEN</text><text x={0} y={42} fontSize={30} fontWeight={800} textAnchor="middle" fill={RED} fontFamily={T.sans}>PHÒNG HR</text></g></Svg>
      <Sign t={lt} text="Con nợ tặng bằng khen" y={300} /></>);
    case 'old': case 'rent0': case 'rent20': return (<><Svg><Factory t={t} /><Chibi who="binh" e={shot === 'old' ? 'closed' : 'neutral'} x={540} y={1000} s={0.95} t={t} full /></Svg>
      {shot === 'old' && <Sign t={lt} text="PHƠI NẮNG CẢ NGÀY" sub="BÁC BÌNH · 60+ · 20 TRIỆU" y={420} />}
      {shot === 'rent0' && <Sign t={lt} text="TIỀN THUÊ: 0 ĐỒNG" sub="Ông chủ xưởng làm bảo vệ cho vui" color={GREEN} y={420} />}
      {shot === 'rent20' && <Sign t={lt} text="TIỀN THUÊ: 20 TRIỆU/THÁNG" sub="+ tặng kèm 1 ông bảo vệ" color="#f07a24" y={420} />}</>);
    case 'young': return (<><Svg><Factory t={t} /><Chibi who="tre" e="smug" x={540} y={1000} s={0.95} t={t} full /></Svg><Sign t={lt} text="TIẾT KIỆM 12 TRIỆU" sub="CẬU TRẺ ĐẸP TRAI · 8 TRIỆU" color={GREEN} y={420} /></>);
    case 'run': case 'stop': case 'fix': return (<><Svg><Machines t={t} stop={shot === 'stop'} /></Svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center'}}><div style={{background: '#1c2436', color: '#fff', border: `7px solid ${INK}`, borderRadius: 20, fontFamily: T.sans, fontWeight: 900, fontSize: 52, padding: '10px 30px', display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{width: 40, height: 40, borderRadius: 20, background: shot === 'stop' ? RED : GREEN, display: 'inline-block'}} />{shot === 'run' ? 'ĐANG CHẠY' : shot === 'stop' ? 'DỪNG 1 NGÀY: −1 TỶ' : 'TUẤN SỬA: 30 PHÚT'}</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 800, fontSize: 36, padding: '6px 20px', color: INK}}>Chuyên gia ngoài: 300–400 triệu</span></div></>);
    case 'car': return (<><Svg><Car t={lt} /><g transform="translate(540 760)"><path d="M 0 -150 L 130 -100 L 120 40 C 110 100, 60 140, 0 160 C -60 140, -110 100, -120 40 L -130 -100 Z" fill={GREEN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -50 0 L -12 40 L 60 -40" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 800, fontSize: 38, padding: '6px 20px', color: INK}}>Cả năm không đâm… phí tiền à?</span></div></>);
    case 'check': {const items = ['Làm lâu năm', 'Lương rõ cao', 'Đóng góp ít', 'Nói nhiều hơn làm'];
      return (<><Svg><rect width={W} height={H} fill="#2f3a56" /></Svg><Card t={lt} y={440}><div style={{fontWeight: 900, fontSize: 50, color: RED, marginBottom: 18}}>TIÊU CHÍ CHO NGHỈ</div>
        {items.map((it, i) => {const on = lt > 0.6 + i * (d - st) * 0.18;
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 46, fontWeight: 700, margin: '14px 0'}}>
            <div style={{width: 54, height: 54, border: `6px solid ${INK}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: GREEN, fontSize: 50, fontWeight: 900}}>{on ? '✓' : ''}</div>{it}</div>;})}</Card></>);}
    case 'intern': return (<><Svg><Rays t={t} a="#46447e" b="#524f8e" /></Svg><Card t={lt} y={480}>
      <div style={{fontWeight: 900, fontSize: 46, textAlign: 'center', marginBottom: 16}}>THỰC TẬP SINH</div>
      <div style={{display: 'flex', gap: 28, alignItems: 'center'}}><svg width={150} height={160} viewBox="-130 -150 260 280" style={{border: `6px solid ${INK}`, borderRadius: 18, background: '#dff2ff', flex: 'none'}}><Chibi who="lan" e="neutral" x={0} y={0} s={0.9} t={0} /></svg>
        <div><div style={{fontSize: 60, fontWeight: 900}}>LINH</div><div style={{fontSize: 30}}>Vào tuần trước</div><div style={{fontSize: 44, fontWeight: 900, marginTop: 10}}>Excel <span style={{color: RED}}>✗</span></div></div></div>
      <div style={{height: 96}} />{lt > (d - st) * 0.7 && <div style={{position: 'absolute', right: 24, bottom: 24, transform: 'rotate(-10deg)', border: `8px solid ${RED}`, borderRadius: 12, color: RED, fontWeight: 900, fontSize: 64, padding: '4px 20px'}}>CHO NGHỈ</div>}</Card></>);
    case 'invest': return (<><Svg><Rays t={t} a="#a0743a" b="#b08244" /><Chibi who="hung" e="shocked" open={talk} x={430} y={1050} s={1.35} t={t} />
      <g transform="translate(800 980)"><path d="M -110 60 C -130 -60, -60 -110, 0 -110 C 60 -110, 130 -60, 110 60 C 100 120, -100 120, -110 60 Z" fill="#c9935a" stroke={INK} strokeWidth={8} />
        <path d="M -40 -110 L -20 -150 L 20 -150 L 40 -110" fill="#c9935a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><text x={0} y={30} fontSize={64} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>100 TỶ</text></g></Svg>
      <Sign t={lt} text="BỐ LINH RÓT 100 TỶ" color={RED} y={300} /></>);
    default: return <Svg><Office t={t} /><Desk /></Svg>;
  }
};

const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp));
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1560, textAlign: 'center', fontFamily: T.sans, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>
    {words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div>);
};

export const BossHrToon: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'two']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: NAVY}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} st={seq[si][0] * d} d={d} />}
      {inEnd && (<><Svg><Rays t={et} a="#8e3b46" b="#9e4752" /><Chibi who="hung" e="smug" x={540} y={1060} s={1.5} t={et} /></Svg>
        <Sign t={et} text="THỰC TẬP LÀM SẾP!" color={YEL} y={340} /></>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{background: '#2a2235', color: YEL, borderRadius: 16, fontFamily: T.sans, fontWeight: 900, fontSize: 46, padding: '8px 30px', boxShadow: '0 6px 0 rgba(0,0,0,.3)'}}>CẮT GIẢM NHÂN SỰ</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'linear-gradient(180deg, rgba(20,16,30,0) 0%, rgba(20,16,30,.55) 40%, rgba(20,16,30,.75) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#e8e4f0'}}>Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
