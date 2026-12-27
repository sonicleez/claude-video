/**
 * FatherSays2 — the same story staged like the reference: a warm peach room, tea table, picture inserts.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ["narr", "bo", "narr", "narr", "narr", "bo", "narr", "hung", "bo", "narr", "narr", "bo", "narr", "hung", "narr", "hung", "bo", "bo", "narr", "narr", "hung", "narr", "narr", "narr"];
const CAPS: string[][] = [["Bố mình chỉ gặp người yêu mình đúng một lần,", "rồi nói một câu làm mình mất ngủ cả đêm."], ["Con yêu thì bố không cấm.", "Nhưng lấy thì bố không khuyên."], ["Mình hai mươi bảy, anh Hùng ba mươi,", "yêu nhau gần hai năm. Anh không rượu chè,", "không cờ bạc, nói năng lịch sự."], ["Hôm ra mắt, anh mang quà, phụ dọn cơm,", "mẹ mình cười suốt. Mình nghĩ,", "vậy là qua vòng này rồi."], ["Vậy mà tối hôm sau,", "bố gọi mình ngồi xuống."], ["Cậu ấy không xấu.", "Vấn đề là cách cậu ấy nói về cuộc sống sau khi cưới."], ["Hôm đó bố hỏi,", "cưới xong hai đứa ở đâu.", "Anh trả lời rất tự nhiên."], ["Nhà cháu có sẵn bốn tầng,", "ở cùng bố mẹ ạ.", "Có con thì mẹ cháu chăm,", "vợ cháu đi làm về phụ mẹ cơm nước là được."], ["Vợ đi làm về thì phụ cơm nước.", "Vậy còn cậu ấy,", "đứng ở đâu trong câu chuyện đó?"], ["Mình khựng lại. Anh là con trai duy nhất.", "Cơm mẹ để phần, quần áo mẹ giặt,", "phòng mẹ dọn."], ["Có lần mình đùa,", "cưới xong bắt anh học nấu cơm.", "Mẹ anh cười, bảo đàn ông lo việc lớn,", "mấy việc này phụ nữ làm nhanh hơn."], ["Ba mươi tuổi vẫn mặc định mẹ lo cho mình,", "thì sau này rất dễ chuyển sự mặc định đó sang vợ."], ["Rồi đến chuyện con cái."], ["Chắc hai đứa.", "Cố có một thằng con trai cho ông bà vui."], ["Mình hỏi,", "nếu cả hai đều là con gái thì sao?"], ["Thì tính tiếp.", "Nhà anh có mỗi mình anh mà."], ["Bây giờ nói vui.", "Nhưng đến lúc con sinh hai đứa con gái rồi,", "chưa chắc còn vui đâu."], ["Bố không nói cậu ấy là người xấu.", "Cậu ấy có thể là một người yêu tốt,", "nhưng chưa chắc là người chồng hợp với con."], ["Từ nhỏ mình khá tự do,", "bố mẹ chưa bao giờ bắt con gái phải phục vụ chồng.", "Mình không muốn vừa đi làm, vừa chăm con,", "vừa mặc định phụ mẹ chồng,", "trong khi chồng nghĩ chỉ cần kiếm tiền là đủ."], ["Mình đem chuyện này hỏi anh. Anh bảo."], ["Em nghĩ xa quá.", "Nhà anh trước giờ vẫn sống vậy mà vui.", "Em về rồi từ từ sẽ quen."], ["Chính câu đó làm mình cấn nhất.", "Tại sao người phải quen lại chỉ là mình,", "mà không phải cả hai cùng xây một nếp sống mới?"], ["Mình vẫn yêu anh.", "Nhưng điều đáng sợ trong hôn nhân,", "là những khác biệt mình tưởng sẽ thay đổi,", "rồi mãi không thay đổi."], ["Theo bạn, bố mình đang quá khắt khe,", "hay người từng trải nhìn ra điều mà lúc đang yêu mình dễ bỏ qua?"]];
const SEQ: [number, string, string?][][] = [[[0, "title"], [0.45, "tea"]], [[0, "ring"]], [[0, "age"], [0.5, "virtue"]], [[0, "door"], [0.45, "dinner"], [0.8, "dinnerOk"]], [[0, "tea"]], [[0, "teaThink"]], [[0, "bohung"]], [[0, "building"], [0.45, "momcare"], [0.75, "cook"]], [[0, "cook", "CẬU ẤY Ở ĐÂU?"]], [[0, "dark"], [0.3, "crown"], [0.65, "sofa"]], [[0, "joke"], [0.5, "bigjob"]], [[0, "apron"]], [[0, "kids0"]], [[0, "kidsBoy"]], [[0, "kidsGirls"]], [[0, "kidsQ"]], [[0, "photo"]], [[0, "cards"]], [[0, "kite"], [0.3, "juggle"], [0.72, "enough"]], [[0, "couple"]], [[0, "quen"]], [[0, "squeeze"], [0.55, "bricks"]], [[0, "crack"]], [[0, "poll"]]];
const FACE: [string, string, string][] = [["neutral", "neutral", "neutral"], ["shocked", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["shocked", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "nervous"], ["neutral", "neutral", "neutral"], ["neutral", "smug", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "nervous"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["cry", "nervous", "neutral"], ["neutral", "neutral", "neutral"]];
const NAME: Record<string, [string, string]> = {narr: ['LAN KỂ', '#ffc8d6'], hung: ['HÙNG', '#c8dcff'], bo: ['BỐ LAN', '#f3d58a']};
const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute'};
const BG: React.FC<{n?: string; dark?: number}> = ({n = 'peach', dark}) => <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const OK: Record<string, string[]> = {lan: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], hung: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed'], bo: ['neutral', 'angry', 'nervous', 'closed']};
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
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; lt: number; d: number}> = ({k, shot, sticker, t, lt, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const [lf, hf, bf] = FACE[k] || ['neutral', 'neutral', 'neutral'];
  const lan = (x: number, y = 520, kk = 3, e = lf) => <Ch who="lan" e={e} x={x} y={y} k={kk} t={t} seed={2} />;
  const hung = (x: number, y = 520, kk = 3, e = hf) => <Ch who="hung" e={e} open={spk === 'hung' && talk} x={x} y={y} k={kk} t={t} seed={1} />;
  const bo = (x: number, y = 520, kk = 3, e = bf) => <Ch who="bo" e={e} open={spk === 'bo' && talk} x={x} y={y} k={kk} t={t} seed={3} />;
  const Stk = () => sticker ? <Pill t={lt} text={sticker} x={540} y={420} bg={RED} size={46} /> : null;
  switch (shot) {
    case 'title': return (<><BG />{bo(20, 600)}{lan(580, 600)}<Table />
      <div style={{position: 'absolute', left: 90, top: 260, transform: `scale(${pop(lt)}) rotate(-3deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '18px 34px', fontFamily: T.sans, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 64, color: INK}}>NGƯỜI YÊU TỐT</div><div style={{marginTop: 8, background: RED, color: '#fff', borderRadius: 12, fontWeight: 900, fontSize: 50, padding: '2px 18px'}}>CHƯA CHẮC LÀ CHỒNG TỐT</div></div></>);
    case 'tea': case 'teaThink': case 'ring': return (<><BG />{bo(20, 600)}{lan(580, 600)}<Table />
      {shot === 'ring' && <Svg><g transform={`translate(540 520) scale(${pop(lt)})`}><Cross><circle r={30} fill="none" stroke="#d9b24a" strokeWidth={10} /><path d="M -14 -30 L 0 -50 L 14 -30 Z" fill="#9fd8f4" stroke={INK} strokeWidth={3} /></Cross></g></Svg>}
      {shot === 'ring' && <Pill t={lt - 0.3} text="KHÔNG KHUYÊN" x={540} y={620} bg={RED} />}
      {shot === 'teaThink' && <Bubble t={lt} x={330} y={300} w={300} h={240}><Mini who="hung" x={70} y={-10} k={1} /></Bubble>}</>);
    case 'age': return (<><BG />{lan(120)}{hung(480)}<Pill t={lt} text="27" x={330} y={440} bg="#fff" fg={INK} /><Pill t={lt - 0.15} text="30" x={760} y={440} bg="#fff" fg={INK} /><Pill t={lt - 0.3} text="QUEN NHAU 2 NĂM" x={540} y={1340} bg={YEL} fg={INK} /></>);
    case 'virtue': return (<><BG />{hung(300)}<Svg>
      <g transform={`translate(180 520) scale(${pop(lt)})`}><Cross><path d="M -20 -40 L 20 -40 L 10 10 L 10 40 L -10 40 L -10 10 Z" fill="#c8643a" stroke={INK} strokeWidth={4} /></Cross></g>
      <g transform={`translate(900 520) scale(${pop(lt - 0.2)})`}><Cross><rect x={-28} y={-38} width={44} height={64} rx={6} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-10} y={-26} width={44} height={64} rx={6} fill="#fff" stroke={INK} strokeWidth={4} /><text x={12} y={14} fontSize={30} textAnchor="middle" fill={RED} fontWeight={900}>♥</text></Cross></g></Svg>
      <Pill t={lt - 0.4} text="LỊCH SỰ" x={540} y={380} /></>);
    case 'door': {const p = interpolate(lt, [0, 0.8], [0, 1], clamp); return (<><BG />
      <Svg><rect x={560} y={560} width={300} height={760} fill="#3a2a22" stroke={INK} strokeWidth={8} /><rect x={570} y={570} width={280} height={750} fill="#fde6cc" opacity={0.8} /></Svg>
      <Mini who="lk1" x={-40} y={600} k={2.6} /><Ch who="bo" e="neutral" x={210} y={600} k={2.6} t={t} seed={3} />{hung(580 + 120 * (1 - p), 600, 2.6, 'neutral')}
      <Svg><g transform="translate(860 1240)"><rect x={-40} y={-34} width={80} height={68} rx={8} fill={RED} stroke={INK} strokeWidth={5} /><rect x={-8} y={-34} width={16} height={68} fill={YEL} /></g></Svg></>);}
    case 'dinner': case 'dinnerOk': return (<><BG />
      <Mini who="lk1" x={-60} y={700} k={2.3} /><Ch who="bo" e="neutral" x={180} y={680} k={2.3} t={t} seed={3} />{lan(440, 700, 2.3, 'neutral')}{hung(700, 700, 2.3, 'neutral')}<Feast />
      {shot === 'dinnerOk' && <Bubble t={lt} x={600} y={380} w={220} h={170}><Svg><circle cx={110} cy={85} r={52} fill={GREEN} /><path d="M 82 86 L 104 108 L 142 66" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></Svg></Bubble>}
      {shot === 'dinnerOk' && <Pill t={lt - 0.2} text="QUA VÒNG NÀY ĐẸP RỒI!" x={540} y={1340} bg={YEL} fg={INK} />}</>);
    case 'bohung': return (<><BG />{bo(60)}{hung(560)}<Pill t={lt} text="HÔM RA MẮT" x={540} y={400} bg={YEL} fg={INK} size={34} /></>);
    case 'building': return (<><BG />{hung(80)}<Svg><g transform={`translate(760 820) scale(${pop(lt)})`}>
      <rect x={-150} y={-360} width={300} height={560} fill="#f2e2c4" stroke={INK} strokeWidth={7} /><path d="M -170 -360 L 0 -460 L 170 -360 Z" fill="#c8643a" stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-120 + c * 86} y={-320 + r * 120} width={64} height={70} fill="#9fc8e8" stroke={INK} strokeWidth={4} />))}
      <rect x={-34} y={110} width={68} height={90} fill="#7a4a32" stroke={INK} strokeWidth={5} /></g></Svg><Pill t={lt - 0.25} text="4 TẦNG" x={880} y={320} bg="#fff" fg={INK} /></>);
    case 'momcare': return (<><BG />{hung(60)}
      <Box t={lt} x={560} y={480} w={420} h={560} bg="#e4ecf8"><Img src={A('lk5_neutral_0')} style={{...PX, left: 40, top: -30, width: 260, height: 650}} /><Img src={A('bin_neutral_0')} style={{...PX, left: 220, top: 160, width: 180, height: 450}} /></Box>
      <Pill t={lt - 0.2} text="MẸ CHĂM" x={770} y={420} /></>);
    case 'cook': return (<><BG />{lan(380, 520, 3, 'nervous')}<Svg>
      <rect x={60} y={1150} width={960} height={160} rx={10} fill="#cfd8e2" stroke={INK} strokeWidth={6} /><rect x={60} y={1150} width={960} height={26} fill="#e6ecf2" stroke={INK} strokeWidth={4} />
      <path d="M 180 1150 L 180 1090 L 320 1090 L 320 1150 Z" fill="#8a96a8" stroke={INK} strokeWidth={5} /><path d="M 160 1090 L 340 1090" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${210 + i * 40} 1070 q 10 -30 0 -60`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6 + 0.3 * Math.sin(t * 4 + i)} />)}
      <circle cx={820} cy={1120} r={44} fill="#f6f0e2" stroke={INK} strokeWidth={5} /></Svg><Stk /></>);
    case 'dark': return (<><BG dark={0.35} />{lan(220, 400, 4, 'shocked')}<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 30%, rgba(0,0,0,.6) 75%)'}} /></>);
    case 'crown': return (<><BG /><Mini who="lk3" x={-40} y={560} k={2.6} />{hung(300, 520, 3)}<Mini who="lk5" x={680} y={560} k={2.6} />
      <Svg><g transform={`translate(540 ${560 - 20 * Math.sin(lt * 3)}) scale(${pop(lt)})`}><path d="M -70 30 L -80 -40 L -40 -10 L 0 -60 L 40 -10 L 80 -40 L 70 30 Z" fill={YEL} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-60} r={10} fill={RED} stroke={INK} strokeWidth={3} /></g></Svg>
      <Pill t={lt - 0.2} text="CON TRAI DUY NHẤT" x={540} y={1340} bg={YEL} fg={INK} /></>);
    case 'sofa': return (<><BG /><Svg><rect x={140} y={1020} width={560} height={260} rx={40} fill="#c8643a" stroke={INK} strokeWidth={7} /><rect x={110} y={980} width={100} height={300} rx={40} fill="#b4552e" stroke={INK} strokeWidth={7} /><rect x={630} y={980} width={100} height={300} rx={40} fill="#b4552e" stroke={INK} strokeWidth={7} /></Svg>
      {hung(260, 480, 2.8, 'smug')}<Mini who="lk5" x={700} y={560} k={2.6} /><Svg><g transform="translate(720 1000)"><path d="M -50 0 Q 0 50 50 0 Z" fill="#eef4f8" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={0} rx={50} ry={12} fill="#fbfaf7" stroke={INK} strokeWidth={3} /></g></Svg>
      <Pill t={lt} text="CƠM MẸ ĐỂ PHẦN" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'joke': return (<><BG />{lan(120, 520, 3, 'neutral')}{hung(480)}<Svg><g transform={`translate(540 520) scale(${pop(lt)})`}><path d="M -50 -20 L 50 -20 L 40 40 L -40 40 Z" fill="#8a96a8" stroke={INK} strokeWidth={5} /><path d="M -60 -20 L 60 -20" stroke={INK} strokeWidth={8} /></g></Svg>
      <Pill t={lt - 0.2} text="HỌC NẤU CƠM?" x={540} y={400} bg="#fff" fg={INK} /></>);
    case 'bigjob': return (<><BG /><Mini who="lk5" x={60} y={560} k={2.8} />{hung(500)}<Pill t={lt} text="ĐÀN ÔNG LO VIỆC LỚN" x={540} y={420} bg={RED} /></>);
    case 'apron': {const p = interpolate(lt, [0.3, 1.6], [0, 1], clamp); return (<><BG /><Mini who="lk5" x={-20} y={560} k={2.6} />{hung(330, 520, 2.6)}{lan(680, 560, 2.6, 'nervous')}
      <Svg><g transform={`translate(${200 + 690 * p} ${900 + 120 * p - 260 * Math.sin(p * Math.PI)}) rotate(${p * 360})`}><path d="M -40 -50 L 40 -50 L 60 60 L -60 60 Z" fill={YEL} stroke={INK} strokeWidth={5} /><path d="M -24 -50 Q 0 -90 24 -50" fill="none" stroke={INK} strokeWidth={5} /></g></Svg>
      <Pill t={lt - 0.5} text="MẶC ĐỊNH → SANG VỢ" x={540} y={400} bg={RED} /></>);}
    case 'kids0': case 'kidsBoy': case 'kidsGirls': case 'kidsQ': return (<><BG />{lan(120)}{hung(480)}
      <Bubble t={shot === 'kids0' ? lt : 1} x={300} y={320} w={480} h={300}>
        {shot !== 'kidsGirls' && <Img src={A('bin_neutral_0')} style={{...PX, left: shot === 'kids0' ? 170 : 80, top: 20, width: 140, height: 350}} />}
        {shot === 'kidsBoy' && <Img src={A('bin_neutral_0')} style={{...PX, left: 250, top: 20, width: 140, height: 350}} />}
        {shot === 'kidsGirls' && <><Img src={A('na_neutral_0')} style={{...PX, left: 90, top: 10, width: 140, height: 350}} /><Img src={A('na_neutral_0')} style={{...PX, left: 250, top: 10, width: 140, height: 350}} /></>}
        {shot === 'kidsQ' && <><Img src={A('na_neutral_0')} style={{...PX, left: 230, top: 10, width: 140, height: 350}} /><div style={{position: 'absolute', left: 360, top: 70, fontFamily: T.sans, fontWeight: 900, fontSize: 90, color: YEL, WebkitTextStroke: `4px ${INK}`}}>?</div></>}
      </Bubble>
      {shot === 'kidsBoy' && <Pill t={lt} text="CỐ CÓ CON TRAI" x={540} y={1340} bg={YEL} fg={INK} />}
      {shot === 'kidsGirls' && <Pill t={lt} text="NẾU HAI CON GÁI?" x={540} y={1340} bg="#fff" fg={INK} />}
      {shot === 'kidsQ' && <Pill t={lt} text="TÍNH TIẾP" x={540} y={260} bg={RED} />}</>);
    case 'photo': return (<><BG />{bo(40)}<Box t={lt} x={560} y={520} w={420} h={360} bg="#f6efe2" rot={6}><Img src={A('na_neutral_0')} style={{...PX, left: 30, top: -40, width: 180, height: 450}} /><Img src={A('na_neutral_0')} style={{...PX, left: 200, top: -40, width: 180, height: 450}} /></Box>
      <Pill t={lt - 0.2} text="BỐ CÓ HAI CON GÁI" x={770} y={440} bg="#fff" fg={INK} size={34} /></>);
    case 'cards': return (<><BG />
      <Box t={lt} x={80} y={460} w={420} h={620} bg="#e4f2e6"><Img src={A('hung_neutral_0')} style={{...PX, left: 50, top: 0, width: 320, height: 800}} /></Box>
      <Box t={lt - 0.3} x={580} y={460} w={420} h={620} bg="#f8e4e4"><Img src={A('hung_nervous_0')} style={{...PX, left: 50, top: 0, width: 320, height: 800}} /></Box>
      <Pill t={lt} text="NGƯỜI YÊU ✓" x={290} y={400} /><Pill t={lt - 0.3} text="CHỒNG ?" x={790} y={400} bg={RED} /></>);
    case 'kite': return (<><Svg><rect width={1080} height={1920} fill="#f6d8b0" /><circle cx={820} cy={420} r={90} fill="#fbe7a8" /><path d="M 0 1100 L 300 600 L 600 1100 Z" fill="#c8a07a" /><path d="M 400 1100 L 760 520 L 1080 1000 L 1080 1100 Z" fill="#b48a66" />
      <rect y={1100} width={1080} height={820} fill="#cba06e" /><g transform={`translate(${620 + 20 * Math.sin(t)} ${380 + 14 * Math.cos(t * 1.3)})`}><path d="M 0 -60 L 50 0 L 0 70 L -50 0 Z" fill={RED} stroke={INK} strokeWidth={5} /><path d="M 0 70 Q -60 260 -170 520" fill="none" stroke={INK} strokeWidth={3} /></g></Svg>
      <Ch who="bo" e="neutral" x={80} y={760} k={2.4} t={t} seed={3} /><Img src={A('na_neutral_0')} style={{...PX, left: 360, top: 900, width: 320, height: 800}} /><Mini who="lk1" x={620} y={760} k={2.4} />
      <Pill t={lt} text="TỪ NHỎ ĐƯỢC TỰ DO" x={540} y={1340} bg="#fff" fg={INK} /></>);
    case 'juggle': return (<><BG />{lan(220, 520, 4, 'nervous')}<Svg>{[['💼', 0], ['🍲', 1], ['👶', 2]].map(([ic, i]) => {const a = t * 2.2 + (i as number) * 2.09; return <text key={i as number} x={540 + Math.cos(a) * 300} y={560 + Math.sin(a) * 130} fontSize={110} textAnchor="middle">{ic as string}</text>;})}</Svg>
      <Pill t={lt} text="VỪA ĐI LÀM · VỪA CHĂM CON" x={540} y={1340} bg="#fff" fg={INK} size={36} /></>);
    case 'enough': return (<><BG />{hung(300, 520, 3, 'smug')}<Svg><g transform="translate(540 1180)"><rect x={-130} y={-80} width={260} height={150} rx={10} fill="#3a4a6a" stroke={INK} strokeWidth={6} /><rect x={-110} y={-62} width={220} height={114} fill="#9fd0f0" /><rect x={-170} y={70} width={340} height={22} rx={8} fill="#cfd4de" stroke={INK} strokeWidth={5} /></g></Svg>
      <Pill t={lt} text="KIẾM TIỀN LÀ ĐỦ?" x={540} y={420} bg={RED} /></>);
    case 'couple': case 'quen': return (<><BG />{lan(120)}{hung(480)}
      {shot === 'quen' && <div style={{position: 'absolute', left: 560, top: 400, transform: `scale(${pop(lt)})`, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, padding: '14px 26px', fontFamily: T.sans, fontWeight: 900, fontSize: 44, color: INK}}>Từ từ sẽ quen.</div>}</>);
    case 'squeeze': {const p = interpolate(lt, [0, 1.2], [0, 1], clamp); return (<><BG /><Svg><g transform={`translate(540 980) scale(${1 - 0.12 * p} 1)`}><path d="M -260 -200 L 0 -440 L 260 -200 L 260 420 L -260 420 Z" fill="#a8764e" stroke={INK} strokeWidth={8} /><path d="M -200 -180 L 0 -360 L 200 -180 L 200 420 L -200 420 Z" fill="#f6d2b4" /></g>
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * (420 - 60 * p)} 980) scale(${-sd} 1)`}><path d="M -60 -18 L 20 -18 L 20 -44 L 70 0 L 20 44 L 20 18 L -60 18 Z" fill={RED} stroke={INK} strokeWidth={5} /></g>)}</Svg>
      {lan(380, 640, 2.6, 'nervous')}<Pill t={lt} text="SAO CHỈ MÌNH PHẢI QUEN?" x={540} y={400} bg="#fff" fg={INK} /></>);}
    case 'bricks': return (<><BG />{lan(80)}{hung(560)}<Svg>{Array.from({length: 12}).map((_, i) => {const r = Math.floor(i / 4), c = i % 4; const show = lt > 0.15 * i; return show && <rect key={i} x={300 + c * 120 + (r % 2) * 60} y={1340 - r * 64} width={116} height={60} rx={6} fill="#c8643a" stroke={INK} strokeWidth={4} />;})}</Svg>
      <Pill t={lt} text="NẾP SỐNG MỚI" x={540} y={1110} /></>);
    case 'crack': {const p = interpolate(lt, [0.2, 1.4], [0, 1], clamp); return (<><BG dark={0.55} />{lan(60 - 60 * p, 520, 3, 'nervous')}{hung(560 + 60 * p, 520, 3, 'nervous')}
      <Svg><path d={`M 540 ${1920} L 520 ${1920 - 300 * p} L 560 ${1920 - 600 * p} L 530 ${1920 - 900 * p} L 560 ${1920 - 1300 * p} L 540 ${1920 - 1520 * p}`} fill="none" stroke="#1a1218" strokeWidth={22} strokeLinejoin="round" /></Svg>
      <Pill t={lt} text="KHÁC BIỆT" x={540} y={400} bg={YEL} fg={INK} /></>);}
    default: return <Poll t={t} />;
  }
};
const Poll: React.FC<{t: number}> = ({t}) => (<><BG />
  <Ch who="bo" e="neutral" x={60} y={520} k={3} t={t} seed={3} /><Ch who="lan" e="nervous" x={560} y={520} k={3} t={t} seed={2} />
  <Pill t={t} text="BỐ TIÊU CỰC?" x={300} y={400} bg="#fff" fg={INK} /><Pill t={t - 0.3} text="BỐ TỪNG TRẢI?" x={780} y={400} bg={RED} />
  <Svg><g transform={`translate(${540 + 40 * Math.sin(t * 2)} 720) scale(${pop(t - 0.5)})`}><circle r={60} fill="#fff8" stroke={INK} strokeWidth={10} /><line x1={42} y1={42} x2={100} y2={100} stroke={INK} strokeWidth={16} strokeLinecap="round" /><text y={24} fontSize={70} textAnchor="middle" fill={YEL} fontWeight={900}>?</text></g></Svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 46, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.5)'}}>Bình luận cho mình biết nhé!</div></>);
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};

export const FatherSays2: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'couple']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#2a1e1a'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} lt={local - seq[si][0] * d} d={d} />}
      {inEnd && <Poll t={et + 2} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{background: '#fff8ee', color: INK, border: `4px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 800, fontSize: 28, padding: '4px 22px'}}>Câu chuyện hư cấu</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(30,16,14,0) 0%, rgba(30,16,14,.5) 40%, rgba(30,16,14,.78) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#f0e4dc'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
