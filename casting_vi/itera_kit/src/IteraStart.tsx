/** "Log in and make a voice with ITERA", kept simple on purpose: light background, one real screen and one tap at a time. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Burst, Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Mic} from './IteraNight';
import raw from './itera_start.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D, 0.32, 1.7);
export const ITERASTART_DURATION = sec(total);
const INK = '#1B1420', RED = '#D94B47', CREAM = '#FFF3E4', GREEN = '#1E9E5A', GREY = '#8D8390';
const B = {
  two: at('s0', 'chỉ hai'), start: at('s1', 'bắt đầu') + 0.15, tick: at('s2', 'đồng ý') + 0.1, google: at('s2', 'đăng nhập') + 0.35, inn: at('s2', 'vậy là') - 0.05,
  paste: at('s3', 'dán chữ') + 0.35, voice: at('s3', 'chọn giọng') + 0.3, make: at('s3', 'tạo giọng nói') + 0.1, hist: at('s4', 'rồi bấm') - 0.15, play: S.demo - 0.05, down: at('s5', 'tải về') + 0.1, day: at('s5', 'sau hai'),
};
const during = (t: number, a: number, b: number) => t >= a && t < b;
const file = (n: string) => staticFile(`itera_start/${n}`);

// ---------- one screen, one tap ----------
type Tap = {at: number; x: number; y: number; w: number; h: number; r: number};
type Shot = {img: string; from: number; f: [number, number]; z: number; tap?: Tap; do: string};
const SHOTS: Shot[] = [ // screenshots are 923x1875 (status bar cut off); f = point the camera centres on
  {img: 'home', from: S.s1, f: [461, 640], z: 1, do: 'Mở itera102.space'},
  {img: 'home', from: B.start - 0.75, f: [440, 860], z: 1.12, tap: {at: B.start, x: 267, y: 961, w: 466, h: 108, r: 60}, do: 'Bấm “Bắt đầu miễn phí”'},
  {img: 'login', from: S.s2 - 0.12, f: [461, 880], z: 1, tap: {at: B.tick, x: 87, y: 875, w: 58, h: 58, r: 34}, do: 'Tích ô đồng ý'},
  {img: 'login', from: B.tick + 0.35, f: [461, 940], z: 1, tap: {at: B.google, x: 461, y: 1051, w: 820, h: 98, r: 26}, do: 'Đăng nhập với Google'},
  {img: 'editor', from: S.s3 - 0.12, f: [461, 440], z: 1, tap: {at: B.paste, x: 430, y: 290, w: 860, h: 300, r: 30}, do: 'Dán chữ cần đọc'},
  {img: 'editor', from: B.voice - 0.5, f: [420, 400], z: 1.12, tap: {at: B.voice, x: 150, y: 82, w: 270, h: 76, r: 26}, do: 'Chọn giọng đọc'},
  {img: 'editor', from: B.make - 0.6, f: [461, 1440], z: 1, tap: {at: B.make, x: 602, y: 1607, w: 612, h: 92, r: 26}, do: 'Bấm “Tạo giọng nói”'},
  {img: 'editor', from: B.make + 0.76, f: [461, 1440], z: 1, do: 'Đợi một xíu...'},
  {img: 'hist', from: B.hist, f: [461, 640], z: 1, tap: {at: B.play, x: 188, y: 709, w: 78, h: 78, r: 22}, do: 'Bấm nghe thử'},
  {img: 'hist', from: B.play + 0.76, f: [461, 640], z: 1, do: 'Nghe thử kết quả'},
  {img: 'hist', from: S.s5 - 0.2, f: [520, 680], z: 1.12, tap: {at: B.down, x: 822, y: 709, w: 78, h: 78, r: 22}, do: 'Bấm tải về'},
  {img: 'hist', from: B.day - 0.2, f: [461, 330], z: 1.08, do: 'Tải trong 24 giờ'},
];
const VX = 100, VY = 470, VW = 820, VH = 730, K = VW / 923;
const cam = (t: number) => { let [x, y] = SHOTS[0].f, z = SHOTS[0].z; SHOTS.slice(1).forEach((s) => { const p = ease(t, s.from, s.from + 0.45); x += (s.f[0] - x) * p; y += (s.f[1] - y) * p; z += (s.z - z) * p; }); const k = K * z; const hw = VW / 2 / k, hh = VH / 2 / k; return {k, x: Math.min(923 - hw, Math.max(hw, x)), y: Math.min(1875 - hh, Math.max(hh, y))}; };
const Ring: React.FC<{tap: Tap}> = ({tap}) => { const t = useT(), u = t - tap.at; if (u < -0.6 || u > 0.4) return null; const p = pop(t, tap.at - 0.6, 10); return <><div style={{position: 'absolute', left: -40, top: -40, width: 1003, height: 1955, background: 'rgba(0,0,0,.55)', opacity: Math.min(1, p) * (1 - ease(u, 0.15, 0.4)), clipPath: `path(evenodd, "M0 0H1003V1955H0Z M${tap.x + 40 - tap.w / 2 - 12} ${tap.y + 40 - tap.h / 2 - 12}h${tap.w + 24}v${tap.h + 24}h${-tap.w - 24}Z")`}} /><div style={{position: 'absolute', left: tap.x - tap.w / 2 - 12, top: tap.y - tap.h / 2 - 12, width: tap.w + 24, height: tap.h + 24, boxSizing: 'border-box', borderRadius: tap.r, border: '9px solid #FFD25E', transform: `scale(${1.3 - 0.3 * p})`, opacity: Math.min(1, p)}} /></>; };
const Screen = () => { const t = useT(); if (t < S.s1 - 0.25 || t >= S.s6 + 0.05) return null; const c = cam(t); const cur = Math.max(0, SHOTS.filter((s) => t >= s.from).length - 1), s = SHOTS[cur], img = s.img; const first = SHOTS.find((q) => q.img === img)!.from; const turn = ease(t, first - 0.02, first + 0.3, Easing.out(Easing.cubic));
  const inn = pop(t, S.s1 - 0.25, 13), out = ease(t, S.s6 - 0.25, S.s6 + 0.05, Easing.in(Easing.cubic)); const prev = SHOTS.filter((q) => t >= q.from && q.img !== img).pop();
  const view = (n: string) => <Img src={file(`${n}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 923, height: 1875}} />; const load = during(t, B.make + 0.25, B.hist + 0.05); const tap = s.tap;
  const lines = Math.round(interpolate(t, [B.paste + 0.05, B.paste + 0.45], [0, 5], cl));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - inn + out) * 1400}px)`}}>
    <div style={{position: 'absolute', left: VX - 14, top: VY - 14, width: VW + 28, height: VH + 28, borderRadius: 74, background: INK, boxShadow: `0 26px 0 -4px rgba(217,75,71,.9), 0 60px 90px rgba(80,30,20,.28)`}} />
    <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, borderRadius: 60, overflow: 'hidden', background: '#0A0A0D'}}>
      {[prev?.img, img].map((n, i) => n && (i === 1 || turn < 1) ? <div key={n + i} style={{position: 'absolute', inset: 0, transform: `translateX(${i === 1 && cur > 0 ? (1 - turn) * VW : i === 0 ? -turn * VW * 0.4 : 0}px)`}}><div style={{position: 'absolute', left: VW / 2, top: VH / 2, width: 923, height: 1875, transformOrigin: '0 0', transform: `scale(${c.k}) translate(${-c.x}px, ${-c.y}px)`}}>{view(n)}
        {n === 'login' && t < B.tick && <div style={{position: 'absolute', left: 64, top: 850, width: 46, height: 48, background: '#0B0B0F'}}><div style={{position: 'absolute', left: 5, top: 7, width: 34, height: 34, boxSizing: 'border-box', borderRadius: 17, border: '3px solid #D94B47'}} /></div>}
        {n === 'editor' && t < B.paste + 0.5 && <div style={{position: 'absolute', left: 0, top: 150 + lines * 56, width: 923, height: 300 - lines * 56, background: '#0A0A0D'}}>{(t * 2) % 1 < 0.5 && lines === 0 && <div style={{position: 'absolute', left: 28, top: 8, width: 5, height: 46, background: '#fff'}} />}</div>}
        {n === 'hist' && t >= B.play && <Sequence from={sec(B.play)} layout="none"><OffthreadVideo muted src={file('play.mp4')} style={{position: 'absolute', left: 0, top: 0, width: 923, height: 1875}} /></Sequence>}
        {i === 1 && tap && <Ring tap={tap} />}</div></div> : null)}
      {load && <AbsoluteFill style={{width: VW, height: VH, background: 'rgba(10,10,13,.9)', display: 'grid', placeItems: 'center', opacity: ease(t, B.make + 0.25, B.make + 0.4)}}><div style={{textAlign: 'center', color: '#fff', fontSize: 60, fontWeight: 800}}><Wave n={13} h={170} c={RED} />Đang tạo giọng...</div></AbsoluteFill>}
      {during(t, S.demo, S.demo + D.demo.dur) && <div style={{position: 'absolute', left: 0, width: VW, bottom: 0, height: 250, background: 'linear-gradient(transparent, #0A0A0D 40%)', display: 'grid', placeItems: 'center'}}><Wave n={21} h={150} c="#FFD25E" /></div>}
    </div>
    {tap && <Hand x={VX + VW / 2 + (tap.x - c.x) * c.k} y={VY + VH / 2 + (tap.y - c.y) * c.k + (tap.h > 200 ? 40 : 0)} at={tap.at} />}
  </div>; };
const Wave: React.FC<{n: number; h: number; c: string}> = ({n, h, c}) => { const t = useT(); return <div style={{display: 'flex', gap: 13, height: h, alignItems: 'center', justifyContent: 'center', marginBottom: 20}}>{Array.from({length: n}, (_, i) => <div key={i} style={{width: 17, borderRadius: 9, background: c, height: h * (0.18 + 0.8 * Math.abs(Math.sin(t * 7 + i * 1.7) * Math.sin(t * 3.1 + i * 0.6)))}} />)}</div>; };

// ---------- header: two steps + the one thing to do now ----------
const Chip: React.FC<{n: number; label: string; on: boolean; done: boolean; at: number}> = ({n, label, on, done, at: a}) => { const t = useT(); const bump = interpolate(t - a, [0, 0.12, 0.35], [0, 1, 0], cl); const bg = done ? GREEN : on ? RED : '#EBDCCB';
  return <div style={{flex: 1, height: 96, borderRadius: 48, background: bg, color: on || done ? '#fff' : GREY, display: 'flex', alignItems: 'center', gap: 18, padding: '0 14px', fontSize: 46, fontWeight: 800, letterSpacing: -1.2, whiteSpace: 'nowrap', transform: `scale(${1 + bump * 0.08})`}}><span style={{width: 70, height: 70, borderRadius: 35, background: on || done ? '#fff' : '#fff8', color: bg === '#EBDCCB' ? GREY : bg, display: 'grid', placeItems: 'center', flexShrink: 0}}>{done ? '✓' : n}</span>{label}</div>; };
const Header = () => { const t = useT(); if (!during(t, S.s1 - 0.1, S.s6)) return null; const s = SHOTS.filter((q) => t >= q.from).pop() ?? SHOTS[0]; const inside = during(t, B.inn, S.s3 - 0.12); const txt = inside ? 'Vào được rồi!' : s.do, from = inside ? B.inn : s.from;
  return <><div style={{position: 'absolute', left: 90, top: 215, width: 840, display: 'flex', gap: 20, transform: `translateY(${(1 - pop(t, S.s1 - 0.1, 12)) * -400}px)`}}><Chip n={1} label="Đăng nhập" on={t < B.inn} done={t >= B.inn} at={B.inn} /><Chip n={2} label="Tạo giọng" on={t >= S.s3 - 0.1} done={t >= B.down + 0.2} at={t >= B.down ? B.down + 0.2 : S.s3 - 0.1} /></div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 342, textAlign: 'center', color: INK, fontSize: 70, fontWeight: 800, letterSpacing: -2.6, whiteSpace: 'nowrap', transform: `translateY(${(1 - Math.min(1, pop(t, from, 14))) * 40}px)`, opacity: ease(t, from, from + 0.15)}}>{txt}</div>{inside && <Burst x={510} y={700} at={B.inn} n={36} />}</>; };

// ---------- opening + ending ----------
const Hook = () => { const t = useT(); if (t >= S.s1) return null; const out = ease(t, S.s1 - 0.28, S.s1, Easing.in(Easing.cubic)), b = pop(t, B.two, 9);
  return <div style={{position: 'absolute', inset: 0, transform: `translateY(${-out * 1500}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 225, textAlign: 'center', color: INK, fontWeight: 800, letterSpacing: -5, lineHeight: 1.08}}><div style={{fontSize: 120}}>Tạo giọng đọc AI</div><div style={{fontSize: 170, color: RED, letterSpacing: -7}}>chỉ 2 bước</div></div>
    <Mic x={510} y={1055} k={0.86} mood={t < B.two ? 'happy' : 'groove'} />
    {[['1', 'Đăng nhập', 70], ['2', 'Tạo giọng', 530]].map(([n, l, x], i) => <div key={i} style={{position: 'absolute', left: x as number, top: 1115, width: 420, height: 120, borderRadius: 60, background: i ? RED : INK, color: '#fff', fontSize: 52, fontWeight: 800, letterSpacing: -1.6, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 20, padding: '0 18px', boxSizing: 'border-box', transform: `scale(${i ? pop(t, B.two + 0.2, 8) : b})`}}><span style={{width: 84, height: 84, borderRadius: 42, background: '#fff', color: i ? RED : INK, display: 'grid', placeItems: 'center'}}>{n}</span>{l}</div>)}</div>; };
const End = () => { const t = useT(); if (t < S.s6 - 0.02) return null; return <AbsoluteFill><div style={{position: 'absolute', left: 0, width: 1020, top: 222, textAlign: 'center', color: INK, fontWeight: 800, fontSize: 150, letterSpacing: -6, lineHeight: 1.1, transform: `scale(${pop(t, S.s6, 8)})`}}>Dễ vậy thôi!</div><Mic x={510} y={880} k={0.7} mood="groove" />
  <div style={{position: 'absolute', left: 110, width: 800, top: 930, height: 124, borderRadius: 62, background: RED, color: '#fff', fontSize: 74, fontWeight: 800, letterSpacing: -2, display: 'grid', placeItems: 'center', transform: `scale(${pop(t, S.s6 + 0.3, 8) * (1 + Math.sin(t * 7) * 0.015)})`}}>itera102.space</div>
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1082, textAlign: 'center', color: '#5B4E58', fontSize: 38, fontWeight: 600, lineHeight: 1.4, opacity: ease(t, S.s6 + 0.6, S.s6 + 0.9)}}>Mỗi lần tạo giọng sẽ trừ credit<br />Giọng đọc AI làm bằng ITERA</div><Burst x={510} y={640} at={S.s6 + 0.1} n={44} /></AbsoluteFill>; };

// ---------- captions + small funny tag ----------
const TAG: Record<string, [number, string, string][]> = { // [caption it starts on, emoji, text]
  s0: [[0, '🙋', 'Người mới vào đây']], s1: [[0, '🚪', 'Mở cửa nè'], [2, '📱', 'Khỏi cài app']], s2: [[0, '✅', 'Tích nhẹ thôi'], [1, '📧', 'Có Gmail là được'], [2, '🥳', 'Vô nhà rồi!']], s3: [[0, '🎤', 'Tới món chính'], [2, '📋', 'Viết gì đọc nấy'], [3, '🎧', 'Chọn mặt gửi giọng'], [4, '👆', 'Bấm cái rụp']],
  s4: [[0, '🍵', 'Nhấp miếng trà'], [1, '👂', 'Vểnh tai lên']], demo: [[0, '🔊', 'Giọng AI thật nè']], s5: [[0, '📥', 'Rinh về thôi'], [1, '🏃', 'Lẹ lẹ nha'], [2, '⏰', 'Đồng hồ đang chạy'], [3, '😱', 'Mất tiếc lắm']], s6: [[0, '😎', 'Quá là dễ'], [1, '🔖', 'Lưu lẹ kẻo trôi']],
};
const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s}))); const TAGS = order.flatMap((k) => TAG[k].map(([i, e, x]) => ({s: S[k] + D[k].cues[i].s, e, x})));
const Lower = () => { const t = useT(); const v = CUES.filter((x) => t >= x.s).pop() ?? CUES[0], g = TAGS.filter((x) => t >= x.s).pop() ?? TAGS[0]; const {k, c} = v, demo = k === 'demo'; const words = D[k].words.filter((w) => w.s >= c.s - 0.02 && w.s < c.e - 0.02); const u = Math.max(0, t - g.s), i = TAGS.indexOf(g);
  return <><div style={{position: 'absolute', left: 0, width: 1020, top: 1240, display: 'flex', justifyContent: 'center'}}><div style={{background: '#fff', color: INK, border: `6px solid ${INK}`, borderRadius: 44, padding: '0 28px 8px', fontSize: 44, fontWeight: 800, letterSpacing: -1.2, whiteSpace: 'nowrap', transform: `scale(${i ? pop(t, g.s, 8) : 1}) rotate(${(i % 2 ? 1 : -1) * (2 + Math.sin(u * 15) * 4 * Math.exp(-u * 3))}deg)`}}>{g.e} {g.x}</div></div>
    <div style={{position: 'absolute', left: 50, width: 920, top: 1322, textAlign: 'center', textWrap: 'balance', fontSize: 78, fontWeight: 800, letterSpacing: -2.2, lineHeight: 1.16}}>{demo && '“'}{words.map((w, j) => <React.Fragment key={j}><span style={{color: t >= S[k] + w.s ? RED : INK}}>{w.t}</span>{j < words.length - 1 ? ' ' : ''}</React.Fragment>)}{demo && '”'}</div></>; };

export const IteraStart = () => { const t = useT(); return <AbsoluteFill style={{fontFamily: T.sans, background: CREAM}}>
  <div style={{position: 'absolute', left: -300 + Math.sin(t * 0.7) * 60, top: 380, width: 900, height: 900, borderRadius: 450, background: '#FFD9B8', opacity: 0.55}} /><div style={{position: 'absolute', left: 560 - Math.sin(t * 0.6) * 60, top: 820, width: 800, height: 800, borderRadius: 400, background: '#FFC9BE', opacity: 0.5}} />
  <Hook /><Screen /><Header /><End /><Lower />
  <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => interpolate(n / FPS, [S.demo - 0.25, S.demo, S.s5 - 0.3, S.s5], [0.1, 0.02, 0.02, 0.1], cl) * interpolate(n / FPS, [total - 0.9, total], [1, 0], cl)} />
  {order.map((k) => <Sfx key={k} src={`itera_start/${k}.wav`} t={S[k]} v={1} />)}
  {SHOTS.filter((s) => s.tap).map((s) => <Sfx key={s.from} src="fx/pop.wav" t={s.tap!.at} v={0.36} />)}
  {[S.s1 - 0.28, S.s2 - 0.12, S.s3 - 0.12, B.hist, S.s6 - 0.25].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.2} />)}{[B.inn, S.s6].map((s) => <Sfx key={s} src="fx/impact.wav" t={s} v={0.26} />)}
</AbsoluteFill>; };
