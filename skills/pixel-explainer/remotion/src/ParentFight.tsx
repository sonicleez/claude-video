/**
 * ParentFight — "Con còn nhỏ thì có lỗi không?": Bin pushes Na at a birthday party, then Lan and Hùng argue.
 * Uses the AnimeAssets chibi cast (bin, na, lan, hung) and the party set.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ['narr','narr','narr','narr','narr','narr','hung','lan','hung','lan','hung','narr','lan','hung','lan','hung','lan','narr','hung','lan','hung','lan','hung','narr','bin','narr'];
const CAPS: string[][] = [["Tiệc sinh nhật bé Na đang vui vẻ,", "thì cả phòng bỗng nghe một tiếng hét."], ["Bé Na hét lên,", "đòi lại chiếc ô tô của mình.", "Bin thì ôm khư khư, nhất quyết không trả,", "còn khăng khăng là mình lấy trước."], ["Hai đứa giằng qua giằng lại, mặt đỏ bừng,", "đứa nào cũng không chịu buông."], ["Rồi Bin dùng hết sức, đẩy mạnh một cái."], ["Bé Na òa khóc,", "vừa khóc vừa gọi mẹ trong nước mắt."], ["Bé Na ngã sõng soài xuống sàn,", "ly nước cam đổ tung tóe.", "Cả bữa tiệc im bặt. Bin đứng đó,", "tay vẫn ôm chặt chiếc xe."], ["Bin! Trả xe cho bạn!", "Xin lỗi bạn Na ngay, nghe chưa!"], ["Anh thôi đi! Con mới bốn tuổi,", "nó biết gì đâu mà lỗi với phải!"], ["Bốn tuổi thì không biết đẩy bạn là sai à?", "Em định bênh con đến bao giờ?"], ["Bênh gì mà bênh!", "Trẻ con giành đồ chơi là chuyện bình thường,", "lớn lên tự khắc nó hiểu!"], ["Không ai tự khắc hiểu cả!", "Không dạy bây giờ, thì bao giờ mới dạy?"], ["Lan kéo Bin ra sau lưng mình."], ["Dạy thì về nhà mà dạy!", "Anh quát con trước mặt cả chục người,", "con xấu hổ thì anh có thương không?"], ["Con làm sai trước mặt mọi người,", "thì phải xin lỗi trước mặt mọi người!", "Bạn Na cũng đang khóc trước mặt mọi người đấy!"], ["Anh lúc nào cũng gia trưởng,", "y như ba anh!"], ["Ba anh bắt anh xin lỗi từ bé!", "Nhờ vậy anh mới biết,", "làm sai thì phải nhận!"], ["Ừ. Và đến giờ anh vẫn sợ ba anh.", "Anh muốn Bin cũng sợ anh như thế à?"], ["Câu nói làm Hùng khựng lại."], ["Anh không muốn con sợ anh...", "Anh chỉ sợ mai này con giành đồ của người khác,", "mà không thấy mình sai."], ["Còn em sợ con lớn lên chỉ biết nói con xin lỗi vì sợ bị mắng,", "chứ không hiểu vì sao mình sai!"], ["Vậy em định để yên à?"], ["Em sẽ ôm con,", "hỏi con vì sao lại đẩy bạn!"], ["Hỏi xong thì sao? Bạn Na vẫn đau,", "chiếc xe vẫn nằm trong tay con!"], ["Lúc đó, Bin ngước lên nhìn ba,", "rồi nhìn mẹ, và hỏi rất nhỏ."], ["Vậy... con có lỗi không ạ?"], ["Cả Lan và Hùng đều im lặng.", "Nếu là bạn,", "bạn sẽ trả lời bé thế nào?", "Bình luận cho mình biết,", "bạn đứng về phía Lan, hay phía Hùng nhé."]];
// shot per line: [startFraction, shot, sticker?]
const SEQ: [number, string, string?][][] = [
  [[0, 'tug0']], [[0, 'tug']], [[0, 'tug', 'GIẰNG CO!']], [[0, 'tug'], [0.42, 'push']], [[0, 'cry']], [[0, 'frozen', 'CẢ PHÒNG IM BẶT']],
  [[0, 'HUNG', 'TRẢ XE NGAY!']], [[0, 'LAN', 'CON MỚI 4 TUỔI!']], [[0, 'two']], [[0, 'two']], [[0, 'HUNG', 'BAO GIỜ MỚI DẠY?']], [[0, 'shield']],
  [[0, 'LAN', 'CON XẤU HỔ THÌ SAO?']], [[0, 'HUNG', 'BẠN NA CŨNG ĐANG KHÓC!']], [[0, 'shield', 'GIA TRƯỞNG!']], [[0, 'shield']], [[0, 'LAN', 'ANH VẪN SỢ BA ANH']],
  [[0, 'shield']], [[0, 'shield']], [[0, 'LAN']], [[0, 'shield']], [[0, 'shield']], [[0, 'HUNG', 'HỎI XONG THÌ SAO?']], [[0, 'binq']], [[0, 'binq']], [[0, 'poll']],
];
// expressions per line for the adults [lan, hung]
const FACE: [string, string][] = [
  ['neutral','neutral'],['neutral','neutral'],['neutral','neutral'],['neutral','neutral'],['shocked','shocked'],['shocked','shocked'],
  ['shocked','angry'],['angry','angry'],['angry','angry'],['angry','angry'],['angry','angry'],['angry','shocked'],['angry','angry'],
  ['angry','angry'],['angry','angry'],['angry','angry'],['nervous','shocked'],['nervous','shocked'],['nervous','nervous'],['cry','nervous'],
  ['nervous','angry'],['angry','angry'],['nervous','angry'],['nervous','nervous'],['nervous','nervous'],['nervous','nervous'],
];
const NAME: Record<string, [string, string]> = {narr: ['NGƯỜI KỂ', '#e8e4f0'], hung: ['HÙNG', '#c8dcff'], lan: ['LAN', '#ffc8d6'], bin: ['BÉ BIN', '#f3d58a'], na: ['BÉ NA', '#d8c8f4']};
const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute'};
const BG: React.FC<{n: string; dark?: number}> = ({n, dark}) => <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const sprite = (who: string, e: string, open: boolean, t: number, seed: number) => {
  let ex = e; const ok: Record<string, string[]> = {bin: ['neutral', 'angry', 'shocked', 'nervous', 'cry'], na: ['angry', 'cry', 'shocked', 'neutral'],
    lan: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed', 'cry'], hung: ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed']};
  if (!ok[who].includes(ex)) ex = ok[who][0];
  const twoMouths: Record<string, string[]> = {na: ['angry', 'cry']};

  const blink = (who === 'lan' || who === 'hung') && ex !== 'shocked' && ex !== 'cry' && ((t * 1.1 + seed) % 3.7) < 0.1 && !open;
  if (blink) ex = 'closed';
  const canOpen = ex !== 'closed' && (who !== 'na' || twoMouths.na.includes(ex));
  return `${who}_${ex}_${open && canOpen ? 1 : 0}`;
};
const Ch: React.FC<{who: string; e: string; open?: boolean; x: number; y: number; k: number; t: number; dim?: boolean; seed?: number; rot?: number; ox?: number}> = ({who, e, open = false, x, y, k, t, dim, seed = 0, rot = 0, ox = 0.5}) => {
  const bob = Math.round(Math.sin(t * 2.4 + seed) * 1.2) * k; const shake = (e === 'angry' || e === 'cry') && open ? Math.round(Math.sin(t * 40)) * k : 0;
  return <Img src={A(sprite(who, e, open, t, seed))} style={{...PX, left: x + shake, top: y + bob, width: 160 * k, height: 400 * k, transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: `${ox * 100}% 89%`, filter: dim ? 'brightness(0.86)' : undefined}} />;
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


const Heat: React.FC<{on: boolean; t: number; children: React.ReactNode}> = ({on, t, children}) => {const sh = on ? Math.round(Math.sin(t * 55) * 5) : 0;
  return (<div style={{position: 'absolute', inset: 0, transform: `translate(${sh}px, ${-sh}px)`}}>{children}
    {on && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 50%, rgba(120,10,20,.4) 100%)'}} />}</div>);};
const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; st: number; d: number}> = ({k, shot, sticker, t, st, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const lt = t - st; const [lf, hf] = FACE[k] || ['neutral', 'neutral'];
  const Stk = () => sticker ? <Sticker t={lt} text={sticker} y={430} rot={-4} /> : null;
  switch (shot) {
    case 'tug0': case 'tug': {const hard = shot === 'tug' ? 1 : 0.25; const w = Math.sin(t * (shot === 'tug' ? 9 : 4)) * 22 * hard;
      return (<><BG n="party" />
        <Ch who="bin" e={shot === 'tug0' ? 'neutral' : 'angry'} open={spk === 'bin' && talk} x={230 + w} y={740} k={2} t={t} rot={6 * hard + w * 0.1} seed={1} />
        <Ch who="na" e={shot === 'tug0' ? 'neutral' : 'angry'} open={spk === 'na' && talk} x={530 + w} y={740} k={2} t={t} rot={-6 * hard + w * 0.1} seed={2} />
        {svg(<ToyCar x={540 + w} y={1296} s={1.1} r={w * 0.3} />)}{svg(<Juice x={860} y={1430} p={0} />)}<Stk /></>);}
    case 'push': {const p = interpolate(lt, [0, 0.35], [0, 1], clamp), q = interpolate(lt, [0.1, 0.9], [0, 1], clamp);
      const shake = lt < 0.6 ? Math.round(Math.sin(lt * 70) * 14 * (1 - lt / 0.6)) : 0;
      return (<div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${-shake}px)`}}><BG n="party" />
        <Ch who="bin" e="angry" x={230 + 90 * p} y={740} k={2} t={t} rot={14 * (1 - q)} />
        <Ch who="na" e={p < 1 ? 'shocked' : 'cry'} open={false} x={530 + 160 * p} y={740 + 60 * p} k={2} t={t} rot={-80 * p} ox={0.3} />
        {svg(<><ToyCar x={540 + 60 * p} y={1296 - 40 * p} s={1.1} r={-10 * p} /><Juice x={860} y={1430} p={q} /></>)}
        <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: interpolate(lt, [0.15, 0.25, 0.5], [0, 0.6, 0], clamp)}} />
        <Sign t={lt - 0.15} text="RẦM!" color={RED} y={360} /></div>);}
    case 'cry': {const drops = [0, 1, 2, 3, 4, 5].map((i) => {const ph = ((t * 1.4 + i / 6) % 1); return {x: 540 + (i % 2 ? 64 : -64) + (i % 3) * 6, y: 900 + ph * 380, o: 1 - ph};});
      return (<><BG n="party" dark={0.62} /><Ch who="na" e="cry" open={spk === 'na' && talk || t < d - 0.2} x={220} y={150} k={4} t={t} />
        {svg(drops.map((p, i) => <path key={i} d={`M ${p.x} ${p.y} q 10 18 0 26 q -10 -8 0 -26 Z`} fill="#9fd8f4" stroke="#4a8ab0" strokeWidth={2} opacity={p.o} />))}
        <Sign t={lt} text="NA ÒA KHÓC" color={YEL} y={300} /></>);}
    case 'frozen': return (<><BG n="party" />
      <Ch who="na" e="cry" x={690} y={800} k={2} t={t} rot={-80} ox={0.3} />
      <Ch who="bin" e="shocked" x={300} y={740} k={2} t={t} />{svg(<><ToyCar x={460} y={1300} s={1.1} r={-8} /><Juice x={860} y={1430} p={1} /></>)}<Stk /></>);
    case 'two': return (<Heat on={(spk === 'hung' ? hf : lf) === 'angry' && talk} t={t}><BG n="party" />
      <Ch who="lan" e={lf} open={spk === 'lan' && talk} x={-20} y={600} k={3} t={t} dim={spk !== 'lan' && spk !== 'narr'} seed={2} />
      <Ch who="hung" e={hf} open={spk === 'hung' && talk} x={580} y={600} k={3} t={t} dim={spk !== 'hung' && spk !== 'narr'} seed={1} />
      <Ch who="bin" e="nervous" x={380} y={1010} k={2} t={t} seed={3} />{svg(<ToyCar x={540} y={1572} s={0.9} />)}<Stk /></Heat>);
    case 'shield': return (<Heat on={(spk === 'hung' ? hf : lf) === 'angry' && talk} t={t}><BG n="party" />
      <Ch who="bin" e="nervous" x={250} y={1010} k={2} t={t} seed={3} />
      <Ch who="lan" e={lf} open={spk === 'lan' && talk} x={60} y={600} k={3} t={t} dim={spk !== 'lan' && spk !== 'narr'} seed={2} />
      <Ch who="hung" e={hf} open={spk === 'hung' && talk} x={600} y={600} k={3} t={t} dim={spk !== 'hung' && spk !== 'narr'} seed={1} /><Stk /></Heat>);
    case 'HUNG': case 'LAN': {const who = shot === 'HUNG' ? 'hung' : 'lan', e = shot === 'HUNG' ? hf : lf; const hot = e === 'angry' && talk;
      const sh = hot ? Math.round(Math.sin(t * 55) * 6) : 0, zoom = 1 + interpolate(lt, [0, 0.3], [0.06, 0], clamp);
      return (<div style={{position: 'absolute', inset: 0, transform: `translate(${sh}px, ${-sh}px) scale(${zoom})`}}><BG n={shot === 'HUNG' ? 'rays_red' : (e === 'angry' ? 'rays_red' : 'rays_purple')} />
        <Ch who={who} e={e} open={talk} x={220} y={330} k={4} t={t} />
        {e === 'angry' && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 45%, rgba(120,10,20,.45) 100%)'}} />}
        {sticker && <Sign t={lt} text={sticker} color={YEL} y={300} />}</div>);}
    case 'binq': return (<><BG n="party" dark={0.5} /><div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,.55) 75%)'}} />
      <Ch who="bin" e="nervous" open={spk === 'bin' && talk} x={220} y={150} k={4} t={t} />{svg(<ToyCar x={540} y={1240} s={1.6} />)}
      {spk === 'bin' && <Sign t={lt} text="Con có lỗi không ạ?" color="#f3d58a" y={330} />}</>);
    default: return <Poll t={t} />;
  }
};
const Poll: React.FC<{t: number}> = ({t}) => (<><BG n="party" dark={0.42} />
  <Sign t={t} text="BẠN ĐỨNG VỀ PHÍA AI?" color={YEL} y={330} />
  {[['A · LAN', 'Con còn nhỏ, chưa biết gì thì chưa có lỗi', '#ffc8d6', 'lan', 70], ['B · HÙNG', 'Phải dạy con nhận lỗi từ khi còn nhỏ', '#c8dcff', 'hung', 590]].map(([h, s, c, who, x], i) => (
    <div key={i} style={{position: 'absolute', left: x as number, top: 560, width: 420, transform: `scale(${interpolate(t, [0.3 + i * 0.25, 0.55 + i * 0.25], [0.3, 1], clamp)})`}}>
      <div style={{position: 'relative', height: 520, borderRadius: 30, background: c as string, border: `7px solid ${INK}`, overflow: 'hidden'}}>
        <Img src={A(`${who}_neutral_0`)} style={{...PX, left: 50, top: -40, width: 320, height: 800}} /></div>
      <div style={{marginTop: 18, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '14px 20px', fontFamily: T.sans, color: INK, textAlign: 'center'}}>
        <div style={{fontWeight: 900, fontSize: 46}}>{h}</div><div style={{fontWeight: 700, fontSize: 32, marginTop: 6}}>{s}</div></div></div>))}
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
export const ParentFight: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'two']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#1f2a44'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} st={seq[si][0] * d} d={d} />}
      {inEnd && <Poll t={et + 2} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{background: '#2a2235', color: YEL, borderRadius: 16, fontFamily: T.sans, fontWeight: 900, fontSize: 44, padding: '8px 30px', boxShadow: '0 6px 0 rgba(0,0,0,.3)'}}>CON CÒN NHỎ THÌ CÓ LỖI KHÔNG?</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(20,16,30,0) 0%, rgba(20,16,30,.55) 40%, rgba(20,16,30,.8) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#e8e4f0'}}>Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
