/** SongNi Tài Lộc: video phong thủy đếm ngược Tết. Entry riêng, không dính thương hiệu ITERA. Props: out/songni/ngayNN.json */
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';

const FPS = 30, W = 1080, H = 1920, TAIL = 1.6;
const sec = (s: number) => Math.round(s * FPS);
const F = 'Be Vietnam Pro, Noto Color Emoji';
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(([['Medium', '500'], ['Bold', '700'], ['ExtraBold', '800']] as const).map(([n, weight]) =>
    new FontFace('Be Vietnam Pro', `url(${staticFile(`fonts/BeVietnamPro-${n}.ttf`)})`, {weight}).load().then((f) => (document as any).fonts.add(f)))).then(() => continueRender(h));
}
type Word = {t: string; s: number; e: number; k: number};
type P = {id: string; label: string; theme: string; hook: string[]; pill: string;
  items: {icon: string; title: string; sub: string}[]; words: Word[]; starts: number[]; dur: number};
const GOLD = '#FFD66B', CREAM = '#FFF4D6', INK = '#4A0E08';
const goldText: React.CSSProperties = {background: 'linear-gradient(180deg,#FFF6CF 8%,#FFD763 48%,#F0A422 92%)', WebkitBackgroundClip: 'text', color: 'transparent'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, at: number, damping = 11, stiffness = 170) => spring({frame: f - sec(at), fps: FPS, config: {damping, stiffness}});
const fit = (s: string, max: number, width: number, k = 0.64) => Math.min(max, width / (s.length * k));

const Bg: React.FC<{theme: string; starts: number[]}> = ({theme, starts}) => {
  const f = useCurrentFrame(), t = f / FPS;
  let pulse = 0; starts.forEach((x) => { const d = t - x; if (d > 0 && d < 1) pulse = Math.max(pulse, 1 - d); });
  const z = 1.06 + Math.sin(f / 90) * 0.015;
  return (
    <AbsoluteFill style={{background: '#0E0704', overflow: 'hidden'}}>
      <Img src={staticFile(`songni/bg-${theme}.jpg`)} style={{position: 'absolute', width: W, height: H, transform: `scale(${z})`}} />
      <Img src={staticFile('songni/ring.png')} style={{position: 'absolute', left: W / 2 - 580, top: 960 - 580, width: 1160, height: 1160, opacity: 0.8 + pulse * 0.2, transform: `rotate(${f * 0.16}deg) scale(${1 + pulse * 0.035})`}} />
      <Img src={staticFile('songni/clouds.png')} style={{position: 'absolute', width: W, height: H, transform: `scale(${1.03 + Math.sin(f / 70) * 0.012})`, transformOrigin: '50% 80%'}} />
      {[[-46, -40, 0, 1], [866, -40, 1, 1], [122, -130, 2, 0.72], [770, -130, 3, 0.72]].map(([x, y, i, k]) => (
        <Img key={i} src={staticFile(`songni/lantern-${i}.png`)} style={{position: 'absolute', left: x, top: y, width: 260 * k, transformOrigin: '50% 0', transform: `rotate(${Math.sin(f / 28 + i * 1.7) * 3.5}deg)`}} />
      ))}
      {Array.from({length: 34}, (_, i) => {
        const r = (k: string) => random(`${k}${i}`); const y = H - ((r('y') * 2000 + f * (0.8 + r('v') * 2)) % 2000); const z = 5 + r('z') * 13;
        return <div key={i} style={{position: 'absolute', left: r('x') * W + Math.sin(f / 32 + i) * 26, top: y, width: z, height: z, borderRadius: '50%', opacity: 0.3 + 0.55 * Math.abs(Math.sin(f / 16 + i * 2)), background: 'radial-gradient(circle,#FFF6CF 0%,#FFC54D 45%,rgba(255,170,40,0) 72%)'}} />;
      })}
    </AbsoluteFill>
  );
};

// 4 đoạn chú dê cử động (Muse, đã tách nền bằng key_goat.py): 144 hình, 24 hình/giây, đầu và cuối trùng dáng nên lặp mượt
const N = 144;
const clipOf = (k: number, n: number, seed: string) => k === 0 ? (random(seed) < 0.5 ? 'chao' : 'ngacnhien') : k === n + 1 ? 'mung' : k % 2 ? 'noi' : (random(seed + k) < 0.5 ? 'ngacnhien' : 'chao');
const GoatClip: React.FC<{p: P; w: number; style: React.CSSProperties}> = ({p, w, style}) => {
  const t = useCurrentFrame() / FPS, n = p.items.length, k = Math.max(0, p.starts.filter((s) => t >= s).length - 1), x = t - p.starts[k];
  const src = (j: number) => staticFile(`songni/goat/${clipOf(j, n, p.id)}/${String(Math.floor((t - p.starts[j]) * 24) % N).padStart(3, '0')}.webp`);
  const W2 = w * 1.25, img: React.CSSProperties = {position: 'absolute', left: -w * 0.125, bottom: 0, width: W2};  // tượng chiếm 576/720 bề ngang khung
  return (
    <div style={{...style, height: W2 * 894 / 720}}>
      {k > 0 && x < 0.2 ? <Img src={src(k - 1)} style={img} /> : null}
      <Img src={src(k)} style={{...img, opacity: k > 0 ? Math.min(1, x / 0.2) : 1}} />
    </div>
  );
};

const Goat: React.FC<{p: P; end: number}> = ({p, end}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const talk = p.words.some((w) => t >= w.s && t <= w.e + 0.06);
  let hop = 0; p.starts.forEach((s) => { const x = (t - s) / 0.42; if (x > 0 && x < 1) hop = Math.sin(x * Math.PI); });
  let land = 0; p.starts.forEach((s) => { const x = (t - s - 0.42) / 0.3; if (x > 0 && x < 1) land = Math.sin(x * Math.PI); });
  const intro = sp(f, -0.15, 12, 150), k = p.starts.filter((s) => t >= s).length - 1;
  const hookToItem = sp(f, p.starts[1], 15, 120), close = sp(f, p.starts[p.items.length + 1], 13, 130);
  const w = interpolate(hookToItem, [0, 1], [900, 690]) + close * 60;
  
  const sy = 1 + hop * 0.03 - land * 0.035;
  return (
    <>
      <div style={{position: 'absolute', left: W / 2 - 520, top: 1330 - 520, width: 1040, height: 1040, background: 'radial-gradient(circle, rgba(255,214,120,.55) 0%, rgba(255,180,70,.18) 45%, transparent 68%)'}} />
      <GoatClip p={p} w={w} style={{position: 'absolute', left: (W - w) / 2, top: 1780 + hop * 50, width: w, transform: 'scaleY(-1)', opacity: 0.3 * intro, WebkitMaskImage: 'linear-gradient(0deg, black 0%, transparent 16%)'}} />
      <div style={{position: 'absolute', left: W / 2 - w * 0.44, top: 1748 + 0, width: w * 0.88, height: 70, borderRadius: '50%', background: 'rgba(0,0,0,.42)', filter: 'blur(16px)', transform: `scale(${1 - hop * 0.18})`}} />
      <GoatClip p={p} w={w} style={{position: 'absolute', left: (W - w) / 2, bottom: H - 1800, width: w, transformOrigin: '50% 100%',
        transform: `translateY(${-hop * 64 + (1 - intro) * 500}px) scale(${1 / Math.sqrt(sy)}, ${sy})`}} />
      {p.starts.map((s, i) => i ? Array.from({length: 9}, (_, j) => {
        const x = t - s - 0.1; if (x < 0 || x > 1.1) return null; const a = -Math.PI * (0.1 + 0.8 * (j / 8)), v = 620 + random(`c${i}${j}`) * 380;
        return <div key={`${i}${j}`} style={{position: 'absolute', left: W / 2 + Math.cos(a) * v * x - 24, top: 1400 + Math.sin(a) * v * x + 900 * x * x, fontSize: 50, opacity: interpolate(x, [0.7, 1.1], [1, 0], clamp), fontFamily: F, transform: `rotate(${x * 400 + j * 50}deg)`}}>🪙</div>;
      }) : null)}
    </>
  );
};

const Captions: React.FC<{words: Word[]; top?: number}> = ({words, top = 1490}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const groups: Word[][] = [];
  words.forEach((w) => { const g = groups[groups.length - 1], last = g && g[g.length - 1];
    if (!g || g.length >= 5 || last.k !== w.k || /[.,!?:]$/.test(last.t) && g.length > 1 || g.reduce((n, x) => n + x.t.length + 1, 0) + w.t.length > 22) groups.push([w]); else g.push(w); });
  const i = groups.findIndex((g, j) => t >= g[0].s - 0.04 && t < (groups[j + 1] ? groups[j + 1][0].s - 0.04 : g[g.length - 1].e + 0.5));
  if (i < 0) return null; const g = groups[i], pop = sp(f, g[0].s - 0.04, 14, 260);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.2, transform: `scale(${0.88 + 0.12 * pop})`}}>
      {g.map((w, j) => { const on = t >= w.s - 0.04 && (j === g.length - 1 || t < g[j + 1].s - 0.04);
        return <span key={j} style={{display: 'inline-block', margin: '0 7px', color: on ? GOLD : '#fff', WebkitTextStroke: '10px rgba(40,4,4,.92)', paintOrder: 'stroke fill', transform: on ? 'scale(1.06)' : undefined}}>{w.t}</span>; })}
    </div>
  );
};

const card: React.CSSProperties = {background: 'linear-gradient(180deg,rgba(62,20,10,.95),rgba(28,9,5,.95))', border: '6px solid #F2B632', boxShadow: '0 22px 60px rgba(0,0,0,.55), 0 0 50px rgba(255,190,80,.35), inset 0 0 0 4px rgba(255,220,140,.25)', borderRadius: 48};
const PhongThuy: React.FC<P> = (p) => {
  const f = useCurrentFrame(), t = f / FPS, s = p.starts, end = p.dur + TAIL, n = p.items.length;
  const k = Math.max(0, s.filter((x) => t >= x - 0.05).length - 1);
  return (
    <AbsoluteFill style={{fontFamily: F}}>
      <Bg theme={p.theme} starts={s} />
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '10px 30px', borderRadius: 60, background: 'rgba(30,2,2,.5)', border: `3px solid ${GOLD}`, color: CREAM, fontWeight: 700, fontSize: 33, whiteSpace: 'nowrap'}}>
          <span style={{color: GOLD, fontWeight: 800}}>Phong thủy 2027</span>
        </div>
      </div>
      {k === 0 && (
        <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center'}}>
          {p.hook.map((l, i) => { const q = 0.55 + 0.45 * sp(f, i * 0.3 - 0.1, i ? 9 : 13, 180); const size = fit(l, i ? 130 : 124, 880, 0.68);
            return <div key={i} style={{transform: `scale(${q}) rotate(${i ? -2 : 0}deg)`, margin: i ? '18px 50px 0' : '0 50px', fontWeight: 800, lineHeight: 1.14, letterSpacing: -1, fontSize: size, whiteSpace: 'nowrap',
              ...(i ? {background: '#FFF6DA', color: '#B3140F', borderRadius: 34, padding: '14px 24px 22px', boxShadow: '0 18px 50px rgba(0,0,0,.4)', border: '6px solid #F2B632'} : {color: '#FFE08A', textShadow: '0 7px 0 #5A1B06, 0 14px 40px rgba(0,0,0,.7)'})}}>{l}</div>; })}
        </div>
      )}
      {k >= 1 && k <= n && (() => { const it = p.items[k - 1], q = sp(f, s[k] - 0.05), ic = sp(f, s[k] + 0.08, 8, 170), rows = it.sub.includes(' · ') ? it.sub.split(' · ') : [it.sub], table = rows.length > 1;
        return (
          <>
            <div style={{position: 'absolute', top: 252, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14}}>
              {p.items.map((_, j) => j + 1).map((n) => <div key={n} style={{width: 120, height: 12, borderRadius: 9, background: 'rgba(255,255,255,.28)', overflow: 'hidden'}}><div style={{height: '100%', background: GOLD, width: `${n < k ? 100 : n > k ? 0 : interpolate(t, [s[k], s[k + 1]], [0, 100], clamp)}%`}} /></div>)}
            </div>
            <div style={{position: 'absolute', left: 80, width: 920, top: 372, height: 580, ...card, transform: `translateX(${(1 - q) * (k % 2 ? 900 : -900)}px) rotate(${(1 - q) * 9}deg)`, textAlign: 'center'}}>
              <div style={{position: 'absolute', left: 28, top: 24, width: 84, height: 84, borderRadius: 50, background: '#C81E14', color: '#fff', fontWeight: 800, fontSize: 50, lineHeight: '80px'}}>{k}</div>
              <div style={{fontSize: table ? 120 : 200, lineHeight: 1.15, marginTop: table ? 14 : 22, transform: `scale(${ic}) rotate(${Math.sin(f / 11) * 4}deg)`}}>{it.icon}</div>
              <div style={{fontWeight: 800, ...goldText, fontSize: fit(it.title, table ? 70 : 88, 840, 0.6), lineHeight: 1.2, whiteSpace: 'nowrap', marginTop: table ? 0 : 14}}>{it.title}</div>
              {table
                ? <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: '14px 24px'}}>{rows.map((r, i) => <div key={i} style={{background: '#FFE09A', color: INK, fontWeight: 700, fontSize: rows.length < 4 ? 46 : 42, padding: '6px 24px', borderRadius: 20, whiteSpace: 'nowrap'}}>{r}</div>)}</div>
                : <div style={{fontWeight: 700, color: '#fff', fontSize: fit(it.sub, 50, 840, 0.58), whiteSpace: 'nowrap', marginTop: 18}}>{it.sub}</div>}
            </div>
          </>
        ); })()}
      {k === n + 1 && (
        <div style={{position: 'absolute', left: 80, width: 920, top: 290, height: 640, ...card, transform: `scale(${sp(f, s[n + 1] - 0.05, 13)})`, padding: '30px 44px', boxSizing: 'border-box'}}>
          <div style={{fontWeight: 800, ...goldText, fontSize: 50, textAlign: 'center', marginBottom: 12}}>Tóm lại nè</div>
          {p.items.map((it, i) => { const q = sp(f, s[n + 1] + 0.15 + i * 0.15, 13);
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, height: n > 3 ? 74 : 112, borderBottom: '3px dashed rgba(242,182,50,.45)', opacity: q, transform: `translateX(${(1 - q) * 80}px)`}}><div style={{fontSize: n > 3 ? 48 : 70, width: 90}}>{it.icon}</div><div style={{fontWeight: 800, color: '#fff', fontSize: fit(it.title + (n > 3 ? ': ' + it.sub.replace('Ví ', '') : ''), 54, 700, 0.6), whiteSpace: 'nowrap'}}>{it.title}{n > 3 ? ': ' + it.sub.replace('Ví ', '') : ''}</div></div>; })}
          <div style={{margin: `${n > 3 ? 20 : 30}px auto 0`, width: 'fit-content', padding: '14px 44px', borderRadius: 60, background: '#C81E14', color: '#fff', fontWeight: 800, fontSize: fit(p.pill, 48, 720, 0.6), whiteSpace: 'nowrap', transform: `scale(${1 + 0.03 * Math.sin(f / 5)})`}}>{p.pill}</div>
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
// Người dẫn (Thầy Bình): mỗi câu một clip Muse đã nhép miệng theo giọng; chữ nằm trên đầu, phụ đề ngang ngực
type H2 = P & {clips: {src: string; at: number; zoom: number}[]; sig?: boolean};
const HTAIL = 0.55, SIG = 4.2;
// Chữ ký kênh: cùng một clip, câu nói, chuông và khung chữ ở cuối MỌI video. Không đổi giữa các bài.
const ChuKy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{fontFamily: F, background: '#120805', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1.02 + f * 0.0006})`, transformOrigin: '60% 62%'}}><OffthreadVideo src={staticFile('songni/binh/sig/xoa-de.mp4')} muted style={{width: W, height: H, objectFit: 'cover'}} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(20,6,2,.72) 0%,rgba(20,6,2,.4) 24%,transparent 38%,transparent 84%,rgba(20,6,2,.7) 100%)'}} />
      {new Array(26).fill(0).map((_, i) => { const y = ((f * (7 + random(`v${i}`) * 9) + random(`y${i}`) * 2300) % 2300) - 200, r = 16 + random(`r${i}`) * 26;
        return <div key={i} style={{position: 'absolute', left: random(`x${i}`) * W, top: y, width: r, height: r, borderRadius: r, background: 'radial-gradient(circle at 35% 30%,#FFF3B8,#F6B92E 55%,#B8740E)', opacity: 0.85 * interpolate(f, [8, 22], [0, 1], clamp), transform: `scaleX(${Math.cos(f / 6 + i)})`}} />; })}
      <div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', whiteSpace: 'nowrap', fontWeight: 800, lineHeight: 1.16}}>
        <div style={{fontSize: 104, color: '#FFF4D6', textShadow: '0 6px 0 #5A1B06, 0 12px 36px rgba(0,0,0,.8)', transform: `scale(${0.5 + 0.5 * sp(f, 0.08, 10, 200)})`}}>XOA ĐẦU DÊ</div>
        <div style={{fontSize: 122, paddingTop: 34, marginTop: -26, ...goldText, filter: 'drop-shadow(0 6px 0 #5A1B06)', opacity: f >= sec(1.3) ? 1 : 0, transform: `scale(${0.4 + 0.6 * sp(f, 1.3, 9, 200)})`}}>LỘC THEO VỀ!</div>
        <div style={{margin: '22px auto 0', width: 'fit-content', padding: '10px 44px 16px', borderRadius: 60, background: '#C81E14', border: `5px solid ${GOLD}`, color: '#fff', fontSize: 58, transform: `scale(${sp(f, 2.45, 11)})`}}>SongNi Tài Lộc</div>
      </div>
      <div style={{position: 'absolute', top: 1836, left: 0, right: 0, textAlign: 'center', color: 'rgba(255,244,214,.92)', fontWeight: 500, fontSize: 25}}>Quan niệm dân gian, để tham khảo · Nhân vật, giọng đọc và hình bằng AI</div>
      <Audio src={staticFile('shorts/songni/chuky.wav')} />
      <Sequence from={sec(1.3)}><Audio src={staticFile('songni/chuong-ket.wav')} volume={0.32} /></Sequence>
    </AbsoluteFill>
  );
};
const NguoiDan: React.FC<H2> = (p) => {
  const f = useCurrentFrame(), t = f / FPS, s = p.starts, body = p.dur + (p.sig ? 0.25 : HTAIL), end = body + (p.sig ? SIG : 0), n = p.items.length;
  const k = Math.max(0, s.filter((x) => t >= x - 0.12).length - 1), it = p.items[k - 1];
  return (
    <AbsoluteFill style={{fontFamily: F, background: '#120805', overflow: 'hidden'}}>
      {p.clips.map((c, i) => { const a = Math.round(c.at * FPS), b = i + 1 < p.clips.length ? Math.round(p.clips[i + 1].at * FPS) : Math.ceil(body * FPS);
        return <Sequence key={i} from={a} durationInFrames={b - a}><AbsoluteFill style={{transform: `scale(${c.zoom + (f - a) * 0.00022})`, transformOrigin: '50% 42%'}}><OffthreadVideo src={staticFile(c.src)} muted style={{width: W, height: H, objectFit: 'cover'}} /></AbsoluteFill></Sequence>; })}
      <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(20,6,2,.62) 0%,rgba(20,6,2,.28) 20%,transparent 32%,transparent 86%,rgba(20,6,2,.7) 100%)'}} />
      <div style={{position: 'absolute', top: 92, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '8px 28px', borderRadius: 60, background: 'rgba(30,2,2,.62)', border: `3px solid ${GOLD}`, color: GOLD, fontWeight: 800, fontSize: 32, whiteSpace: 'nowrap'}}>SongNi Tài Lộc · Phong thủy 2027</div>
      </div>
      {k === 0 && <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center'}}>
        {p.hook.map((l, i) => { const q = 0.55 + 0.45 * sp(f, i * 0.3 - 0.1, i ? 9 : 13, 180);
          return <div key={i} style={{transform: `scale(${q}) rotate(${i ? -2 : 0}deg)`, width: i ? 'fit-content' : undefined, margin: i ? '10px auto 0' : 0, fontWeight: 800, lineHeight: 1.14, letterSpacing: -1, fontSize: fit(l, i ? 92 : 116, 860, 0.66), whiteSpace: 'nowrap',
            ...(i ? {background: '#FFF6DA', color: '#B3140F', borderRadius: 30, padding: '8px 34px 16px', border: '5px solid #F2B632', boxShadow: '0 14px 40px rgba(0,0,0,.45)'} : {color: '#FFE08A', textShadow: '0 6px 0 #5A1B06, 0 12px 36px rgba(0,0,0,.8)'})}}>{l}</div>; })}
      </div>}
      {k >= 1 && k <= n && <div style={{position: 'absolute', left: 60, width: 960, top: 182, height: 212, boxSizing: 'border-box', ...card, borderWidth: 5, borderRadius: 40, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', transform: `translateX(${(1 - sp(f, s[k] - 0.1, 14)) * (k % 2 ? 1100 : -1100)}px)`}}>
        <div style={{fontSize: 118, width: 150, textAlign: 'center', transform: `scale(${sp(f, s[k] + 0.08, 8, 170)})`}}>{it.icon}</div>
        <div style={{flex: 1}}>
          <div style={{fontWeight: 800, ...goldText, fontSize: fit(it.title, it.sub.split(' · ').length > 2 ? 50 : it.sub.length > 24 ? 62 : 74, 700, 0.6), lineHeight: 1.2, whiteSpace: 'nowrap'}}>{it.title}</div>
          {(it.sub.length > 24 ? it.sub.split(' · ') : [it.sub]).map((r, i, a) => <div key={i} style={{fontWeight: 700, color: '#fff', fontSize: fit(r, a.length > 2 ? 33 : a.length > 1 ? 38 : 44, 700, 0.56), lineHeight: 1.22, whiteSpace: 'nowrap', marginTop: i ? 0 : 4}}>{r}</div>)}
        </div>
      </div>}
      {k === n + 1 && <div style={{position: 'absolute', left: 60, width: 960, top: 178, ...card, borderWidth: 5, borderRadius: 40, padding: '18px 40px 26px', boxSizing: 'border-box', transform: `scale(${sp(f, s[n + 1] - 0.1, 14)})`}}>
        {p.items.map((x, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: n > 3 ? 56 : 72, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap'}}><span style={{fontSize: 46, width: 64}}>{x.icon}</span><span style={{fontSize: fit(x.title + (x.sub.length <= 24 ? x.sub : ''), 42, 760, 0.56)}}>{x.title}{x.sub.length <= 24 && <span style={{color: GOLD, fontWeight: 700}}>{'  ' + x.sub}</span>}</span></div>)}
        <div style={{margin: '12px auto 0', width: 'fit-content', padding: '8px 38px 12px', borderRadius: 60, background: '#C81E14', color: '#fff', fontWeight: 800, fontSize: 42, whiteSpace: 'nowrap', transform: `scale(${1 + 0.03 * Math.sin(f / 5)})`}}>{p.pill}</div>
      </div>}
      <Captions words={p.words} top={1140} />
      <div style={{position: 'absolute', top: 1836, left: 0, right: 0, textAlign: 'center', color: 'rgba(255,244,214,.92)', fontWeight: 500, fontSize: 25}}>Quan niệm dân gian, để tham khảo · Nhân vật, giọng đọc và hình bằng AI</div>
      <Audio src={staticFile(`shorts/songni/${p.id}.wav`)} />
      <Audio src={staticFile('songni/chuong-mo.wav')} volume={0.3} />
      {p.sig && <Sequence from={Math.ceil(body * FPS)}><ChuKy /></Sequence>}
      <Audio src={staticFile('songni/bed.wav')} loop volume={(x) => interpolate(x / FPS, [0, 0.3, end - 0.6, end], [0.12, 0.1, 0.12, 0], clamp)} />
      {s.slice(1).map((x, i) => <Sequence key={i} from={Math.max(0, sec(x) - 5)} durationInFrames={40}><Audio src={staticFile('fx/whoosh.wav')} volume={0.16} /></Sequence>)}
    </AbsoluteFill>
  );
};
registerRoot(() => <>
  <Composition id="PhongThuy" component={PhongThuy as any} width={W} height={H} fps={FPS} durationInFrames={300} defaultProps={{} as any}
    calculateMetadata={({props}: any) => ({durationInFrames: sec(props.dur + TAIL)})} />
  <Composition id="NguoiDan" component={NguoiDan as any} width={W} height={H} fps={FPS} durationInFrames={300} defaultProps={{} as any}
    calculateMetadata={({props}: any) => ({durationInFrames: props.sig ? Math.ceil((props.dur + 0.25) * FPS) + sec(SIG) : sec(props.dur + HTAIL)})} />
</>);
