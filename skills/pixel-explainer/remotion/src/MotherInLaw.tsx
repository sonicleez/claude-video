/**
 * MotherInLaw — "Nhà đứng tên tôi, tôi là người ở nhờ?": Lan, Hùng and a harsh mother-in-law in the warm peach room.
 */
import {LivelyRoom} from './LivelyRoom';
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ["narr", "mc", "narr", "narr", "mc", "narr", "mc", "narr", "lan", "narr", "mc", "mc", "narr", "narr", "hung", "mc", "narr", "narr", "narr", "lan", "narr", "hung", "mc", "narr", "narr", "narr", "narr"];
const CAPS: string[][] = [["Căn hộ đứng tên cả hai vợ chồng.", "Vậy mà mẹ chồng chỉ thẳng vào mặt tôi."], ["Cô chỉ là đứa đến ở nhờ thôi.", "Biết thân biết phận đi!"], ["Năm năm, vợ chồng tôi nhịn ăn nhịn mặc,", "vay thêm ngân hàng,", "mới mua được căn hộ này. Ngày dọn về,", "mùi sơn còn chưa bay hết,", "mẹ chồng đã lên."], ["Bà không chúc một câu.", "Bà miết ngón tay lên kệ tủ,", "rồi giơ ngay trước mặt tôi."], ["Bụi thế này mà cũng gọi là nhà à?", "Con gái nhà ai mà vụng thế không biết."], ["Tôi cười trừ. Bà đi soi từng góc,", "rồi dừng lại trước cửa phòng phụ."], ["Phòng này rộng đấy.", "Tuần sau thằng út lên ở,", "cho tiện đi học. Tôi quyết rồi."], ["Tôi sững người, cố nói thật nhỏ nhẹ."], ["Mẹ ơi, tụi con mới cưới,", "lại làm việc ở nhà,", "nên cần chút không gian riêng. Em lên học,", "vợ chồng con xin phụ tiền thuê trọ gần trường cho em ạ."], ["Vừa dứt câu, bà đập mạnh tay xuống bàn.", "Chén trà đổ tràn ra mặt kính."], ["Cô đừng có ích kỷ!", "Tiền mua cái nhà này là mồ hôi con trai tôi.", "Cô chỉ là đứa đến ở nhờ,", "mà dám ra lệnh trong nhà con tôi à?"], ["Ngày xưa tôi về làm dâu,", "mẹ chồng bảo gì tôi làm nấy. Còn cô,", "mới bước chân vào đã đòi làm chủ!"], ["Tai tôi ù đi. Tôi quay sang chồng,", "chỉ mong anh nói đúng một câu sự thật.", "Tiền cọc, tiền góp mỗi tháng,", "tôi đóng đúng một nửa.", "Sổ hồng đứng tên cả hai đứa."], ["Nhưng anh không nhìn tôi. Anh cúi gầm mặt,", "kéo nhẹ tay áo tôi."], ["Thôi em, mẹ nói cũng có lý.", "Nhà còn phòng trống,", "cho em nó ở vài năm thì có sao.", "Em làm căng, người ngoài lại cười cho."], ["Đấy, chồng cô còn hiểu chuyện hơn cô.", "Đưa chìa khóa đây,", "mai tôi đánh thêm một chùm cho thằng út."], ["Bà chìa tay ra,", "đòi lấy chùm chìa khóa của tôi,", "như thể tôi mới là khách trong chính căn nhà mình."], ["Khoảnh khắc đó,", "năm năm công sức sụp đổ ngay trước mắt.", "Thứ làm tôi đau nhất không phải lời mẹ chồng,", "mà là sự im lặng của người nằm cạnh mình mỗi tối."], ["Tôi không cãi thêm. Tôi vào phòng,", "kéo chiếc vali ra,", "đặt trước mặt hai mẹ con,", "cùng bản sao kê ngân hàng ghi rõ từng khoản tôi đã chuyển."], ["Em nhường căn nhà này cho hai mẹ con anh.", "Anh chỉ cần trả lại đúng phần tiền em đã đóng.", "Mai em ký giấy sang tên. Sau đó,", "muốn cho ai ở, em không có ý kiến."], ["Mẹ chồng tái mặt. Còn chồng tôi bật dậy,", "quát lớn."], ["Em hỗn vừa thôi!", "Có chuyện chỗ ở mà cũng tính từng đồng với người nhà,", "lôi cả chuyện chia nhà ra dọa!"], ["Thấy chưa? Tôi nói rồi mà.", "Loại con dâu này,", "sớm muộn gì cũng chia chác!"], ["Tôi kéo vali ra cửa,", "bỏ lại căn nhà mình từng thức trắng bao đêm để trả góp."], ["Đêm đó, điện thoại rung liên tục.", "Toàn tin nhắn trách móc từ họ hàng nhà chồng.", "Tôi không trả lời ai."], ["Vì tôi hiểu:", "nếu ngay ngày đầu bước vào căn nhà đứng tên mình mà đã phải cúi đầu làm người ở nhờ,", "thì căn nhà đó chưa bao giờ thuộc về tôi."], ["Mọi người thấy tôi làm vậy, đúng hay sai?", "Có quá gắt không?"]];
const SEQ: [number, string, string?][][] = [[[0, "title"], [0.5, "point"]], [[0, "mcClose", "ĐỨA Ở NHỜ!"]], [[0, "save"], [0.45, "building"], [0.78, "arrive"]], [[0, "dust"]], [[0, "mcClose", "BỤI THẾ NÀY À?"]], [[0, "door"]], [[0, "doorBro", "TÔI QUYẾT RỒI"]], [[0, "lanSmall"]], [[0, "privacy"], [0.55, "rent"]], [[0, "slam"]], [[0, "rays", "ĐỨA Ở NHỜ!"]], [[0, "mcClose", "MỚI VÀO ĐÃ ĐÒI LÀM CHỦ!"]], [[0, "look"], [0.45, "deposit"], [0.75, "redbook"]], [[0, "hungDown"]], [[0, "hungTalk"]], [[0, "key"]], [[0, "key", "KHÁCH TRONG NHÀ MÌNH?"]], [[0, "crackHouse"], [0.5, "bed"]], [[0, "suitcase"], [0.5, "statement"]], [[0, "fifty"]], [[0, "mcShock"]], [[0, "hungAngry"]], [[0, "mcClose", "CHIA CHÁC!"]], [[0, "exit"]], [[0, "phone"]], [[0, "door2"]], [[0, "poll"]]];
const FACE: [string, string, string][] = [["nervous", "neutral", "angry"], ["nervous", "neutral", "angry"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "smug"], ["nervous", "neutral", "smug"], ["neutral", "neutral", "neutral"], ["shocked", "nervous", "smug"], ["nervous", "neutral", "neutral"], ["nervous", "nervous", "neutral"], ["shocked", "nervous", "angry"], ["shocked", "nervous", "angry"], ["nervous", "nervous", "angry"], ["nervous", "nervous", "angry"], ["nervous", "nervous", "smug"], ["shocked", "nervous", "smug"], ["shocked", "nervous", "smug"], ["angry", "nervous", "smug"], ["cry", "nervous", "smug"], ["neutral", "nervous", "neutral"], ["neutral", "nervous", "shocked"], ["neutral", "angry", "shocked"], ["neutral", "angry", "angry"], ["neutral", "angry", "angry"], ["nervous", "angry", "angry"], ["nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral"]];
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
    default: return <Poll t={t} />;
  }
};
const Poll: React.FC<{t: number}> = ({t}) => (<><BG />
  <Ch who="lan" e="neutral" x={300} y={520} k={3} t={t} seed={2} /><Svg><Suitcase x={860} y={1400} s={0.9} /></Svg><RedBook t={t} x={40} y={1040} />
  <Pill t={t} text="ĐÚNG?" x={260} y={420} bg={GREEN} size={56} /><Pill t={t - 0.3} text="SAI?" x={820} y={420} bg={RED} size={56} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 120, color: YEL, WebkitTextStroke: `5px ${INK}`}}>?</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 46, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.5)'}}>Bình luận cho mình biết nhé!</div></>);
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};


export const MotherInLaw: React.FC<ExProps> = (p) => {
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
