/**
 * XeMayExplainer — "Xe số chạy xăng hay xe máy điện thuê pin: 5 năm ai lợi hơn?" in the pixel world of PixelExplainer.
 * Lan (left, teal electric scooter) vs Hùng (right, red petrol underbone). Riders sit on pixel motorbikes and
 * ride across a parallax city; settings include a fuel station, an oil workshop, a battery-swap cabinet,
 * a flipping calendar and a used-bike shop. 16 scenes; every number is illustrative and computed in
 * examples/xe-xang-hay-xe-dien.json notes.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Sprite} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, rnd, stars, skyline, billboard, sunrise, night, coinStack} from './PixelExplainer';
import {gasStation, garage} from './OtoTaxiExplainer';

const K = 5, L = (v: number) => v * K;
const CS = 1.0, BS = 1.15;                    // character scale, bike scale
const ROAD = 352, SIDE = 300;
const EV = {body: '#2fd3c0', shade: '#1f9c8e'}, GAS = {body: '#ff4f5e', shade: '#c22f45'};
const LANC = EV.body, HUNGC = GAS.body;
const tr = (v: number) => `${v.toFixed(v >= 10 ? 1 : 2).replace(/\.?0+$/, '').replace('.', ',')} tr`;

// ---------------- props ----------------
// side-view motorbike in local units (64 wide, seat top at v = -25), anchored centre-bottom, facing right
export function moto(r: R, x: number, y: number, kind: 'gas' | 'ev', o: {t: number; flip?: boolean; sc?: number; roll?: number; lights?: boolean}) {
  const sc = o.sc ?? BS, f = !!o.flip, col = kind === 'gas' ? GAS : EV;
  const X = (u: number, w = 0) => (f ? x - (u + w - 32) * sc : x + (u - 32) * sc);
  const R_ = (u: number, v: number, w: number, h: number, c: string, a = 1) => r.rect(X(u, w), y + v * sc, w * sc, h * sc, c, a);
  const D = (u: number, v: number, rad: number, c: string) => r.disc(X(u), y + v * sc, rad * sc, c);
  r.rect(x - 30 * sc, y + 1, 60 * sc, 1.2, '#000000', 0.35);
  if (o.lights) for (let i = 0; i < 26; i++) R_(60 + i, -30 - i * 0.2, 1, 5 + i * 0.45, '#fff3b0', 0.2 - i * 0.007);
  for (const wx of [14, 50]) {D(wx, -7, 7.5, INK); D(wx, -7, 6, '#2f3346'); D(wx, -7, 2.5, '#c7cbe0');
    for (let k = 0; k < 3; k++) {const a = -(o.roll ?? 0) * 0.6 + (k * Math.PI * 2) / 3; D(wx + Math.cos(a) * 4, -7 + Math.sin(a) * 4, 0.8, '#8a90a8');}}
  if (kind === 'gas') {
    R_(3, -23, 30, 11, INK); R_(4, -22, 28, 9, col.body); R_(4, -15, 28, 2, col.shade);          // rear body
    R_(8, -27, 24, 5, INK); R_(9, -26, 22, 3, '#2a2236');                                         // seat
    R_(20, -14, 14, 8, INK); R_(21, -13, 12, 6, '#8a90a8'); R_(23, -12, 4, 4, '#c7cbe0');        // engine
    R_(2, -11, 20, 3, '#c7cbe0'); R_(2, -11, 20, 1, '#ffffff', 0.5);                               // exhaust
    R_(33, -24, 4, 16, INK); R_(34, -23, 2, 14, '#2a2236');                                       // underbone
    R_(38, -36, 9, 28, INK); R_(39, -35, 7, 26, col.body); R_(39, -35, 2, 26, '#ffffff', 0.3);    // leg shield
  } else {
    R_(3, -24, 32, 13, INK); R_(4, -23, 30, 11, col.body); R_(4, -16, 30, 3, col.shade); R_(6, -22, 22, 1, '#ffffff', 0.35);
    R_(8, -28, 24, 5, INK); R_(9, -27, 22, 3, '#2a2236');
    R_(12, -19, 9, 4, INK); R_(13, -18, 7, 2, '#9dff8a');                                         // battery badge
    R_(30, -12, 14, 3, INK); R_(31, -11, 12, 1, '#c7cbe0');                                       // floorboard
    R_(40, -36, 8, 28, INK); R_(41, -35, 6, 26, col.body); R_(41, -35, 2, 26, '#ffffff', 0.3);
  }
  for (let i = 0; i < 9; i++) R_(46 + i * 0.5, -36 + i * 3.2, 2, 3.4, INK);                       // fork
  R_(42, -40, 12, 2.5, INK); R_(52, -38, 5, 4, '#fff3b0'); R_(52, -38, 5, 1, INK);                // bars + lamp
  R_(1, -24, 3, 3, '#ff5d6c');
}
// rider sitting on a bike at (x, ROAD)
function rider(r: R, who: 'lan' | 'hung', x: number, y: number, t: number, flip: boolean, sc = BS) {
  const seatU = 20, sx = flip ? x - (seatU - 32) * sc : x + (seatU - 32) * sc;
  drawChar(r, {who, x: sx, y: y - 26 * sc + 20 * CS + 1, t, st: 'ride', face: 'smile', sc: CS, flip, noShadow: true});
}
function bikeRide(r: R, who: 'lan' | 'hung', x: number, y: number, t: number, o: {flip?: boolean; moving?: boolean; lights?: boolean} = {}) {
  const kind = who === 'lan' ? 'ev' : 'gas', roll = o.moving ? t * 12 : 0;
  // draw back half of bike, rider, then the front shield again so legs tuck behind it
  moto(r, x, y, kind, {t, flip: o.flip, roll, lights: o.lights});
  rider(r, who, x, y, t, !!o.flip);
}
const shift = (r: R, dx: number) => ({
  rect: (x: number, y: number, w: number, h: number, c: string, a?: number) => r.rect(x + dx, y, w, h, c, a),
  disc: (x: number, y: number, d: number, c: string, a?: number) => r.disc(x + dx, y, d, c, a),
  px: (x: number, y: number, c: string, a?: number) => r.px(x + dx, y, c, a),
} as any as R);
export function cityRide(r: R, t: number, speed: number, day: boolean) {
  if (day) {r.band(0, 210, '#6fbfff', '#ffe3b8'); r.disc(168, 54, 15, '#fff4c4');
    for (let i = 0; i < 4; i++) {const cx = (((i * 70 - t * speed * 0.15) % 280) + 280) % 280 - 40; r.disc(cx, 34 + i * 18, 7, '#ffffff'); r.disc(cx + 9, 32 + i * 18, 9, '#ffffff'); r.disc(cx + 18, 35 + i * 18, 6, '#ffffff');}}
  else {r.band(0, 280, '#070d26', '#22265a'); stars(r, t, 60, 130);}
  const far = ((t * speed * 0.25) % LW + LW) % LW, near = ((t * speed * 0.6) % LW + LW) % LW;
  for (const d of [-far, LW - far]) skyline(shift(r, d), 270, day ? '#9fb3d9' : '#151b44', day ? '#ffffff' : '#ffd76a', 5, 60, 170, day ? 0.05 : 0.3);
  for (const d of [-near, LW - near]) skyline(shift(r, d), 292, day ? '#7d8fbf' : '#0f1433', day ? '#ffffff' : '#ff9de2', 13, 20, 90, day ? 0.03 : 0.2);
  r.rect(0, 292, LW, 18, day ? '#c9c3d8' : '#3a3550'); const so = (t * speed) % 18; for (let x = -18; x < LW + 18; x += 18) r.rect(x - so, 292, 1, 18, day ? '#b3adc6' : '#4a4466');
  r.rect(0, 308, LW, 3, day ? '#9a93b0' : '#5a5478'); r.band(311, LH, day ? '#55536a' : '#2a2940', day ? '#3c3a50' : '#17172a');
  const off = (t * speed) % 32; for (let x = -32; x < LW + 32; x += 32) r.rect(x - off, 366, 16, 2, day ? '#ffffff' : '#ffd76a');
  const lo = (t * speed * 1.0) % 120; for (let x = -120; x < LW + 120; x += 120) {const lx = x - lo + 60; r.rect(lx, 214, 2, 80, day ? '#6a6488' : '#2a2540'); r.rect(lx - 6, 210, 14, 4, day ? '#6a6488' : '#2a2540'); if (!day) r.disc(lx + 1, 222, 12, '#ffd76a', 0.1);}
}
function swapStation(r: R, t: number) {cityRide(r, t, 0, true);
  const x0 = 120, y0 = 180; r.rect(x0, y0, 80, 112, INK); r.rect(x0 + 2, y0 + 2, 76, 108, '#e8f7f4'); r.rect(x0 + 2, y0 + 2, 76, 14, EV.body);
  r.rect(x0 + 34, y0 + 5, 4, 8, '#ffe14a'); r.rect(x0 + 38, y0 + 9, 4, 4, '#ffe14a');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {const bx = x0 + 8 + j * 23, by = y0 + 22 + i * 21; r.rect(bx, by, 18, 17, '#2f3650');
    const on = (i * 3 + j + Math.floor(t * 2)) % 7 !== 0; r.rect(bx + 3, by + 3, 12, 8, on ? '#3fe08f' : '#ffcf4a'); r.rect(bx + 6, by + 13, 6, 2, '#c7cbe0');}
  r.rect(x0 - 2, y0 + 110, 84, 4, '#6a6488');}
function workshop(r: R, t: number, bottles: number) {garage(r, t);
  r.rect(130, 200, 76, 6, '#8a5a32'); r.rect(130, 240, 76, 6, '#8a5a32'); r.rect(130, 280, 76, 6, '#8a5a32');
  for (let k = 0; k < bottles; k++) {const row = Math.floor(k / 18), col = k % 18, bx = 132 + col * 4, by = 200 - row * 40 + (row > 0 ? 80 * 1 : 0);
    const shelfY = [200, 240, 280][Math.min(2, row)] ; r.rect(bx, shelfY - 9, 3, 9, '#ffcf4a'); r.rect(bx, shelfY - 11, 3, 2, '#2a2236');}}
function usedShop(r: R, t: number) {cityRide(r, t, 0, true);
  r.rect(14, 150, 188, 150, INK); r.rect(16, 152, 184, 148, '#f6e7c8'); r.rect(16, 152, 184, 26, '#3a5fb0');
  for (let i = 0; i < 8; i++) r.rect(16 + i * 23, 178, 23, 10, i % 2 ? '#ffffff' : '#ff5d6c');
  r.rect(30, 200, 156, 90, '#bfe3ff'); r.rect(30, 200, 156, 2, INK);
  r.rect(60, 158, 96, 14, '#ffffff', 0.9);}
export function calendar(r: R, t: number) {r.rect(0, 0, LW, LH, '#3b3a6b'); r.band(0, 200, '#2c2b55', '#3b3a6b'); r.rect(0, 300, LW, LH - 300, '#6a4a34'); for (let y = 300; y < LH; y += 7) r.rect(0, y, LW, 1, '#5a3d2a');
  r.rect(48, 70, 120, 130, INK); r.rect(50, 72, 116, 126, '#f4efe2'); r.rect(50, 72, 116, 30, '#ff5d6c'); r.rect(70, 64, 6, 14, '#c7cbe0'); r.rect(140, 64, 6, 14, '#c7cbe0');
  const flip = prog(t, 3, 0.6); if (flip > 0 && flip < 1) {const h = 126 * (1 - flip); r.rect(50, 72, 116, h, '#ffffff'); r.rect(50, 72 + h, 116, 2, INK);}}

function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung', x: number, o: any = {}) => drawChar(r, {who, x, y: SIDE, t, st: 'idle', face: 'smile', sc: CS, flip: x > LW / 2, ...o});
  switch (k) {
    case 0: {cityRide(r, t, 0, true); moto(r, 62, ROAD, 'ev', {t}); moto(r, 154, ROAD, 'gas', {t, flip: true});
      P('lan', 28, {st: t > 4 && t < 9 ? 'cheer' : 'idle'}); P('hung', 190, {st: t > 10 ? 'think' : 'point'}); break;}
    case 1: {cityRide(r, t, 60, true); bikeRide(r, 'lan', 70, ROAD - 6, t, {moving: true}); bikeRide(r, 'hung', 150, ROAD + 10, t, {moving: true}); break;}
    case 2: {gasStation(r, t, true); moto(r, 150, ROAD, 'gas', {t, flip: true}); P('hung', 110, {st: t > 2 ? 'point' : 'idle', flip: false}); break;}
    case 3: {workshop(r, t, Math.min(54, Math.round(54 * prog(t, 6, 5)))); moto(r, 64, 340, 'gas', {t}); P('hung', 112, {y: 330, st: t > 12 ? 'shrug' : 'think', face: t > 12 ? 'o' : 'flat'}); break;}
    case 4: {swapStation(r, t); moto(r, 64, ROAD, 'ev', {t}); P('lan', 104, {st: t > 3 ? 'coin' : 'idle', flip: false});
      if (t > 5) {const p = (t * 0.5) % 1; r.rect(104 + p * 30, 250 - Math.sin(p * 3.14) * 20, 8, 10, INK); r.rect(105 + p * 30, 251 - Math.sin(p * 3.14) * 20, 6, 8, '#3fe08f');} break;}
    case 5: {swapStation(r, t); moto(r, 64, ROAD, 'ev', {t}); P('lan', 104, {st: t > 3 ? 'cheer' : 'idle', flip: false});
      for (let i = 0; i < 14; i++) {const a = t * 2 + i, d = 20 + (i % 3) * 10; r.px(160 + Math.cos(a) * d, 230 + Math.sin(a) * d * 0.6, '#ffe14a');} break;}
    case 6: {calendar(r, t); P('lan', 40, {y: 340, st: t > 4 ? 'shrug' : 'idle', face: t > 4 ? 'o' : 'smile', flip: false}); break;}
    case 7: case 8: case 10: {billboard(r, t); P('lan', 64, {y: 352, st: t > 5 ? 'cheer' : 'idle'}); P('hung', 152, {y: 352, st: t > 5 ? 'sad' : 'idle', face: t > 5 ? 'sad' : 'smile'}); break;}
    case 9: {usedShop(r, t); moto(r, 60, ROAD, 'ev', {t}); moto(r, 156, ROAD, 'gas', {t, flip: true}); P('hung', 188, {st: t > 4 ? 'cheer' : 'idle'}); P('lan', 26, {st: t > 4 ? 'shrug' : 'idle'}); break;}
    case 11: {cityRide(r, t, 25, true); bikeRide(r, 'hung', 110, ROAD + 4, t, {moving: true}); break;}
    case 12: {cityRide(r, t, 120, false); bikeRide(r, 'lan', interpolate(t, [0, 18], [60, 130], clamp), ROAD + 4, t, {moving: true, lights: true});
      if (t > 10) {const x = 190, y = 300; r.rect(x - 4, y - 70, 8, 70, '#2a2540'); r.rect(x - 14, y - 86, 28, 18, INK); r.rect(x - 13, y - 85, 26, 16, EV.body); r.rect(x - 3, y - 82, 4, 8, '#ffe14a'); r.rect(x + 1, y - 78, 4, 4, '#ffe14a');} break;}
    case 13: {sunrise(r, t); moto(r, 62, 340, 'ev', {t}); moto(r, 154, 340, 'gas', {t, flip: true}); P('lan', 28, {y: 330, st: t > 6 ? 'wave' : 'idle'}); P('hung', 190, {y: 330, st: t > 6 ? 'wave' : 'idle'}); break;}
    case 14: {cityRide(r, t, 40, true); bikeRide(r, 'lan', 60, ROAD - 6, t, {moving: true}); bikeRide(r, 'hung', 156, ROAD + 10, t, {moving: true}); break;}
    case 15: {sunrise(r, t); moto(r, 62, 340, 'ev', {t}); moto(r, 154, 340, 'gas', {t, flip: true}); P('lan', 28, {y: 330, st: t > 4 ? 'wave' : 'idle'}); P('hung', 190, {y: 330, st: t > 4 ? 'wave' : 'idle'}); break;}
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

// ---------------- overlays ----------------
const NumTr: React.FC<{t: number; at: number; to: number; x?: number; y: number; size: number; color: string; sign?: string}> = ({t, at, to, x, y, size, color, sign = ''}) =>
  t < at ? null : <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{sign + tr(to * prog(t, at, 1.1))}</Txt>;
const Bars: React.FC<{t: number; at: number; lan: number; hung: number; max: number; base?: number; maxH?: number}> = ({t, at, lan, hung, max, base = 1230, maxH = 520}) => {
  const bar = (x: number, v: number, col: string, name: string, d: number) => {const q = prog(t, at + d, 1.2), h = (v / max) * maxH * q;
    return (<>
      <div style={{position: 'absolute', left: x - 120, top: base - h, width: 240, height: h, background: col, border: '6px solid #17121f', borderBottom: 'none', boxShadow: `0 0 50px ${col}66`}} />
      <Txt t={t} at={at + d} x={x} y={base + 50} size={42} color={col}>{name}</Txt>
      <NumTr t={t} at={at + d} to={v} x={x} y={base - h - 56} size={64} color="#ffffff" />
    </>);};
  return t < at ? null : (<>{bar(320, lan, LANC, 'Lan · xe điện', 0)}{bar(760, hung, HUNGC, 'Hùng · xe xăng', 0.6)}</>);
};
const Row: React.FC<{t: number; at: number; y: number; label: string; val: string; light?: boolean}> = ({t, at, y, label, val, light}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 34px',
    background: light ? 'rgba(255,255,255,.92)' : 'rgba(10,14,40,.85)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: light ? '#24366e' : '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span><span style={{color: light ? '#c22f45' : C.gold}}>{val}</span></div>);
};
// 0..60 km/day slider with the break-even marker
const KmGauge: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => {
  const p = prog(t, at, 0.5); if (p <= 0) return null; const x0 = 110, x1 = 970, km = 17 * prog(t, at + 0.6, 1.6), mx = x0 + (km / 60) * (x1 - x0);
  return (<div style={{opacity: p}}>
    <div style={{position: 'absolute', left: x0, top: y, width: x1 - x0, height: 46, borderRadius: 23, border: '6px solid #17121f', background: `linear-gradient(90deg, ${HUNGC} 0%, ${HUNGC} 28%, ${LANC} 28%, ${LANC} 100%)`}} />
    {[0, 10, 30, 60].map((v) => <div key={v} style={{position: 'absolute', left: x0 + (v / 60) * (x1 - x0) - 40, width: 80, top: y + 64, textAlign: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 32, color: '#3a2a55'}}>{v} km</div>)}
    <div style={{position: 'absolute', left: mx - 8, top: y - 40, width: 16, height: 126, background: '#17121f', borderRadius: 8}} />
    <Txt t={t} at={at + 0.6} x={x0 + 140} y={y - 80} size={36} color={GAS.shade}>xe xăng lợi</Txt>
    <Txt t={t} at={at + 0.6} x={x1 - 180} y={y - 80} size={36} color={EV.shade}>xe điện lợi</Txt>
  </div>);
};
const Battery: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => {
  const p = prog(t, at, 0.4); if (p <= 0) return null; const lvl = Math.max(0.08, 1 - ((t - at) % 4) / 4);
  return (<div style={{position: 'absolute', left: W / 2 - 160, top: y, width: 300, height: 130, border: '8px solid #ffffff', borderRadius: 18, opacity: p}}>
    <div style={{position: 'absolute', right: -30, top: 36, width: 20, height: 46, background: '#ffffff', borderRadius: 6}} />
    <div style={{position: 'absolute', left: 8, top: 8, bottom: 8, width: 268 * lvl, background: lvl < 0.25 ? C.red : '#3fe08f', borderRadius: 8}} />
  </div>);
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={200} size={60} color="#24366e">XE XĂNG hay XE ĐIỆN?</Txt>
      <Pill t={t} at={1.0} x={790} y={320} color={HUNGC} text="Xe số xăng · 24 tr" size={44} />
      <Pill t={t} at={3.0} x={290} y={320} color={EV.shade} text="Xe điện thuê pin · 20 tr" size={42} />
      <Pill t={t} at={6.0} x={290} y={430} color="#24366e" text="Rẻ hơn · không tốn xăng!" size={38} />
      <Txt t={t} at={10.5} y={560} size={46} color="#3a2a55">Thuê pin? Đổi pin? Mất giá?</Txt>
    </>);
    case 1: return (<>
      <Txt t={t} at={0.3} y={200} size={56} color="#24366e">TÍNH ĐỦ 5 NĂM</Txt>
      <Pill t={t} at={1.4} x={W / 2} y={300} color="#24366e" text="30 km/ngày · 54.750 km" size={44} />
      <Pill t={t} at={8.0} x={W / 2} y={410} color={EV.shade} text="Cọc pin 500k (được hoàn lại)" size={40} />
      <Pill t={t} at={11.6} x={W / 2} y={520} color={C.gold} dark text="Lan lợi trước 4 triệu" size={48} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={190} color={HUNGC} text="TIỀN XĂNG CỦA HÙNG" size={50} />
      <Row t={t} at={2.4} y={290} label="Mức tiêu hao" val="1,72 L/100 km" />
      <Row t={t} at={5.4} y={400} label="Giá xăng (giả định)" val="19.056 đ/L" />
      <Pill t={t} at={8.0} x={W / 2} y={580} color={C.gold} dark text="≈ 299 nghìn / tháng" size={60} />
    </>);
    case 3: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={190} color={HUNGC} text="CHAI DẦU MÁY CỘNG DỒN" size={50} />
      <Row t={t} at={1.8} y={290} label="Mỗi 1.000 km thay dầu" val="120k" />
      <Row t={t} at={6.0} y={400} label="54.750 km → 54 lần" val="6,48 tr" />
      <Row t={t} at={11.0} y={510} label="Xăng + dầu mỗi tháng" val="≈ 407k" />
      <Pill t={t} at={14.0} x={W / 2} y={680} color={C.red} text="5 năm: 24,4 tr > giá xe!" size={56} />
    </>);
    case 4: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={190} color={EV.shade} text="HOÁ ĐƠN CỦA LAN" size={50} />
      <Row t={t} at={4.0} y={290} label="Thuê pin mỗi tháng" val="175k" light />
      <Row t={t} at={6.0} y={400} label="Đổi pin mỗi lượt" val="9k" light />
      <Row t={t} at={8.4} y={510} label="45 km/pin → mỗi tháng" val="≈ 20 lượt" light />
    </>);
    case 5: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={190} color={C.gold} dark text="19 THÁNG ĐẦU: MIỄN 20 LƯỢT/THÁNG" size={42} />
      <Txt t={t} at={1.0} y={270} size={34} color="#24366e">(giả định ưu đãi)</Txt>
      <NumTr t={t} at={3.6} to={0.178} y={400} size={110} color={EV.shade} sign="≈ " />
      <Txt t={t} at={4.2} y={480} size={40} color="#24366e">mỗi tháng · thuê + đổi pin</Txt>
      <Pill t={t} at={6.6} x={W / 2} y={590} color="#1f8a55" text="Rẻ hơn Hùng 230k/tháng" size={50} />
    </>);
    case 6: return (<>
      <Txt t={t} at={3.2} x={L(108)} y={L(118)} size={84} color="#c22f45">THÁNG 20</Txt>
      <Txt t={t} at={3.6} x={L(108)} y={L(150)} size={34} color="#3a2a55">hết ưu đãi</Txt>
      <NumTr t={t} at={6.0} to={0.358} y={1120} size={96} color={C.red} sign="≈ " />
      <Txt t={t} at={6.6} y={1200} size={40} color="#ffffff">mỗi tháng · gần gấp đôi</Txt>
      <Pill t={t} at={11.0} x={W / 2} y={1300} color={EV.shade} text="Chỉ còn rẻ hơn ≈ 50k/tháng" size={44} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={L(50)} size={56}>TIỀN VẬN HÀNH 5 NĂM</Txt>
      <Bars t={t} at={1.0} lan={18.03} hung={24.425} max={26} />
      <Pill t={t} at={10.0} x={W / 2} y={L(78)} color={EV.shade} text="Lan tiết kiệm ≈ 6,4 tr" size={52} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={L(50)} size={56}>CỘNG THÊM GIÁ XE</Txt>
      <Bars t={t} at={0.6} lan={38.03} hung={48.425} max={50} />
      <Txt t={t} at={5.0} y={L(78)} size={34} color="#c7cbe0">chưa tính rửa xe · lốp · phanh · sửa chữa</Txt>
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={190} size={58} color="#24366e">QUÂN BÀI: GIÁ BÁN LẠI</Txt>
      <Txt t={t} at={0.4} y={L(165)} size={50} color="#3a5fb0">THU MUA XE CŨ</Txt>
      <Pill t={t} at={5.6} x={790} y={L(196)} color={HUNGC} text="Hùng bán: 7,5 tr" size={44} />
      <Pill t={t} at={6.6} x={290} y={L(196)} color={EV.shade} text="Lan bán: 4,5 tr" size={44} />
      <Pill t={t} at={9.0} x={W / 2} y={330} color={C.gold} dark text="Hùng lấy lại nhiều hơn 3 tr" size={48} />
      <Txt t={t} at={3.0} y={270} size={34} color="#3a2a55">(giá thu mua giả định)</Txt>
    </>);
    case 10: return (<>
      <Txt t={t} at={0.2} y={L(50)} size={56}>CHI PHÍ SỞ HỮU 5 NĂM</Txt>
      <Bars t={t} at={0.8} lan={33.53} hung={40.925} max={50} />
      <Pill t={t} at={7.0} x={W / 2} y={L(78)} color={EV.shade} text="Lan tiết kiệm ≈ 7,4 tr" size={52} />
      <Txt t={t} at={11.0} y={L(96)} size={36} color="#ffffff">thay dầu mỗi 2.000 km → chênh còn ≈ 4,2 tr</Txt>
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={200} size={58} color="#24366e">NẾU CHỈ ĐI 10 KM/NGÀY</Txt>
      <Pill t={t} at={6.0} x={W / 2} y={310} color={EV.shade} text="Phí thuê pin vẫn đều đặn mỗi tháng" size={40} />
      <Row t={t} at={9.0} y={400} label="Xe xăng (5 năm)" val="24,6 tr" light />
      <Row t={t} at={9.6} y={510} label="Xe điện (5 năm)" val="28,5 tr" light />
      <Pill t={t} at={11.0} x={W / 2} y={690} color={HUNGC} text="Xe xăng rẻ hơn ≈ 3,85 tr" size={54} />
    </>);
    case 12: return (<>
      <Txt t={t} at={0.2} y={200} size={58}>NẾU ĐI 60 KM/NGÀY</Txt>
      <Pill t={t} at={2.0} x={W / 2} y={310} color={EV.shade} text="Xe điện rẻ hơn ≈ 21 tr" size={56} />
      <Battery t={t} at={7.0} y={420} />
      <Txt t={t} at={7.6} y={620} size={44} color="#ffffff">1 pin ≈ 45 km</Txt>
      <Pill t={t} at={10.4} x={W / 2} y={720} color={C.red} text="⚠ Cần trạm đổi pin tiện đường" size={44} />
    </>);
    case 13: return (<>
      <Txt t={t} at={0.2} y={L(30)} size={60} color="#3a2a55">ĐIỂM HOÀ VỐN</Txt>
      <Txt t={t} at={1.4} y={L(58)} size={150} color="#c22f45">≈ 17 km</Txt>
      <Txt t={t} at={1.8} y={L(80)} size={46} color="#3a2a55">mỗi ngày</Txt>
      <KmGauge t={t} at={3.0} y={L(104)} />
    </>);
    case 14: return (<>
      <Txt t={t} at={0.2} y={200} size={58} color="#24366e">CẢ HAI ĐỀU CÓ LÝ</Txt>
      <Pill t={t} at={2.4} x={W / 2} y={320} color={HUNGC} text="Xe xăng: tốn tiền theo km chạy" size={44} />
      <Pill t={t} at={6.4} x={W / 2} y={430} color={EV.shade} text="Xe điện thuê pin: phí cố định mỗi tháng" size={40} />
      <Txt t={t} at={11.0} y={560} size={44} color="#24366e">Xe tiết kiệm nhất = xe hợp nhu cầu nhất</Txt>
    </>);
    case 15: return (<>
      <Txt t={t} at={0.3} y={L(34)} size={56} color="#3a2a55">Mỗi ngày bạn đi</Txt>
      <Txt t={t} at={0.8} y={L(56)} size={110} color="#c22f45">bao nhiêu km?</Txt>
      <Txt t={t} at={3.0} y={L(80)} size={52} color="#24366e">Xe xăng 🛵 hay xe điện ⚡?</Txt>
      <Pill t={t} at={5.0} x={W / 2} y={L(98)} color={C.hung} text="Bình luận cho mình biết nhé!" size={44} />
    </>);
    default: return null;
  }
};

export const XeMayExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={96} color={C.gold}>ĐẾM KM MỖI NGÀY</Txt>
        <Txt t={et} at={0.8} y={820} size={80} color={C.ink}>rồi hãy chọn xe</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,210,.06) 0%, rgba(0,0,0,0) 45%, rgba(5,8,24,.35) 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Số liệu minh hoạ · giá xe, giá xăng, phí thuê/đổi pin, giá bán lại đều là giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
