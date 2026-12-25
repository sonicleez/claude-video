/** "One voice, five moods": the user's own ITERA take plays while the words light up on the real editor screenshot and the mic acts each mood;
 *  then how to do it, no install, voice library + tools, and a "which one do you like" ending. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, Img} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Burst, Hand, Sfx, cl, ease, pop, sh, useT} from './LinkWorld';
import {Crop, Frame, Mic, Mood, Rays} from './IteraNight';
import raw from './itera_emotion.data.json';

const R = raw as unknown as {clips: Data; marks: {tag: string; s: number; b: number[][]}[]; env: number[]; cut: number};
const D = R.clips; const {order, start: S, at, total} = timeline(D, 0.3, 1.9);
export const ITERAEMOTION_DURATION = sec(total);
const INK = '#17101F', RED = '#D94B47', YEL = '#FFD84D';
const during = (t: number, a: number, b: number) => t >= a && t < b;
const w = (c: string, p: string) => at(c, p);
/** Time inside the original recording, or -1 while somebody else speaks. */
const dungT = (t: number) => t < S.n1 ? t - S.a : during(t, S.b, S.n4) ? t - S.b + R.cut : -1;
const env = (t: number) => { const u = dungT(t); return u < 0 ? 0.12 : R.env[Math.min(R.env.length - 1, Math.floor(u * 30))] ?? 0; };

// ---------- the five moods ----------
const B = {sad: w('a', 'giọng buồn') - 0.12, fun: w('a', 'giọng hài') - 0.12, story: w('a', 'còn giọng') - 0.12, sale: w('a', 'giọng bán') - 0.12, angry: w('a', 'giọng tức') - 0.12, oops: S.a + 32.6,
  knock: w('a', 'cửa ba') + 0.05, diet: w('a', 'em ăn kiêng') , hours: w('a', 'mấy giờ'), fit: w('a', 'tôn dáng'), wash: w('a', 'rửa chén'), rice: w('a', 'phần cơm')};
type Sc = {id: string; from: number; name: string; emo: string; mood: Mood; bg: [string, string]; ink: string};
const SC: Sc[] = [
  {id: 'intro', from: -1, name: 'Giọng này hay nha!', emo: '', mood: 'happy', bg: ['#FF8A5C', '#E8475A'], ink: '#fff'},
  {id: 'sad', from: B.sad, name: 'Giọng buồn', emo: '😢', mood: 'cry', bg: ['#3E5C9A', '#1C2A55'], ink: '#fff'},
  {id: 'fun', from: B.fun, name: 'Giọng hài hước', emo: '🤣', mood: 'laugh', bg: ['#FFD84D', '#FFAA2B'], ink: INK},
  {id: 'story', from: B.story, name: 'Giọng kể chuyện', emo: '🌙', mood: 'hush', bg: ['#3A2170', '#150B30'], ink: '#fff'},
  {id: 'sale', from: B.sale, name: 'Giọng bán hàng', emo: '🛍️', mood: 'groove', bg: ['#FF8FC2', '#F2558F'], ink: '#fff'},
  {id: 'angry', from: B.angry, name: 'Giọng tức giận', emo: '😡', mood: 'angry', bg: ['#E5322D', '#7E0E14'], ink: '#fff'},
  {id: 'oops', from: B.oops, name: 'Diễn thôi mà!', emo: '😅', mood: 'laugh', bg: ['#5CD6A4', '#1F9E77'], ink: INK},
];
const Emo: React.FC<{e: string; x: number; y: number; s: number; from?: number; r?: number}> = ({e, x, y, s, from = -9, r = 0}) => { const t = useT(); return <div style={{position: 'absolute', left: x - s, top: y - s, width: s * 2, height: s * 2, display: 'grid', placeItems: 'center', fontSize: s * 1.5, lineHeight: 1, transform: `scale(${from < 0 ? 1 : pop(t, from, 7)}) rotate(${r}deg)`}}>{e}</div>; };
const Shout: React.FC<{x: number; y: number; from: number; c: string; r?: number; s?: number; children: React.ReactNode}> = ({x, y, from, c, r = -6, s = 72, children}) => { const t = useT(); return t < from ? null : <div style={{position: 'absolute', left: x, top: y, background: c, color: INK, border: `9px solid ${INK}`, borderRadius: 34, padding: '0 28px 14px', fontSize: s, fontWeight: 800, letterSpacing: -2.4, whiteSpace: 'nowrap', zIndex: 2, boxShadow: sh(9), transform: `scale(${pop(t, from, 6)}) rotate(${r}deg)`}}>{children}</div>; };
const Props: React.FC<{id: string}> = ({id}) => { const t = useT();
  if (id === 'intro') return <><Rays c="#fff" o={0.13} />{['🎤', '🎧', '🎵', '✨'].map((e, i) => <Emo key={e} e={e} x={[150, 870, 200, 840][i]} y={[520, 500, 740, 730][i] + Math.sin(t * 4 + i * 1.6) * 22} s={58} r={Math.sin(t * 5 + i) * 16} />)}</>;
  if (id === 'sad') return <><svg width={1080} height={860} style={{position: 'absolute'}}>{Array.from({length: 46}, (_, i) => { const y = ((t * 900 + i * 173) % 960) - 60; return <path key={i} d={`M${(i * 127) % 1080} ${y} l-10 52`} stroke="#BFD6FF" strokeWidth={6} strokeLinecap="round" opacity={0.45} />; })}</svg><Emo e="🍚" x={810} y={740} s={78} from={B.rice} /><Emo e="🕯️" x={205} y={735} s={70} /><Emo e="💔" x={800} y={500 + Math.sin(t * 3) * 14} s={64} from={w('a', 'mà anh')} r={Math.sin(t * 6) * 8} /></>;
  if (id === 'fun') return <><Rays c="#fff" o={0.3} spin={30} />{['🍗', '🍕', '🧋', '🍩', '🍜', '🍰'].map((e, i) => { const a = i * 60 * Math.PI / 180 + t * 1.8; return <Emo key={e} e={e} x={510 + Math.cos(a) * 370} y={620 + Math.sin(a) * 180} s={62} from={B.diet + i * 0.09} r={Math.sin(t * 8 + i) * 18} />; })}<Shout x={585} y={450} from={B.hours} c="#fff" r={5} s={56}>Tới 9 giờ! 🕘</Shout></>;
  if (id === 'story') { const k = during(t, B.knock, B.knock + 0.9); return <><svg width={1080} height={860} style={{position: 'absolute'}}><circle cx={830} cy={500} r={86} fill="#FFF0B3" /><circle cx={866} cy={476} r={76} fill="#2C1859" />{Array.from({length: 24}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={390 + (i * 97) % 380} r={3 + i % 3} fill="#fff" opacity={0.3 + 0.7 * Math.abs(Math.sin(t * 2 + i))} />)}<g transform={`translate(${k ? Math.sin(t * 80) * 6 : 0} 0)`}><path d="M96 850 V560 Q96 500 180 500 Q264 500 264 560 V850 Z" fill="#8C4A2F" stroke={INK} strokeWidth={11} /><circle cx={232} cy={690} r={13} fill={YEL} stroke={INK} strokeWidth={6} /></g></svg><Shout x={290} y={655} from={B.knock} c={YEL} s={58}>Cộc cộc cộc!</Shout></>; }
  if (id === 'sale') return <><Rays c="#fff" o={0.22} spin={20} />{['👗', '👜', '👠'].map((e, i) => <Emo key={e} e={e} x={[175, 840, 190][i]} y={[520, 510, 745][i]} s={82} from={B.sale + 0.5 + i * 0.3} r={Math.sin(t * 6 + i * 2) * 12} />)}<Shout x={535} y={640} from={B.fit} c={YEL} r={5} s={56}>Tôn dáng liền!</Shout><Shout x={80} y={620} from={w('a', 'chốt lẹ')} c="#fff" r={-8} s={64}>Chốt! 🛒</Shout></>;
  if (id === 'angry') return <><Rays c="#FF9A3D" o={0.4} spin={70} />{[0, 1, 2, 3].map((i) => <Emo key={i} e="🍽️" x={185} y={770 - i * 66} s={64} from={w('a', 'ăn xong') + i * 0.1} r={Math.sin(t * 40 + i) * 5} />)}<Emo e="💢" x={830} y={490} s={76 + Math.sin(t * 24) * 9} /><Shout x={520} y={670} from={B.wash} c={YEL} r={-7} s={74}>Rửa chén!</Shout></>;
  return <><Rays c="#fff" o={0.25} /><Emo e="🎬" x={190} y={600} s={90} from={B.oops + 0.6} r={-10} /><Emo e="🎭" x={835} y={600} s={90} from={B.oops + 0.8} r={10} /></>; };

// ---------- the real editor, lit word by word ----------
const EX = 70, EY = 846, EW = 880, EH = 350, EK = EW / 923;
const Editor = () => { const t = useT(), u = dungT(t); const inn = t < 1 ? 1 : 1; const list = R.marks; const cur = Math.max(0, list.filter((m) => u >= m.s).length - 1); const e = env(t);
  let y = list[0].b[0][1]; list.forEach((m) => { const n = m.b[0][1]; if (u > m.s - 0.2) y += (n - y) * ease(u, m.s - 0.2, m.s + 0.2); }); const top = Math.max(356, y - 34); let first = cur; while (first > 0 && !list[first].tag) first--;
  return <div style={{position: 'absolute', left: EX - 9, top: EY - 9, width: EW + 18, height: EH + 18, boxSizing: 'border-box', border: `9px solid ${INK}`, borderRadius: 46, overflow: 'hidden', background: '#09090B', boxShadow: sh(11), transform: `scale(${inn})`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 923, height: 2000, transformOrigin: '0 0', transform: `scale(${EK}) translateY(${-top}px)`}}><Img src={staticFile('itera_night/editor2.jpg')} style={{width: 923, height: 2000, display: 'block'}} />
      {list.map((m, i) => i < first || i > cur ? null : m.b.map((b, j) => <div key={`${i}-${j}`} style={{position: 'absolute', left: b[0] - 6, top: b[1] - 24, width: b[2] + 12, height: 50, borderRadius: 9, overflow: 'hidden', isolation: 'isolate'}}><Img src={staticFile('itera_night/editor2.jpg')} style={{position: 'absolute', left: 6 - b[0], top: 24 - b[1], width: 923, height: 2000, maxWidth: 'none', filter: m.tag ? 'none' : 'invert(1)'}} /><div style={{position: 'absolute', inset: 0, background: m.tag ? RED : YEL, mixBlendMode: m.tag ? 'screen' : 'multiply'}} /></div>))}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: '#1B1B21', borderTop: '3px solid #34343E', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', color: '#fff'}}><div style={{width: 60, height: 60, borderRadius: 30, background: RED, display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><i style={{width: 8, height: 24, background: '#fff', borderRadius: 3}} /><i style={{width: 8, height: 24, background: '#fff', borderRadius: 3}} /></div><div style={{fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap'}}>Dung Dung</div>
      <div style={{flex: 1, display: 'flex', gap: 7, alignItems: 'center', justifyContent: 'flex-end', height: 70}}>{Array.from({length: 34}, (_, i) => { const v = env(Math.max(0.01, t - (33 - i) / 18)); return <div key={i} style={{width: 8, borderRadius: 4, height: 6 + 60 * v, background: i > 30 && e > 0.1 ? YEL : RED}} />; })}</div></div>
  </div>; };
const Moods = () => { const t = useT(); if (t >= S.n1) return null; const i = SC.filter((s) => t >= s.from).length - 1, s = SC[i]; const out = ease(t, S.n1 - 0.25, S.n1, Easing.in(Easing.cubic)); const jolt = s.id === 'angry' ? Math.sin(t * 75) * 9 * env(t) : 0; const mood: Mood = s.id === 'intro' && t > 2.3 ? 'groove' : s.id === 'oops' && t < B.oops + 0.75 ? 'happy' : s.mood; const wipe = i ? ease(t, s.from, s.from + 0.32, Easing.out(Easing.cubic)) : 1; const prev = SC[Math.max(0, i - 1)];
  const body = (q: Sc) => ({background: `radial-gradient(circle at 510px 620px, ${q.bg[0]}, ${q.bg[1]} 1000px)`});
  return <AbsoluteFill style={{transform: `translate(${jolt}px, ${jolt * 0.7 - out * 1900}px) scale(${s.id === 'angry' ? 1.03 : 1})`}}><AbsoluteFill style={body(prev)} /><AbsoluteFill style={{...body(s), clipPath: `circle(${wipe * 1500}px at 510px 640px)`}}><Props id={s.id} /><Mic x={510} y={830} k={0.84 * (1 + env(t) * 0.05)} mood={mood} /></AbsoluteFill>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 206, textAlign: 'center', color: s.ink, fontSize: 42, fontWeight: 700, opacity: 0.9}}>Một giọng AI, đủ cảm xúc</div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 252, textAlign: 'center', color: s.ink, fontSize: 104, fontWeight: 800, letterSpacing: -4.4, whiteSpace: 'nowrap', transform: `scale(${i ? pop(t, s.from, 8) : 1})`}}>{s.name} {s.emo}</div><Editor /></AbsoluteFill>; };

// ---------- how, no install, library ----------
const Title: React.FC<{a: string; b: string; from: number; c?: string}> = ({a, b, from, c = RED}) => { const t = useT(); return <div style={{position: 'absolute', left: 0, width: 1020, top: 206, textAlign: 'center', fontWeight: 800, letterSpacing: -3.6, lineHeight: 1.1, color: INK, whiteSpace: 'nowrap', transform: `scale(${pop(t, from, 9)})`}}><div style={{fontSize: 82}}>{a}</div><div style={{fontSize: 96, color: c}}>{b}</div></div>; };
const Num: React.FC<{n: number; x: number; y: number; from: number}> = ({n, x, y, from}) => { const t = useT(); return t < from ? null : <div style={{position: 'absolute', left: x, top: y, width: 84, height: 84, borderRadius: 50, background: YEL, border: `8px solid ${INK}`, color: INK, fontSize: 50, fontWeight: 800, display: 'grid', placeItems: 'center', paddingBottom: 4, transform: `scale(${pop(t, from + 0.1, 7)})`}}>{n}</div>; };
const How = () => { const t = useT(); if (!during(t, S.n1 - 0.2, S.b)) return null; const p1 = w('n1', 'dán kịch') - 0.35, p2 = w('n1', 'bấm thêm') - 0.35, p3 = w('n1', 'rồi bấm') - 0.35; const lib = w('n3', 'có cả') - 0.1; const tools: [string, number, number][] = [['hội thoại', 755, w('n3', 'hội thoại')], ['srt', 841, w('n3', 'phụ đề')], ['lồng', 1013, w('n3', 'lồng tiếng')], ['nhân bản', 1099, w('n3', 'nhân bản')]];
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 700px, #FFF3E4, #FFD3B4 1100px)', opacity: ease(t, S.n1 - 0.2, S.n1 - 0.05)}}>
    {t < S.n2 - 0.1 && <><Title a="Tự làm giọng này" b="chỉ 3 thao tác" from={S.n1 - 0.1} />{t < p1 && <Mic x={510} y={1080} k={1} mood="happy" />}
      <Frame x={70} y={440} from={p1} hit={p1 + 0.5}><Crop img="editor2" r={[0, 362, 923, 290]} w={860} /></Frame><Num n={1} x={36} y={406} from={p1} />
      <Frame x={70} y={762} from={p2} hit={w('n1', 'thẻ cảm')} dir={-1}><Crop img="editor2" r={[0, 1664, 470, 106]} w={860} /></Frame><Num n={2} x={36} y={728} from={p2} />
      <Frame x={70} y={1008} from={p3} hit={w('n1', 'tạo giọng')}><Crop img="editor" r={[296, 1678, 627, 112]} w={860} /></Frame><Num n={3} x={36} y={974} from={p3} />
      <Hand x={520} y={870} at={w('n1', 'thẻ cảm')} /><Hand x={520} y={1095} at={w('n1', 'tạo giọng')} /></>}
    {during(t, S.n2 - 0.1, S.n3 - 0.1) && <><Title a="Không cần cài app" b="mở web là dùng" from={S.n2 - 0.1} /><Frame x={70} y={450} from={S.n2 - 0.1}><Crop img="home" r={[0, 330, 923, 780]} w={860} /></Frame><Shout x={420} y={1080} from={w('n2', 'mở trình')} c={YEL} s={64}>itera102.space</Shout></>}
    {during(t, S.n3 - 0.1, lib) && <><Title a="Kho giọng" b="hơn 10.000 giọng" from={S.n3 - 0.1} /><Frame x={70} y={450} from={S.n3 - 0.1} dir={-1}><Crop img="home" r={[34, 1222, 889, 640]} w={860} /></Frame><Shout x={130} y={1090} from={S.n3 + 0.7} c={YEL} s={54} r={-4}>Nghe thử rồi chọn 🎧</Shout></>}
    {t >= lib && <><Title a="Còn nhiều công cụ" b="cho bạn quậy" from={lib} />{tools.map(([k, y, s], i) => <React.Fragment key={k}><Frame x={i % 2 ? 150 : 90} y={446 + i * 186} from={s - 0.15} dir={i % 2 ? 1 : -1} tilt={i % 2 ? 1.5 : -1.5}><Crop img="menu" r={[36, y - 42, 460, 84]} w={760} /></Frame></React.Fragment>)}</>}
  </AbsoluteFill>; };

// ---------- which one do you like? + ending ----------
const PICK: [string, Mood, string][] = [['Buồn', 'cry', '#4B6BB0'], ['Hài hước', 'laugh', '#FFC83D'], ['Kể chuyện', 'hush', '#4A2C8C'], ['Bán hàng', 'groove', '#FF7DB4'], ['Tức giận', 'angry', '#D93631']];
const Pick = () => { const t = useT(); if (!during(t, S.b - 0.02, S.n4)) return null; const q = w('b', 'bạn thích'); const on = Math.floor((t - q) / 0.28) % 5;
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 700px, #FFE9A8, #FFB45C 1100px)'}}><Rays c="#fff" o={0.3} /><Title a={t < q ? 'Một giọng thôi' : 'Bạn thích'} b={t < q ? 'vui buồn gì cũng có' : 'giọng số mấy?'} from={t < q ? S.b : q} />
    {PICK.map(([n, m, c], i) => { const x = i < 3 ? 60 + i * 305 : 212 + (i - 3) * 305, y = i < 3 ? 440 : 815, p = pop(t, S.b + 0.1 + i * 0.13, 8), hot = t > q && on === i; return <div key={n} style={{position: 'absolute', left: x, top: y, width: 290, height: 350, boxSizing: 'border-box', borderRadius: 40, background: c, border: `9px solid ${hot ? '#fff' : INK}`, boxShadow: sh(9), overflow: 'hidden', transform: `scale(${p * (hot ? 1.07 : 1)}) rotate(${(i % 2 ? 1 : -1) * 1.5}deg)`}}><Mic x={136} y={268} k={0.46} mood={m} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, background: INK, color: '#fff', fontSize: 42, fontWeight: 800, letterSpacing: -1.4, textAlign: 'center', lineHeight: '64px'}}>{i + 1}. {n}</div></div>; })}</AbsoluteFill>; };
const End = () => { const t = useT(); if (t < S.n4) return null; const a = w('n4', 'bắt đầu'); return <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 650px, #FF8A5C, #E8475A 1000px)'}}><Rays c="#fff" o={0.16} /><div style={{position: 'absolute', left: 0, width: 1020, top: 215, textAlign: 'center', color: '#fff', fontSize: 190, fontWeight: 800, letterSpacing: -8, lineHeight: 1.05, transform: `scale(${pop(t, S.n4, 8)})`}}>ITERA</div><Mic x={510} y={860} k={0.84} mood="groove" />
  <div style={{position: 'absolute', left: 130, top: 905, width: 760, height: 140, borderRadius: 70, background: '#fff', color: RED, border: `9px solid ${INK}`, boxSizing: 'border-box', boxShadow: sh(10), fontSize: 70, fontWeight: 800, letterSpacing: -2.4, display: 'grid', placeItems: 'center', paddingBottom: 10, transform: `scale(${pop(t, S.n4 + 0.25, 8) * (1 + Math.sin(t * 8) * 0.015)})`}}>Bắt đầu miễn phí</div><Hand x={640} y={985} at={a + 0.3} />
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1070, textAlign: 'center', color: '#fff'}}><div style={{fontSize: 62, fontWeight: 800, letterSpacing: -1.5}}>itera102.space</div><div style={{fontSize: 35, fontWeight: 600, lineHeight: 1.4, marginTop: 8}}>Mỗi lần tạo giọng sẽ trừ credit<br />Giọng đọc AI làm bằng ITERA</div></div><Burst x={510} y={700} at={S.n4 + 0.1} n={44} /></AbsoluteFill>; };

// ---------- captions ----------
const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); const v = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; const {k, c} = v; const words = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.05);
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1302, textAlign: 'center', textWrap: 'balance', fontSize: 80, fontWeight: 800, letterSpacing: -2.2, lineHeight: 1.16, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${interpolate(t - v.s, [0, 0.12], [0.9, 1], cl)})`}}>{words.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? YEL : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };

export const IteraEmotion = () => <AbsoluteFill style={{fontFamily: T.sans, background: INK}}>
  <Moods /><How /><Pick /><End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => { const t = n / FPS; return interpolate(t, [B.sad - 0.2, B.sad + 0.2, B.fun - 0.2, B.fun, B.story - 0.2, B.story + 0.1, B.sale - 0.2, B.sale, B.angry - 0.1, B.angry, B.oops, B.oops + 0.4], [0.08, 0.012, 0.012, 0.08, 0.08, 0.008, 0.008, 0.08, 0.08, 0.02, 0.02, 0.08], cl) * interpolate(t, [total - 0.9, total], [1, 0], cl); }} />
  {order.map((k) => <Sfx key={k} src={`itera_emotion/${k}.wav`} t={S[k]} v={1} />)}
  <Sfx src="itera_emotion/knock.wav" t={B.knock} v={0.4} />{[...SC.slice(1).map((s) => s.from), S.n1 - 0.25, S.n2 - 0.1, S.n3 - 0.1].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.2} />)}
  {[B.hours, B.fit, B.wash, w('n1', 'thẻ cảm'), w('n1', 'tạo giọng'), w('n2', 'mở trình'), w('n4', 'bắt đầu') + 0.3].map((s) => <Sfx key={s} src="fx/pop.wav" t={s} v={0.34} />)}{[w('a', 'tôi nói'), S.b, S.n4].map((s) => <Sfx key={s} src="fx/impact.wav" t={s} v={0.24} />)}
</AbsoluteFill>;
