/**
 * OtoTaxiExplainer — "Có 500 triệu: mua ô tô hay gửi ngân hàng rồi đi taxi?" in the pixel world of PixelExplainer.
 * 13 scenes: hook, setup, the "fuel only" illusion, three cost layers (running, depreciation, lost interest),
 * cost per km, 400 km case, break-even, 1.500 km case, the car-loan trap, taxi + rental combo, 3 checks.
 * Every number is illustrative and computed in examples/oto-hay-taxi.json notes.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Sprite} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, rnd, stars, skyline, bank, vault, billboard, sunrise, night, piggy, coinStack} from './PixelExplainer';

const K = 5, L = (v: number) => v * K;
const CS = 1.5;                       // character scale: bigger, smoother pixel people
const SIDE = 304, LANE = 350;         // sidewalk (people) and road lane (cars), logical y
const fmt = (v: number) => {
  if (v >= 1e9) return `${(v / 1e9).toFixed(2).replace(/0$/, '').replace('.', ',')} tỷ`;
  if (v >= 1e8) return `${Math.round(v / 1e6)} triệu`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} triệu`;
  return `${Math.round(v).toLocaleString('de-DE')} đ`;
};
const Num: React.FC<{t: number; at: number; to: number; x?: number; y: number; size: number; color: string; sign?: string; dur?: number; tail?: string}> = ({t, at, to, x, y, size, color, sign = '', dur = 1.2, tail = ''}) =>
  t < at ? null : <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{sign + fmt(to * prog(t, at, dur)) + tail}</Txt>;

const TAXI = {body: '#ffc928', shade: '#d99a12'}, RED = {body: '#ff4f5e', shade: '#c22f45'}, TEAL = {body: '#3fd0c0', shade: '#249c90'};
// side-view pixel car in local units (64 x 34), anchored at its centre-bottom (x, y), scaled by sc
export function car(r: R, x: number, y: number, col: {body: string; shade: string}, o: {t: number; flip?: boolean; taxi?: boolean; roll?: number; lights?: boolean; sc?: number}) {
  const sc = o.sc ?? 1.4, f = !!o.flip;
  const R_ = (u: number, v: number, w: number, h: number, c: string, a = 1) => r.rect(f ? x - (u + w - 32) * sc : x + (u - 32) * sc, y + v * sc, w * sc, h * sc, c, a);
  const D = (u: number, v: number, rad: number, c: string) => r.disc(f ? x - (u - 32) * sc : x + (u - 32) * sc, y + v * sc, rad * sc, c);
  const sb = o.roll ? (Math.sin(o.t * 18) > 0 ? 0.5 : 0) : 0;
  R_(-2, 0, 68, 1.5, '#000000', 0.35);
  if (o.lights) for (let i = 0; i < 30; i++) R_(64 + i, -14 - i * 0.25 + sb, 1, 6 + i * 0.5, '#fff3b0', 0.22 - i * 0.007);
  for (let j = 0; j < 13; j++) {const inset = Math.round((12 - j) * 0.55), w = 34 - 2 * inset + Math.round(j * 0.4);
    R_(14 + inset, -31 + j + sb, w, 1, INK); if (j > 0) R_(15 + inset, -31 + j + sb, w - 2, 1, col.body);}
  R_(19, -27 + sb, 10, 8, '#7fd3ff'); R_(31, -27 + sb, 12, 8, '#7fd3ff'); R_(20, -26 + sb, 3, 6, '#d8f4ff'); R_(32, -26 + sb, 3, 6, '#d8f4ff');
  R_(29, -28 + sb, 2, 11, col.shade);
  R_(1, -18 + sb, 62, 13, INK); R_(2, -17 + sb, 60, 11, col.body); R_(2, -10 + sb, 60, 4, col.shade); R_(2, -17 + sb, 60, 1, '#ffffff', 0.35);
  R_(30, -15 + sb, 1, 8, col.shade); R_(24, -14 + sb, 4, 1, INK); R_(36, -14 + sb, 4, 1, INK);
  R_(58, -16 + sb, 4, 3, '#fff3b0'); R_(2, -16 + sb, 3, 3, '#ff5d6c');
  R_(56, -8 + sb, 7, 2, '#c7cbe0'); R_(1, -8 + sb, 6, 2, '#c7cbe0');
  if (o.taxi) {R_(25, -34 + sb, 12, 4, INK); R_(26, -33 + sb, 10, 3, '#fff3b0'); for (let i = 0; i < 15; i++) R_(4 + i * 4, -12 + sb, 2, 2, i % 2 ? INK : '#ffffff');}
  for (const wx of [14, 50]) {D(wx, -5, 6, INK); D(wx, -5, 5, '#2f3346'); D(wx, -5, 2.5, '#c7cbe0');
    const a = -(o.roll ?? 0) * 0.5; D(wx + Math.cos(a) * 3.5, -5 + Math.sin(a) * 3.5, 1, '#8a90a8');}
}
export function streetNight(r: R, t: number, speed = 0) {r.band(0, 290, '#070d26', '#22265a'); stars(r, t, 60, 130);
  skyline(r, 280, '#151b44', '#ffd76a', 5, 50, 170, 0.3); skyline(r, 292, '#0f1433', '#ff9de2', 13, 20, 80, 0.18);
  r.rect(0, 290, LW, 20, '#3a3550'); for (let x = 0; x < LW; x += 18) r.rect(x, 290, 1, 20, '#4a4466'); r.rect(0, 308, LW, 3, '#5a5478');
  r.band(311, LH, '#2a2940', '#17172a'); const off = (t * speed) % 32; for (let x = -32; x < LW + 32; x += 32) r.rect(x - off, 362, 16, 2, '#ffd76a');
  for (const lx of [10, 206]) {r.rect(lx, 200, 2, 108, '#2a2540'); r.rect(lx - 6, 196, 14, 4, '#2a2540'); r.disc(lx + 1, 210, 14, '#ffd76a', 0.1); r.rect(lx - 3, 200, 8, 2, '#fff3c4');}}
export function streetDay(r: R, t: number) {r.band(0, 200, '#7fc8ff', '#ffe0b8'); r.disc(170, 60, 16, '#fff4c4');
  for (let i = 0; i < 3; i++) {const cx = ((i * 80 + t * 6) % 260) - 30; r.disc(cx, 40 + i * 22, 8, '#ffffff'); r.disc(cx + 9, 38 + i * 22, 10, '#ffffff'); r.disc(cx + 19, 41 + i * 22, 7, '#ffffff');}
  skyline(r, 280, '#9fb3d9', '#ffffff', 41, 50, 160, 0.05); skyline(r, 292, '#7d8fbf', '#ffffff', 47, 20, 80, 0.03);
  r.rect(0, 290, LW, 20, '#c9c3d8'); for (let x = 0; x < LW; x += 18) r.rect(x, 290, 1, 20, '#b3adc6'); r.rect(0, 308, LW, 3, '#9a93b0');
  r.band(311, LH, '#55536a', '#3c3a50'); for (let x = 0; x < LW + 32; x += 32) r.rect(x, 362, 16, 2, '#ffffff');
  r.rect(196, 230, 5, 80, '#7a5236'); r.disc(198, 220, 18, '#3fa060'); r.disc(188, 230, 11, '#4fb872');}
function showroom(r: R, t: number) {r.rect(0, 0, LW, LH, '#e9edf6'); r.band(0, 90, '#cfd6e8', '#e9edf6');
  r.rect(10, 60, 196, 180, '#b9c6e0'); r.band(62, 238, '#8fb4ff', '#dbe7ff', 12, 204); skyline(r, 238, '#9db0d8', '#ffffff', 61, 30, 120, 0.15, 12, 204);
  for (const x of [10, 74, 140, 204]) r.rect(x, 60, 3, 180, '#7d8bb8');
  r.rect(0, 238, LW, 4, '#7d8bb8'); r.band(242, LH, '#f4f6fb', '#d7dce9'); for (let y = 250; y < LH; y += 10) r.rect(0, y, LW, 1, '#c9cfde');
  for (const sx of [80, 150]) for (let j = 0; j < 340; j++) r.rect(sx - j * 0.12, j, 1 + j * 0.24, 1, '#fffbe6', 0.14);
  r.disc(120, 372, 46, '#ffffff', 0.5);}
export function garage(r: R, t: number) {r.rect(0, 0, LW, LH, '#2a2d3f'); r.band(0, 120, '#1c1e2c', '#2a2d3f');
  for (let y = 40; y < 300; y += 6) r.rect(0, y, LW, 1, '#33374d');
  r.rect(20, 150, 176, 170, INK); r.rect(22, 152, 172, 168, '#3d4260'); for (let y = 156; y < 318; y += 8) r.rect(24, y, 168, 2, '#4a5074');
  r.rect(98, 126, 20, 6, '#c7cbe0'); r.disc(108, 134, 24, '#ffe9a0', 0.12); r.rect(100, 132, 16, 2, '#fff3c4');
  r.rect(0, 320, LW, LH - 320, '#3a3d4c'); for (let i = 0; i < 6; i++) r.disc(30 + rnd(i) * 160, 345 + rnd(i + 9) * 30, 4 + rnd(i + 3) * 5, '#33364a');
  r.rect(4, 250, 14, 70, '#4a4f6a'); for (let i = 0; i < 4; i++) r.rect(6, 258 + i * 15, 10, 4, ['#ff5d6c', '#ffd34d', '#4aa9ff', '#3fe08f'][i]);}
export function gasStation(r: R, t: number, mirror = false) {streetNight(r, t);
  const rr = mirror ? ({rect: (x: number, y: number, w: number, h: number, c: string, a?: number) => r.rect(LW - x - w, y, w, h, c, a), disc: (x: number, y: number, d: number, c: string, a?: number) => r.disc(LW - x, y, d, c, a)} as any as R) : r;
  rr.rect(4, 150, 120, 8, INK); rr.rect(5, 151, 118, 6, '#ffd34d'); rr.rect(5, 157, 118, 2, '#d99a12'); rr.rect(14, 158, 5, 150, '#c7cbe0'); rr.rect(110, 158, 5, 150, '#c7cbe0');
  rr.disc(64, 162, 40, '#fff3b0', 0.08);
  const x = 64, y = 308; rr.rect(x - 11, y - 52, 22, 52, INK); rr.rect(x - 10, y - 51, 20, 50, '#ff5d6c'); rr.rect(x - 7, y - 47, 14, 11, '#0b1230');
  rr.rect(x - 6, y - 45, 12, 2, '#5df0ff', Math.sin(t * 4) > 0 ? 1 : 0.5); rr.rect(x - 6, y - 41, 8, 2, '#5df0ff'); rr.rect(x - 7, y - 30, 14, 3, '#ffffff'); rr.rect(x + 10, y - 40, 4, 2, INK); rr.rect(x + 13, y - 40, 2, 22, INK);}
function iceberg(r: R, t: number) {r.band(0, 200, '#0b1a44', '#1e3f7a'); stars(r, t, 40, 120);
  const bob = Math.sin(t * 1.5) * 1.5;
  for (let j = 0; j < 40; j++) {const w = 8 + j * 1.6; r.rect(108 - w / 2 + (j % 3), 160 + j + bob, w, 1, j < 4 ? '#ffffff' : '#dff4ff');}
  r.band(200, LH, '#1d5fa8', '#0a1f4a');
  for (let j = 0; j < 150; j++) {const w = 70 + Math.sin(j / 18) * 30 + j * 0.8; r.rect(108 - w / 2, 202 + j + bob, w, 1, '#7fc3ff', 0.55);}
  for (let i = 0; i < 18; i++) r.rect((i * 29 + t * 12) % LW, 200 + (i % 3), 12, 1, '#ffffff', 0.5);}

function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const H_ = (o: Partial<Parameters<typeof drawChar>[1]>) => drawChar(r, {who: 'hung', x: 176, y: SIDE, t, st: 'idle', face: 'smile', sc: CS, flip: true, ...o} as any);
  const L_ = (o: Partial<Parameters<typeof drawChar>[1]>) => drawChar(r, {who: 'lan', x: 40, y: SIDE, t, st: 'idle', face: 'smile', sc: CS, ...o} as any);
  switch (k) {
    case 0: {streetNight(r, t, 0); H_({st: t > 4 ? 'point' : 'idle'}); L_({st: t > 2.4 ? 'wave' : 'idle'});
      car(r, 158, LANE, RED, {t, flip: true});
      const tx = interpolate(t, [0, 2], [-90, 56], clamp); car(r, tx, LANE, TAXI, {t, taxi: true, roll: t < 2 ? tx : 0, lights: true}); break;}
    case 1: {streetNight(r, t); H_({st: t > 3.5 && t < 6 ? 'cheer' : 'idle'}); L_({st: t > 6 ? 'coin' : 'idle'}); piggy(r, 66, SIDE - 2);
      car(r, 152, LANE, RED, {t, flip: true}); break;}
    case 2: {gasStation(r, t, true); H_({x: 116, st: t > 5 ? 'shrug' : 'idle', flip: false, face: t > 5 ? 'o' : 'smile'}); L_({x: 30, st: t > 2 ? 'wave' : 'idle'});
      car(r, 154, LANE, RED, {t, flip: true}); car(r, interpolate(t, [0, 3], [-110, 46], clamp), LANE + 4, TAXI, {t, taxi: true, roll: t * 10, lights: true});
      if (t > 6) {const p = prog(t, 6, 0.4); r.rect(0, 0, LW, LH, '#0b1a44', 0.85 * p); if (p > 0.6) iceberg(r, t);} break;}
    case 3: {garage(r, t); car(r, 100, 344, RED, {t, sc: 1.6}); H_({x: 184, y: 330, st: t > 6 ? 'shrug' : 'think', flip: true, face: t > 6 ? 'o' : 'flat'}); break;}
    case 4: {showroom(r, t); car(r, 120, 366, RED, {t, sc: 1.6}); H_({x: 34, y: 330, st: t < 2 ? 'cheer' : t > 5.5 ? 'sad' : 'idle', face: t > 5.5 ? 'sad' : t > 2 ? 'o' : 'smile'}); break;}
    case 5: {bank(r, t); piggy(r, 160, 328); L_({x: 132, y: 330, st: t > 1 && t < 5 ? 'coin' : t >= 5 ? 'cheer' : 'idle', flip: false}); break;}
    case 6: {vault(r, t);
      coinStack(r, 60, 300, Math.round(64 * prog(t, 0.4, 0.9))); coinStack(r, 108, 300, Math.round(60 * prog(t, 1.2, 0.9))); coinStack(r, 156, 300, Math.round(45 * prog(t, 2.0, 0.9)));
      H_({x: 194, y: 340, st: t > 4.5 ? 'sad' : 'idle', face: t > 4.5 ? 'sad' : 'o'}); L_({x: 22, y: 340, st: t > 6 ? 'cheer' : 'idle'}); break;}
    case 7: {billboard(r, t); H_({x: 152, y: 352, st: t > 4 ? 'sad' : 'idle', face: t > 4 ? 'sad' : 'smile'}); L_({x: 64, y: 352, st: t > 4 ? 'cheer' : 'idle'}); break;}
    case 8: {streetDay(r, t); H_({x: 172, st: t < 3 ? 'think' : 'point'}); L_({x: 44, st: t > 4 ? 'wave' : 'idle'});
      car(r, interpolate(t, [0, 9], [-40, 250], clamp), LANE, RED, {t, roll: t * 10}); break;}
    case 9: {streetNight(r, t, 90); car(r, interpolate(t, [0, 10], [50, 150], clamp), LANE, RED, {t, roll: t * 14, lights: true});
      if (t > 7) for (let i = 0; i < 70; i++) {const x = (rnd(i) * LW + t * 40) % LW, y = (rnd(i + 7) * LH + t * 260) % LH; r.rect(x, y, 0.6, 5, '#9fc3ff', 0.6);}
      break;}
    case 10: {bank(r, t); H_({x: 60, y: 330, st: t > 6 ? 'sad' : 'idle', face: t > 6 ? 'sad' : 'flat'});
      for (let i = 0; i < 6; i++) if (t > 3 + i * 0.5) {const p = prog(t, 3 + i * 0.5, 0.8); r.disc(70 + p * 80, 290 - Math.sin(p * 3.14) * 40, 3, '#ffd34d');} break;}
    case 11: {streetDay(r, t); L_({x: 40, st: t > 5 ? 'wave' : 'point', flip: false});
      car(r, interpolate(t, [0, 2.4], [320, 160], clamp), LANE, TAXI, {t, taxi: true, flip: true, roll: t * 8});
      if (t > 4) car(r, interpolate(t, [4, 6], [-60, 60], clamp), LANE - 2, TEAL, {t, roll: t * 8}); break;}
    case 12: {sunrise(r, t); car(r, 160, 360, RED, {t}); H_({x: 112, y: 330, st: t > 6 ? 'wave' : 'think', flip: false}); L_({x: 56, y: 330, st: t > 6 ? 'wave' : 'idle'}); break;}
  }
}
const World: React.FC<{k: number; t: number; inEnd: boolean; et: number}> = ({k, t, inEnd, et}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext('2d')!;
    const r = new R(); paint(r, k, t, inEnd, et);
    ctx.putImageData(new ImageData(new Uint8ClampedArray(r.d.buffer), RWW, RHH), 0, 0);
  }, [k, t, inEnd, et]);
  return <canvas ref={ref} width={RWW} height={RHH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

const Bars: React.FC<{t: number; at: number; taxi: number; carV: number; max: number; base?: number; maxH?: number}> = ({t, at, taxi, carV, max, base = 1180, maxH = 560}) => {
  const bar = (x: number, v: number, col: string, name: string, d: number) => {const q = prog(t, at + d, 1.3), h = (v / max) * maxH * q;
    return (<>
      <div style={{position: 'absolute', left: x - 120, top: base - h, width: 240, height: h, background: col, border: '6px solid #17121f', borderBottom: 'none', boxShadow: `0 0 50px ${col}66`}} />
      <Txt t={t} at={at + d} x={x} y={base + 50} size={44} color={col}>{name}</Txt>
      <Num t={t} at={at + d} to={v} x={x} y={base - h - 56} size={62} color="#ffffff" dur={1.3} />
    </>);};
  return t < at ? null : (<>{bar(320, taxi, TAXI.body, 'Lan · taxi', 0)}{bar(760, carV, RED.body, 'Hùng · ô tô', 0.7)}</>);
};
const Row: React.FC<{t: number; at: number; y: number; label: string; val: string; light?: boolean}> = ({t, at, y, label, val, light}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 34px',
    background: light ? 'rgba(255,255,255,.9)' : 'rgba(10,14,40,.85)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: light ? '#24366e' : '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span><span style={{color: light ? '#c22f45' : C.gold}}>{val}</span></div>);
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={260} size={60} color={C.ink}>CÓ</Txt>
      <Txt t={t} at={0.5} y={380} size={150} color={C.gold}>500 TRIỆU</Txt>
      <Txt t={t} at={1.2} y={520} size={70} color={RED.body}>MUA Ô TÔ</Txt>
      <Txt t={t} at={1.7} y={610} size={50} color={C.ink}>hay gửi ngân hàng rồi</Txt>
      <Txt t={t} at={2.2} y={700} size={70} color={TAXI.body}>ĐI TAXI?</Txt>
      <Pill t={t} at={6.0} x={W / 2} y={830} color={C.red} text="20 km/ngày: xe nhà đắt hơn taxi?!" size={46} />
    </>);
    case 1: return (<>
      <Txt t={t} at={0.2} y={250} size={60}>CÙNG VẠCH XUẤT PHÁT</Txt>
      <Pill t={t} at={0.8} x={W / 2} y={350} color="#24366e" text="500 triệu · 600 km/tháng (20 km/ngày)" size={42} />
      <Pill t={t} at={3.0} x={W / 2} y={480} color={RED.body} text="Hùng: mua xe mới 500 triệu" size={46} />
      <Pill t={t} at={5.6} x={W / 2} y={590} color={C.lan} dark text="Lan: gửi 6%/năm + đi taxi" size={46} />
      <Txt t={t} at={7.6} y={700} size={42} color={TAXI.body}>taxi giả định 15.000 đ/km</Txt>
    </>);
    case 2: return (t < 6 ? <>
      <Txt t={t} at={0.2} y={250} size={58}>NHÌN QUA THÌ…</Txt>
      <Pill t={t} at={0.8} x={W / 2} y={360} color={TAXI.body} dark text="Lan: taxi 9 triệu/tháng" size={50} />
      <Pill t={t} at={2.4} x={W / 2} y={470} color={RED.body} text="Hùng: xăng ≈1 triệu/tháng" size={50} />
      <Txt t={t} at={4.0} y={600} size={64} color={C.gold}>Hùng thắng chắc?</Txt>
    </> : <>
      <Txt t={t} at={6.3} y={230} size={64} color="#ffffff">XĂNG CHỈ LÀ</Txt>
      <Txt t={t} at={6.6} y={330} size={84} color="#7fe3ff">PHẦN NỔI</Txt>
      <Txt t={t} at={7.6} y={L(300)} size={48} color="#ffffff">bên dưới còn 3 lớp chi phí</Txt>
    </>);
    case 3: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.gold} dark text="LỚP 1 · TIỀN NUÔI XE" size={54} />
      <Row t={t} at={1.0} y={290} label="Gửi xe" val="1,5 tr" />
      <Row t={t} at={2.0} y={400} label="Bảo hiểm · phí đường · đăng kiểm" val="0,8 tr" />
      <Row t={t} at={3.4} y={510} label="Bảo dưỡng · rửa xe · cầu đường" val="0,65 tr" />
      <Row t={t} at={5.0} y={620} label="Xăng (600 km)" val="1,05 tr" />
      <Pill t={t} at={6.2} x={W / 2} y={780} color="#24366e" text="≈ 4 triệu / tháng" size={56} />
      <Txt t={t} at={7.2} y={890} size={76} color={C.red}>5 năm: −240 triệu</Txt>
    </>);
    case 4: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.gold} dark text="LỚP 2 · XE MẤT GIÁ" size={54} />
      <Txt t={t} at={1.0} y={330} size={50} color="#3a2a55">mua 500 triệu → 5 năm sau bán lại</Txt>
      <Num t={t} at={2.0} to={275e6} y={460} size={120} color="#24366e" />
      <Txt t={t} at={2.4} y={560} size={38} color="#3a2a55">(còn ≈55%, giả định)</Txt>
      <Pill t={t} at={4.4} x={W / 2} y={680} color={C.red} text="Mất −225 triệu" size={70} />
      <Txt t={t} at={6.0} y={800} size={44} color="#3a2a55">dù xe chỉ nằm im trong hầm</Txt>
    </>);
    case 5: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.gold} dark text="LỚP 3 · LÃI BỎ LỠ" size={54} />
      <Txt t={t} at={1.2} y={330} size={50} color="#3a2a55">500 triệu · lãi 6%/năm · 5 năm</Txt>
      <Num t={t} at={2.6} to={169e6} y={480} size={130} color="#1f8a55" sign="+" />
      <Sprite name="coin-drop" t={t} at={1.4} x={L(160)} y={L(330)} scale={3} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={220} size={58}>CỘNG CẢ 3 LỚP</Txt>
      <Txt t={t} at={0.4} x={L(60)} y={L(300 - 64 - 16)} size={38} color="#ffb0b8">nuôi xe 240</Txt>
      <Txt t={t} at={1.2} x={L(108)} y={L(300 - 60 - 16)} size={38} color="#ffb0b8">mất giá 225</Txt>
      <Txt t={t} at={2.0} x={L(156)} y={L(300 - 45 - 16)} size={38} color="#ffb0b8">lãi 169</Txt>
      <Num t={t} at={2.6} to={634e6} y={360} size={130} color={C.red} sign="= " />
      <Txt t={t} at={3.4} y={460} size={44} color="#ffffff">cho 36.000 km trong 5 năm</Txt>
      <Pill t={t} at={4.6} x={790} y={600} color={RED.body} text="Xe: ≈17.600 đ/km" size={44} />
      <Pill t={t} at={5.2} x={290} y={600} color={TAXI.body} dark text="Taxi: 15.000 đ/km" size={44} />
      <Txt t={t} at={6.4} y={720} size={56} color={C.lan}>Đi taxi rẻ hơn ≈94 triệu</Txt>
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={L(52)} size={58}>NẾU CHỈ ĐI 400 KM/THÁNG</Txt>
      <Pill t={t} at={0.6} x={W / 2} y={L(78)} color="#24366e" text="tổng 5 năm" size={40} />
      <Bars t={t} at={1.0} taxi={360e6} carV={613e6} max={650e6} base={1250} maxH={470} />
      <Pill t={t} at={4.4} x={W / 2} y={490} color={RED.body} text="Xe nhà: ≈25.500 đ/km" size={50} />
      <Pill t={t} at={6.4} x={W / 2} y={600} color={TAXI.body} dark text="Taxi rẻ hơn ≈250 triệu" size={54} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.3} y={240} size={60} color="#24366e">ĐIỂM HOÀ VỐN</Txt>
      <Txt t={t} at={0.8} y={390} size={150} color="#c22f45">≈ 720 km</Txt>
      <Txt t={t} at={1.2} y={500} size={50} color="#24366e">mỗi tháng · ≈24 km/ngày</Txt>
      <Pill t={t} at={5.4} x={W / 2} y={640} color="#1f8a55" text="Có chỗ đậu miễn phí: ≈ 600 km" size={46} />
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={230} size={58}>CHẠY 1.500 KM/THÁNG</Txt>
      <Pill t={t} at={0.6} x={W / 2} y={320} color={RED.body} text="Xe nhà: ≈8.100 đ/km" size={44} />
      <Bars t={t} at={1.6} taxi={1.35e9} carV={728.5e6} max={1.35e9} base={980} maxH={500} />
      <Pill t={t} at={4.8} x={W / 2} y={1130} color={RED.body} text="MUA XE LỢI HƠN ≈620 TRIỆU" size={52} />
      <Txt t={t} at={7.2} y={1230} size={44} color="#ffffff">+ đêm mưa · con ốm đi viện gấp</Txt>
    </>);
    case 10: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.red} text="⚠ BẪY: VAY ĐỂ MUA XE" size={54} />
      <Txt t={t} at={1.6} y={320} size={46} color="#3a2a55">có 250 tr + vay 250 tr · 5 năm · 9,5%/năm</Txt>
      <Row t={t} at={3.4} y={400} label="Trả góp ngân hàng" val="≈5,25 tr" light />
      <Row t={t} at={4.6} y={510} label="Nuôi xe" val="≈4 tr" light />
      <Txt t={t} at={6.0} y={700} size={110} color={C.red}>≈ 9,3 triệu/tháng</Txt>
      <Txt t={t} at={7.0} y={800} size={42} color="#3a2a55">riêng tiền lãi vay ≈65 triệu</Txt>
    </>);
    case 11: return (<>
      <Txt t={t} at={0.3} y={240} size={56} color="#24366e">ĐI DƯỚI 700 KM/THÁNG?</Txt>
      <Pill t={t} at={2.0} x={W / 2} y={360} color={TAXI.body} dark text="🚕 Taxi trong phố" size={54} />
      <Txt t={t} at={3.6} y={460} size={60} color="#24366e">+</Txt>
      <Pill t={t} at={4.0} x={W / 2} y={560} color={TEAL.shade} text="🚙 Thuê xe tự lái dịp lễ Tết" size={54} />
      <Txt t={t} at={6.2} y={690} size={46} color="#24366e">giữ được tiền · vẫn có xe về quê</Txt>
    </>);
    case 12: return (<>
      <Txt t={t} at={0.2} y={220} size={58} color="#3a2a55">TRƯỚC KHI MUA XE</Txt>
      <Row t={t} at={1.6} y={300} label="① Đo số km 3 tháng gần nhất" val="✓" light />
      <Row t={t} at={3.2} y={410} label="② Nuôi xe + trả góp ≤ 20% thu nhập" val="✓" light />
      <Row t={t} at={5.4} y={520} label="③ Quỹ dự phòng ≥ 6 tháng" val="✓" light />
      <Txt t={t} at={7.6} y={690} size={56} color="#c22f45">Vô lăng 🚗 hay ghế sau taxi 🚕?</Txt>
    </>);
    default: return null;
  }
};

export const OtoTaxiExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart;
  const wipe = Math.min(interpolate(local, [0, 0.25], [0, 1], clamp), interpolate(t, [next - 0.22, next], [1, 0], clamp));
  return (
    <AbsoluteFill style={{background: '#050a1c'}}>
      <AbsoluteFill style={{clipPath: `circle(${inEnd ? 2000 : wipe * 1300}px at 50% 55%)`}}>
        <World k={k} t={local} inEnd={inEnd} et={et} />
        {!inEnd && <Overlay k={k} t={local} />}
      </AbsoluteFill>
      {inEnd && (<AbsoluteFill>
        <Txt t={et} at={0.2} y={680} size={130} color={C.gold}>ĐẾM KM</Txt>
        <Txt t={et} at={0.8} y={830} size={96} color={C.ink}>rồi hãy mua xe</Txt>
        <Txt t={et} at={1.6} y={960} size={44} color="#c7cbe0">Chọn theo số km và túi tiền của mình</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,210,.06) 0%, rgba(0,0,0,0) 45%, rgba(5,8,24,.35) 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Số liệu minh hoạ · giá xe, chi phí, giá taxi, lãi suất đều là giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
