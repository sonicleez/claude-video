/**
 * FatherSays — "Bố bảo: yêu thì được, lấy thì không": Lan narrates, Hùng is the boyfriend, plus Lan's father (bo).
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ["narr", "bo", "narr", "narr", "narr", "bo", "narr", "hung", "bo", "narr", "narr", "bo", "narr", "hung", "narr", "hung", "bo", "narr", "hung", "narr", "narr", "narr"];
const CAPS: string[][] = [["Bố mình chỉ gặp người yêu mình đúng một lần,", "rồi nói một câu làm mình mất ngủ cả đêm."], ["Con yêu thì bố không cấm.", "Nhưng lấy thì bố không khuyên."], ["Mình hai mươi bảy, anh Hùng ba mươi,", "yêu nhau gần hai năm. Anh không rượu chè,", "không cờ bạc, nói năng lịch sự."], ["Hôm ra mắt, anh mang quà, phụ dọn cơm,", "mẹ mình cười suốt. Mình nghĩ,", "vậy là qua vòng này rồi."], ["Vậy mà tối hôm sau,", "bố gọi mình ngồi xuống."], ["Cậu ấy không xấu.", "Vấn đề là cách cậu ấy nói về cuộc sống sau khi cưới."], ["Hôm đó bố hỏi,", "cưới xong hai đứa ở đâu.", "Anh trả lời rất tự nhiên."], ["Nhà cháu có sẵn bốn tầng,", "ở cùng bố mẹ ạ.", "Có con thì mẹ cháu chăm,", "vợ cháu đi làm về phụ mẹ cơm nước là được."], ["Vợ đi làm về thì phụ cơm nước.", "Vậy còn cậu ấy,", "đứng ở đâu trong câu chuyện đó?"], ["Mình khựng lại. Anh là con trai duy nhất.", "Cơm mẹ để phần, quần áo mẹ giặt,", "phòng mẹ dọn."], ["Có lần mình đùa,", "cưới xong bắt anh học nấu cơm.", "Mẹ anh cười, bảo đàn ông lo việc lớn,", "mấy việc này phụ nữ làm nhanh hơn."], ["Ba mươi tuổi vẫn mặc định mẹ lo cho mình,", "thì sau này rất dễ chuyển sự mặc định đó sang vợ."], ["Rồi đến chuyện con cái."], ["Chắc hai đứa.", "Cố có một thằng con trai cho ông bà vui."], ["Mình hỏi,", "nếu cả hai đều là con gái thì sao?"], ["Thì tính tiếp.", "Nhà anh có mỗi mình anh mà."], ["Bây giờ nói vui.", "Nhưng đến lúc con sinh hai đứa con gái rồi,", "chưa chắc còn vui đâu."], ["Mình đem chuyện này hỏi anh. Anh bảo."], ["Em nghĩ xa quá.", "Nhà anh trước giờ vẫn sống vậy mà vui.", "Em về rồi từ từ sẽ quen."], ["Chính câu đó làm mình cấn nhất.", "Tại sao người phải quen lại chỉ là mình,", "mà không phải cả hai cùng xây một nếp sống mới?"], ["Mình vẫn yêu anh.", "Nhưng điều đáng sợ trong hôn nhân,", "là những khác biệt mình tưởng sẽ thay đổi,", "rồi mãi không thay đổi."], ["Theo bạn, bố mình đang quá khắt khe,", "hay người từng trải nhìn ra điều mà lúc đang yêu mình dễ bỏ qua?"]];
const SEQ: [string, string?][] = [["LANQ", "MẤT NGỦ CẢ ĐÊM"], ["BO", "YÊU ĐƯỢC · LẤY KHÔNG"], ["couple", "27 · 30 · YÊU 2 NĂM"], ["dinner", "RA MẮT SUÔN SẺ"], ["talk"], ["BO"], ["dinner"], ["HUNG", "NHÀ CÓ SẴN 4 TẦNG"], ["BO", "CÒN CẬU ẤY Ở ĐÂU?"], ["list"], ["list2", "ĐÀN ÔNG LO VIỆC LỚN?"], ["BO", "MẶC ĐỊNH → VỢ"], ["couple"], ["HUNG", "CỐ CÓ CON TRAI"], ["LANQ", "NẾU 2 CON GÁI?"], ["HUNG", "THÌ TÍNH TIẾP"], ["BO", "CHƯA CHẮC CÒN VUI"], ["couple"], ["HUNG", "TỪ TỪ SẼ QUEN"], ["LANQ", "SAO CHỈ MÌNH PHẢI QUEN?"], ["couple"], ["poll"]];
const FACE: [string, string, string][] = [["nervous", "neutral", "neutral"], ["shocked", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["neutral", "neutral", "neutral"], ["shocked", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "nervous"], ["neutral", "neutral", "neutral"], ["neutral", "smug", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "nervous"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "neutral", "neutral"], ["nervous", "nervous", "neutral"], ["neutral", "neutral", "neutral"]];
const NAME: Record<string, [string, string]> = {narr: ['LAN KỂ', '#ffc8d6'], hung: ['HÙNG', '#c8dcff'], bo: ['BỐ LAN', '#f3d58a']};
const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute'};
const BG: React.FC<{n: string; dark?: number}> = ({n, dark}) => <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const sprite = (who: string, e: string, open: boolean, t: number, seed: number) => {
  let ex = e; const ok: Record<string, string[]> = {bin: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], na: ['angry', 'cry', 'shocked', 'neutral'],
    lan: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], hung: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed'], bo: ['neutral', 'angry', 'nervous', 'closed']};
  if (!ok[who].includes(ex)) ex = ok[who][0];
  const twoMouths: Record<string, string[]> = {na: ['angry', 'cry']};

  const blink = (who === 'lan' || who === 'hung' || who === 'bo') && ex !== 'shocked' && ex !== 'cry' && ((t * 1.1 + seed) % 3.7) < 0.1 && !open;
  if (blink) ex = 'closed';
  const canOpen = ex !== 'closed' && (who !== 'na' || twoMouths.na.includes(ex));
  return `${who === 'lan' ? 'lanp' : who}_${ex}_${open && canOpen ? 1 : 0}`;
};
const Ch: React.FC<{who: string; e: string; open?: boolean; x: number; y: number; k: number; t: number; dim?: boolean; seed?: number; rot?: number; ox?: number}> = ({who, e, open = false, x, y, k, t, dim, seed = 0, rot = 0, ox = 0.5}) => {
  const bob = Math.round(Math.sin(t * 2.4 + seed) * 1.2) * k; const shake = 0;
  return <Img src={A(sprite(who, e, open, t, seed))} style={{...PX, left: x + shake, top: y + bob, width: 160 * k, height: 400 * k, transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: `${ox * 100}% 89%`, filter: undefined}} />;
};
const svg = (c: React.ReactNode) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{c}</svg>;
const ToyCar: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M -70 20 L -70 0 C -70 -10 -60 -14 -48 -14 L -30 -36 L 30 -36 L 48 -14 L 64 -12 C 72 -10 76 -2 76 6 L 76 20 Z" fill="#d04a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M -24 -30 L -4 -30 L -4 -14 L -38 -14 Z" fill="#bfe0f0" stroke={INK} strokeWidth={3} /><path d="M 4 -30 L 26 -30 L 40 -14 L 4 -14 Z" fill="#bfe0f0" stroke={INK} strokeWidth={3} />
  <circle cx={-40} cy={22} r={14} fill="#2a2230" stroke={INK} strokeWidth={3} /><circle cx={-40} cy={22} r={6} fill="#c2c8d2" /><circle cx={46} cy={22} r={14} fill="#2a2230" stroke={INK} strokeWidth={3} /><circle cx={46} cy={22} r={6} fill="#c2c8d2" /></g>);
const Juice: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (<g>
  <ellipse cx={x + 40 * p} cy={y + 30} rx={30 + 120 * p} ry={10 + 26 * p} fill="#e8963a" opacity={0.85} />
  {p > 0.3 && [0, 1, 2, 3].map((i) => <circle key={i} cx={x + 60 + i * 40 * p} cy={y + 10 - 30 * Math.sin(p * 3 + i)} r={8} fill="#e8963a" opacity={1 - p * 0.6} />)}
  <g transform={`translate(${x} ${y}) rotate(${-90 * Math.min(1, p * 2)})`}><path d="M -22 -50 L 22 -50 L 16 20 L -16 20 Z" fill="#eef4f8" stroke={INK} strokeWidth={4} /><path d="M -18 -20 L 18 -20 L 16 18 L -16 18 Z" fill="#e8963a" /></g></g>);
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



const Gift: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}><rect x={-50} y={-40} width={100} height={80} rx={8} fill="#c8464f" stroke={INK} strokeWidth={5} /><rect x={-10} y={-40} width={20} height={80} fill="#e2bb4e" /><path d="M 0 -40 C -40 -80 -50 -50 0 -40 C 50 -50 40 -80 0 -40" fill="#e2bb4e" stroke={INK} strokeWidth={4} /></g>);
const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 10 C -30 -20 -10 -40 0 -20 C 10 -40 30 -20 0 10 Z" fill="#f06a96" stroke={INK} strokeWidth={3} />;
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; d: number}> = ({k, shot, sticker, t, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const [lf, hf, bf] = FACE[k] || ['neutral', 'neutral', 'neutral'];
  const Stk = () => sticker ? <Sticker t={t} text={sticker} y={430} rot={-4} /> : null;
  const zoom = 1 + interpolate(t, [0, 0.3], [0.06, 0], clamp);
  switch (shot) {
    case 'couple': return (<><BG n="home" />
      <Ch who="lan" e={lf} open={false} x={120} y={600} k={3} t={t} seed={2} /><Ch who="hung" e={hf} open={spk === 'hung' && talk} x={480} y={600} k={3} t={t} seed={1} />
      {svg(<>{[0, 1, 2].map((i) => {const p = ((t * 0.5 + i / 3) % 1); return <Heart key={i} x={500 + (i - 1) * 80} y={700 - p * 220} s={1.2 + i * 0.2} />;})}</>)}<Stk /></>);
    case 'dinner': return (<><BG n="dinner" />
      <Ch who="lan" e={lf} x={-30} y={640} k={2.8} t={t} seed={2} /><Ch who="bo" e={bf} open={spk === 'bo' && talk} x={316} y={600} k={2.8} t={t} seed={3} />
      <Ch who="hung" e={hf} open={spk === 'hung' && talk} x={640} y={640} k={2.8} t={t} seed={1} />{svg(<Gift x={850} y={1330} />)}<Stk /></>);
    case 'talk': return (<><BG n="home" />
      <Ch who="lan" e={lf} x={-20} y={600} k={3} t={t} seed={2} /><Ch who="bo" e={bf} open={spk === 'bo' && talk} x={580} y={600} k={3} t={t} seed={3} /><Stk /></>);
    case 'BO': case 'HUNG': case 'LANQ': {const who = shot === 'BO' ? 'bo' : shot === 'HUNG' ? 'hung' : 'lan'; const e = who === 'bo' ? bf : who === 'hung' ? hf : lf;
      return (<div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}><BG n={who === 'bo' ? 'rays_gold' : who === 'hung' ? 'rays_purple' : 'rays_red'} />
        <Ch who={who} e={e} open={spk === who && talk} x={220} y={330} k={4} t={t} />{sticker && <Sign t={t} text={sticker} color={YEL} y={300} />}</div>);}
    case 'list': case 'list2': {const items = shot === 'list' ? ['Cơm mẹ để phần', 'Quần áo mẹ giặt', 'Phòng mẹ dọn'] : ['Nấu cơm? Phụ nữ làm', 'Rửa bát? Phụ nữ làm', 'Đàn ông: "việc lớn"'];
      return (<><BG n="home" dark={0.7} /><Ch who="hung" e={hf} x={540} y={640} k={3} t={t} seed={1} />
        <div style={{position: 'absolute', left: 50, top: 560, width: 540, transform: `scale(${pop(t)}) rotate(-2deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28, boxShadow: '0 14px 0 rgba(0,0,0,.25)', padding: '24px 30px', fontFamily: T.sans, color: INK}}><div>{items.map((s, i) => (<div key={i} style={{fontWeight: 900, fontSize: 44, margin: '10px 0', opacity: interpolate(t, [0.3 + i * 0.6, 0.6 + i * 0.6], [0, 1], clamp)}}>• {s}</div>))}</div></div><Stk /></>);}
    default: return <Poll t={t} />;
  }
};
const Poll: React.FC<{t: number}> = ({t}) => (<><BG n="home" dark={0.42} />
  <Sign t={t} text="BẠN NGHĨ SAO?" color={YEL} y={330} />
  {[['A · BỐ ĐÚNG', 'Người từng trải nhìn ra điều lúc yêu dễ bỏ qua', '#f3d58a', 'bo_neutral_0', 70], ['B · BỐ QUÁ LO', 'Cưới rồi hai người sẽ cùng thay đổi', '#c8dcff', 'hung_neutral_0', 590]].map(([h, s, c, img, x], i) => (
    <div key={i} style={{position: 'absolute', left: x as number, top: 560, width: 420, transform: `scale(${interpolate(t, [0.3 + i * 0.25, 0.55 + i * 0.25], [0.3, 1], clamp)})`}}>
      <div style={{position: 'relative', height: 520, borderRadius: 30, background: c as string, border: `7px solid ${INK}`, overflow: 'hidden'}}>
        <Img src={A(img as string)} style={{...PX, left: 50, top: -40, width: 320, height: 800}} /></div>
      <div style={{marginTop: 18, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '14px 20px', fontFamily: T.sans, color: INK, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 46}}>{h}</div><div style={{fontWeight: 700, fontSize: 30, marginTop: 6}}>{s}</div></div></div>))}
</>);
const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp)); const [nm, nc] = NAME[SPEAKER[k]];
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1530, textAlign: 'center', fontFamily: T.sans}}>
    <span style={{background: nc, color: INK, borderRadius: 12, fontWeight: 900, fontSize: 30, padding: '2px 16px', border: `4px solid ${INK}`}}>{nm}</span>
    <div style={{marginTop: 14, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>{words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div></div>);
};
export const FatherSays: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const [shot, sticker] = SEQ[k] || ['couple'];
  return (
    <AbsoluteFill style={{background: '#1f2a44'}}>
      {!inEnd && <Shot k={k} shot={shot} sticker={sticker} t={local} d={d} />}
      {inEnd && <Poll t={et + 2} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{background: '#2a2235', color: YEL, borderRadius: 16, fontFamily: T.sans, fontWeight: 900, fontSize: 40, padding: '8px 30px', boxShadow: '0 6px 0 rgba(0,0,0,.3)'}}>BỐ BẢO: YÊU THÌ ĐƯỢC, LẤY THÌ KHÔNG</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(20,16,30,0) 0%, rgba(20,16,30,.55) 40%, rgba(20,16,30,.8) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#e8e4f0'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
