/**
 * SalaryEp — Chuyện nhà Lan & Hùng: "Lương con dâu, mẹ giữ hộ?" Phần 1 (SalaryP1) and Phần 2 (SalaryP2), told by Lan. No episode numbers.
 */
import {LivelyRoom} from './LivelyRoom';
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';
import {SeriesBadge, Outro} from './Signature';

type Ep = {SPEAKER: string[]; CAPS: string[][]; SEQ: [number, string, string?][][]; FACE: string[][]};
const P1: Ep = {SPEAKER: ["mc", "narr", "narr", "narr", "mc", "narr", "hung", "narr", "narr", "lan", "hung", "mc", "narr", "narr", "narr", "mc", "narr", "narr", "narr"], CAPS: [["Lương về thì chuyển hết cho mẹ. Mẹ giữ,", "mẹ đưa lại tiền chợ cho."], ["Đó là câu đầu tiên mẹ chồng nói với tôi,", "đúng ngày tôi nhận tháng lương đầu tiên sau đám cưới."], ["Tôi làm kế toán, lương mười hai triệu.", "Hùng làm kỹ sư, lương mười lăm triệu.", "Trước cưới, hai đứa đã hẹn:", "mỗi tháng góp chung một phần,", "để dành mua nhà."], ["Tối đó,", "mẹ chồng đặt lên bàn một cuốn sổ cũ,", "bìa đã sờn. Trong đó ghi từng khoản:", "tiền điện, tiền nước, tiền giỗ,", "tiền mừng cưới họ hàng."], ["Nhà này xưa nay tiền nong đều qua tay mẹ.", "Thằng Hùng đi làm sáu năm,", "tháng nào cũng đưa đủ.", "Giờ có vợ thì cũng thế."], ["Tôi quay sang nhìn chồng. Anh gãi đầu,", "cười trừ."], ["Thì…", "từ hồi đi làm anh vẫn chuyển cho mẹ mà em.", "Mẹ giữ cho chắc."], ["Tôi chết lặng. Sáu năm.", "Vậy khoản tiết kiệm mua nhà mà anh nói với tôi trước cưới,", "đang nằm ở đâu?"], ["Tôi mở ứng dụng ngân hàng của tài khoản chung hai đứa vừa lập.", "Số dư: ba trăm hai mươi nghìn đồng."], ["Anh ơi, tiền tiết kiệm anh nói với em…", "là ở chỗ mẹ hết à?"], ["Mẹ giữ cũng như mình giữ thôi.", "Em đừng làm to chuyện."], ["Cô nói thế là ý gì?", "Cô sợ mẹ ăn mất tiền của con trai mẹ à?"], ["Bố chồng đặt chén trà xuống, nhìn tôi,", "rồi nhìn sang vợ. Ông không nói gì."], ["Tôi biết,", "nếu tối nay tôi chuyển lương cho mẹ,", "thì cả cuộc hôn nhân này,", "tôi sẽ không bao giờ được quyết một đồng nào của mình."], ["Nhưng nếu tôi từ chối,", "ngay tháng đầu làm dâu,", "tôi sẽ thành đứa con dâu tính toán trong mắt cả nhà."], ["Sao còn ngồi đấy? Chuyển đi!", "Hay cô định giấu tiền với nhà chồng?"], ["Bà đặt chiếc điện thoại của mình lên bàn,", "mở sẵn số tài khoản, đẩy về phía tôi."], ["Cả phòng im phăng phắc. Hùng cúi mặt.", "Còn tôi, ngón tay đặt trên màn hình…"], ["Tôi đã làm gì? Phần hai, mình kể tiếp.", "Còn bạn, nếu là tôi, bạn có chuyển không?"]], SEQ: [[[0, "title"]], [[0, "payday"]], [[0, "salaries"]], [[0, "ledger"]], [[0, "mcClose", "6 NĂM ĐƯA ĐỦ"]], [[0, "hungScratch"]], [[0, "hungClose", "MẸ GIỮ CHO CHẮC"]], [[0, "lanShock"]], [[0, "balance"]], [[0, "lanAsk"]], [[0, "hungClose", "ĐỪNG LÀM TO CHUYỆN"]], [[0, "rays", "SỢ MẸ ĂN MẤT TIỀN À?"]], [[0, "boSilent"]], [[0, "dilemmaA"]], [[0, "dilemmaB"]], [[0, "rays", "CHUYỂN ĐI!"]], [[0, "phonePush"]], [[0, "finger"]], [[0, "cliff"]]] as any, FACE: [["nervous", "nervous", "angry", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral", "neutral"], ["nervous", "nervous", "smug", "neutral"], ["shocked", "nervous", "smug", "neutral"], ["shocked", "nervous", "smug", "neutral"], ["shocked", "nervous", "neutral", "neutral"], ["shocked", "neutral", "neutral", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "angry", "nervous"], ["nervous", "neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral", "neutral"], ["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "angry", "nervous"], ["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "neutral", "neutral"]]};
const P2: Ep = {SPEAKER: ["narr", "lan", "mc", "mc", "narr", "narr", "lan", "narr", "hung", "mc", "narr", "narr", "bo", "narr", "narr", "narr", "mc", "narr", "narr", "narr"], CAPS: [["Tối hôm đó, tôi không chuyển.", "Tôi úp điện thoại xuống,", "rồi xin cả nhà cho tôi nói năm phút."], ["Con không giấu tiền với nhà mình.", "Con xin mỗi tháng góp cho mẹ ba triệu tiền ăn,", "tiền điện nước, tiền giỗ chạp. Phần còn lại,", "vợ chồng con tự giữ, để dành mua nhà."], ["Ba triệu?", "Cô tưởng nhà này là nhà trọ à?", "Mẹ giữ hộ chứ có ăn của cô đồng nào đâu!"], ["Nhà này chưa có ai giấu tiền với mẹ!", "Thằng Hùng sáu năm nay có bao giờ cãi mẹ nửa câu!"], ["Tôi không cãi lại.", "Tôi lấy ra một tờ giấy, viết ba dòng."], ["Một, mỗi tháng góp nhà ba triệu,", "ghi vào sổ của mẹ. Hai,", "tiền tiết kiệm chung,", "cả hai vợ chồng cùng xem được. Ba,", "khoản lớn trên năm triệu, cả nhà cùng bàn."], ["Con chỉ xin được biết tiền của mình đang ở đâu.", "Thế thôi mẹ ạ."], ["Mẹ chồng quay sang con trai,", "chờ anh lên tiếng,", "như sáu năm qua anh vẫn thế."], ["Mẹ ơi… con nghĩ vợ con nói đúng.", "Sáu năm nay,", "chính con cũng không biết mình có bao nhiêu tiền."], ["À, giờ lấy vợ rồi thì về phe vợ!", "Được, từ mai hai đứa tự lo,", "đừng có hỏi mẹ đồng nào!"], ["Bà đứng dậy, đóng sầm cửa phòng.", "Cả nhà ngồi lặng đi."], ["Bố chồng uống hết chén trà,", "rồi đẩy cuốn sổ cũ về phía hai vợ chồng tôi."], ["Sổ đây. Sáu năm,", "mẹ mày ghi không sót một đồng.", "Bà không tiêu của chúng mày đâu.", "Bà chỉ sợ mất quyền trong cái nhà này."], ["Tôi mở sổ. Từng tháng, từng khoản,", "mẹ ghi bằng nét chữ run run.", "Tiền của Hùng, mẹ gửi tiết kiệm đủ cả,", "đứng tên mẹ."], ["Hôm sau, mẹ chồng cùng Hùng ra ngân hàng,", "chuyển sổ tiết kiệm sang tên anh.", "Suốt đường về,", "bà không nói với tôi câu nào."], ["Cả tuần đó, bữa cơm lạnh tanh.", "Nhưng tháng sau, ngày tôi chuyển ba triệu,", "mẹ ghi vào sổ, rồi nói một câu."], ["Tháng này tiền điện tăng đấy.", "Liệu mà tắt bớt đèn."], ["Chỉ vậy thôi. Nhưng tôi biết,", "đó là lần đầu tiên mẹ coi tôi là người cùng giữ cái nhà này."], ["Có người sẽ bảo tôi tính toán:", "mới về làm dâu đã đòi chia tiền.", "Có người sẽ bảo tôi đúng: tiền của mình,", "ít nhất mình phải được biết nó ở đâu."], ["Còn bạn, bạn chọn góp cố định như tôi,", "hay đưa hết cho mẹ chồng giữ?", "Đây là Chuyện nhà Lan và Hùng.", "Hẹn bạn ở tập sau."]], SEQ: [[[0, "phoneDown"]], [[0, "propose"]], [[0, "mcClose", "NHÀ TRỌ À?"]], [[0, "rays", "CHƯA AI GIẤU TIỀN VỚI MẸ!"]], [[0, "paper"]], [[0, "rules3"]], [[0, "lanClose", "CHỈ XIN ĐƯỢC BIẾT"]], [[0, "mcLook"]], [[0, "hungStand"]], [[0, "rays", "VỀ PHE VỢ!"]], [[0, "slamDoor"]], [[0, "ledgerPush"]], [[0, "boClose"]], [[0, "ledgerOpen"]], [[0, "bank"]], [[0, "coldMeal"]], [[0, "mcSoft"]], [[0, "warm"]], [[0, "sides"]], [[0, "ask"]]] as any, FACE: [["neutral", "nervous", "angry", "neutral"], ["neutral", "nervous", "angry", "neutral"], ["nervous", "nervous", "angry", "neutral"], ["nervous", "nervous", "angry", "nervous"], ["neutral", "neutral", "angry", "neutral"], ["neutral", "neutral", "angry", "neutral"], ["neutral", "neutral", "angry", "neutral"], ["neutral", "nervous", "angry", "neutral"], ["neutral", "neutral", "shocked", "neutral"], ["nervous", "nervous", "angry", "nervous"], ["shocked", "nervous", "angry", "nervous"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["nervous", "nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "smug", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral", "neutral"]]};
let D: Ep = P1;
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
const Phone: React.FC<{t: number; x: number; y: number; children?: React.ReactNode; down?: boolean; s?: number}> = ({t, x, y, children, down, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 380, height: 700, transform: `scale(${pop(t) * s})`, borderRadius: 50, background: down ? '#2a2a34' : '#1a1a22', border: `8px solid ${INK}`, padding: 20}}>
    {!down && <div style={{width: '100%', height: '100%', borderRadius: 32, background: '#eef2f8', overflow: 'hidden', position: 'relative', fontFamily: T.sans, textAlign: 'center'}}>{children}</div>}</div>);
const Ledger: React.FC<{t: number; x: number; y: number; open?: boolean; s?: number}> = ({t, x, y, open, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${pop(t) * s}) rotate(-3deg)`, width: open ? 640 : 340, height: 420, background: open ? '#fbf4e0' : '#8a5a3a', border: `7px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, color: INK, boxShadow: '0 10px 0 rgba(0,0,0,.2)'}}>
    {!open ? <div style={{margin: '150px auto 0', width: 220, background: '#f2e2c0', border: `4px solid ${INK}`, borderRadius: 8, textAlign: 'center', fontWeight: 900, fontSize: 40}}>SỔ CHI TIÊU</div>
      : <div style={{padding: '20px 30px', fontSize: 30, fontWeight: 800, lineHeight: '50px'}}>{['Tháng 1 · Hùng đưa 15tr · gửi TK', 'Tháng 2 · Hùng đưa 15tr · gửi TK', 'Tháng 3 · tiền giỗ 2tr', '… 72 tháng …', 'Sổ TK: ĐỨNG TÊN MẸ'].map((r, i) => <div key={i} style={{borderBottom: '2px dashed #c8b48a', color: i === 4 ? RED : INK, opacity: interpolate(t, [0.2 + i * 0.25, 0.4 + i * 0.25], [0, 1], clamp)}}>{r}</div>)}</div>}</div>);
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; lt: number; d: number}> = ({k, shot, sticker, t, lt, d}) => {
  const spk = D.SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const [lf, hf, mf, bf] = D.FACE[k] || ['neutral', 'neutral', 'neutral', 'neutral'];
  const C = (who: string, e: string, x: number, y = 520, kk = 3) => <Ch who={who} e={e} open={spk === who && talk} x={x} y={y} k={kk} t={t} seed={x % 5} />;
  const lan = (x: number, y = 520, kk = 3, e = lf) => C('lan', e, x, y, kk);
  const hung = (x: number, y = 520, kk = 3, e = hf) => C('hung', e, x, y, kk);
  const mc = (x: number, y = 520, kk = 3, e = mf) => C('mc', e, x, y, kk);
  const bo = (x: number, y = 520, kk = 3, e = bf) => C('bo', e, x, y, kk);
  const Stk = () => sticker ? <Pill t={lt} text={sticker} x={540} y={400} bg={RED} size={50} /> : null;
  const four = (y = 600, s = 2.4) => <>{bo(-20, y, s)}{mc(220, y, s)}{lan(520, y, s)}{hung(780, y, s)}</>;
  switch (shot) {
    case 'title': return (<><BG />{mc(40, 600)}{lan(580, 600)}<Table />
      <div style={{position: 'absolute', left: 110, top: 240, transform: `scale(${pop(lt)}) rotate(-3deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '16px 34px', fontFamily: T.sans, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 74, color: INK}}>LƯƠNG CON DÂU</div><div style={{marginTop: 8, background: RED, color: '#fff', borderRadius: 12, fontWeight: 900, fontSize: 58, padding: '2px 18px'}}>MẸ GIỮ HỘ?</div></div></>);
    case 'payday': return (<><BG />{lan(40)}<Phone t={lt} x={600} y={560}><div style={{paddingTop: 90, fontWeight: 900, fontSize: 34, color: INK}}>BIẾN ĐỘNG SỐ DƯ</div><div style={{marginTop: 40, fontWeight: 900, fontSize: 42, color: GREEN}}>+12.000.000đ</div><div style={{marginTop: 20, fontSize: 30, color: '#667'}}>Lương tháng 1</div></Phone>
      <Pill t={lt - 0.3} text="THÁNG LƯƠNG ĐẦU TIÊN" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'salaries': return (<><BG />{lan(40, 640, 2.4)}{hung(700, 640, 2.4)}<Box t={lt} x={300} y={600} w={480} h={420}><div style={{padding: 30, fontFamily: T.sans, color: INK, textAlign: 'center'}}>
      <div style={{fontWeight: 900, fontSize: 44}}>LAN · 12 TRIỆU</div><div style={{fontWeight: 900, fontSize: 44, marginTop: 14}}>HÙNG · 15 TRIỆU</div><div style={{marginTop: 40, background: GREEN, color: '#fff', borderRadius: 14, fontWeight: 900, fontSize: 36, padding: 10}}>HẸN: GÓP MUA NHÀ 🏠</div></div></Box></>);
    case 'ledger': return (<><BG />{mc(40)}{lan(600)}<Table /><Ledger t={lt} x={370} y={1000} s={0.8} /><Pill t={lt} text="CUỐN SỔ CŨ" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'mcClose': return (<><BG />{mc(220, 440, 4)}<Stk /></>);
    case 'rays': return (<><BG n="rays_red" />{mc(220, 440, 4, 'angry')}<Stk /></>);
    case 'hungScratch': return (<><BG />{lan(40)}{hung(560, 520, 3, 'nervous')}<Pill t={lt} text="CƯỜI TRỪ…" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungClose': return (<><BG />{hung(220, 440, 4, 'nervous')}<Stk /></>);
    case 'lanShock': return (<><BG n="bedroom" dark={0.6} />{lan(220, 440, 4, 'shocked')}<Pill t={lt} text="SÁU NĂM?" x={540} y={400} bg={RED} size={56} /></>);
    case 'balance': return (<><BG dark={0.7} />{lan(20, 640, 2.6, 'shocked')}<Phone t={lt} x={600} y={560}><div style={{paddingTop: 90, fontWeight: 900, fontSize: 32, color: INK}}>TÀI KHOẢN CHUNG</div><div style={{marginTop: 40, fontWeight: 900, fontSize: 64, color: RED}}>320.000đ</div></Phone></>);
    case 'lanAsk': return (<><BG />{lan(80)}{hung(560)}<Pill t={lt} text="Ở CHỖ MẸ HẾT À?" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'boSilent': return (<>{<BG />}{four()}<Table /><Pill t={lt} text="BỐ CHỒNG IM LẶNG" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'dilemmaA': case 'dilemmaB': return (<><BG dark={0.75} />{lan(380, 760, 2.2, 'nervous')}
      <Box t={lt} x={60} y={420} w={440} h={300} bg="#fff"><div style={{padding: 24, fontFamily: T.sans, textAlign: 'center', color: INK}}><div style={{fontWeight: 900, fontSize: 44, color: GREEN}}>CHUYỂN</div><div style={{fontWeight: 800, fontSize: 36, marginTop: 20}}>→ mất quyền với<br />từng đồng của mình</div></div></Box>
      {shot === 'dilemmaB' && <Box t={lt} x={580} y={420} w={440} h={300} bg="#fff"><div style={{padding: 24, fontFamily: T.sans, textAlign: 'center', color: INK}}><div style={{fontWeight: 900, fontSize: 44, color: RED}}>TỪ CHỐI</div><div style={{fontWeight: 800, fontSize: 36, marginTop: 20}}>→ thành dâu<br />"tính toán"</div></div></Box>}</>);
    case 'phonePush': {const p = interpolate(lt, [0.2, 1], [0, 1], clamp); return (<><BG />{mc(40)}{lan(600)}<Table /><div style={{position: 'absolute', left: 260 + 260 * p, top: 1170, width: 150, height: 80, borderRadius: 14, background: '#1a1a22', border: `6px solid ${INK}`, transform: 'rotate(-8deg)'}} /><Pill t={lt} text="ĐẨY ĐIỆN THOẠI SANG" x={540} y={420} bg={RED} /></>);}
    case 'finger': return (<><BG dark={0.35} /><Phone t={lt} x={350} y={480} s={1.1}><div style={{paddingTop: 120, fontWeight: 900, fontSize: 34, color: INK}}>CHUYỂN TIỀN</div><div style={{marginTop: 30, fontWeight: 900, fontSize: 44, color: INK}}>12.000.000đ</div><div style={{margin: '60px auto 0', width: 220, background: RED, color: '#fff', borderRadius: 18, padding: 14, fontWeight: 900, fontSize: 36}}>XÁC NHẬN</div></Phone>
      <Svg><g transform={`translate(560 ${1010 - 30 * Math.abs(Math.sin(t * 2))})`}><ellipse rx={40} ry={56} fill="#f2c9a8" stroke={INK} strokeWidth={6} /></g></Svg></>);
    case 'cliff': return (<><BG n="bedroom" dark={0.6} />{lan(220, 440, 4, 'nervous')}<Pill t={lt} text="BẠN CÓ CHUYỂN KHÔNG?" x={540} y={400} bg={RED} /></>);
    case 'phoneDown': return (<><BG />{mc(40)}{lan(600, 520, 3, 'neutral')}<Table /><div style={{position: 'absolute', left: 560, top: 1180, width: 150, height: 80, borderRadius: 14, background: '#2a2a34', border: `6px solid ${INK}`}} /><Pill t={lt} text="KHÔNG CHUYỂN" x={540} y={420} bg={GREEN} /></>);
    case 'propose': return (<><BG />{lan(40)}{mc(600, 560, 2.8)}<Box t={lt} x={560} y={420} w={460} h={170} bg="#eef8ee"><div style={{padding: 20, fontFamily: T.sans, fontWeight: 900, fontSize: 40, color: INK, textAlign: 'center'}}>GÓP MẸ<br /><span style={{color: GREEN}}>3 TRIỆU / THÁNG</span></div></Box></>);
    case 'paper': return (<><BG />{lan(40)}<Box t={lt} x={560} y={620} w={420} h={540} rot={3}><div /></Box><Pill t={lt} text="BA DÒNG" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'rules3': return (<><BG />{lan(20, 700, 2.4)}<Box t={0.4} x={430} y={460} w={600} h={720} rot={2}><div style={{padding: 30, fontFamily: T.sans, color: INK}}>
      {['1. Góp nhà 3 triệu/tháng, ghi sổ của mẹ', '2. Tiết kiệm chung: hai vợ chồng cùng xem', '3. Khoản trên 5 triệu: cả nhà cùng bàn'].map((r, i) => <div key={i} style={{fontWeight: 900, fontSize: 40, lineHeight: 1.3, margin: '0 0 40px', opacity: interpolate(lt, [i * d * 0.28, i * d * 0.28 + 0.3], [0, 1], clamp)}}>{r}</div>)}</div></Box></>);
    case 'lanClose': return (<><BG />{lan(220, 440, 4, 'neutral')}<Stk /></>);
    case 'mcLook': return (<><BG />{mc(40)}{hung(560, 520, 3, 'nervous')}<Pill t={lt} text="MẸ CHỜ CON TRAI…" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungStand': return (<><BG />{mc(20, 600, 2.6, 'shocked')}{hung(340, 480, 3.2, 'neutral')}{lan(760, 600, 2.6)}<Pill t={lt} text="VỢ CON NÓI ĐÚNG" x={540} y={400} bg={GREEN} size={46} /></>);
    case 'slamDoor': return (<><BG /><Door x={620} y={760} t={lt} />{lan(60, 600, 2.6, 'shocked')}{hung(300, 600, 2.6, 'nervous')}<Pill t={lt} text="RẦM!" x={770} y={600} bg={RED} size={80} rot={-6} /></>);
    case 'ledgerPush': {const p = interpolate(lt, [0.2, 1.2], [0, 1], clamp); return (<><BG />{bo(20)}{lan(580, 600, 2.4)}{hung(800, 600, 2.4)}<Table /><Ledger t={1} x={200 + 260 * p} y={1000} s={0.7} /></>);}
    case 'boClose': return (<><BG />{bo(220, 440, 4, 'neutral')}<Pill t={lt} text="BÀ CHỈ SỢ MẤT QUYỀN" x={540} y={400} bg="#fff" fg={INK} size={44} /></>);
    case 'ledgerOpen': return (<><BG dark={0.85} /><Ledger t={lt} x={220} y={620} open /><Pill t={lt} text="KHÔNG SÓT MỘT ĐỒNG" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'bank': return (<><BG /><Svg><g transform="translate(540 1000)"><path d="M -300 -260 L 0 -400 L 300 -260 Z" fill="#c9b48a" stroke={INK} strokeWidth={8} /><rect x={-280} y={-260} width={560} height={520} fill="#efe6d2" stroke={INK} strokeWidth={8} />{[-200, -80, 40, 160].map((x) => <rect key={x} x={x} y={-220} width={50} height={440} fill="#d9ccb0" stroke={INK} strokeWidth={5} />)}<text y={-290} fontSize={50} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>NGÂN HÀNG</text></g></Svg>
      {mc(60, 700, 2.4)}{hung(720, 700, 2.4)}<Pill t={lt} text="SANG TÊN SỔ CHO HÙNG" x={540} y={420} bg={GREEN} /></>);
    case 'coldMeal': return (<><BG n="kitchen" dark={0.75} />{four()}<Table /><div style={{position: 'absolute', inset: 0, background: 'rgba(80,120,200,.18)'}} /><Pill t={lt} text="CƠM LẠNH TANH" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'mcSoft': return (<><BG n="kitchen" />{mc(220, 520, 3, 'neutral')}<Ledger t={1} x={640} y={1080} s={0.6} /><Pill t={lt} text="TIỀN ĐIỆN TĂNG ĐẤY" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'warm': return (<><BG />{four()}<Table /><Svg>{[0, 1, 2].map((i) => <text key={i} x={300 + i * 220} y={700 - ((t * 50 + i * 40) % 120)} fontSize={60} fill={RED}>♥</text>)}</Svg><Pill t={lt} text="NGƯỜI CÙNG GIỮ NHÀ" x={540} y={420} bg={GREEN} /></>);
    case 'sides': return (<><BG />{mc(40)}{lan(600)}<Pill t={lt} text="TÍNH TOÁN?" x={280} y={420} bg="#e8a04a" fg={INK} /><Pill t={lt - d * 0.45} text="PHẢI ĐƯỢC BIẾT?" x={790} y={420} bg={RED} /></>);
    default: return (<><BG />{lan(220, 440, 4, 'neutral')}<Pill t={lt} text="GÓP CỐ ĐỊNH HAY ĐƯA HẾT?" x={540} y={400} bg={RED} size={44} /></>);
  }
};
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = D.CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[D.SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};


const make = (ep: Ep, part: 1 | 2, a: string, b: string): React.FC<ExProps> => (p) => {
  D = ep;
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = D.SEQ[k] || [[0, 'ask']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#2a1e1a'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} lt={local - seq[si][0] * d} d={d} />}
      {inEnd && <Outro t={et} a={a} b={b} next={part === 1} />}
      {!inEnd && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(30,16,14,0) 0%, rgba(30,16,14,.5) 40%, rgba(30,16,14,.78) 100%)'}} />}
      {!inEnd && <Caption k={k} t={local} d={d} />}
      {!inEnd && <SeriesBadge label={`PHẦN ${part}`} t={t} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: inEnd ? '#5a3a2a' : '#f0e4dc'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
export const SalaryP1 = make(P1, 1, 'CHUYỂN', 'KHÔNG CHUYỂN');
export const SalaryP2 = make(P2, 2, 'GÓP CỐ ĐỊNH', 'ĐƯA HẾT CHO MẸ');
