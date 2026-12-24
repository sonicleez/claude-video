/** ITERA introduction: "Tự thu âm" vs "ITERA đọc". One big window whose content follows the narration;
 *  narrator = Podcast nữ, the three acted samples (laugh, whisper, cry) = Ân. Real ITERA screenshots inside. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Burst, Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Crop, Mic, Mood} from './IteraNight';
import raw from './itera_intro.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D, 0.14, 1.7);
export const ITERAINTRO_DURATION = sec(total);
const RED = '#E5534B', INK = '#0B0A10', YEL = '#FFD23F', GREEN = '#2BD07B', PANEL = '#15151C', LINE = '#33323F';
const B = {
  slip: at('n1', 'vấp'), car: at('n1', 'ồn'), again: at('n1', 'lại nữa'), sw: S.n2, open: at('n2', 'mở'), paste: at('n2', 'dán'), voice: at('n2', 'chọn'), make: at('n2', 'tạo'), done: at('n2', 'xong'),
  srt: S.n6, drop: at('n6', 'thả'), read: at('n6', 'itera'), web: S.n7, run: at('n7', 'chạy'), free: S.n8, stamp: at('n8', 'bắt đầu'), go: at('n8', 'vào'),
};
const WX = 60, WY = 500, WW = 900, WH = 660;
const during = (t: number, a: number, b: number) => t >= a && t < b;

// ---------- frame of the page ----------
const Backdrop = () => { const t = useT(); const on = ease(t, B.sw, B.sw + 0.4);
  return <AbsoluteFill style={{background: INK}}>
    <div style={{position: 'absolute', left: -300, top: -400, width: 1700, height: 1700, borderRadius: 900, background: `radial-gradient(circle, rgba(229,83,75,${0.2 + 0.32 * on}) 0%, transparent 62%)`, transform: `translate(${Math.sin(t * 0.7) * 120}px, ${Math.cos(t * 0.5) * 90}px)`}} />
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.13}}>{Array.from({length: 46}, (_, i) => { const h = 60 + Math.abs(Math.sin(i * 0.7 + t * 2.2) * Math.cos(i * 0.31 - t)) * 330; return <rect key={i} x={i * 24} y={1720 - h / 2} width={11} height={h} rx={6} fill={RED} />; })}</svg>
  </AbsoluteFill>; };
const Toggle = () => { const t = useT(); const u = ease(t, B.sw + 0.05, B.sw + 0.4, Easing.out(Easing.back(1.6))); const on = t > B.sw + 0.2;
  const cell = (txt: string, active: boolean, strike = false) => <div style={{width: 430, textAlign: 'center', fontSize: 52, fontWeight: 800, letterSpacing: -1.5, color: active ? '#fff' : '#8D8A9C', position: 'relative', textDecoration: strike ? 'line-through' : 'none', textDecorationThickness: 7}}>{txt}</div>;
  return <div style={{position: 'absolute', left: 80, top: 226, width: 860, height: 104, borderRadius: 60, background: '#221F2B', border: `4px solid ${LINE}`, display: 'flex', alignItems: 'center', boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 6 + u * 424, top: 6, width: 416, height: 84, borderRadius: 50, background: on ? RED : '#5C5870', boxShadow: on ? '0 0 50px rgba(229,83,75,.7)' : 'none'}} />{cell('Tự thu âm', !on, on)}{cell('ITERA đọc', on)}</div>; };
const HEADS: [number, string][] = [[-1, 'Thu âm cả tiếng...'], [S.n1, 'Mà vẫn chưa xong!'], [B.sw, 'Dán, chọn, bấm tạo'], [S.n3, 'Cười có cười'], [S.n4, 'Thì thầm có thì thầm'], [S.n5, 'Khóc cũng khóc luôn'], [B.srt, 'Phụ đề thành giọng đọc'], [B.web, 'Không cần cài đặt'], [B.free, 'Bắt đầu miễn phí']];
const Headline = () => { const t = useT(); const [from, txt] = [...HEADS].reverse().find(([s]) => t >= s)!; const p = from < 0 ? 1 : pop(t, from, 12);
  return <div style={{position: 'absolute', left: 0, width: 1020, top: 360, textAlign: 'center', color: '#fff', fontSize: 80, fontWeight: 800, letterSpacing: -3, lineHeight: 1.2, whiteSpace: 'nowrap', transform: `translateY(${(1 - p) * 40}px)`, opacity: Math.min(1, p * 1.4)}}>{txt}</div>; };
/** The window: content slides up when it changes. */
const Win: React.FC<{from: number; to: number; bg?: string; bar?: string; children: React.ReactNode}> = ({from, to, bg = PANEL, bar, children}) => { const t = useT(); if (!during(t, from, to)) return null;
  const p = from < 0 ? 1 : pop(t, from, 14);
  return <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 44, overflow: 'hidden', background: bg, border: `5px solid ${LINE}`, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.6)', transform: `scale(${0.9 + 0.1 * p})`}}>
    {bar !== undefined && <div style={{height: 76, background: '#23222D', display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 24, height: 24, borderRadius: 12, background: c}} />)}<div style={{marginLeft: 18, color: '#C9C6D8', fontSize: 34, fontWeight: 600}}>{bar}</div></div>}
    {children}</div>; };
const Wave: React.FC<{x: number; y: number; w: number; h: number; n: number; c: string; amp?: number; prog?: number; seed?: number}> = ({x, y, w, h, n, c, amp = 1, prog = 1, seed = 0}) => <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
  {Array.from({length: n}, (_, i) => { const v = Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.53 + seed * 2)); const hh = i / n < prog ? 10 + v * (h - 10) * amp : 8; return <rect key={i} x={(i * w) / n} y={(h - hh) / 2} width={(w / n) * 0.55} height={hh} rx={5} fill={c} />; })}</svg>;

// ---------- scenes inside the window ----------
const Recorder = () => { const t = useT(); const clock = 57 * 60 + 12 + Math.floor(t * 21); const mm = Math.floor(clock / 60), ss = clock % 60;
  const takes = [{s: -1, f: B.slip, why: 'Nói vấp'}, {s: at('n1', 'thu'), f: B.car, why: 'Xe ồn'}, {s: B.car + 1, f: B.again, why: 'Hỏng nữa'}];
  const hit = Math.max(...takes.map((k) => t >= k.f ? 1 - ease(t, k.f, k.f + 0.35) : 0));
  return <Win from={-1} to={B.sw + 0.12} bar="Ghi âm: video_ngắn.wav"><div style={{transform: `translateX(${Math.sin(t * 80) * 10 * hit}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 40px 0', color: '#fff'}}><div style={{fontSize: 56, fontWeight: 800, color: RED}}><span style={{opacity: (t * 1.5) % 1 < 0.55 ? 1 : 0.2}}>●</span> REC</div><div style={{fontSize: 92, fontWeight: 800, letterSpacing: -3, fontVariantNumeric: 'tabular-nums'}}>{mm >= 60 ? '01' : '00'}:{String(mm % 60).padStart(2, '0')}:{String(ss).padStart(2, '0')}</div></div>
    {takes.map((k, i) => { if (t < k.s) return null; const bad = t >= k.f; const p = k.s < 0 ? 1 : pop(t, k.s, 13); const prog = Math.min(1, (t - Math.max(0, k.s)) / Math.max(0.3, k.f - Math.max(0, k.s)));
      return <div key={i} style={{position: 'absolute', left: 32, top: 146 + i * 138, width: 826, height: 120, borderRadius: 24, background: bad ? '#3A1B20' : '#23222D', transform: `scale(${p})`}}><div style={{position: 'absolute', left: 26, top: 32, color: '#fff', fontSize: 40, fontWeight: 700}}>Lần {i + 41}</div>
        <Wave x={190} y={22} w={350} h={76} n={26} c={bad ? '#7D5058' : '#66C7FF'} prog={prog} seed={i} />{bad && <div style={{position: 'absolute', right: 20, top: 24, background: RED, color: '#fff', borderRadius: 40, fontSize: 40, fontWeight: 800, padding: '8px 26px 14px', transform: `scale(${pop(t, k.f, 8)}) rotate(-4deg)`}}>✕ {k.why}</div>}</div>; })}
  </div></Win>; };

const Tap: React.FC<{x: number; y: number; at: number}> = (p) => <Hand {...p} />;
const Slide: React.FC<{from: number; children: React.ReactNode; y: number; x: number; hit?: number}> = ({from, children, x, y, hit = -9}) => { const t = useT(); if (t < from) return null; const p = pop(t, from, 14), h = interpolate(t - hit, [0, 0.06, 0.24], [0, 1, 0], cl);
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 260, opacity: Math.min(1, p * 1.5), transform: `scale(${1 - h * 0.05})`}}><div style={{borderRadius: 26, overflow: 'hidden', border: `4px solid ${LINE}`, background: '#08080B'}}>{children}</div></div>; };
const Badge: React.FC<{n: number; at: number; x: number; y: number}> = ({n, at: a, x, y}) => <div style={{position: 'absolute', left: x, top: y, width: 78, height: 78, borderRadius: 40, background: YEL, color: INK, fontSize: 50, fontWeight: 800, display: 'grid', placeItems: 'center', paddingBottom: 4, boxSizing: 'border-box', transform: `scale(${pop(useT(), a, 8)})`}}>{n}</div>;
const Create = () => { const t = useT(); const type = ease(t, B.paste, B.paste + 0.6, Easing.linear), done = t >= B.done;
  return <><Win from={B.sw + 0.12} to={S.n3 - 0.06} bg="#0E0D13">
    {t < B.paste - 0.12 ? <><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 230, fontWeight: 800, letterSpacing: -9, color: '#fff', lineHeight: 1, transform: `scale(${pop(t, B.sw + 0.22, 8)})`}}>ITERA</div><div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontSize: 46, fontWeight: 600, color: '#FFB4AE', transform: `scale(${pop(t, B.open + 0.15)})`}}>Chuyển văn bản thành giọng nói</div></> : <>
      <Slide from={B.paste - 0.12} x={26} y={20}><div style={{position: 'relative', width: 836, height: 262, overflow: 'hidden'}}><Crop img="editor" r={[0, 272, 923, 290]} w={836} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, top: `${type * 100}%`, background: '#08080B'}} /></div></Slide>
      <Slide from={B.voice - 0.12} x={26} y={304}><Crop img="home" r={[70, 1600, 790, 116]} w={836} /></Slide>
      <Slide from={B.make - 0.35} x={26} y={452} hit={B.make}><Crop img="editor" r={[290, 1674, 625, 112]} w={836} /></Slide></>}
    {done && <AbsoluteFill style={{background: 'rgba(8,8,11,.9)', opacity: ease(t, B.done, B.done + 0.12)}}><Wave x={90} y={250} w={710} h={300} n={40} c={GREEN} amp={0.6 + 0.4 * Math.abs(Math.sin(t * 9))} seed={Math.floor(t * 12)} /><div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', color: GREEN, fontSize: 150, fontWeight: 800, letterSpacing: -5, lineHeight: 1.1, transform: `scale(${pop(t, B.done, 7)}) rotate(-4deg)`}}>✓ Xong!</div></AbsoluteFill>}
  </Win>
  {!done && t < S.n3 && <><Badge n={1} at={B.paste} x={880} y={WY + 120} /><Badge n={2} at={B.voice} x={880} y={WY + 340} /><Badge n={3} at={B.make - 0.3} x={880} y={WY + 490} /><Tap x={205} y={WY + 372} at={B.voice + 0.25} /><Tap x={560} y={WY + 535} at={B.make} /></>}
  <Burst x={510} y={WY + 330} at={B.done} n={36} /></>; };

const FEEL: {q: string; v: string; mood: Mood; bg: string; end: number}[] = [{q: 'n3', v: 'v3', mood: 'laugh', bg: '#F2A900', end: S.n4}, {q: 'n4', v: 'v4', mood: 'hush', bg: '#2C2466', end: S.n5}, {q: 'n5', v: 'v5', mood: 'cry', bg: '#2F6FD6', end: S.n6}];
const Emotions = () => { const t = useT(); return <>{FEEL.map((f) => { const talk = during(t, S[f.v], f.end - 0.1); const hush = f.mood === 'hush';
  return <Win key={f.q} from={S[f.q] - 0.06} to={f.end - 0.06} bg={talk ? f.bg : '#1D1B27'}>
    <Wave x={40} y={hush ? 260 : 170} w={810} h={hush ? 150 : 330} n={34} c={talk ? 'rgba(255,255,255,.38)' : 'rgba(255,255,255,.1)'} amp={talk ? 0.35 + 0.65 * Math.abs(Math.sin(t * 8)) : 0.08} seed={talk ? Math.floor(t * 14) : 1} />
    {f.mood === 'laugh' && talk && [0, 1, 2, 3, 4, 5].map((i) => { const u = ((t - S[f.v]) * 1.1 + i / 6) % 1; return <div key={i} style={{position: 'absolute', left: i % 2 ? 660 + (i * 17) % 70 : 40 + (i * 29) % 90, top: 540 - u * 480, fontSize: 92, fontWeight: 800, color: '#fff', WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill', opacity: Math.sin(u * Math.PI), transform: `rotate(${i % 2 ? 14 : -14}deg)`}}>Ha!</div>; })}
    <Mic x={445} y={hush ? 640 : 620} k={talk ? (hush ? 1.05 : 1.12) : 0.9} mood={talk ? f.mood : 'happy'} />
    {hush && talk && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, transparent 40%, rgba(5,3,25,.8) 85%)'}} />}
    {talk && <div style={{position: 'absolute', left: 24, top: 22, background: INK, color: '#fff', borderRadius: 30, padding: '6px 26px 12px', fontSize: 36, fontWeight: 700, transform: `scale(${pop(t, S[f.v], 9)})`, transformOrigin: 'left top'}}>🔊 Giọng AI: Ân</div>}
  </Win>; })}</>; };

const LINES = [['00:01', 'Đêm đó, cả làng mất điện.'], ['00:04', 'Chỉ một ngôi nhà vẫn sáng đèn.'], ['00:08', 'Cửa mở... mà không có ai.']];
const Srt = () => { const t = useT(); const fall = ease(t, B.drop - 0.15, B.drop + 0.35, Easing.in(Easing.cubic)), read = t >= B.read - 0.1; const land = t > B.drop + 0.35;
  return <><Win from={B.srt - 0.06} to={B.web - 0.06} bg="#0E0D13">
    <Slide from={B.srt} x={26} y={20} hit={B.drop + 0.35}><Crop img="menu" r={[34, 799, 460, 84]} w={836} /></Slide>
    {!read && <div style={{position: 'absolute', left: 60, top: 215, width: 768, height: 380, borderRadius: 36, border: `7px dashed ${land ? GREEN : '#6A6780'}`, boxSizing: 'border-box', background: land ? 'rgba(43,208,123,.14)' : 'transparent', display: 'grid', placeItems: 'end center', paddingBottom: 22, color: '#B9B6C8', fontSize: 44, fontWeight: 700}}>{land ? '✓ Đã nhận file' : 'Thả file phụ đề vào đây'}</div>}
    {read && LINES.map(([tm, tx], i) => { const s = B.read - 0.1 + i * 0.42, p = pop(t, s, 13), act = during(t, s, s + 0.42) || (i === 2 && t >= s); return <div key={i} style={{position: 'absolute', left: 26, top: 212 + i * 142, width: 836, height: 126, borderRadius: 26, background: act ? RED : '#23222D', color: '#fff', transform: `translateX(${(1 - p) * 500}px)`, opacity: Math.min(1, p)}}><div style={{position: 'absolute', left: 28, top: 10, fontSize: 32, fontWeight: 600, opacity: 0.75}}>{tm}</div><div style={{position: 'absolute', left: 28, top: 48, fontSize: 45, fontWeight: 700, letterSpacing: -1, whiteSpace: 'nowrap'}}>{tx}</div><Wave x={690} y={12} w={120} h={42} n={10} c="#fff" amp={act ? Math.abs(Math.sin(t * 11)) : 0.5} seed={i} /></div>; })}
  </Win>
  {during(t, B.srt + 0.2, B.drop + 0.36) && <div style={{position: 'absolute', left: 400, top: interpolate(fall, [0, 1], [WY + 160, WY + 330]), transform: `rotate(${(1 - fall) * -14 + Math.sin(t * 9) * 4}deg) scale(${pop(t, B.srt + 0.2, 8)})`}}><svg width={220} height={250}><path d="M14 14 H146 L206 74 V236 H14 Z" fill="#fff" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M146 14 V74 H206" fill="#D8D5E6" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><rect x={-6} y={128} width={180} height={78} rx={14} fill={RED} stroke={INK} strokeWidth={9} /><text x={84} y={184} textAnchor="middle" fontSize={56} fontWeight={800} fill="#fff" fontFamily={T.sans}>SRT</text></svg></div>}
  </>; };

const Web = () => { const t = useT(); const kick = ease(t, B.run - 0.5, B.run - 0.05, Easing.in(Easing.back(1.8)));
  return <Win from={B.web - 0.06} to={B.free - 0.06} bg="#0E0D13" bar="">
    <div style={{position: 'absolute', left: 170, top: 11, width: 640, height: 54, borderRadius: 30, background: '#0E0D13', color: '#fff', fontSize: 38, fontWeight: 700, textAlign: 'center', lineHeight: '50px'}}>itera102.space</div>
    <div style={{transform: `scale(${1 + 0.06 * ease(t, B.run, B.run + 1.4)})`, transformOrigin: '40% 30%', filter: `brightness(${0.3 + 0.7 * ease(t, B.run - 0.15, B.run + 0.1)})`}}><Crop img="home" r={[0, 400, 923, 610]} w={890} /></div>
    {kick < 1 && <div style={{position: 'absolute', left: 215, top: 200, width: 460, padding: '26px 0 34px', borderRadius: 30, background: '#ECEAF4', color: INK, textAlign: 'center', transform: `translate(${kick * 900}px, ${-kick * 300}px) rotate(${kick * 80 - 3}deg) scale(${pop(t, B.web, 9)})`}}><div style={{fontSize: 46, fontWeight: 800}}>Cài phần mềm?</div><div style={{margin: '20px 40px 0', height: 34, borderRadius: 20, background: '#C9C6D8'}}><div style={{height: 34, width: '12%', borderRadius: 20, background: '#7B778F'}} /></div></div>}
  </Win>; };

const Free = () => { const t = useT(); const g = t >= B.go - 0.1, h = interpolate(t - B.stamp - 0.35, [0, 0.06, 0.24], [0, 1, 0], cl);
  return <><Win from={B.free - 0.06} to={99} bg={RED}>
    <svg width={900} height={660} style={{position: 'absolute', opacity: 0.2}}><g transform={`translate(445 300) rotate(${t * 14})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-110 -900 L110 -900 Z" fill="#fff" transform={`rotate(${i * 30})`} />)}</g></svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 48, textAlign: 'center', color: '#fff'}}><div style={{fontSize: 210, fontWeight: 800, letterSpacing: -8, lineHeight: 1.08}}>ITERA</div>
      <div style={{display: 'inline-block', marginTop: 8, background: YEL, color: INK, borderRadius: 24, fontSize: 66, fontWeight: 800, letterSpacing: -1, padding: '4px 36px 16px', transform: `scale(${g ? pop(t, B.go - 0.1, 7) : 0}) rotate(-2deg)`}}>itera102.space</div></div>
    <div style={{position: 'absolute', left: 95, top: 452, transform: `scale(${pop(t, B.stamp - 0.15, 8) * (1 - h * 0.06)})`}}><div style={{borderRadius: 90, overflow: 'hidden', border: `9px solid ${INK}`, background: '#fff'}}><Crop img="home" r={[50, 1041, 436, 85]} w={680} /></div></div>
  </Win><Tap x={600} y={WY + 530} at={B.stamp + 0.35} /><Burst x={510} y={WY + 520} at={B.stamp + 0.38} n={34} />
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1520, textAlign: 'center', color: '#D9D6E6', fontSize: 38, fontWeight: 600, opacity: ease(t, B.go, B.go + 0.3)}}>Giọng trong video này là giọng AI, làm bằng ITERA</div></>; };

// ---------- mood tag + captions ----------
const TAG: Record<string, [string, string, string][]> = {
  n0: [['😮‍💨', 'Thở dài', '#B9B4D6'], ['😩', 'Mỏi miệng', '#B9B4D6']], n1: [['👅', 'Lưỡi đình công', '#FF9A8F'], ['🛵', 'Hàng xóm rồ ga', '#FFB35C'], ['🤬', 'Hết chịu nổi', '#FF7A6B']],
  n2: [['💡', 'Giác ngộ', YEL], ['🚀', 'Hí hửng', YEL], ['📋', 'Dán cái bụp', '#8FF0BC'], ['🎤', 'Kén cá chọn canh', '#8FF0BC'], ['👆', 'Bấm cái rụp', '#8FF0BC'], ['😎', 'Khỏe re', GREEN]],
  n3: [['🤔', 'Tò mò', '#B9B4D6']], v3: [['🤣', 'Cười rớt hàm', YEL]], n4: [['👀', 'Rình rập', '#B9B4D6']], v4: [['🤫', 'Mật vụ', '#B9A4FF']], n5: [['🥲', 'Thử lòng', '#B9B4D6']], v5: [['😭', 'Khóc ướt mic', '#8CC2FF']],
  n6: [['🍿', 'Dân ghiền phim', '#FFB35C'], ['📂', 'Thả nhẹ nhàng', '#8FF0BC'], ['🗣️', 'Chữ biết nói', YEL]], n7: [['💻', 'Bye bye file cài', '#B9A4FF'], ['🌐', 'Mở là chạy', '#8FF0BC']], n8: [['🥁', 'Hồi hộp', '#FFB35C'], ['🤑', 'Mắt sáng rỡ', YEL], ['👉', 'Ngứa tay chưa?', '#8FF0BC']],
};
const CUES = order.flatMap((k) => D[k].cues.map((c, i) => ({k, c, s: S[k] + c.s, tag: TAG[k][i]})));
const Lower = () => { const t = useT(); const i = CUES.filter((v) => t >= v.s).length - 1; if (i < 0) return null; const {k, c, s, tag: [emo, txt, bg]} = CUES[i]; const end = S[k] + c.e + 0.14, u = t - s; if (t > end + 0.1) return null; const side = i % 2 ? 1 : -1, acted = k[0] === 'v';
  const words = D[k].words.filter((w) => w.s >= c.s - 0.002 && w.s < c.e - 0.002);
  return <><div style={{position: 'absolute', left: 0, width: 1020, top: 1188, display: 'flex', justifyContent: 'center'}}><div style={{position: 'relative', background: bg, color: INK, borderRadius: 50, padding: '4px 34px 12px 96px', fontSize: 50, fontWeight: 800, letterSpacing: -1.5, whiteSpace: 'nowrap', transform: `scale(${pop(t, s, 8)}) rotate(${side * (2 + Math.sin(u * 16) * 5 * Math.exp(-u * 3))}deg)`}}>
      <span style={{position: 'absolute', left: -18, top: -16, width: 100, height: 100, borderRadius: 50, background: '#fff', border: `6px solid ${INK}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: 58, lineHeight: 1, transform: `rotate(${Math.sin(u * 9) * 12}deg)`}}>{emo}</span>{txt}</div></div>
    <div style={{position: 'absolute', left: 50, width: 920, top: 1296, textAlign: 'center', textWrap: 'balance', fontSize: 74, fontWeight: 800, letterSpacing: -2, lineHeight: 1.2, WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${interpolate(u, [0, 0.12], [0.9, 1], cl)})`}}>{words.map((w, j) => <React.Fragment key={j}><span style={{color: t >= S[k] + w.s ? (acted ? '#8FF0BC' : YEL) : '#fff'}}>{w.t}</span>{' '}</React.Fragment>)}</div></>; };

export const IteraIntro = () => <AbsoluteFill style={{fontFamily: T.sans, background: INK}}>
  <Backdrop /><Toggle /><Headline /><Recorder /><Create /><Emotions /><Srt /><Web /><Free /><Lower />
  <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => interpolate(n / FPS, [0, B.sw, B.sw + 0.2, S.v3 - 0.1, S.v3, S.n6 - 0.1, S.n6 + 0.2, total - 0.9, total], [0.02, 0.02, 0.1, 0.1, 0.035, 0.035, 0.1, 0.1, 0], cl)} />
  {order.map((k) => <Sfx key={k} src={`itera_intro/${k}.wav`} t={S[k]} v={1} />)}
  {[B.slip, B.car, B.again].map((s) => <Sfx key={s} src="fx/glitch.wav" t={s + 0.1} v={0.2} />)}
  {[B.sw + 0.05, B.stamp + 0.35].map((s) => <Sfx key={s} src="fx/impact.wav" t={s} v={0.32} />)}
  {[B.paste, B.voice + 0.25, B.make, B.done, B.drop + 0.35, B.go].map((s) => <Sfx key={s} src="fx/pop.wav" t={s} v={0.35} />)}
  {[S.n3, S.n4, S.n5, B.srt, B.web, B.free].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.15} v={0.2} />)}
</AbsoluteFill>;
