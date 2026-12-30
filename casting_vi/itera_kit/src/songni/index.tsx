/** SongNi Tài Lộc: video phong thủy đếm ngược Tết. Entry riêng, không dính thương hiệu ITERA. Props: out/songni/ngayNN.json */
import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, Img, Sequence, continueRender, delayRender, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';

const FPS = 30, W = 1080, H = 1920, TAIL = 1.6;
const sec = (s: number) => Math.round(s * FPS);
const F = 'Be Vietnam Pro, Noto Color Emoji';
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(([['Medium', '500'], ['Bold', '700'], ['ExtraBold', '800']] as const).map(([n, weight]) =>
    new FontFace('Be Vietnam Pro', `url(${staticFile(`fonts/BeVietnamPro-${n}.ttf`)})`, {weight}).load().then((f) => (document as any).fonts.add(f)))).then(() => continueRender(h));
}
type Word = {t: string; s: number; e: number; k: number};
type P = {id: string; day: number; date: string; weekday: string; lunar: string; left: number; theme: string; hook: string[]; pill: string;
  items: {icon: string; title: string; sub: string}[]; words: Word[]; starts: number[]; dur: number};
// [giữa sáng, nền, tối]
const THEME: Record<string, [string, string, string]> = {
  do: ['#D8321F', '#A01313', '#4A0508'], vang: ['#E08A12', '#A8480A', '#4D1804'], ngoc: ['#12917C', '#0A5C54', '#032A2B'], tim: ['#8E3BAF', '#55206F', '#230A33'],
  cam: ['#EA6A1C', '#AE360D', '#4C1105'], la: ['#4C9A35', '#246325', '#0B2C12'], lam: ['#2A7FC4', '#154B87', '#06203F'], nau: ['#B4763A', '#74421B', '#321808'], xam: ['#8C97A8', '#4C5870', '#1C2333'],
};
const GOLD = '#FFD66B', CREAM = '#FFF4D6', INK = '#4A0E08';
const goldText: React.CSSProperties = {background: 'linear-gradient(180deg,#FFF6CF 8%,#FFD763 48%,#F0A422 92%)', WebkitBackgroundClip: 'text', color: 'transparent'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, at: number, damping = 11, stiffness = 170) => spring({frame: f - sec(at), fps: FPS, config: {damping, stiffness}});
const fit = (s: string, max: number, width: number, k = 0.64) => Math.min(max, width / (s.length * k));

const Bg: React.FC<{theme: string}> = ({theme}) => {
  const f = useCurrentFrame(); const [a, b, c] = THEME[theme];
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 66%, ${a} 0%, ${b} 42%, ${c} 100%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: W / 2 - 1500, top: 1270 - 1500, width: 3000, height: 3000, transform: `rotate(${f * 0.12}deg)`, opacity: 0.16,
        background: `repeating-conic-gradient(${GOLD} 0deg 7deg, transparent 7deg 18deg)`, WebkitMaskImage: 'radial-gradient(circle, black 8%, transparent 58%)'}} />
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', top: -30, left: i ? undefined : 26, right: i ? 26 : undefined, transformOrigin: '50% 0', transform: `rotate(${Math.sin(f / 26 + i * 2) * 4}deg)`, width: 110}}>
          <div style={{width: 4, height: 80, background: GOLD, margin: '0 auto'}} />
          <div style={{width: 60, height: 14, borderRadius: 5, background: '#E9A92C', margin: '0 auto'}} />
          <div style={{width: 110, height: 92, borderRadius: '48%', background: 'repeating-linear-gradient(90deg,#E8301F 0 14px,#C21A12 14px 28px)', boxShadow: '0 0 40px rgba(255,120,50,.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 32, color: GOLD}}>{i ? 'LỘC' : 'TÀI'}</div>
          <div style={{width: 60, height: 14, borderRadius: 5, background: '#E9A92C', margin: '0 auto'}} />
          <div style={{width: 12, height: 56, borderRadius: 4, background: '#D3261A', margin: '0 auto'}} />
        </div>
      ))}
      {Array.from({length: 24}, (_, i) => {
        const r = (k: string) => random(`${k}${i}`); const y = ((r('y') * 2100 + f * (1.6 + r('v') * 2.4)) % 2100) - 90; const z = 15 + r('z') * 18; const petal = i % 3 > 0;
        return <div key={i} style={{position: 'absolute', left: r('x') * W + Math.sin(f / 30 + i) * 34, top: y, width: z, height: z * (petal ? 0.8 : 1), opacity: 0.55,
          borderRadius: petal ? '80% 10% 80% 30%' : '50%', background: petal ? '#FFB3C1' : GOLD, transform: `rotate(${f * (1 + r('s') * 2) + i * 40}deg) scaleX(${0.4 + 0.6 * Math.abs(Math.cos(f / 14 + i))})`}} />;
      })}
    </AbsoluteFill>
  );
};

const Goat: React.FC<{p: P; end: number}> = ({p, end}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const talk = p.words.some((w) => t >= w.s && t <= w.e + 0.06);
  let hop = 0; p.starts.forEach((s) => { const x = (t - s) / 0.42; if (x > 0 && x < 1) hop = Math.sin(x * Math.PI); });
  let land = 0; p.starts.forEach((s) => { const x = (t - s - 0.42) / 0.3; if (x > 0 && x < 1) land = Math.sin(x * Math.PI); });
  const intro = sp(f, -0.15, 12, 150), k = p.starts.filter((s) => t >= s).length - 1;
  const hookToItem = sp(f, p.starts[1], 15, 120), close = sp(f, p.starts[4], 13, 130);
  const w = interpolate(hookToItem, [0, 1], [900, 690]) + close * 60;
  const tilt = (k % 2 ? 1 : -1) * 1.6 * (k > 0 ? 1 : 0) + Math.sin(f / 19) * 1.1;
  const sy = 1 + Math.sin(f / 9) * 0.008 + (talk ? Math.sin(f / 2.1) * 0.007 : 0) + hop * 0.04 - land * 0.05;
  return (
    <>
      <div style={{position: 'absolute', left: W / 2 - w * 0.44, top: 1748 + 0, width: w * 0.88, height: 70, borderRadius: '50%', background: 'rgba(0,0,0,.42)', filter: 'blur(16px)', transform: `scale(${1 - hop * 0.18})`}} />
      <Img src={staticFile('songni/goat.png')} style={{position: 'absolute', left: (W - w) / 2, bottom: H - 1800, width: w, transformOrigin: '50% 100%',
        transform: `translateY(${-hop * 64 + (1 - intro) * 500}px) rotate(${tilt}deg) scale(${1 / Math.sqrt(sy)}, ${sy})`}} />
      {p.starts.map((s, i) => i ? Array.from({length: 9}, (_, j) => {
        const x = t - s - 0.1; if (x < 0 || x > 1.1) return null; const a = -Math.PI * (0.1 + 0.8 * (j / 8)), v = 620 + random(`c${i}${j}`) * 380;
        return <div key={`${i}${j}`} style={{position: 'absolute', left: W / 2 + Math.cos(a) * v * x - 24, top: 1400 + Math.sin(a) * v * x + 900 * x * x, fontSize: 50, opacity: interpolate(x, [0.7, 1.1], [1, 0], clamp), fontFamily: F, transform: `rotate(${x * 400 + j * 50}deg)`}}>🪙</div>;
      }) : null)}
    </>
  );
};

const Captions: React.FC<{words: Word[]}> = ({words}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const groups: Word[][] = [];
  words.forEach((w) => { const g = groups[groups.length - 1], last = g && g[g.length - 1];
    if (!g || g.length >= 5 || last.k !== w.k || /[.,!?:]$/.test(last.t) && g.length > 1 || g.reduce((n, x) => n + x.t.length + 1, 0) + w.t.length > 22) groups.push([w]); else g.push(w); });
  const i = groups.findIndex((g, j) => t >= g[0].s - 0.04 && t < (groups[j + 1] ? groups[j + 1][0].s - 0.04 : g[g.length - 1].e + 0.5));
  if (i < 0) return null; const g = groups[i], pop = sp(f, g[0].s - 0.04, 14, 260);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1490, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.2, transform: `scale(${0.88 + 0.12 * pop})`}}>
      {g.map((w, j) => { const on = t >= w.s - 0.04 && (j === g.length - 1 || t < g[j + 1].s - 0.04);
        return <span key={j} style={{display: 'inline-block', margin: '0 7px', color: on ? GOLD : '#fff', WebkitTextStroke: '10px rgba(40,4,4,.92)', paintOrder: 'stroke fill', transform: on ? 'scale(1.06)' : undefined}}>{w.t}</span>; })}
    </div>
  );
};

const card: React.CSSProperties = {background: 'linear-gradient(180deg,#FFFBEF,#FFEFC6)', border: `7px solid #F2B632`, boxShadow: '0 22px 60px rgba(0,0,0,.4), inset 0 0 0 4px #fff', borderRadius: 48};
const PhongThuy: React.FC<P> = (p) => {
  const f = useCurrentFrame(), t = f / FPS, s = p.starts, end = p.dur + TAIL;
  const k = Math.max(0, s.filter((x) => t >= x - 0.05).length - 1);
  return (
    <AbsoluteFill style={{fontFamily: F}}>
      <Bg theme={p.theme} />
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '10px 30px', borderRadius: 60, background: 'rgba(30,2,2,.5)', border: `3px solid ${GOLD}`, color: CREAM, fontWeight: 700, fontSize: 33, whiteSpace: 'nowrap'}}>
          {p.left > 1 ? <>Còn <span style={{color: GOLD, fontWeight: 800}}>{p.left} ngày</span> đến Tết</> : <span style={{color: GOLD}}>Đêm giao thừa</span>}  ·  {p.lunar} âm lịch
        </div>
      </div>
      {k === 0 && (
        <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center'}}>
          {p.hook.map((l, i) => { const q = 0.55 + 0.45 * sp(f, i * 0.3 - 0.1, i ? 9 : 13, 180); const size = fit(l, i ? 130 : 124, 880, 0.68);
            return <div key={i} style={{transform: `scale(${q}) rotate(${i ? -2 : 0}deg)`, margin: i ? '18px 50px 0' : '0 50px', fontWeight: 800, lineHeight: 1.14, letterSpacing: -1, fontSize: size, whiteSpace: 'nowrap',
              ...(i ? {background: '#FFF6DA', color: '#B3140F', borderRadius: 34, padding: '14px 24px 22px', boxShadow: '0 18px 50px rgba(0,0,0,.4)', border: '6px solid #F2B632'} : {color: '#fff', textShadow: '0 8px 0 rgba(60,0,0,.55), 0 14px 40px rgba(0,0,0,.45)'})}}>{l}</div>; })}
        </div>
      )}
      {k >= 1 && k <= 3 && (() => { const it = p.items[k - 1], q = sp(f, s[k] - 0.05), ic = sp(f, s[k] + 0.08, 8, 170), rows = it.sub.includes(' · ') ? it.sub.split(' · ') : [it.sub], table = rows.length > 1;
        return (
          <>
            <div style={{position: 'absolute', top: 252, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14}}>
              {[1, 2, 3].map((n) => <div key={n} style={{width: 120, height: 12, borderRadius: 9, background: 'rgba(255,255,255,.28)', overflow: 'hidden'}}><div style={{height: '100%', background: GOLD, width: `${n < k ? 100 : n > k ? 0 : interpolate(t, [s[k], s[k + 1]], [0, 100], clamp)}%`}} /></div>)}
            </div>
            <div style={{position: 'absolute', left: 80, width: 920, top: 372, height: 580, ...card, transform: `translateX(${(1 - q) * (k % 2 ? 900 : -900)}px) rotate(${(1 - q) * 9}deg)`, textAlign: 'center'}}>
              <div style={{position: 'absolute', left: 28, top: 24, width: 84, height: 84, borderRadius: 50, background: '#C81E14', color: '#fff', fontWeight: 800, fontSize: 50, lineHeight: '80px'}}>{k}</div>
              <div style={{fontSize: table ? 120 : 200, lineHeight: 1.15, marginTop: table ? 14 : 22, transform: `scale(${ic}) rotate(${Math.sin(f / 11) * 4}deg)`}}>{it.icon}</div>
              <div style={{fontWeight: 800, color: '#B3140F', fontSize: fit(it.title, table ? 70 : 88, 840, 0.6), lineHeight: 1.2, whiteSpace: 'nowrap', marginTop: table ? 0 : 14}}>{it.title}</div>
              {table
                ? <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: '14px 24px'}}>{rows.map((r, i) => <div key={i} style={{background: '#FFE09A', color: INK, fontWeight: 700, fontSize: rows.length < 4 ? 46 : 42, padding: '6px 24px', borderRadius: 20, whiteSpace: 'nowrap'}}>{r}</div>)}</div>
                : <div style={{fontWeight: 700, color: INK, fontSize: fit(it.sub, 50, 840, 0.58), whiteSpace: 'nowrap', marginTop: 18}}>{it.sub}</div>}
            </div>
          </>
        ); })()}
      {k === 4 && (
        <div style={{position: 'absolute', left: 80, width: 920, top: 290, height: 640, ...card, transform: `scale(${sp(f, s[4] - 0.05, 13)})`, padding: '30px 44px', boxSizing: 'border-box'}}>
          <div style={{fontWeight: 800, color: '#B3140F', fontSize: 50, textAlign: 'center', marginBottom: 12}}>Tóm lại nè</div>
          {p.items.map((it, i) => { const q = sp(f, s[4] + 0.15 + i * 0.15, 13);
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, height: 112, borderBottom: '3px dashed #E9C36A', opacity: q, transform: `translateX(${(1 - q) * 80}px)`}}><div style={{fontSize: 70, width: 90}}>{it.icon}</div><div style={{fontWeight: 800, color: INK, fontSize: fit(it.title, 54, 700, 0.6), whiteSpace: 'nowrap'}}>{it.title}</div></div>; })}
          <div style={{margin: '30px auto 0', width: 'fit-content', padding: '14px 44px', borderRadius: 60, background: '#C81E14', color: '#fff', fontWeight: 800, fontSize: fit(p.pill, 48, 720, 0.6), whiteSpace: 'nowrap', transform: `scale(${1 + 0.03 * Math.sin(f / 5)})`}}>{p.pill}</div>
        </div>
      )}
      <Goat p={p} end={end} />
      <Captions words={p.words} />
      <div style={{position: 'absolute', top: 1836, left: 0, right: 0, textAlign: 'center', color: 'rgba(255,244,214,.85)', fontWeight: 500, fontSize: 25}}>SongNi Tài Lộc · Quan niệm dân gian, để tham khảo · Giọng đọc và hình bằng AI</div>
      <Audio src={staticFile(`shorts/songni/${p.id}.wav`)} />
      <Audio src={staticFile('songni/bed.wav')} loop volume={(x) => interpolate(x / FPS, [0, 0.3, end - 0.8, end], [0.15, 0.13, 0.16, 0], clamp)} />
      <Sequence durationInFrames={60}><Audio src={staticFile('fx/impact.wav')} volume={0.4} /></Sequence>
      {s.slice(1).map((x, i) => <Sequence key={i} from={Math.max(0, sec(x) - 5)} durationInFrames={40}><Audio src={staticFile('fx/whoosh.wav')} volume={0.28} /><Audio src={staticFile('fx/pop.wav')} volume={0.3} /></Sequence>)}
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="PhongThuy" component={PhongThuy as any} width={W} height={H} fps={FPS} durationInFrames={300} defaultProps={{} as any}
  calculateMetadata={({props}: any) => ({durationInFrames: sec(props.dur + TAIL)})} />);
