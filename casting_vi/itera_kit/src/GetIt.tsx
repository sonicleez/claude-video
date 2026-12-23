/** GetIt download tutorials (TikTok, Facebook). Real screenshots in a phone, camera pans to each tap.
 *  Data: src/<name>.data.json {clip: {dur, words:[{t,s,e}], cues:[{t,s,e}]}} built by assets/getit/build.py <name>.
 *  Each tutorial is one config passed to makeTutorial(); see the bottom of this file. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FPS, T, sec} from './brand';
import tiktokData from './getit.data.json';
import facebookData from './getit_fb.data.json';

type Item = {t: string; s: number; e: number};
type Data = Record<string, {dur: number; words: Item[]; cues: Item[]}>;
type At = (clip: string, phrase: string) => number;
type Starts = Record<string, number>;
type StepT = {from: number; to: number; n: number; t: string; note?: string};
// One shot = one screenshot, visible from `from`; `y` = image y (923x2000 space) the camera centres on.
type Shot = {img: string; from: number; y: number; tap?: {at: number; x: number; y: number; w: number; h: number; r: number}};
type Config = {
  data: unknown; audio: string; shots: (at: At, S: Starts) => Shot[]; steps: (S: Starts) => StepT[];
  hook: {lines: [string, string, string]; img: string};
  info: {clip: string; title: [string, string]; rows: {name: string; color: string; say: string}[]; note?: {say: string; lines: [string, string]}};
};

const makeTutorial = (cfg: Config) => {
const D = cfg.data as Data;
const ORDER = Object.keys(D), INFO = cfg.info.clip, END = ORDER[ORDER.length - 1];
const GAP = 0.22, TAIL = 1.3;
const START: Record<string, number> = {};
let acc = 0.1;
for (const k of ORDER) { START[k] = acc; acc += D[k].dur + GAP; }
const DURATION = sec(acc + TAIL);

const GOLD = '#E9BE84', GOLD2 = '#F1D3A2', INK = '#17120B', TEAL = '#7FD6C8';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const norm = (s: string) => s.toLowerCase().replace(/[.,!?]/g, '');
/** Absolute time (s) when a phrase starts being spoken. */
const at = (clip: string, phrase: string) => {
  const p = phrase.split(' '), w = D[clip].words;
  const i = w.findIndex((_, k) => p.every((x, j) => w[k + j] && norm(w[k + j].t) === x));
  if (i < 0) throw new Error(`phrase not found: ${clip} "${phrase}"`);
  return START[clip] + w[i].s;
};

const shots = cfg.shots(at, START);
const PW = 800, K = PW / 923, PH = 2000 * K, PX = 100, CY = 880, TOP = 440;
const camY = (y: number) => Math.min(TOP, CY - y * K);

const Bg = () => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 70) * 120;
  return <AbsoluteFill style={{background: '#0A0B0F'}}>
    <AbsoluteFill style={{background: `radial-gradient(620px 760px at ${540 + dx}px 900px, rgba(190,120,55,.30), transparent 72%)`}} />
    <AbsoluteFill style={{background: `radial-gradient(520px 420px at ${300 - dx}px 160px, rgba(233,190,132,.16), transparent 72%)`}} />
  </AbsoluteFill>;
};

const usePop = (t: number, damping = 13) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - sec(t), fps, config: {damping, stiffness: 190, mass: 0.7}});
};

const Tap: React.FC<{tap: NonNullable<Shot['tap']>}> = ({tap}) => {
  const f = useCurrentFrame(); const t = f / FPS - tap.at;
  if (t < -0.45 || t > 1.4) return null;
  const inn = interpolate(t, [-0.45, -0.1], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const press = interpolate(t, [-0.06, 0.06, 0.2], [1, 0.8, 1], cl);
  const rip = interpolate(t, [0, 0.55], [0, 1], cl);
  return <>
    <div style={{position: 'absolute', left: (tap.x - tap.w / 2) * K - 8, top: (tap.y - tap.h / 2) * K - 8, width: tap.w * K + 16, height: tap.h * K + 16,
      borderRadius: tap.r, border: `6px solid ${GOLD}`, boxShadow: `0 0 44px ${GOLD}, inset 0 0 22px rgba(233,190,132,.35)`, opacity: inn, transform: `scale(${1.25 - 0.25 * inn})`}} />
    {t > 0 && <div style={{position: 'absolute', left: tap.x * K - 90, top: tap.y * K - 90, width: 180, height: 180, borderRadius: 90,
      border: '8px solid #fff', opacity: 1 - rip, transform: `scale(${0.3 + rip})`}} />}
    <div style={{position: 'absolute', left: tap.x * K - 34, top: tap.y * K - 34 + (1 - inn) * 260, width: 68, height: 68, borderRadius: 34, opacity: inn,
      background: 'rgba(255,255,255,.28)', border: '5px solid #fff', boxShadow: '0 8px 26px rgba(0,0,0,.55)', transform: `scale(${press})`}} />
  </>;
};

const Phone = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const end = START[INFO];
  if (t < START.s1 - 0.1 || t > end + 0.1) return null;
  let y = camY(shots[0].y);
  for (let i = 1; i < shots.length; i++) {
    const p = interpolate(t, [shots[i].from - 0.08, shots[i].from + 0.42], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
    y += (camY(shots[i].y) - y) * p;
  }
  const enter = interpolate(t, [START.s1 - 0.1, START.s1 + 0.35], [1, 0], {...cl, easing: Easing.out(Easing.cubic)});
  const exit = interpolate(t, [end - 0.25, end + 0.1], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  const mask = 'linear-gradient(to bottom, transparent 405px, #000 445px, #000 1500px, rgba(0,0,0,.25) 1800px)';
  return <AbsoluteFill style={{maskImage: mask, WebkitMaskImage: mask}}>
    <div style={{position: 'absolute', left: PX, top: 0, width: PW, height: PH, transform: `translateY(${y + (enter + exit) * 1500}px)`}}>
      <div style={{position: 'absolute', inset: -12, borderRadius: 92, background: '#1d1a17', border: '3px solid #6b543a', boxShadow: '0 30px 120px rgba(0,0,0,.8)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 78, overflow: 'hidden', background: '#000'}}>
        {shots.map((s, i) => {
          const o = i === 0 ? 1 : interpolate(t, [s.from, s.from + 0.16], [0, 1], cl);
          return o > 0 ? <Img key={i} src={staticFile(`getit/${s.img}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', opacity: o}} /> : null;
        })}
      </div>
      {shots.map((s, i) => s.tap && t < (shots[i + 1]?.from ?? 1e9) + 0.05 && t >= s.from - 0.1 ? <Tap key={i} tap={s.tap} /> : null)}
    </div>
  </AbsoluteFill>;
};

const STEPS = cfg.steps(START);
const Step: React.FC<StepT> = ({from, to, n, t, note}) => {
  const f = useCurrentFrame(); const p = usePop(from); const now = f / FPS;
  if (now < from || now >= to) return null;
  return <div style={{position: 'absolute', left: 100, top: 232, width: 820, display: 'flex', alignItems: 'center', gap: 28, transform: `translateY(${(1 - p) * -60}px)`, opacity: Math.min(1, p)}}>
    <div style={{width: 128, height: 128, borderRadius: 40, flexShrink: 0, background: `linear-gradient(135deg, ${GOLD2}, #D9A05F)`, color: INK, fontWeight: 800, fontSize: 88, display: 'grid', placeItems: 'center', transform: `rotate(${(1 - p) * -40}deg)`}}>{n}</div>
    <div>
      <div style={{fontSize: 32, fontWeight: 600, color: GOLD}}>Bước {n}/3{note ? ` (${note})` : ''}</div>
      <div style={{fontSize: 64, fontWeight: 800, color: '#fff', lineHeight: 1.15, letterSpacing: -1.5, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  </div>;
};

const Hook = () => {
  const f = useCurrentFrame(); const t = f / FPS; const sw = at('s0', 'dán link') - 0.08;
  const a = usePop(-0.3), b = usePop(sw), free = usePop(at('s0', 'miễn phí'), 9);
  if (t >= START.s1) return null;
  const second = t >= sw; const drift = f * 0.35;
  const out = interpolate(t, [START.s1 - 0.18, START.s1], [1, 0], cl);
  return <AbsoluteFill style={{opacity: out}}>
    <div style={{position: 'absolute', left: 80, top: 250, width: 860, fontWeight: 800, letterSpacing: -3, lineHeight: 1.12, color: '#fff'}}>
      {!second ? <div style={{fontSize: 108, transform: `scale(${0.85 + 0.15 * a})`, transformOrigin: 'left top'}}>{cfg.hook.lines[0]}<br />{cfg.hook.lines[1]}<br /><span style={{color: GOLD}}>{cfg.hook.lines[2]}</span></div>
        : <div style={{fontSize: 132, transform: `scale(${0.7 + 0.3 * b})`, transformOrigin: 'left top'}}>Dán link<br /><span style={{color: GOLD}}>là xong!</span></div>}
    </div>
    <div style={{position: 'absolute', left: 230, top: 700, width: 560, height: 560 * 2000 / 923, borderRadius: 60, overflow: 'hidden', border: '10px solid #1d1a17', boxShadow: '0 0 0 3px #6b543a, 0 40px 120px rgba(0,0,0,.8)', transform: `translateY(${-drift}px) rotate(${second ? 3 * (1 - b) : -3}deg) scale(${second ? 0.92 + 0.08 * b : 1})`}}>
      <Img src={staticFile(`getit/${second ? '1' : cfg.hook.img}.jpg`)} style={{width: '100%', display: 'block'}} />
    </div>
    {t >= at('s0', 'miễn phí') && <div style={{position: 'absolute', left: 560, top: 620, padding: '18px 40px', borderRadius: 28, background: `linear-gradient(135deg, ${GOLD2}, #D9A05F)`, color: INK, fontSize: 72, fontWeight: 800, transform: `rotate(-8deg) scale(${free})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>Miễn phí</div>}
  </AbsoluteFill>;
};

const Row: React.FC<{name: string; color: string; when: number; i: number}> = ({name, color, when, i}) => {
  const p = usePop(when);
  return <div style={{position: 'absolute', left: 100, top: 470 + i * 142, width: 800, height: 120, borderRadius: 36, background: 'rgba(255,255,255,.06)', border: `3px solid ${color}`, display: 'flex', alignItems: 'center', padding: '0 40px', boxSizing: 'border-box',
    transform: `translateX(${(1 - p) * (i % 2 ? 500 : -500)}px)`, opacity: Math.min(1, p)}}>
    <span style={{width: 30, height: 30, borderRadius: 15, background: color, marginRight: 30}} />
    <span style={{fontSize: name.length > 14 ? 52 : 62, fontWeight: 700, color: '#fff', flex: 1, whiteSpace: 'nowrap'}}>{name}</span>
    <svg width="58" height="58" viewBox="0 0 24 24"><path d="M4 12.5l5.2 5.2L20 6.8" stroke={TEAL} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="26" strokeDashoffset={26 * (1 - Math.min(1, p))} /></svg>
  </div>;
};
const Sources = () => {
  const t = useCurrentFrame() / FPS; const h = usePop(START[INFO]); const n = usePop(cfg.info.note ? at(INFO, cfg.info.note.say) : 0);
  if (t < START[INFO] || t >= START[END]) return null;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 100, top: 240, width: 820, fontSize: 82, fontWeight: 800, lineHeight: 1.14, letterSpacing: -2, color: '#fff', opacity: Math.min(1, h), transform: `translateY(${(1 - h) * 50}px)`}}>{cfg.info.title[0]}<br /><span style={{color: GOLD}}>{cfg.info.title[1]}</span></div>
    {cfg.info.rows.map((x, i) => <Row key={i} i={i} name={x.name} color={x.color} when={at(INFO, x.say)} />)}
    {cfg.info.note && <div style={{position: 'absolute', left: 100, top: 1062, width: 800, boxSizing: 'border-box', padding: '28px 40px', borderRadius: 36, background: `linear-gradient(135deg, ${GOLD2}, #D9A05F)`, color: INK, fontSize: 44, lineHeight: 1.3, fontWeight: 700, transform: `scale(${n})`}}>{cfg.info.note.lines[0]}<br />{cfg.info.note.lines[1]}</div>}
  </AbsoluteFill>;
};

const End = () => {
  const t = useCurrentFrame() / FPS; const a = usePop(START[END]), b = usePop(START[END] + 0.25), c = usePop(START[END] + 0.5);
  if (t < START[END]) return null;
  const glow = 0.5 + 0.5 * Math.sin(t * 5);
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 80, width: 860, top: 470, textAlign: 'center', fontSize: 190, fontWeight: 800, letterSpacing: -8, color: '#fff', transform: `scale(${a})`}}>GetIt<span style={{color: '#E8853D'}}>.</span></div>
    <div style={{position: 'absolute', left: 80, width: 860, boxSizing: 'border-box', top: 760, textAlign: 'center', padding: '34px 0', borderRadius: 40, background: `linear-gradient(135deg, ${GOLD2}, #D9A05F)`, color: INK, fontSize: 66, fontWeight: 800, letterSpacing: -1.5, transform: `scale(${b})`, boxShadow: `0 0 ${40 + 50 * glow}px rgba(233,190,132,.5)`}}>Lưu lại để dùng khi cần</div>
    <div style={{position: 'absolute', left: 80, width: 860, top: 950, textAlign: 'center', color: '#fff', opacity: Math.min(1, c)}}>
      <div style={{fontSize: 46, fontWeight: 600}}>Gói miễn phí: 1 lượt tải mỗi 5 phút</div>
      <div style={{fontSize: 34, fontWeight: 500, color: '#B9B2A8', marginTop: 22}}>Giọng đọc AI làm bằng ITERA</div>
    </div>
  </AbsoluteFill>;
};

const Captions = () => {
  const t = useCurrentFrame() / FPS;
  for (const k of ORDER) for (const c of D[k].cues) {
    const s = START[k] + c.s, e = START[k] + c.e;
    if (t < s || t >= e) continue;
    const pop = interpolate(t, [s, s + 0.1], [0.92, 1], cl);
    return <div style={{position: 'absolute', left: 60, width: 880, top: 1310, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '16px 34px 20px', borderRadius: 28, background: 'rgba(8,8,11,.9)', border: '2px solid rgba(233,190,132,.35)', color: '#fff', fontSize: 54, fontWeight: 700, lineHeight: 1.25, textAlign: 'center', textWrap: 'balance', transform: `scale(${pop})`}}>{c.t}</div>
    </div>;
  }
  return null;
};

const Sound: React.FC<{src: string; t: number; v?: number}> = ({src, t, v = 0.3}) =>
  <Sequence from={Math.max(0, sec(t))}><Audio src={staticFile(src)} volume={v} /></Sequence>;

const Component = () => (
  <AbsoluteFill style={{fontFamily: T.sans}}>
    <Bg /><Hook /><Phone />
    {STEPS.map((s) => <Step key={s.n} {...s} />)}
    <Sources /><End /><Captions />
    <Audio loop src={staticFile('fx/bed86.wav')} volume={(f) => 0.1 * interpolate(f, [DURATION - 30, DURATION], [1, 0], cl)} />
    {ORDER.map((k) => <Sound key={k} src={`${cfg.audio}/${k}.wav`} t={START[k]} v={1} />)}
    {shots.filter((s) => s.tap).map((s, i) => <Sound key={i} src="fx/pop.wav" t={s.tap!.at} v={0.35} />)}
    {[...STEPS.map((x) => x.from), START[INFO]].map((t, i) => <Sound key={i} src="fx/whoosh.wav" t={t - 0.15} v={0.22} />)}
    <Sound src="fx/impact.wav" t={START[END]} v={0.3} />
  </AbsoluteFill>
);
return {Component, duration: DURATION};
};

export const TikTok = makeTutorial({
  data: tiktokData, audio: 'getit',
  hook: {lines: ['Video hay', 'mà không', 'tải về được?'], img: '2'},
  steps: (S) => [
  {from: S.s1, to: S.s2, n: 1, t: 'Sao chép link video'},
  {from: S.s2, to: S.s4, n: 2, t: 'Dán vào GetIt'},
  {from: S.s4, to: S.s5, n: 3, t: 'Lưu vào máy', note: 'iPhone'},
],
  shots: (at, S) => [
  {img: '2', from: S.s1, y: 1330, tap: {at: at('s1', 'chia sẻ'), x: 858, y: 1500, w: 90, h: 70, r: 35}},
  {img: '3', from: at('s1', 'chia sẻ') + 0.55, y: 1560, tap: {at: at('s1', 'sao chép'), x: 88, y: 1620, w: 136, h: 210, r: 30}},
  {img: '1', from: S.s2, y: 560},
  {img: '1', from: at('s2', 'dán link') - 0.4, y: 1330, tap: {at: at('s2', 'dán link') + 0.1, x: 781, y: 1329, w: 124, h: 116, r: 20}},
  {img: '4', from: at('s2', 'dán link') + 0.75, y: 1480, tap: {at: at('s2', 'lấy link'), x: 461, y: 1622, w: 776, h: 124, r: 24}},
  {img: '5', from: S.s3 + 0.1, y: 900, tap: {at: at('s3', 'tải file'), x: 461, y: 861, w: 804, h: 118, r: 28}},
  {img: '6', from: at('s3', 'rồi bấm') - 0.1, y: 960, tap: {at: at('s3', 'tải về'), x: 787, y: 1059, w: 130, h: 74, r: 22}},
  {img: '7', from: S.s4, y: 1150, tap: {at: at('s4', 'mở file'), x: 461, y: 1172, w: 830, h: 138, r: 26}},
  {img: '8', from: at('s4', 'bấm chia'), y: 1060, tap: {at: at('s4', 'lưu video'), x: 362, y: 1180, w: 160, h: 215, r: 34}},
],
  info: {clip: 's5', title: ['Link công khai', 'là dán được'], rows: [
    {name: 'YouTube', color: '#FF6B63', say: 'youtube'}, {name: 'TikTok', color: '#7FE3DC', say: 'tiktok'},
    {name: 'Facebook', color: '#6EA0FF', say: 'facebook'}, {name: 'Instagram', color: '#F59AC0', say: 'instagram'},
  ], note: {say: 'nhớ', lines: ['Chỉ tải video của bạn,', 'hoặc video bạn được phép dùng']}},
});

export const Facebook = makeTutorial({
  data: facebookData, audio: 'getit_fb',
  hook: {lines: ['Video Facebook', 'hay mà không', 'tải về được?'], img: 'fb1'},
  steps: (S) => [
    {from: S.s1, to: S.s2, n: 1, t: 'Sao chép link video'},
    {from: S.s2, to: S.s4, n: 2, t: 'Dán vào GetIt'},
    {from: S.s4, to: S.s6, n: 3, t: 'Lưu vào máy', note: 'iPhone, Safari'},
  ],
  shots: (at, S) => [
    {img: 'fb1', from: S.s1, y: 1330, tap: {at: at('s1', 'chia sẻ'), x: 862, y: 1482, w: 92, h: 84, r: 35}},
    {img: 'fb2', from: at('s1', 'chia sẻ') + 0.55, y: 1600, tap: {at: at('s1', 'sao chép'), x: 268, y: 1818, w: 150, h: 226, r: 30}},
    {img: '1', from: S.s2, y: 560},
    {img: '1', from: at('s2', 'dán link') - 0.4, y: 1330, tap: {at: at('s2', 'dán link') + 0.1, x: 781, y: 1329, w: 124, h: 116, r: 20}},
    {img: 'fb3', from: at('s2', 'dán link') + 0.75, y: 1480, tap: {at: at('s2', 'lấy link'), x: 461, y: 1626, w: 776, h: 124, r: 24}},
    {img: 'fb4', from: S.s3 + 0.1, y: 860, tap: {at: at('s3', 'tải file'), x: 461, y: 818, w: 804, h: 118, r: 28}},
    {img: 'fb5', from: at('s3', 'rồi bấm') - 0.1, y: 960, tap: {at: at('s3', 'tải về'), x: 787, y: 1059, w: 130, h: 74, r: 22}},
    {img: 'fb4', from: S.s4, y: 1640, tap: {at: at('s4', 'menu'), x: 246, y: 1876, w: 84, h: 80, r: 34}},
    {img: 'fb6', from: at('s4', 'chọn tải') - 0.35, y: 1290, tap: {at: at('s4', 'tải về'), x: 445, y: 1381, w: 450, h: 104, r: 26}},
    {img: 'fb7', from: at('s4', 'rồi mở') - 0.05, y: 1150, tap: {at: at('s4', 'file vừa'), x: 461, y: 1172, w: 830, h: 138, r: 26}},
    {img: 'fb8', from: S.s5, y: 1060, tap: {at: at('s5', 'lưu video'), x: 362, y: 1180, w: 160, h: 215, r: 34}},
  ],
  info: {clip: 's6', title: ['Trước khi tải,', 'nhớ kiểm tra'], rows: [
    {name: 'Video để công khai', color: '#6EA0FF', say: 'video phải'},
    {name: 'Video của bạn', color: '#7FE3DC', say: 'video của'},
    {name: 'Hoặc được phép dùng', color: '#E9BE84', say: 'hoặc'},
  ]},
});
