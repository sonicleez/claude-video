/**
 * SharedHome — Chuyện nhà Lan & Hùng, tập 3: "Ở chung với bố mẹ, chồng có dám đứng ra?" told by Lan.
 */
import {LivelyRoom} from './LivelyRoom';
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';
import {SeriesBadge, Outro} from './Signature';

const SERIES = {ep: 3, a: 'ĐỨNG RA', b: 'IM LẶNG'};

const SPEAKER = ["mc", "narr", "narr", "narr", "narr", "narr", "mc", "narr", "bo", "narr", "narr", "lan", "lan", "narr", "hung", "narr", "hung", "mc", "bo", "narr", "narr", "narr", "narr"];
const CAPS: string[][] = [["Con dâu mới về nhà,", "sao lại để chồng ăn cơm hàng thế kia?"], ["Đêm đó,", "vợ chồng tôi vừa xách hộp cơm về tới cửa,", "mẹ chồng đứng ở đầu cầu thang nói vọng xuống.", "Chỉ một câu, không quát,", "nhưng hộp cơm trên tay tôi bỗng nặng trĩu."], ["Chúng tôi cưới gần một năm,", "vẫn ở chung với bố mẹ chồng vì tiền tiết kiệm chưa đủ ra riêng.", "Bố mẹ anh không xấu.", "Ông bà lo cho hai đứa từng bữa,", "chẳng bắt đóng góp bao nhiêu."], ["Cái khó nhất không phải tiền.", "Mà là những luật lệ không ai nói ra,", "có từ mấy chục năm trước."], ["Sáu giờ sáng,", "dù hôm trước tôi tăng ca tới mười một giờ đêm,", "mẹ vẫn mở cửa sổ thật mạnh,", "bật đài thật to. Không ai nhắc thẳng,", "nhưng tôi hiểu: làm dâu thì phải dậy sớm."], ["Tối không được giặt máy, vì tốn điện,", "vì ồn. Mua món gì về,", "tôi cũng phải nói bớt đi một nửa giá."], ["Lại mua linh tinh à?", "Tiền đâu mà tiêu hoang thế?", "Hồi xưa mẹ có cái gì đâu,", "mà vẫn nuôi được hai đứa!"], ["Tôi ngại va chạm, chuyện gì cũng nhịn.", "Có hôm đi làm về mệt rã rời,", "tôi vẫn đứng rửa cả chồng bát đầy bồn.", "Anh Hùng định xắn tay vào phụ,", "thì bố chồng liếc sang."], ["Cứ để nó làm. Đàn ông đứng rửa bát,", "hàng xóm người ta cười cho."], ["Anh đứng im. Còn tôi,", "không biết nên nhìn chồng thế nào."], ["Đỉnh điểm là một tối cuối tuần.", "Anh đi công tác về muộn,", "mở cửa ra thì thấy tôi ngồi một mình trên sofa,", "đèn tắt,", "bên cạnh là chiếc túi du lịch đã xếp gọn quần áo."], ["Hôm nay em đặt một cái nồi chiên không dầu.", "Mẹ mang ra trả lại shipper,", "bảo nhà có chảo rồi, bày vẽ tốn chỗ."], ["Em không tiếc cái nồi.", "Em chỉ thấy ở đây,", "đến cái quyền mua một món đồ nhỏ trong bếp,", "cũng không phải của em."], ["Anh ngồi xuống cạnh tôi rất lâu.", "Rồi anh nói khẽ, giọng nghẹn lại."], ["Gần một năm,", "anh cứ nghĩ mình đứng giữa hòa giải là đủ.", "Giờ anh mới hiểu,", "anh im lặng không giữ được hòa khí.", "Anh chỉ đẩy hết phần thiệt thòi sang cho em."], ["Sáng hôm sau, anh không cãi,", "cũng không đòi ra riêng,", "vì hai đứa chưa đủ tiền.", "Anh ngồi xuống nói thẳng với bố mẹ."], ["Bố mẹ ơi,", "từ tháng này vợ chồng con xin đóng tiền điện nước riêng.", "Hôm nào về muộn,", "tụi con tự nấu trên phòng.", "Và con mong bố mẹ cho hai đứa chút không gian riêng."], ["Giờ lấy vợ rồi thì quay sang dạy lại bố mẹ à?", "Nuôi con lớn từng này,", "giờ nó tính sòng phẳng với mẹ!"], ["Thôi bà. Để chúng nó tự lo."], ["Bố mẹ chồng không vui.", "Cả nhà lạnh nhạt suốt hai tuần."], ["Nhưng đó là lần đầu tiên,", "tôi không còn phải lén lút xách hộp cơm qua cầu thang như người có lỗi nữa."], ["Không phải đôi vợ chồng trẻ nào cũng đủ tiền ra ở riêng.", "Đôi khi,", "thay đổi không bắt đầu từ một căn nhà mới,", "mà từ lúc người chồng dám vạch lại ranh giới ngay trong căn nhà cũ."], ["Còn bạn, nếu là chồng tôi,", "bạn sẽ đứng ra như vậy,", "hay im lặng để giữ hòa khí?", "Đây là Chuyện nhà Lan và Hùng.", "Hẹn bạn ở tập sau."]];
const SEQ: [number, string, string?][][] = [[[0, "stairsTitle"]], [[0, "stairs"], [0.6, "box"]], [[0, "family"]], [[0, "rules"]], [[0, "window"], [0.5, "sleepy"]], [[0, "washer"], [0.5, "price"]], [[0, "mcClose", "TIÊU HOANG!"]], [[0, "dishes"], [0.75, "hungHelp"]], [[0, "boClose"]], [[0, "hungFrozen"]], [[0, "darkSofa"]], [[0, "fryer"]], [[0, "lanClose"]], [[0, "sofaTwo"]], [[0, "push"]], [[0, "talk"]], [[0, "rulesNew"]], [[0, "rays", "TÍNH SÒNG PHẲNG?"]], [[0, "boCalm"]], [[0, "cold"]], [[0, "stairsHappy"]], [[0, "oldHouse"]], [[0, "ask"]]];
const FACE: string[][] = [["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "angry", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["nervous", "neutral", "angry", "neutral"], ["nervous", "neutral", "neutral", "neutral"], ["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["nervous", "nervous", "neutral", "angry"], ["nervous", "nervous", "neutral", "neutral"], ["nervous", "shocked", "neutral", "neutral"], ["nervous", "neutral", "smug", "neutral"], ["cry", "nervous", "neutral", "neutral"], ["cry", "nervous", "neutral", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "shocked", "nervous"], ["neutral", "nervous", "angry", "nervous"], ["neutral", "neutral", "angry", "neutral"], ["nervous", "nervous", "angry", "angry"], ["neutral", "smug", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"]];
const NAME: Record<string, [string, string]> = {narr: ['LAN KỂ', '#ffc8d6'], lan: ['LAN', '#ffc8d6'], hung: ['HÙNG', '#c8dcff'], mc: ['MẸ', '#d9c2f0'], bo: ['BỐ', '#f3d58a']};
const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute'};
const BG: React.FC<{n?: string; dark?: number}> = ({n = 'peach', dark}) => (n === 'peach' || n === 'kitchen' || n === 'bedroom') ? <LivelyRoom kind={n === 'peach' ? 'living' : n as 'kitchen' | 'bedroom'} dark={dark} /> : <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const OK: Record<string, string[]> = {lan: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], hung: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed'], mc: ['neutral', 'angry', 'smug', 'shocked', 'closed'], bo: ['neutral', 'angry', 'nervous', 'closed']};
const sprite = (who: string, e: string, open: boolean, t: number, seed: number) => {
  if (!OK[who]) return who === 'na' ? 'na_neutral_0' : who === 'bin' ? 'bin_neutral_0' : `${who}_neutral_0`;
  let ex = OK[who].includes(e) ? e : 'neutral';
  if (ex !== 'shocked' && ex !== 'cry' && !open && ((t * 1.1 + seed) % 3.7) < 0.1) ex = 'closed';
  const canOpen = ex !== 'closed';
  return `${who === 'lan' ? 'lanp' : who}_${ex}_${open && canOpen ? 1 : 0}`;
};
const Ch: React.FC<{who: string; e?: string; open?: boolean; x: number; y: number; k: number; t: number; seed?: number}> = ({who, e = 'neutral', open = false, x, y, k, t, seed = 0}) => {
  const bob = Math.round(Math.sin(t * 2.4 + seed) * 1.2) * k;
  return <Img src={A(sprite(who, e, open, t, seed))} style={{...PX, left: x, top: y + bob, width: 160 * k, height: 400 * k}} />;
};
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const pop = (t: number) => interpolate(t, [0, 0.15, 0.26], [0.4, 1.08, 1], clamp);
const Pill: React.FC<{t: number; text: string; x: number; y: number; bg?: string; fg?: string; rot?: number; size?: number}> = ({t, text, x, y, bg = GREEN, fg = '#fff', rot = -3, size = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${pop(t)}) rotate(${rot}deg)`, background: bg, color: fg, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 900, fontSize: size, padding: '4px 20px', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.2)'}}>{text}</div>);
const Box: React.FC<{t: number; x: number; y: number; w: number; h: number; children: React.ReactNode; bg?: string; rot?: number}> = ({t, x, y, w, h, children, bg = '#fff', rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${pop(t)}) rotate(${rot}deg)`, background: bg, border: `6px solid ${INK}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 10px 0 rgba(0,0,0,.18)'}}>{children}</div>);
const Bubble: React.FC<{t: number; x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({t, x, y, w, h, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${pop(t)})`}}>
    <div style={{position: 'absolute', inset: 0, background: '#fff', border: `6px solid ${INK}`, borderRadius: '50%', overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', left: w * 0.2, top: h - 6, width: 34, height: 34, borderRadius: 17, background: '#fff', border: `5px solid ${INK}`}} />
    <div style={{position: 'absolute', left: w * 0.12, top: h + 34, width: 20, height: 20, borderRadius: 10, background: '#fff', border: `4px solid ${INK}`}} /></div>);
const Mini: React.FC<{who: string; x: number; y: number; k: number}> = ({who, x, y, k}) => <Img src={A(sprite(who, 'neutral', false, 1, 0))} style={{...PX, left: x, top: y, width: 160 * k, height: 400 * k}} />;
const Table: React.FC = () => (<Svg><rect x={130} y={1250} width={820} height={70} rx={14} fill="#a8764e" stroke={INK} strokeWidth={6} /><rect x={180} y={1320} width={30} height={240} fill="#8a5e3c" stroke={INK} strokeWidth={5} /><rect x={870} y={1320} width={30} height={240} fill="#8a5e3c" stroke={INK} strokeWidth={5} />
  <path d="M 500 1250 L 500 1200 Q 540 1170 580 1200 L 580 1250 Z" fill="#7a4a32" stroke={INK} strokeWidth={5} /><path d="M 580 1210 Q 620 1200 614 1180" fill="none" stroke={INK} strokeWidth={6} /><circle cx={540} cy={1172} r={8} fill="#7a4a32" stroke={INK} strokeWidth={3} />
  <rect x={400} y={1220} width={44} height={32} rx={6} fill="#f6f0e2" stroke={INK} strokeWidth={4} /><rect x={636} y={1220} width={44} height={32} rx={6} fill="#f6f0e2" stroke={INK} strokeWidth={4} /></Svg>);
const Feast: React.FC = () => (<Svg><rect x={60} y={1240} width={960} height={70} rx={14} fill="#a8764e" stroke={INK} strokeWidth={6} />
  {[[230, '#e8963a'], [420, '#5a9a5e'], [620, '#c8643a'], [820, '#f6f0e2']].map(([x, c], i) => <g key={i}><ellipse cx={x as number} cy={1236} rx={70} ry={20} fill="#fbfaf7" stroke={INK} strokeWidth={4} /><ellipse cx={x as number} cy={1228} rx={48} ry={14} fill={c as string} /></g>)}</Svg>);
const Cross: React.FC<{children: React.ReactNode}> = ({children}) => (<g>{children}<circle r={70} fill="none" stroke={RED} strokeWidth={12} /><line x1={-50} y1={-50} x2={50} y2={50} stroke={RED} strokeWidth={12} /></g>);

const House: React.FC<{x: number; y: number; s?: number; crack?: number}> = ({x, y, s = 1, crack = 0}) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M -160 -40 L 0 -170 L 160 -40 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-130} y={-40} width={260} height={210} fill="#fbf4e8" stroke={INK} strokeWidth={8} />
  <rect x={-100} y={0} width={70} height={60} fill="#f2c94c" stroke={INK} strokeWidth={5} /><rect x={30} y={0} width={70} height={60} fill="#f2c94c" stroke={INK} strokeWidth={5} /><rect x={-30} y={90} width={60} height={80} fill="#a8764e" stroke={INK} strokeWidth={5} />
  {crack > 0 && <path d={`M 0 -170 L -14 ${-170 + 110 * crack} L 16 ${-170 + 200 * crack} L -8 ${-170 + 280 * crack} L 10 ${-170 + 340 * crack}`} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />}</g>);
const RedBook: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (<div style={{position: 'absolute', left: x, top: y, width: 240, height: 320, transform: `scale(${pop(t)}) rotate(-4deg)`, background: '#e86a8a', border: `7px solid ${INK}`, borderRadius: 18, textAlign: 'center', fontFamily: T.sans}}>
  <div style={{margin: '60px auto 20px', width: 90, height: 90, borderRadius: 45, background: YEL, border: `5px solid ${INK}`}} /><div style={{fontWeight: 900, fontSize: 42, color: '#fff'}}>SỔ HỒNG</div></div>);
const Suitcase: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-80} y={-150} width={160} height={210} rx={22} fill="#c8464f" stroke={INK} strokeWidth={7} /><path d="M -34 -150 L -34 -190 L 34 -190 L 34 -150" fill="none" stroke={INK} strokeWidth={9} />
  <line x1={-40} y1={-120} x2={-40} y2={40} stroke="#9a2e38" strokeWidth={8} /><line x1={40} y1={-120} x2={40} y2={40} stroke="#9a2e38" strokeWidth={8} /><circle cx={-50} cy={74} r={14} fill={INK} /><circle cx={50} cy={74} r={14} fill={INK} /></g>);
const Door: React.FC<{x: number; y: number; open?: number; label?: string; t: number; dark?: boolean}> = ({x, y, open = 0, label, t, dark}) => (<>
  <Svg><rect x={x} y={y} width={300} height={640} fill={dark ? '#1c1a2e' : '#fff6d8'} stroke={INK} strokeWidth={8} />
    <path d={`M ${x} ${y} L ${x + 300 - 200 * open} ${y + 30 * open} L ${x + 300 - 200 * open} ${y + 640 - 30 * open} L ${x} ${y + 640} Z`} fill="#a8764e" stroke={INK} strokeWidth={6} />
    <circle cx={x + 260 - 180 * open} cy={y + 340} r={12} fill={YEL} stroke={INK} strokeWidth={4} /></Svg>
  {label && <Pill t={t} text={label} x={x + 150} y={y - 80} bg="#fff" fg={INK} size={34} rot={0} />}</>);
const Stairs: React.FC = () => (<Svg>{Array.from({length: 7}).map((_, i) => <rect key={i} x={640 + i * 50} y={1320 - i * 70} width={400 - i * 50} height={70} fill="#b07a52" stroke={INK} strokeWidth={5} />)}</Svg>);
const Card: React.FC<{t: number; x: number; y: number; text: string; dashed?: boolean; ok?: boolean}> = ({t, x, y, text, dashed, ok}) => (<div style={{position: 'absolute', left: x, top: y, width: 300, transform: `scale(${pop(t)})`, background: ok ? '#eef8ee' : 'rgba(255,255,255,.75)', border: `5px ${dashed ? 'dashed' : 'solid'} ${INK}`, borderRadius: 20, padding: '16px 10px', textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 34, color: INK}}>{ok ? '✓ ' : ''}{text}</div>);
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; lt: number; d: number}> = ({k, shot, sticker, t, lt, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const [lf, hf, mf, bf] = FACE[k] || ['neutral', 'neutral', 'neutral', 'neutral'];
  const C = (who: string, e: string, x: number, y = 520, kk = 3) => <Ch who={who} e={e} open={spk === who && talk} x={x} y={y} k={kk} t={t} seed={x % 5} />;
  const lan = (x: number, y = 520, kk = 3, e = lf) => C('lan', e, x, y, kk);
  const hung = (x: number, y = 520, kk = 3, e = hf) => C('hung', e, x, y, kk);
  const mc = (x: number, y = 520, kk = 3, e = mf) => C('mc', e, x, y, kk);
  const bo = (x: number, y = 520, kk = 3, e = bf) => C('bo', e, x, y, kk);
  const Stk = () => sticker ? <Pill t={lt} text={sticker} x={540} y={400} bg={RED} size={50} /> : null;
  const Lunch = ({x, y}: {x: number; y: number}) => <Svg><g transform={`translate(${x} ${y})`}><rect x={-50} y={-30} width={100} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-50} y={-38} width={100} height={16} rx={6} fill={RED} stroke={INK} strokeWidth={4} /></g></Svg>;
  switch (shot) {
    case 'stairsTitle': case 'stairs': return (<><BG /><Stairs />{mc(700, 180, 2.3)}{lan(40, 640, 2.6)}{hung(320, 640, 2.6)}<Lunch x={250} y={1260} />
      {shot === 'stairsTitle' ? <div style={{position: 'absolute', left: 60, top: 240, transform: `scale(${pop(lt)}) rotate(-3deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '14px 30px', fontFamily: T.sans, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 62, color: INK}}>Ở CHUNG VỚI BỐ MẸ</div><div style={{marginTop: 6, background: RED, color: '#fff', borderRadius: 12, fontWeight: 900, fontSize: 46, padding: '2px 16px'}}>CHỒNG CÓ DÁM ĐỨNG RA?</div></div>
        : <Pill t={lt} text="ĂN CƠM HÀNG?" x={330} y={420} bg={RED} />}</>);
    case 'box': return (<><BG dark={0.7} />{lan(220, 440, 4, 'nervous')}<Lunch x={540} y={1300} /><Pill t={lt} text="NẶNG TRĨU…" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'family': case 'talk': return (<><BG />{bo(-20, 600, 2.4)}{mc(220, 600, 2.4)}{lan(520, 600, 2.4)}{hung(780, shot === 'talk' ? 520 : 600, shot === 'talk' ? 2.7 : 2.4)}<Table />
      {shot === 'family' ? <Pill t={lt} text="CƯỚI 1 NĂM · CHƯA ĐỦ TIỀN RA RIÊNG" x={540} y={420} bg="#fff" fg={INK} size={34} /> : <Pill t={lt} text="NÓI THẲNG VỚI BỐ MẸ" x={540} y={420} bg={GREEN} />}</>);
    case 'rules': return (<><BG />{lan(120, 760, 2.4)}{hung(560, 760, 2.4)}<Card t={lt} x={60} y={420} text="6 GIỜ PHẢI DẬY" dashed /><Card t={lt - 0.3} x={720} y={420} text="CẤM GIẶT MÁY" dashed /><Card t={lt - 0.6} x={390} y={600} text="GIẤU NỬA GIÁ" dashed />
      <Pill t={lt - 0.9} text="LUẬT KHÔNG AI NÓI RA" x={540} y={300} bg={RED} rot={0} /></>);
    case 'window': return (<><BG />{mc(80)}<Svg><rect x={560} y={600} width={360} height={420} fill="#bfe4f6" stroke={INK} strokeWidth={8} /><line x1={740} y1={600} x2={740} y2={1020} stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M ${640 + i * 50} ${1180} q 20 -30 40 0`} fill="none" stroke={INK} strokeWidth={5} opacity={Math.floor(t * 6 + i) % 2} />)}<rect x={600} y={1200} width={200} height={110} rx={14} fill="#7a4a32" stroke={INK} strokeWidth={6} /><circle cx={650} cy={1255} r={30} fill="#3a2a22" /></Svg>
      <Pill t={lt} text="6:00 · RẦM!" x={540} y={420} bg={RED} size={56} /></>);
    case 'sleepy': return (<><BG dark={0.8} /><Svg><rect x={120} y={1150} width={840} height={150} rx={20} fill="#c86a7a" stroke={INK} strokeWidth={6} /></Svg>{lan(380, 640, 2.6, 'nervous')}<Pill t={lt} text="TĂNG CA TỚI 23H" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'washer': return (<><BG dark={0.7} />{lan(60)}<Svg><g transform={`translate(760 1080) scale(${pop(lt)})`}><rect x={-150} y={-180} width={300} height={360} rx={24} fill="#eef0f4" stroke={INK} strokeWidth={7} /><circle r={90} fill="#9fd0f0" stroke={INK} strokeWidth={7} /><circle r={150} fill="none" stroke={RED} strokeWidth={16} /><line x1={-106} y1={-106} x2={106} y2={106} stroke={RED} strokeWidth={16} /></g></Svg><Pill t={lt} text="TỐI CẤM GIẶT MÁY" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'price': return (<><BG />{lan(60)}<Svg><g transform={`translate(760 980) rotate(-8) scale(${pop(lt)})`}><path d="M -140 -70 L 120 -70 L 170 0 L 120 70 L -140 70 Z" fill={YEL} stroke={INK} strokeWidth={7} /><circle cx={110} cy={0} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><text x={-20} y={22} fontSize={66} fontWeight={900} textAnchor="middle" fill={INK}>400K</text><line x1={-110} y1={0} x2={70} y2={0} stroke={RED} strokeWidth={10} /></g><text x={760} y={1180} fontSize={80} fontWeight={900} textAnchor="middle" fill={GREEN} stroke={INK} strokeWidth={3}>200K</text></Svg>
      <Pill t={lt} text="NÓI BỚT NỬA GIÁ" x={540} y={420} bg={RED} /></>);
    case 'mcClose': return (<><BG />{mc(220, 440, 4)}<Stk /></>);
    case 'rays': return (<><BG n="rays_red" />{mc(220, 440, 4, 'angry')}<Stk /></>);
    case 'dishes': return (<><BG />{lan(380)}<Svg><rect x={200} y={1180} width={680} height={60} rx={10} fill="#b8c4d4" stroke={INK} strokeWidth={6} />{Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={300 + (i % 2) * 40} cy={1170 - i * 22} rx={70} ry={14} fill="#fff" stroke={INK} strokeWidth={4} />)}</Svg><Pill t={lt} text="MỆT RÃ RỜI VẪN RỬA" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungHelp': return (<><BG />{lan(40, 600, 2.4)}{hung(360, 600, 2.4)}{bo(700, 600, 2.4, 'angry')}<Pill t={lt} text="BỐ LIẾC SANG…" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'boClose': return (<><BG />{bo(220, 440, 4, 'angry')}<Pill t={lt} text="NGƯỜI TA CƯỜI CHO!" x={540} y={400} bg={RED} size={50} /></>);
    case 'hungFrozen': return (<><BG dark={0.55} />{hung(220, 440, 4, 'nervous')}<Pill t={lt} text="ĐỨNG IM" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'darkSofa': case 'sofaTwo': return (<><BG dark={0.35} /><Svg><path d="M 760 600 L 1080 600 L 1080 1700 L 560 1700 Z" fill="#f2c94c" opacity={shot === 'darkSofa' ? 0.25 : 0.12} /><rect x={140} y={1180} width={700} height={170} rx={30} fill="#8a5a6a" stroke={INK} strokeWidth={6} /><rect x={120} y={1060} width={60} height={290} rx={20} fill="#7a4a5a" stroke={INK} strokeWidth={6} /><rect x={800} y={1060} width={60} height={290} rx={20} fill="#7a4a5a" stroke={INK} strokeWidth={6} /><g transform="translate(940 1360)"><rect x={-80} y={-120} width={160} height={130} rx={20} fill="#3e6aa8" stroke={INK} strokeWidth={6} /><path d="M -40 -120 L -40 -150 L 40 -150 L 40 -120" fill="none" stroke={INK} strokeWidth={8} /></g></Svg>
      {lan(shot === 'darkSofa' ? 330 : 160, 620, 2.6)}{shot === 'sofaTwo' && hung(480, 620, 2.6)}<Pill t={lt} text={shot === 'darkSofa' ? 'TÚI ĐÃ XẾP SẴN' : 'ANH NGỒI XUỐNG…'} x={540} y={420} bg={shot === 'darkSofa' ? RED : '#fff'} fg={shot === 'darkSofa' ? '#fff' : INK} /></>);
    case 'fryer': return (<><BG />{mc(40)}<Svg><g transform={`translate(760 1120) scale(${pop(lt)})`}><rect x={-110} y={-130} width={220} height={260} rx={40} fill="#2a2a34" stroke={INK} strokeWidth={7} /><rect x={-70} y={-60} width={140} height={90} rx={14} fill="#4a4a58" /><circle cx={0} cy={-95} r={14} fill={RED} /></g><path d="M 600 1340 L 940 1340" stroke={INK} strokeWidth={6} markerEnd="" /></Svg>
      <Pill t={lt} text="TRẢ LẠI SHIPPER" x={760} y={420} bg={RED} /><Pill t={lt - 0.6} text="BÀY VẼ TỐN CHỖ" x={760} y={540} bg="#fff" fg={INK} size={34} /></>);
    case 'lanClose': return (<><BG dark={0.5} />{lan(220, 440, 4, 'cry')}<Pill t={lt - 0.4} text="KHÔNG PHẢI CỦA EM" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'push': {const p = interpolate(lt, [0.2, 1.2], [0, 1], clamp); return (<><BG />{bo(-20, 620, 2.4)}{mc(180, 620, 2.4)}{hung(440, 620, 2.4, 'nervous')}{lan(760, 620, 2.4, 'cry')}
      <Svg><g transform={`translate(${420 + 260 * p} 1430)`}><rect x={-90} y={-50} width={180} height={100} rx={14} fill={INK} /><text y={14} fontSize={40} fontWeight={900} textAnchor="middle" fill="#fff">THIỆT THÒI</text><path d="M 100 -20 L 150 0 L 100 20 Z" fill={RED} /></g></Svg>
      <Pill t={lt} text="IM LẶNG = ĐẨY SANG VỢ" x={540} y={420} bg={RED} /></>);}
    case 'rulesNew': return (<><BG />{hung(380, 760, 2.4)}<Card t={lt} x={60} y={420} text="ĐIỆN NƯỚC RIÊNG" ok /><Card t={lt - 0.4} x={720} y={420} text="TỰ NẤU KHI VỀ MUỘN" ok /><Card t={lt - 0.8} x={390} y={600} text="KHÔNG GIAN RIÊNG" ok /></>);
    case 'boCalm': return (<><BG />{mc(40)}{bo(560, 520, 3, 'neutral')}<Pill t={lt} text="ĐỂ CHÚNG NÓ TỰ LO" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'cold': return (<><BG dark={0.75} />{bo(-20, 600, 2.4)}{mc(220, 600, 2.4)}{lan(520, 600, 2.4)}{hung(780, 600, 2.4)}<Table /><div style={{position: 'absolute', inset: 0, background: 'rgba(80,120,200,.18)'}} /><Pill t={lt} text="LẠNH NHẠT 2 TUẦN" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'stairsHappy': return (<><BG /><Stairs />{lan(160, 600, 2.6)}{hung(420, 600, 2.6)}<Lunch x={380} y={1240} /><Svg>{[0, 1, 2].map((i) => <text key={i} x={300 + i * 120} y={700 - ((t * 60 + i * 40) % 120)} fontSize={60} fill={RED}>♥</text>)}</Svg><Pill t={lt} text="KHÔNG CÒN LÉN LÚT" x={540} y={420} bg={GREEN} /></>);
    case 'oldHouse': return (<><BG /><Svg><g transform="translate(540 1060)"><path d="M -330 -330 L 0 -560 L 330 -330 Z" fill={RED} stroke={INK} strokeWidth={8} /><rect x={-300} y={-330} width={600} height={640} fill="#fbf4e8" stroke={INK} strokeWidth={8} /><line x1={-300} y1={0} x2={300} y2={0} stroke={RED} strokeWidth={12} strokeDasharray="30 18" /></g></Svg>
      <Img src={A('bo_neutral_0')} style={{...PX, left: 330, top: 1080, width: 120, height: 300}} /><Img src={A('mc_neutral_0')} style={{...PX, left: 470, top: 1080, width: 120, height: 300}} /><Img src={A('lanp_neutral_0')} style={{...PX, left: 470, top: 760, width: 120, height: 300}} /><Img src={A('hung_neutral_0')} style={{...PX, left: 610, top: 760, width: 120, height: 300}} />
      <Pill t={lt} text="RANH GIỚI TRONG NHÀ CŨ" x={540} y={420} bg="#fff" fg={INK} /></>);
    default: return (<><BG />{hung(220, 440, 4, 'neutral')}<Pill t={lt} text="ĐỨNG RA HAY IM LẶNG?" x={540} y={400} bg={RED} /></>);
  }
};
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};


export const SharedHome: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'ask']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#2a1e1a'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} lt={local - seq[si][0] * d} d={d} />}
      {inEnd && <Outro ep={SERIES.ep} t={et} a={SERIES.a} b={SERIES.b} />}
      {!inEnd && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(30,16,14,0) 0%, rgba(30,16,14,.5) 40%, rgba(30,16,14,.78) 100%)'}} />}
      {!inEnd && <Caption k={k} t={local} d={d} />}
      {!inEnd && <SeriesBadge ep={SERIES.ep} t={t} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: inEnd ? '#5a3a2a' : '#f0e4dc'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
