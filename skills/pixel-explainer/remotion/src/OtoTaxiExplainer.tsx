/**
 * OtoTaxiExplainer — "500 triệu: mua ô tô hay đi taxi 5 năm?" in the pixel world of PixelExplainer.
 * Illustrative numbers, computed in examples/oto-hay-taxi.json notes: car 500 tr, resale 275 tr after 5 years,
 * 34 tr/year fixed costs, 6%/year forgone interest (169 tr), fuel 1.750 đ/km vs taxi 15.000 đ/km, break-even ~700 km/month.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Sprite} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, FLOOR, INK, rnd, stars, skyline, floorTiles, bank, vault, billboard, sunrise, night, piggy, coinStack} from './PixelExplainer';

const K = 5, L = (v: number) => v * K;
const fmt = (v: number) => {
  if (v >= 1e9) return `${(v / 1e9).toFixed(2).replace(/0$/, '').replace('.', ',')} tỷ`;
  if (v >= 1e8) return `${Math.round(v / 1e6)} triệu`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} triệu`;
  return `${Math.round(v).toLocaleString('de-DE')} đ`;
};
const Num: React.FC<{t: number; at: number; to: number; x?: number; y: number; size: number; color: string; sign?: string; dur?: number; tail?: string}> = ({t, at, to, x, y, size, color, sign = '', dur = 1.2, tail = ''}) =>
  t < at ? null : <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{sign + fmt(to * prog(t, at, dur)) + tail}</Txt>;

const TAXI = {body: '#ffc928', shade: '#d99a12'}, RED = {body: '#ff4f5e', shade: '#c22f45'};
// a side-view pixel car, ~64 x 30 logical px, standing on y
function car(r: R, x: number, y: number, col: {body: string; shade: string}, o: {t: number; flip?: boolean; taxi?: boolean; roll?: number; lights?: boolean; tag?: boolean} = {t: 0}) {
  const x0 = Math.round(x) - 32, f = !!o.flip;
  const R_ = (xx: number, yy: number, w: number, h: number, c: string, a = 1) => r.rect(f ? 2 * x0 + 64 - xx - w : xx, yy, w, h, c, a);
  const D = (xx: number, yy: number, rad: number, c: string, a = 1) => r.disc(f ? 2 * x0 + 64 - xx : xx, yy, rad, c, a);
  const sb = Math.round(Math.sin(o.t * 18) * 0.5 * (o.roll ? 1 : 0));
  for (let i = -30; i <= 30; i++) r.px(x + i, y + 1, '#000000', 0.35);           // shadow
  if (o.lights) for (let i = 0; i < 26; i++) R_(x0 + 64 + i, y - 14 - i * 0.25, 1, 6 + i * 0.5, '#fff3b0', 0.22 - i * 0.008);
  // cabin (trapezoid) with outline
  for (let j = 0; j < 13; j++) {const inset = Math.round((12 - j) * 0.55), w = 34 - 2 * inset + Math.round(j * 0.4);
    R_(x0 + 14 + inset, y - 31 + j + sb, w, 1, INK); if (j > 0) R_(x0 + 15 + inset, y - 31 + j + sb, w - 2, 1, col.body);}
  R_(x0 + 19, y - 27 + sb, 10, 8, '#7fd3ff'); R_(x0 + 31, y - 27 + sb, 12, 8, '#7fd3ff'); R_(x0 + 20, y - 26 + sb, 3, 6, '#d8f4ff'); R_(x0 + 32, y - 26 + sb, 3, 6, '#d8f4ff');
  R_(x0 + 29, y - 28 + sb, 2, 11, col.shade);
  // body
  R_(x0 + 1, y - 18 + sb, 62, 13, INK); R_(x0 + 2, y - 17 + sb, 60, 11, col.body); R_(x0 + 2, y - 10 + sb, 60, 4, col.shade);
  R_(x0 + 2, y - 17 + sb, 60, 1, '#ffffff', 0.35);
  R_(x0 + 30, y - 15 + sb, 1, 8, col.shade); R_(x0 + 24, y - 14 + sb, 4, 1, INK); R_(x0 + 36, y - 14 + sb, 4, 1, INK);   // doors
  R_(x0 + 58, y - 16 + sb, 4, 3, '#fff3b0'); R_(x0 + 2, y - 16 + sb, 3, 3, '#ff5d6c');                                    // lights
  R_(x0 + 56, y - 8 + sb, 7, 2, '#c7cbe0'); R_(x0 + 1, y - 8 + sb, 6, 2, '#c7cbe0');                                      // bumpers
  if (o.taxi) {R_(x0 + 25, y - 34 + sb, 12, 4, INK); R_(x0 + 26, y - 33 + sb, 10, 3, '#fff3b0');
    for (let i = 0; i < 15; i++) R_(x0 + 4 + i * 4, y - 12 + sb, 2, 2, i % 2 ? INK : '#ffffff');}
  if (o.tag) {R_(x0 + 40, y - 46, 22, 11, INK); R_(x0 + 41, y - 45, 20, 9, '#ffffff'); R_(x0 + 50, y - 35, 1, 6, INK);}
  for (const wx of [14, 50]) {D(x0 + wx, y - 5, 6, INK); D(x0 + wx, y - 5, 5, '#2f3346'); D(x0 + wx, y - 5, 2.5, '#c7cbe0');
    const a = -(o.roll ?? 0) * 3; D(x0 + wx + Math.cos(a) * 3.5, y - 5 + Math.sin(a) * 3.5, 1, '#8a90a8');}
}
function cityNight(r: R, t: number) {r.band(0, 300, '#070d26', '#22265a'); stars(r, t, 60, 140);
  skyline(r, 290, '#151b44', '#ffd76a', 5, 50, 180, 0.3); skyline(r, 300, '#0f1433', '#ff9de2', 13, 20, 80, 0.18);}
function road(r: R, t: number, speed = 0) {
  r.rect(0, 300, LW, 8, '#3a3550'); r.rect(0, 306, LW, 2, '#5a5478');
  r.rect(0, 308, LW, LH - 308, '#232236'); r.band(308, LH, '#2a2940', '#1a1a2c');
  const off = (t * speed) % 32; for (let x = -32; x < LW + 32; x += 32) r.rect(x - off, 352, 16, 3, '#ffd76a');
  for (const lx of [40, 176]) {r.rect(lx, 230, 2, 72, '#2a2540'); r.rect(lx - 6, 226, 14, 4, '#2a2540'); r.disc(lx + 1, 240, 12, '#ffd76a', 0.12); r.rect(lx - 3, 230, 8, 2, '#fff3c4');}
}
function showroom(r: R, t: number) {r.rect(0, 0, LW, LH, '#e9edf6'); r.band(0, 90, '#cfd6e8', '#e9edf6');
  r.rect(10, 60, 196, 180, '#b9c6e0'); r.band(62, 238, '#8fb4ff', '#dbe7ff', 12, 204); skyline(r, 238, '#9db0d8', '#ffffff', 61, 30, 120, 0.15, 12, 204);
  for (const x of [10, 74, 140, 204]) r.rect(x, 60, 3, 180, '#7d8bb8');
  r.rect(0, 238, LW, 4, '#7d8bb8'); r.band(242, LH, '#f4f6fb', '#d7dce9');
  for (let y = 250; y < LH; y += 10) r.rect(0, y, LW, 1, '#c9cfde');
  for (const sx of [70, 146]) {for (let j = 0; j < 220; j++) r.rect(sx - j * 0.12, j, 1 + j * 0.24, 1, '#fffbe6', 0.18);}
  r.disc(108, 336, 40, '#ffffff', 0.5);
  r.rect(160, 200, 46, 26, INK); r.rect(161, 201, 44, 24, '#ff4f5e'); r.rect(161, 201, 44, 3, '#ff8a95');}
function garage(r: R, t: number) {r.rect(0, 0, LW, LH, '#2a2d3f'); r.band(0, 120, '#1c1e2c', '#2a2d3f');
  for (let y = 40; y < 300; y += 6) r.rect(0, y, LW, 1, '#33374d');
  r.rect(20, 120, 176, 180, INK); r.rect(22, 122, 172, 176, '#3d4260'); for (let y = 126; y < 296; y += 8) r.rect(24, y, 168, 2, '#4a5074');
  r.rect(98, 96, 20, 6, '#c7cbe0'); r.disc(108, 104, 22, '#ffe9a0', 0.12); r.rect(100, 102, 16, 2, '#fff3c4');
  r.rect(0, 300, LW, LH - 300, '#3a3d4c'); for (let i = 0; i < 6; i++) r.disc(30 + rnd(i) * 160, 340 + rnd(i + 9) * 30, 4 + rnd(i + 3) * 5, '#33364a');
  r.rect(4, 230, 14, 70, '#4a4f6a'); for (let i = 0; i < 4; i++) r.rect(6, 238 + i * 15, 10, 4, ['#ff5d6c', '#ffd34d', '#4aa9ff', '#3fe08f'][i]);}
function gasPump(r: R, x: number, y: number, t: number) {r.rect(x - 9, y - 44, 18, 44, INK); r.rect(x - 8, y - 43, 16, 42, '#ff5d6c'); r.rect(x - 6, y - 40, 12, 9, '#0b1230');
  r.rect(x - 5, y - 38, 10, 2, '#5df0ff', Math.sin(t * 4) > 0 ? 1 : 0.5); r.rect(x - 6, y - 26, 12, 3, '#ffffff'); r.rect(x + 8, y - 34, 4, 2, INK); r.rect(x + 11, y - 34, 2, 18, INK);
  r.rect(x - 40, y - 82, 80, 6, INK); r.rect(x - 39, y - 81, 78, 4, '#ffd34d'); r.rect(x - 3, y - 76, 6, 32, '#c7cbe0');}

function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  switch (k) {
    case 0: {cityNight(r, t); road(r, t, 0);
      const tx = interpolate(t, [0, 1.8], [300, 158], clamp);
      car(r, 58, 330, RED, {t, tag: false});
      car(r, tx, 334, TAXI, {t, taxi: true, flip: true, roll: t < 1.8 ? tx : 0, lights: true});
      drawChar(r, {who: 'hung', x: 30, t, st: t > 3 ? 'point' : 'idle', face: 'smile'});
      drawChar(r, {who: 'lan', x: 192, t, st: t > 2.2 ? 'wave' : 'idle', face: 'smile', flip: true}); break;}
    case 1: {showroom(r, t);
      car(r, 108, 336, RED, {t});
      drawChar(r, {who: 'hung', x: 40, t, st: t < 2.5 ? 'cheer' : t > 5 ? 'sad' : 'idle', face: t > 5 ? 'sad' : t > 2.5 ? 'o' : 'smile'}); break;}
    case 2: {garage(r, t);
      car(r, 112, 330, RED, {t});
      drawChar(r, {who: 'hung', x: 186, t, st: t > 4 ? 'shrug' : 'think', face: t > 4 ? 'o' : 'flat', flip: true}); break;}
    case 3: {bank(r, t); piggy(r, 160, FLOOR - 2);
      drawChar(r, {who: 'lan', x: 136, t, st: t > 1 && t < 4 ? 'coin' : t >= 4 ? 'cheer' : 'idle', face: 'smile'}); break;}
    case 4: {vault(r, t);
      coinStack(r, 54, 300, Math.round(68 * prog(t, 0.4, 1))); coinStack(r, 108, 300, Math.round(52 * prog(t, 1.4, 1))); coinStack(r, 162, 300, Math.round(51 * prog(t, 2.4, 1)));
      drawChar(r, {who: 'hung', x: 26, t, st: t > 4 ? 'sad' : 'idle', face: t > 4 ? 'sad' : 'o'}); break;}
    case 5: {cityNight(r, t); road(r, t, 40); gasPump(r, 40, 306, t);
      car(r, 92, 334, RED, {t});
      car(r, interpolate(t, [0, 8], [170, 150], clamp), 344, TAXI, {t, taxi: true, flip: true, roll: t * 8, lights: true});
      drawChar(r, {who: 'hung', x: 22, t, st: 'idle', face: 'smile'}); break;}
    case 6: {billboard(r, t);
      drawChar(r, {who: 'lan', x: 40, t, st: t > 3.5 ? 'cheer' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 178, t, st: t > 3.5 ? 'sad' : 'idle', face: t > 3.5 ? 'sad' : 'smile', flip: true}); break;}
    case 7: {cityNight(r, t); road(r, t, 70);
      car(r, interpolate(t, [0, 9], [60, 150], clamp), 344, RED, {t, roll: t * 12, lights: true});
      drawChar(r, {who: 'lan', x: 30, t, st: t > 3 ? 'shrug' : 'idle', face: t > 3 ? 'o' : 'smile'}); break;}
    case 8: {sunrise(r, t);
      car(r, 160, 330, RED, {t});
      drawChar(r, {who: 'lan', x: 50, t, st: t > 4 ? 'wave' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 100, t, st: t < 3 ? 'think' : 'point', face: 'smile'}); break;}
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

// two cost bars: taxi (Lan) vs car (Hùng)
const Bars: React.FC<{t: number; at: number; taxi: number; carV: number; max: number; base?: number}> = ({t, at, taxi, carV, max, base = 1180}) => {
  const maxH = 560;
  const bar = (x: number, v: number, col: string, name: string, d: number) => {const q = prog(t, at + d, 1.3), h = (v / max) * maxH * q;
    return (<>
      <div style={{position: 'absolute', left: x - 120, top: base - h, width: 240, height: h, background: col, border: '6px solid #17121f', borderBottom: 'none', boxShadow: `0 0 50px ${col}66`}} />
      <Txt t={t} at={at + d} x={x} y={base + 50} size={44} color={col}>{name}</Txt>
      <Num t={t} at={at + d} to={v} x={x} y={base - h - 56} size={62} color="#ffffff" dur={1.3} />
    </>);};
  return t < at ? null : (<>{bar(320, taxi, TAXI.body, 'Lan · taxi', 0)}{bar(760, carV, RED.body, 'Hùng · ô tô', 0.7)}</>);
};
const Row: React.FC<{t: number; at: number; y: number; label: string; val: string}> = ({t, at, y, label, val}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 110, right: 110, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 34px',
    background: 'rgba(10,14,40,.82)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`, fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span><span style={{color: C.gold}}>{val}</span></div>);
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={290} size={150} color={C.gold}>500 TRIỆU</Txt>
      <Txt t={t} at={1.0} y={430} size={70} color={RED.body}>MUA Ô TÔ</Txt>
      <Txt t={t} at={1.5} y={520} size={54} color={C.ink}>hay</Txt>
      <Txt t={t} at={2.0} y={610} size={70} color={TAXI.body}>ĐI TAXI 5 NĂM?</Txt>
      <Pill t={t} at={4.0} x={W / 2} y={760} color={C.hung} text="Cái nào lợi hơn?" size={56} />
    </>);
    case 1: return (<>
      <Txt t={t} at={0.2} y={L(32)} size={64} color="#24366e">MUA XE MỚI</Txt>
      <Txt t={t} at={0.6} x={L(183)} y={L(206)} size={40} color="#ffffff">500 tr</Txt>
      <Txt t={t} at={2.4} y={L(70)} size={50} color="#3a2a55">5 năm sau bán lại</Txt>
      <Num t={t} at={2.8} to={275e6} y={L(96)} size={110} color="#24366e" />
      <Txt t={t} at={3.0} y={L(112)} size={36} color="#3a2a55">(giả định)</Txt>
      <Pill t={t} at={4.8} x={W / 2} y={L(134)} color={C.red} text="Mất giá −225 triệu" size={64} />
    </>);
    case 2: return (<>
      <Txt t={t} at={0.2} y={250} size={64}>NUÔI XE MỖI NĂM</Txt>
      <Row t={t} at={1.0} y={340} label="Bảo hiểm + đăng kiểm + phí" val="9 tr" />
      <Row t={t} at={2.2} y={460} label="Gửi xe 1,5 tr/tháng" val="18 tr" />
      <Row t={t} at={3.4} y={580} label="Bảo dưỡng" val="7 tr" />
      <Pill t={t} at={4.6} x={W / 2} y={760} color={C.gold} dark text="= 34 triệu / năm" size={60} />
      <Txt t={t} at={6.0} y={880} size={72} color={C.red}>5 năm: −170 triệu</Txt>
      <Txt t={t} at={6.6} y={960} size={38} color="#c7cbe0">(chưa tính xăng)</Txt>
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={L(32)} size={62} color="#3a2a55">LAN KHÔNG MUA XE</Txt>
      <Pill t={t} at={0.9} x={W / 2} y={L(62)} color="#1f8a55" text="Gửi 500 triệu · lãi 6%/năm" size={50} />
      <Txt t={t} at={2.4} y={L(98)} size={50} color="#3a2a55">5 năm sau, tiền lãi</Txt>
      <Num t={t} at={2.8} to={169e6} y={L(124)} size={120} color="#1f8a55" sign="+" />
      <Sprite name="coin-drop" t={t} at={1.2} x={L(160)} y={L(318)} scale={3} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} y={240} size={58}>CHƯA CHẠY KM NÀO…</Txt>
      <Txt t={t} at={0.4} x={L(54)} y={L(300 - 68 - 18)} size={40} color="#ffb0b8">mất giá 225</Txt>
      <Txt t={t} at={1.4} x={L(108)} y={L(300 - 52 - 18)} size={40} color="#ffb0b8">nuôi xe 170</Txt>
      <Txt t={t} at={2.4} x={L(162)} y={L(300 - 51 - 18)} size={40} color="#ffb0b8">lãi bỏ lỡ 169</Txt>
      <Txt t={t} at={3.4} y={380} size={48} color="#ffffff">xe của Hùng đã tốn</Txt>
      <Num t={t} at={3.6} to={564e6} y={500} size={140} color={C.red} sign="≈ " />
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={250} size={64}>MỖI KM TỐN BAO NHIÊU?</Txt>
      <Pill t={t} at={1.4} x={300} y={420} color={RED.body} text="Xe nhà: xăng" size={44} />
      <Txt t={t} at={1.8} x={300} y={520} size={86} color="#ffffff">≈1.750 đ</Txt>
      <Pill t={t} at={3.6} x={780} y={420} color={TAXI.body} dark text="Taxi" size={44} />
      <Txt t={t} at={4.0} x={780} y={520} size={86} color={TAXI.body}>15.000 đ</Txt>
      <Txt t={t} at={5.0} y={640} size={36} color="#c7cbe0">mỗi km · giá giả định</Txt>
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={L(56)} size={60}>ĐI 500 KM / THÁNG</Txt>
      <Pill t={t} at={0.4} x={W / 2} y={L(84)} color="#24366e" text="tổng 5 năm" size={40} />
      <Bars t={t} at={0.9} taxi={450e6} carV={616.5e6} max={1.35e9} />
      <Pill t={t} at={4.4} x={W / 2} y={L(124)} color={TAXI.body} dark text="TAXI LỢI HƠN 🚕" size={66} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={250} size={60}>ĐI 1.500 KM / THÁNG</Txt>
      <Pill t={t} at={0.4} x={W / 2} y={340} color="#24366e" text="tổng 5 năm" size={40} />
      <Bars t={t} at={0.9} taxi={1.35e9} carV={721.5e6} max={1.35e9} base={1200} />
      <Pill t={t} at={4.6} x={W / 2} y={1440} color={RED.body} text="MUA XE LỢI HƠN 🚗" size={66} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.3} y={L(30)} size={60} color="#3a2a55">ĐIỂM HOÀ VỐN</Txt>
      <Txt t={t} at={0.8} y={L(60)} size={140} color="#c22f45">≈ 700 km</Txt>
      <Txt t={t} at={1.2} y={L(84)} size={50} color="#3a2a55">mỗi tháng · ~23 km/ngày</Txt>
      <Pill t={t} at={3.0} x={W / 2} y={L(112)} color={TAXI.body} dark text="Đi ít hơn → taxi" size={50} />
      <Pill t={t} at={3.8} x={W / 2} y={L(132)} color={RED.body} text="Đi nhiều hơn → mua xe" size={50} />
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
        <Txt t={et} at={1.6} y={960} size={44} color="#c7cbe0">Chọn theo nhu cầu, không theo cảm xúc</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,210,.06) 0%, rgba(0,0,0,0) 45%, rgba(5,8,24,.35) 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Số liệu minh hoạ · giá xe, chi phí, giá taxi, lãi 6%/năm đều là giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
