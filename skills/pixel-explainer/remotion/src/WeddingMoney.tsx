/**
 * WeddingMoney — "Tiền mừng cưới, mẹ giữ hộ?": Lan, Hùng and the mother-in-law in the warm peach room.
 */
import {LivelyRoom} from './LivelyRoom';
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ["narr", "mc", "narr", "lan", "narr", "mc", "mc", "narr", "narr", "hung", "mc", "narr", "narr", "narr", "lan", "lan", "mc", "narr", "hung", "narr", "narr", "narr", "narr", "narr"];
const CAPS: string[][] = [["Cưới xong đúng hai ngày,", "mẹ chồng bưng ra một cái khay trống trơn,", "đặt ngay trước mặt tôi."], ["Vàng cưới với tiền mừng,", "đưa hết đây cho mẹ!", "Vợ chồng trẻ cầm tiền trong tay,", "không tiêu hoang thì cũng bị người ta lừa mất!"], ["Tôi khựng lại.", "Gần một nửa số phong bì là của họ hàng,", "bạn bè bên tôi,", "những người tôi đã tự tay đi mừng suốt mấy năm đi làm."], ["Mẹ ơi, tiền mừng tụi con xin giữ,", "để lo nốt tiền cỗ và dành cho lúc sinh con.", "Còn vàng bố mẹ cho,", "con vẫn để nguyên trong két ạ."], ["Phòng khách chùng hẳn xuống.", "Mẹ chồng đặt mạnh chén trà xuống bàn,", "nhìn tôi từ đầu tới chân."], ["Cô chưa hiểu phép tắc nhà này rồi!", "Bước chân qua cửa nhà tôi thì cái gì cũng phải gom về một mối.", "Ở đây không có chuyện tiền cô, tiền tôi!"], ["Nói thẳng cho cô biết!", "Tháng trước nhà phải đi mượn anh chị họ một khoản để sửa mặt tiền đón cô về.", "Giờ lấy tiền mừng ra trả, là phải đạo!"], ["Tôi quay sang nhìn chồng. Trước cưới,", "hai đứa đã thỏa thuận: không vay nợ ai,", "cỗ bàn tự lo bằng tiền tiết kiệm riêng."], ["Tôi chờ anh lên tiếng.", "Nhưng anh chỉ cúi mặt, uống một ngụm trà,", "rồi nói khẽ."], ["Thôi em,", "mẹ lo đám cưới cũng vất vả rồi.", "Cứ đưa trước một nửa cho xong chuyện.", "Sau này hai đứa làm lại mấy hồi."], ["Đấy! Chồng cô còn biết điều. Nhà này,", "đàn ông nói là xong,", "đàn bà không có phần cãi!"], ["Khoảnh khắc đó, tôi lạnh sống lưng.", "Không phải vì tiếc mấy chục triệu."], ["Mà vì tôi nhận ra,", "khoản nợ ấy có từ trước khi tôi bước chân vào nhà.", "Cả nhà chồng đều biết,", "chỉ mình tôi là không."], ["Tôi không cãi to. Tôi đứng dậy, mở tủ,", "lấy đúng xấp phong bì bên nhà tôi,", "đặt riêng sang một bên.", "Phần phong bì bên nhà chồng,", "tôi đẩy hết về phía mẹ anh."], ["Tiền mừng bên nhà anh,", "con gửi mẹ lo việc nhà.", "Còn tiền bên nhà con và bạn bè con,", "con xin phép giữ lại."], ["Nếu ngày đầu về làm dâu,", "con đã phải trả một khoản nợ con chưa từng được biết,", "thì cả cuộc hôn nhân này,", "con thật không dám tính tiếp."], ["Trời đất ơi!", "Mới về làm dâu hai ngày đã chia phe,", "đã tính tiền nhà cô, tiền nhà tôi!", "Nhà tôi rước phải loại con dâu gì thế này?"], ["Chồng tôi đứng bật dậy."], ["Em nhỏ nhen vừa thôi!", "Bố mẹ lo cho mình cả cái đám cưới,", "giờ em lại tính toán với bố mẹ chồng ngay sau ngày cưới?"], ["Tối hôm đó,", "hai vợ chồng ngồi im lặng trong căn phòng cưới vẫn còn thơm mùi hoa mới.", "Không ai nói với ai câu nào."], ["Có người sẽ bảo tôi sai:", "tiền mừng là của chung,", "nhà chồng cũng vì lo cưới cho mình."], ["Có người sẽ bảo tôi đúng:", "khoản nợ không ai hỏi ý mình,", "thì không thể bắt mình trả."], ["Còn tôi chỉ hiểu một điều.", "Chiếc nhẫn trên tay nặng bao nhiêu không quan trọng.", "Quan trọng là người đeo nó cho mình,", "có dám đứng cùng phía với mình hay không."], ["Nếu là bạn,", "bạn sẽ đưa tiền mừng cho mẹ chồng,", "hay giữ lại như tôi?"]];
const SEQ: [number, string, string?][][] = [[[0, "wtitle"], [0.5, "tray"]], [[0, "tray", "TIÊU HOANG?"]], [[0, "envelopes"]], [[0, "vault"]], [[0, "chill"]], [[0, "rays", "PHÉP TẮC NHÀ NÀY!"]], [[0, "debt"]], [[0, "look"], [0.45, "agree"]], [[0, "hungTea"]], [[0, "hungHalf"]], [[0, "mcClose", "ĐÀN BÀ KHÔNG CÓ PHẦN CÃI!"]], [[0, "cold"]], [[0, "cage"]], [[0, "split"]], [[0, "split2"]], [[0, "firstDay"]], [[0, "rays", "LOẠI CON DÂU GÌ?"]], [[0, "hungUp"]], [[0, "hungAngry2"]], [[0, "bedroom"]], [[0, "sideA"]], [[0, "sideB"]], [[0, "ring"]], [[0, "poll"]]];
const FACE: [string, string, string][] = [["nervous", "neutral", "smug"], ["nervous", "neutral", "angry"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "nervous", "angry"], ["nervous", "nervous", "angry"], ["shocked", "nervous", "angry"], ["nervous", "nervous", "neutral"], ["nervous", "nervous", "smug"], ["shocked", "nervous", "smug"], ["nervous", "nervous", "angry"], ["nervous", "neutral", "neutral"], ["cry", "nervous", "smug"], ["neutral", "nervous", "shocked"], ["neutral", "nervous", "shocked"], ["neutral", "nervous", "shocked"], ["neutral", "nervous", "angry"], ["neutral", "angry", "angry"], ["neutral", "angry", "angry"], ["nervous", "nervous", "neutral"], ["nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral"]];
const NAME: Record<string, [string, string]> = {narr: ['LAN KỂ', '#ffc8d6'], lan: ['LAN', '#ffc8d6'], hung: ['HÙNG', '#c8dcff'], mc: ['MẸ CHỒNG', '#d9c2f0']};
const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute'};
const BG: React.FC<{n?: string; dark?: number}> = ({n = 'peach', dark}) => (n === 'peach' || n === 'kitchen' || n === 'bedroom') ? <LivelyRoom kind={n === 'peach' ? 'living' : n as 'kitchen' | 'bedroom'} dark={dark} /> : <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const OK: Record<string, string[]> = {lan: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], hung: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed'], mc: ['neutral', 'angry', 'smug', 'shocked', 'closed']};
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
const Env: React.FC<{x: number; y: number; r?: number; c?: string}> = ({x, y, r = 0, c = '#d8343e'}) => (<g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-46} y={-62} width={92} height={124} rx={8} fill={c} stroke={INK} strokeWidth={5} /><rect x={-26} y={-20} width={52} height={40} rx={4} fill="none" stroke={YEL} strokeWidth={5} /></g>);
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; lt: number; d: number}> = ({k, shot, sticker, t, lt, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const [lf, hf, mf] = FACE[k] || ['neutral', 'neutral', 'neutral'];
  const lan = (x: number, y = 520, kk = 3, e = lf) => <Ch who="lan" e={e} open={spk === 'lan' && talk} x={x} y={y} k={kk} t={t} seed={2} />;
  const hung = (x: number, y = 520, kk = 3, e = hf) => <Ch who="hung" e={e} open={spk === 'hung' && talk} x={x} y={y} k={kk} t={t} seed={1} />;
  const mc = (x: number, y = 520, kk = 3, e = mf) => <Ch who="mc" e={e} open={spk === 'mc' && talk} x={x} y={y} k={kk} t={t} seed={3} />;
  const Stk = () => sticker ? <Pill t={lt} text={sticker} x={540} y={400} bg={RED} size={50} /> : null;
  switch (shot) {
    case 'title': return (<><BG />{lan(40, 600)}{hung(560, 600)}<RedBook t={lt - 0.3} x={420} y={1000} />
      <div style={{position: 'absolute', left: 90, top: 240, transform: `scale(${pop(lt)}) rotate(-3deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '18px 34px', fontFamily: T.sans, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 70, color: INK}}>NHÀ ĐỨNG TÊN TÔI</div><div style={{marginTop: 8, background: RED, color: '#fff', borderRadius: 12, fontWeight: 900, fontSize: 54, padding: '2px 18px'}}>TÔI LÀ NGƯỜI Ở NHỜ?</div></div></>);
    case 'point': return (<><BG />{mc(40, 560)}{lan(580, 560)}<Pill t={lt} text="Ở NHỜ!" x={540} y={420} bg={RED} size={56} /></>);
    case 'mcClose': return (<><BG />{mc(220, 440, 4)}<Stk /></>);
    case 'rays': return (<><BG n="rays_red" />{mc(220, 440, 4, 'angry')}<Stk /></>);
    case 'save': return (<><BG />{lan(80)}{hung(560)}<Svg>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540} cy={1260 - i * 40 * interpolate(lt, [0, 1.5], [0, 1], clamp)} r={44} fill={YEL} stroke={INK} strokeWidth={5} />)}</Svg><Pill t={lt} text="5 NĂM NHỊN ĂN NHỊN MẶC" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'building': return (<><BG /><Svg><g transform={`translate(540 980) scale(${pop(lt)})`}><rect x={-200} y={-420} width={400} height={760} fill="#c88a5a" stroke={INK} strokeWidth={8} />
      {Array.from({length: 24}).map((_, i) => <rect key={i} x={-160 + (i % 4) * 85} y={-380 + Math.floor(i / 4) * 115} width={60} height={70} fill={i === 13 ? '#f2c94c' : '#fbf4e8'} stroke={INK} strokeWidth={4} />)}</g></Svg>
      <Pill t={lt - 0.3} text="+ VAY NGÂN HÀNG" x={540} y={420} bg={RED} /></>);
    case 'arrive': return (<><BG />{lan(20)}{hung(380)}{mc(700, 560, 2.6)}<Svg>{[0, 1].map((i) => <g key={i} transform={`translate(${160 + i * 160} 1420)`}><rect x={-70} y={-60} width={140} height={110} fill="#d9a86a" stroke={INK} strokeWidth={6} /><line x1={-70} y1={-30} x2={70} y2={-30} stroke={INK} strokeWidth={4} /></g>)}</Svg>
      <Pill t={lt} text="MÙI SƠN CHƯA BAY HẾT" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'dust': return (<><BG />{lan(40)}{mc(560)}<Svg><rect x={60} y={1180} width={420} height={30} rx={8} fill="#a8764e" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={720 + Math.sin(t * 3 + i) * 40} cy={720 - ((t * 60 + i * 30) % 160)} r={8} fill="#9a8a7a" opacity={0.7} />)}</Svg>
      <Pill t={lt} text="BỤI!" x={760} y={420} bg="#fff" fg={INK} size={60} /></>);
    case 'door': case 'doorBro': return (<><BG /><Door x={620} y={760} t={lt} open={shot === 'doorBro' ? 0.8 : 0} label="PHÒNG PHỤ" />{mc(60)}
      {shot === 'doorBro' && <><Img src={A('nam_neutral_0')} style={{...PX, left: 650, top: 780, width: 240, height: 600}} /><Svg><Suitcase x={900} y={1370} s={0.8} /></Svg><Pill t={lt} text="TUẦN SAU" x={300} y={540} bg="#fff" fg={INK} /></>}<Stk /></>);
    case 'lanSmall': return (<><BG dark={0.6} />{lan(220, 440, 4, 'nervous')}</>);
    case 'privacy': case 'rent': return (<><BG />{lan(40)}{mc(560)}
      <Box t={lt} x={150} y={360} w={780} h={220} bg={shot === 'rent' ? '#eef8ee' : '#fff'}><div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '100%', fontSize: 110}}>{shot === 'rent' ? <><span>🎓</span><span>💵</span><span>🏠</span></> : <><span>💍</span><span>💻</span><span>🚪</span></>}</div></Box>
      <Pill t={lt - 0.2} text={shot === 'rent' ? 'PHỤ TIỀN TRỌ' : 'KHÔNG GIAN RIÊNG'} x={540} y={300} bg={shot === 'rent' ? GREEN : '#fff'} fg={shot === 'rent' ? '#fff' : INK} rot={0} /></>);
    case 'slam': return (<><BG />{mc(60, 520, 3, 'angry')}{lan(600, 520, 3, 'shocked')}<Table /><Svg>{lt > 0.25 && <path d="M 400 1250 Q 470 1300 560 1262 Q 640 1300 720 1250" fill="#c88a4a" opacity={0.85} />}</Svg>
      <Pill t={lt - 0.15} text="RẦM!" x={540} y={420} bg={RED} size={80} rot={-6} /></>);
    case 'look': return (<><BG />{lan(80)}{hung(560)}<Svg>{[0, 1, 2].map((i) => <circle key={i} cx={470 + i * 50} cy={700} r={12} fill={INK} opacity={0.3 + 0.7 * ((Math.floor(t * 3) % 3) === i ? 1 : 0)} />)}</Svg></>);
    case 'deposit': return (<><BG />{lan(20, 640, 2.4)}{hung(700, 640, 2.4)}<Svg><House x={540} y={1100} /></Svg><Pill t={lt} text="TIỀN CỌC + GÓP: 50 / 50" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'redbook': return (<><BG /><RedBook t={lt} x={420} y={800} /><Img src={A('lanp_neutral_0')} style={{...PX, left: 120, top: 700, width: 240, height: 600}} /><Img src={A('hung_neutral_0')} style={{...PX, left: 720, top: 700, width: 240, height: 600}} />
      <Pill t={lt - 0.3} text="ĐỨNG TÊN CẢ HAI ✓" x={540} y={420} /></>);
    case 'hungDown': return (<><BG />{lan(80)}{hung(500, 560, 3, 'nervous')}<Pill t={lt} text="CÚI GẦM MẶT" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungTalk': return (<><BG />{lan(20, 600, 2.6)}{hung(340, 520)}{mc(760, 600, 2.6)}<Pill t={lt} text="MẸ NÓI CŨNG CÓ LÝ" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'key': return (<><BG />{lan(40)}{mc(560)}<Svg><g transform={`translate(560 900) rotate(${Math.sin(t * 4) * 10}) scale(${pop(lt)})`}><circle r={44} fill="none" stroke="#d9b24a" strokeWidth={16} /><rect x={40} y={-10} width={130} height={20} fill="#d9b24a" stroke={INK} strokeWidth={4} /><rect x={140} y={10} width={18} height={30} fill="#d9b24a" stroke={INK} strokeWidth={4} /></g></Svg>
      {sticker ? <Stk /> : <Pill t={lt} text="ĐƯA CHÌA KHÓA ĐÂY!" x={540} y={420} bg={RED} />}</>);
    case 'crackHouse': return (<><BG dark={0.8} /><Svg><House x={540} y={1050} s={1.3} crack={interpolate(lt, [0.2, 1.4], [0, 1], clamp)} /></Svg>{lan(40, 760, 2.4, 'cry')}<Pill t={lt} text="5 NĂM SỤP ĐỔ" x={540} y={420} bg={RED} /></>);
    case 'bed': return (<><BG dark={0.45} /><Svg><rect x={160} y={1160} width={760} height={140} rx={20} fill="#8a5a6a" stroke={INK} strokeWidth={6} /><rect x={180} y={1110} width={200} height={70} rx={24} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={700} y={1110} width={200} height={70} rx={24} fill="#fff" stroke={INK} strokeWidth={5} /><line x1={540} y1={700} x2={540} y2={1300} stroke="#f2c94c" strokeWidth={6} strokeDasharray="20 16" /></Svg>
      <Pill t={lt} text="SỰ IM LẶNG" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'suitcase': return (<><BG />{lan(60)}<Svg><Suitcase x={760} y={1340} s={1.3} /></Svg></>);
    case 'statement': return (<><BG />{lan(20, 640, 2.6)}<Box t={lt} x={420} y={560} w={600} h={720} rot={3}><div style={{padding: 30, fontFamily: T.sans, color: INK}}><div style={{fontWeight: 900, fontSize: 44, color: RED, marginBottom: 20}}>SAO KÊ NGÂN HÀNG</div>
      {['Đặt cọc', 'Góp tháng 1', 'Góp tháng 2', 'Góp tháng 3', 'Góp tháng 4', '...'].map((s, i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, fontWeight: 800, margin: '14px 0', opacity: interpolate(lt, [0.2 + i * 0.15, 0.4 + i * 0.15], [0, 1], clamp)}}><span>{s}</span><span style={{color: GREEN}}>{i < 5 ? 'đã chuyển' : ''}</span></div>)}</div></Box></>);
    case 'fifty': return (<><BG />{lan(40)}<div style={{position: 'absolute', left: 560, top: 640, transform: `scale(${pop(lt)})`, fontFamily: T.sans, fontWeight: 900, fontSize: 190, color: YEL, WebkitTextStroke: `6px ${INK}`}}>50%</div>
      <Pill t={lt - 0.4} text="TRẢ LẠI PHẦN EM ĐÃ ĐÓNG" x={540} y={420} bg="#fff" fg={INK} size={36} /></>);
    case 'mcShock': return (<><BG />{mc(40)}{hung(560)}<Pill t={lt} text="TÁI MẶT" x={300} y={420} bg="#fff" fg={INK} /></>);
    case 'hungAngry': return (<><BG n="rays_red" />{hung(220, 440, 4, 'angry')}<Pill t={lt} text="HỖN LÁO!" x={540} y={400} bg={RED} size={60} /></>);
    case 'exit': return (<><BG dark={0.7} /><Door x={600} y={760} t={lt} open={0.9} dark />{lan(200, 560, 3, 'nervous')}<Svg><Suitcase x={140} y={1400} s={0.9} /></Svg></>);
    case 'phone': return (<><BG dark={0.4} /><Box t={lt} x={270} y={360} w={540} h={980} bg="#1a1a22"><div style={{position: 'absolute', inset: 18, borderRadius: 20, background: '#eef2f8', fontFamily: T.sans}}>
      <div style={{background: '#fff', padding: '16px 0', textAlign: 'center', fontWeight: 900, fontSize: 34, color: INK}}>HỌ NHÀ CHỒNG</div>
      {['Sao cháu hỗn thế?', 'Dâu gì mà tính toán!', 'Về xin lỗi mẹ ngay!', 'Có mỗi cái phòng!', 'Xấu mặt cả họ!'].map((s, i) => <div key={i} style={{margin: '18px 20px', background: '#fff', border: `4px solid ${INK}`, borderRadius: 22, padding: '10px 18px', fontWeight: 800, fontSize: 32, color: INK, opacity: interpolate(lt, [i * 0.4, i * 0.4 + 0.2], [0, 1], clamp)}}>{s}</div>)}</div></Box>
      <Svg>{[0, 1].map((sd) => <path key={sd} d={sd ? 'M 850 700 q 30 40 0 80' : 'M 230 700 q -30 40 0 80'} fill="none" stroke={YEL} strokeWidth={8} opacity={Math.floor(t * 6) % 2} />)}</Svg></>);
    case 'door2': return (<><BG /><Door x={620} y={760} t={lt} label="NHÀ CỦA MÌNH?" />{lan(140)}<Pill t={lt - 0.5} text="Ở NHỜ…" x={330} y={420} bg={RED} /></>);
    case 'wtitle': return (<><BG />{mc(40, 600)}{lan(580, 600)}<Table />
      <div style={{position: 'absolute', left: 120, top: 240, transform: `scale(${pop(lt)}) rotate(-3deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '18px 34px', fontFamily: T.sans, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 76, color: INK}}>TIỀN MỪNG CƯỚI</div><div style={{marginTop: 8, background: RED, color: '#fff', borderRadius: 12, fontWeight: 900, fontSize: 58, padding: '2px 18px'}}>MẸ GIỮ HỘ?</div></div></>);
    case 'tray': return (<><BG />{mc(40)}{lan(580)}<Table /><Svg><ellipse cx={540} cy={1236} rx={150} ry={30} fill="#c0392b" stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={1228} rx={120} ry={20} fill="#e05a4e" /></Svg>
      {sticker ? <Stk /> : <Pill t={lt} text="KHAY TRỐNG TRƠN" x={540} y={420} bg="#fff" fg={INK} />}</>);
    case 'envelopes': return (<><BG />{lan(40, 640, 2.6)}<Svg>{Array.from({length: 12}).map((_, i) => {const mine = i % 2 === 0; return <g key={i} opacity={interpolate(lt, [i * 0.08, i * 0.08 + 0.2], [0, 1], clamp)}><Env x={560 + (i % 4) * 110} y={760 + Math.floor(i / 4) * 160} c={mine ? '#d8343e' : '#e8a04a'} /></g>;})}</Svg>
      <Pill t={lt} text="GẦN MỘT NỬA LÀ BÊN NHÀ TÔI" x={540} y={420} bg="#fff" fg={INK} size={36} /></>);
    case 'vault': return (<><BG />{lan(40)}{mc(560, 600, 2.6)}<Svg><g transform="translate(560 1160)"><rect x={-120} y={-120} width={240} height={240} rx={16} fill="#5a6070" stroke={INK} strokeWidth={7} /><circle r={40} fill="#8a909e" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={170} r={26} fill={YEL} stroke={INK} strokeWidth={5} />)}</g></Svg>
      <Pill t={lt} text="XIN GIỮ TIỀN MỪNG" x={540} y={420} bg={GREEN} /></>);
    case 'chill': return (<><BG dark={0.7} />{mc(40, 520, 3, 'angry')}{lan(580, 520, 3, 'nervous')}<Table /><Pill t={lt} text="CẠCH!" x={540} y={420} bg={RED} size={70} rot={-6} /></>);
    case 'debt': return (<><BG />{mc(20, 600, 2.6)}<Svg><House x={720} y={1100} /></Svg><Box t={lt} x={600} y={560} w={300} h={240} rot={6}><div style={{padding: 20, fontFamily: T.sans, color: INK, textAlign: 'center'}}><div style={{fontWeight: 900, fontSize: 44, color: RED}}>GIẤY NỢ</div>{[0, 1, 2].map((i) => <div key={i} style={{height: 4, background: '#ccc', margin: '22px 10px'}} />)}</div></Box>
      <Pill t={lt - 0.3} text="TIỀN MỪNG = TRẢ NỢ" x={540} y={420} bg={RED} /></>);
    case 'agree': return (<><BG />{lan(20, 640, 2.4)}{hung(700, 640, 2.4)}<Box t={lt} x={330} y={620} w={420} h={420}><div style={{padding: 30, fontFamily: T.sans, color: INK}}><div style={{fontWeight: 900, fontSize: 44, textAlign: 'center', color: GREEN}}>THỎA THUẬN</div>
      {['✓ Không vay nợ ai', '✓ Tự lo cỗ bàn', '✓ Tiền tiết kiệm riêng'].map((x, i) => <div key={i} style={{fontWeight: 800, fontSize: 32, margin: '24px 0'}}>{x}</div>)}</div></Box><Pill t={lt} text="TRƯỚC CƯỚI" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungTea': return (<><BG />{lan(40)}{hung(560, 520, 3, 'nervous')}<Table /><Pill t={lt} text="CÚI MẶT · UỐNG TRÀ" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungHalf': return (<><BG />{lan(20, 600, 2.6)}{hung(340, 520)}{mc(760, 600, 2.6)}<Svg>{[0, 1, 2].map((i) => <Env key={i} x={540 + i * 40} y={1380} r={-10 + i * 10} />)}</Svg><Pill t={lt} text="ĐƯA TRƯỚC MỘT NỬA" x={540} y={420} bg={RED} /></>);
    case 'cold': return (<><BG dark={0.45} />{lan(220, 440, 4, 'nervous')}<Pill t={lt} text="LẠNH SỐNG LƯNG" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'cage': return (<><BG dark={0.6} />{mc(-20, 640, 2.4)}{hung(780, 640, 2.4)}{lan(360, 600, 2.6, 'cry')}<Svg><g>{Array.from({length: 9}).map((_, i) => <line key={i} x1={330 + i * 52} y1={640} x2={330 + i * 52} y2={1640} stroke="#c8a040" strokeWidth={10} />)}<path d="M 320 640 Q 540 470 760 640" fill="none" stroke="#c8a040" strokeWidth={12} /></g></Svg>
      <Pill t={lt} text="CẢ NHÀ ĐỀU BIẾT…" x={540} y={400} bg={RED} /></>);
    case 'split': case 'split2': {const p = interpolate(lt, [0.2, 1.2], [0, 1], clamp); return (<><BG />{shot === 'split' ? <>{mc(20)}{lan(600)}</> : lan(220, 440, 4, 'neutral')}<Table />
      <Svg>{[0, 1, 2].map((i) => <Env key={'a' + i} x={540 - 220 * p + i * 26} y={1180 - i * 8} c="#e8a04a" />)}{[0, 1, 2].map((i) => <Env key={'b' + i} x={540 + 220 * p + i * 26} y={1180 - i * 8} />)}</Svg>
      <Pill t={lt - 0.4} text="NHÀ ANH" x={300} y={980} bg="#e8a04a" fg={INK} size={34} rot={0} /><Pill t={lt - 0.6} text="NHÀ CON" x={790} y={980} bg={RED} size={34} rot={0} /></>);}
    case 'firstDay': return (<><BG />{lan(80)}<Box t={lt} x={600} y={720} w={340} h={360}><div style={{fontFamily: T.sans, textAlign: 'center'}}><div style={{background: RED, color: '#fff', fontWeight: 900, fontSize: 36, padding: 12}}>LÀM DÂU</div><div style={{fontWeight: 900, fontSize: 110, color: INK, marginTop: 30}}>NGÀY</div><div style={{fontWeight: 900, fontSize: 70, color: RED}}>ĐẦU</div></div></Box>
      <Pill t={lt - 0.3} text="ĐÃ PHẢI TRẢ NỢ?" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'hungUp': return (<><BG />{mc(20, 560, 2.8)}{hung(340, 480, 3.2, 'angry')}{lan(760, 600, 2.6, 'neutral')}<Pill t={lt} text="BẬT DẬY" x={540} y={400} bg={RED} /></>);
    case 'hungAngry2': return (<><BG n="rays_red" />{hung(220, 440, 4, 'angry')}<Pill t={lt} text="NHỎ NHEN!" x={540} y={400} bg={RED} size={60} /></>);
    case 'bedroom': return (<><BG dark={0.45} /><Svg><rect x={160} y={1160} width={760} height={140} rx={20} fill="#c86a7a" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={260 + i * 140} cy={1150} r={22} fill="#f6a0b0" stroke={INK} strokeWidth={4} />)}<path d="M 520 1060 q 20 -40 40 0 q 20 -40 40 0 q -40 40 -40 60 q 0 -20 -40 -60 Z" fill={RED} stroke={INK} strokeWidth={4} /></Svg>
      <Img src={A('lanp_nervous_0')} style={{...PX, left: 160, top: 640, width: 220, height: 550}} /><Img src={A('hung_nervous_0')} style={{...PX, left: 700, top: 640, width: 220, height: 550}} /><Pill t={lt} text="IM LẶNG" x={540} y={420} bg="#fff" fg={INK} /></>);
    case 'sideA': return (<><BG />{mc(40)}{hung(560)}<Pill t={lt} text="TIỀN MỪNG LÀ TIỀN CHUNG?" x={540} y={420} bg="#e8a04a" fg={INK} size={38} /></>);
    case 'sideB': return (<><BG />{lan(300)}<Svg><g transform="translate(860 1100)"><Env x={0} y={0} /><line x1={-70} y1={-70} x2={70} y2={70} stroke={INK} strokeWidth={10} /></g></Svg><Pill t={lt} text="NỢ KHÔNG HỎI Ý MÌNH?" x={540} y={420} bg={RED} size={40} /></>);
    case 'ring': return (<><BG dark={0.8} /><Img src={A('lanp_neutral_0')} style={{...PX, left: 120, top: 640, width: 280, height: 700}} /><Img src={A('hung_neutral_0')} style={{...PX, left: 680, top: 640, width: 280, height: 700}} />
      <Svg><g transform={`translate(540 760) scale(${pop(lt)})`}><circle r={70} fill="none" stroke="#e0b84a" strokeWidth={22} /><path d="M -30 -70 L 0 -120 L 30 -70 Z" fill="#9fd8f4" stroke={INK} strokeWidth={5} /></g></Svg>
      <Pill t={lt - 0.6} text="CÓ ĐỨNG CÙNG PHÍA?" x={540} y={420} bg="#fff" fg={INK} /></>);
    default: return <Poll t={t} />;
  }
};
const Poll: React.FC<{t: number}> = ({t}) => (<><BG />
  <Ch who="lan" e="nervous" x={300} y={520} k={3} t={t} seed={2} /><Svg>{[0, 1, 2].map((i) => <Env key={i} x={160 + i * 30} y={1260 - i * 10} />)}</Svg>
  <Pill t={t} text="ĐƯA MẸ CHỒNG" x={270} y={420} bg="#e8a04a" fg={INK} size={44} /><Pill t={t - 0.3} text="GIỮ LẠI" x={830} y={420} bg={RED} size={44} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 120, color: YEL, WebkitTextStroke: `5px ${INK}`}}>?</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 46, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.5)'}}>Bạn đứng về phía ai? Bình luận nhé!</div></>);
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};


export const WeddingMoney: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'poll']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#2a1e1a'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} lt={local - seq[si][0] * d} d={d} />}
      {inEnd && <Poll t={et + 2} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(30,16,14,0) 0%, rgba(30,16,14,.5) 40%, rgba(30,16,14,.78) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#f0e4dc'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
