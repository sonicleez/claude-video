/**
 * SchoolExplainer — "Trường công hay trường tư 10 triệu/tháng: 12 năm ai lợi hơn?" in the pixel world of PixelExplainer.
 * Lan (left) picks a public school for her daughter, Hùng (right) a private school for his son. 13 scenes:
 * hook, setup, public bill, public 12 years, private "two elevators", private 12 years, opportunity cost,
 * private benefits, the "full option" public trap, the family-wallet trap, the 9+3 strategy, the 20% rule, CTA.
 * Every number is illustrative and computed in examples/truong-cong-hay-tu.json notes.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Sprite} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, rnd, stars, skyline, bank, room, sunrise, night, piggy} from './PixelExplainer';
import {streetDay, streetNight} from './OtoTaxiExplainer';

const K = 5, L = (v: number) => v * K;
const CS = 1.5, KS = 1.0, SIDE = 330;
const fmt = (v: number) => {
  if (v >= 1e9) return `${(v / 1e9).toFixed(2).replace(/0$/, '').replace('.', ',')} tỷ`;
  if (v >= 1e8) return `${Math.round(v / 1e6)} triệu`;
  return `${(v / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} triệu`;
};
const Num: React.FC<{t: number; at: number; to: number; x?: number; y: number; size: number; color: string; sign?: string; dur?: number}> = ({t, at, to, x, y, size, color, sign = '', dur = 1.2}) =>
  t < at ? null : <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{sign + fmt(to * prog(t, at, dur))}</Txt>;

// tuition per school year (triệu), from the notes
const PUB = [27.0, 28.1, 29.2, 30.4, 31.6, 42.6, 44.3, 46.1, 47.9, 59.8, 62.2, 64.7];
const PRI = [120.0, 127.2, 134.8, 142.9, 151.5, 179.9, 190.6, 202.1, 214.2, 254.3, 269.6, 285.7];
const PUBC = '#3fe08f', PRIC = '#ff7a59';

// ---------------- settings ----------------
const clipX = (r: R, xa: number, xb: number) => ({
  rect: (x: number, y: number, w: number, h: number, c: string, a?: number) => {const x0 = Math.max(x, xa), x1 = Math.min(x + w, xb); if (x1 > x0) r.rect(x0, y, x1 - x0, h, c, a);},
  disc: (x: number, y: number, d: number, c: string, a?: number) => {if (x + d > xa && x - d < xb) for (let yy = -d; yy <= d; yy++) {const w = Math.sqrt(Math.max(0, d * d - yy * yy)); const x0 = Math.max(x - w, xa), x1 = Math.min(x + w, xb); if (x1 > x0) r.rect(x0, y + yy, x1 - x0, 1, c, a);}},
  band: (y0: number, y1: number, a: string, b: string) => r.band(y0, y1, a, b, xa, xb),
  px: (x: number, y: number, c: string) => {if (x >= xa && x < xb) r.px(x, y, c);},
} as any as R);
function sky(r: R, t: number) {r.band(0, 200, '#7fc8ff', '#ffe6c4'); r.disc(170, 50, 14, '#fff4c4');
  for (let i = 0; i < 3; i++) {const cx = ((i * 80 + t * 6) % 260) - 30; r.disc(cx, 36 + i * 20, 7, '#ffffff'); r.disc(cx + 8, 34 + i * 20, 9, '#ffffff'); r.disc(cx + 17, 37 + i * 20, 6, '#ffffff');}}
function yard(r: R) {r.band(300, LH, '#d9c9a8', '#c4b08a'); for (let y = 306; y < LH; y += 8) r.rect(0, y, LW, 1, '#bba57e');}
function publicSchool(r: R, t: number, xo = 0) {
  // yellow 3-storey school, red roof, flag
  r.rect(xo + 18, 150, 180, 150, INK); r.rect(xo + 19, 151, 178, 149, '#ffd66b'); r.rect(xo + 19, 151, 178, 6, '#ffe9a8');
  r.rect(xo + 12, 140, 192, 12, INK); r.rect(xo + 13, 141, 190, 10, '#d9483b');
  for (let fl = 0; fl < 3; fl++) {r.rect(xo + 19, 196 + fl * 40, 178, 3, '#e8b94a');
    for (let i = 0; i < 6; i++) {const x = xo + 26 + i * 28; r.rect(x, 162 + fl * 40, 16, 22, '#2a6fa0'); r.rect(x + 1, 163 + fl * 40, 6, 20, '#7fc8ff'); r.rect(x + 9, 163 + fl * 40, 6, 20, '#7fc8ff');}}
  r.rect(xo + 92, 262, 32, 38, '#7a3b10'); r.rect(xo + 94, 264, 13, 36, '#a0643a'); r.rect(xo + 109, 264, 13, 36, '#a0643a');
  r.rect(xo + 76, 128, 64, 12, INK); r.rect(xo + 77, 129, 62, 10, '#ffffff');
  r.rect(xo + 206, 70, 2, 230, '#c7cbe0');
  for (let j = 0; j < 14; j++) {const wv = Math.sin(t * 5 + j * 0.5) * 1.5; r.rect(xo + 208 + j, 72 + wv, 1, 10, '#ff3b4a');}
  r.px(xo + 214, 76, '#ffd34d');
}
function privateSchool(r: R, t: number, xo = 0) {
  r.rect(xo + 16, 120, 186, 180, INK); r.rect(xo + 17, 121, 184, 179, '#f4f6fb');
  for (let fl = 0; fl < 4; fl++) for (let i = 0; i < 5; i++) {const x = xo + 24 + i * 35, y = 130 + fl * 38; r.rect(x, y, 30, 30, '#4a78c8'); r.band(y + 1, y + 29, '#9fd0ff', '#5a8fe0', x + 1, x + 29); r.rect(x + 3, y + 3, 4, 20, '#ffffff', 0.5);}
  r.rect(xo + 17, 121, 184, 4, '#3a5fb0'); r.rect(xo + 70, 100, 78, 18, INK); r.rect(xo + 71, 101, 76, 16, '#3a5fb0'); r.rect(xo + 78, 107, 62, 3, '#ffd34d');
  r.rect(xo + 90, 262, 38, 38, '#2f3650'); r.band(264, 300, '#9fd0ff', '#5a8fe0', xo + 92, xo + 126);
  for (const tx of [8, 206]) {r.rect(xo + tx, 250, 4, 50, '#7a5236'); r.disc(xo + tx + 2, 244, 12, '#3fa060'); r.disc(xo + tx - 5, 252, 7, '#4fb872');}
}
function bus(r: R, x: number, y: number, t: number) {
  r.rect(x - 46, y - 40, 92, 34, INK); r.rect(x - 45, y - 39, 90, 32, '#ffc928'); r.rect(x - 45, y - 20, 90, 4, '#d99a12');
  for (let i = 0; i < 5; i++) r.rect(x - 40 + i * 16, y - 35, 12, 11, '#7fd3ff');
  r.rect(x + 35, y - 35, 9, 22, '#7fd3ff'); r.rect(x - 45, y - 12, 90, 4, INK);
  for (const wx of [-28, 28]) {r.disc(x + wx, y - 5, 6, INK); r.disc(x + wx, y - 5, 4, '#2f3346'); r.disc(x + wx, y - 5, 2, '#c7cbe0');}
  r.rect(x - 60, y, 120, 1, '#000000', 0.3);
}
function classroom(r: R, t: number, n: number) {
  r.rect(0, 0, LW, LH, '#f1e6c8'); r.band(0, 80, '#e6d6ae', '#f1e6c8'); r.rect(0, 250, LW, LH - 250, '#a87a4a'); for (let y = 256; y < LH; y += 8) r.rect(0, y, LW, 1, '#946a3e');
  r.rect(30, 90, 156, 70, '#5a3a22'); r.rect(34, 94, 148, 62, '#2f6a4a');
  for (let i = 0; i < 5; i++) r.rect(44 + i * 26, 110 + (i % 2) * 14, 18, 2, '#e8f4ec', 0.7);
  const cols = 5, rows = Math.ceil(n / cols);
  for (let k = 0; k < n; k++) {const c = k % cols, rr = Math.floor(k / cols), x = 26 + c * 42 + (rr % 2) * 6, y = 210 + rr * 34;
    r.disc(x, y - 6, 5, INK); r.disc(x, y - 6, 4, '#f3c49d'); r.rect(x - 4, y - 12, 8, 4, ['#1d1a26', '#3a2216', '#4a2a1c'][k % 3]);
    r.rect(x - 6, y - 1, 12, 7, '#f4f6ff'); r.rect(x - 12, y + 5, 24, 4, '#c08a52'); r.rect(x - 12, y + 9, 2, 8, '#7a5236'); r.rect(x + 10, y + 9, 2, 8, '#7a5236');}
}

function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung' | 'boy' | 'girl', x: number, o: any = {}) => drawChar(r, {who, x, y: SIDE, t, st: 'idle', face: 'smile', sc: who === 'boy' || who === 'girl' ? KS : CS, flip: x > LW / 2, ...o});
  switch (k) {
    case 0: {streetNight(r, t); P('lan', 34, {y: 304, st: t > 7 ? 'shrug' : 'idle'}); P('girl', 66, {y: 304}); P('boy', 150, {y: 304}); P('hung', 182, {y: 304, st: t > 7 ? 'shrug' : 'idle'}); break;}
    case 1: {sky(r, t); yard(r); publicSchool(clipX(r, 0, 108), t, -54); privateSchool(clipX(r, 108, LW), t, 54); r.rect(107, 0, 2, LH, INK);
      P('lan', 30, {st: t > 2 ? 'point' : 'idle', flip: false}); P('girl', 60); P('boy', 156); P('hung', 186, {st: t > 5 ? 'point' : 'idle'}); break;}
    case 2: {sky(r, t); yard(r); publicSchool(r, t); P('lan', 40, {st: t > 6 ? 'think' : 'idle'}); P('girl', 70, {st: t > 1 && t < 3 ? 'wave' : 'idle'}); break;}
    case 3: {sky(r, t); yard(r); publicSchool(r, t); r.rect(0, 0, LW, LH, '#0b1230', 0.55); P('lan', 30, {st: t > 7 ? 'shrug' : 'idle', face: t > 7 ? 'o' : 'smile'}); break;}
    case 4: {sky(r, t); yard(r); privateSchool(r, t); bus(r, 70, 350, t); P('hung', 176, {st: t < 3 ? 'cheer' : 'idle'}); P('boy', 146, {st: t < 3 ? 'wave' : 'idle'}); break;}
    case 5: {sky(r, t); yard(r); privateSchool(r, t); r.rect(0, 0, LW, LH, '#0b1230', 0.55); P('hung', 186, {st: t > 6 ? 'sad' : 'idle', face: t > 6 ? 'sad' : 'o'}); break;}
    case 6: {bank(r, t); piggy(r, 70, 328); P('lan', 44, {st: t > 2 && t < 7 ? 'coin' : t >= 7 ? 'cheer' : 'idle', flip: false}); P('girl', 100, {st: t >= 7 ? 'cheer' : 'idle'}); break;}
    case 7: {classroom(r, t, 10); P('boy', 186, {y: 350, st: t > 3 ? 'wave' : 'idle'}); break;}
    case 8: {streetNight(r, t, 0); P('lan', 50, {y: 304, st: 'walk', flip: false}); P('girl', 84, {y: 304, st: 'walk', flip: false, face: 'flat'});
      if (t > 7) r.rect(0, 0, LW, LH, '#0b1230', 0.3); break;}
    case 9: {room(r, t); r.rect(0, 0, LW, LH, '#0b1230', 0.5); P('hung', 150, {st: t > 5 ? 'sad' : 'think', face: t > 5 ? 'sad' : 'flat', flip: false}); break;}
    case 10: {sunrise(r, t); P('lan', 40, {st: t > 6 ? 'cheer' : 'point', flip: false}); P('girl', 74, {st: t > 6 ? 'cheer' : 'idle'}); break;}
    case 11: {bank(r, t); P('hung', 160, {st: t > 5 ? 'point' : 'idle'}); P('lan', 56, {st: t > 5 ? 'wave' : 'idle'}); break;}
    case 12: {sunrise(r, t); P('lan', 34, {st: t > 5 ? 'wave' : 'idle'}); P('girl', 66, {st: t > 5 ? 'wave' : 'idle'}); P('boy', 150, {st: t > 5 ? 'wave' : 'idle'}); P('hung', 182, {st: t > 5 ? 'wave' : 'idle'}); break;}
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

// twelve bars, one per school year
const YearBars: React.FC<{t: number; at: number; vals: number[]; max: number; color: string; base: number; maxH: number}> = ({t, at, vals, max, color, base, maxH}) => {
  if (t < at) return null;
  return (<>{vals.map((v, i) => {const q = prog(t, at + i * 0.22, 0.5), h = (v / max) * maxH * q, x = 130 + i * 70;
    return (<React.Fragment key={i}>
      <div style={{position: 'absolute', left: x - 26, top: base - h, width: 52, height: h, background: color, border: '4px solid #17121f', borderBottom: 'none'}} />
      <div style={{position: 'absolute', left: x - 30, width: 60, top: base + 8, textAlign: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 26, color: '#e8eeff', opacity: q}}>L{i + 1}</div>
    </React.Fragment>);})}
    <div style={{position: 'absolute', left: 90, right: 90, top: base, height: 4, background: '#e8eeff'}} />
  </>);
};
const Row: React.FC<{t: number; at: number; y: number; label: string; val: string; light?: boolean}> = ({t, at, y, label, val, light}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 34px',
    background: light ? 'rgba(255,255,255,.92)' : 'rgba(10,14,40,.85)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: light ? '#24366e' : '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span><span style={{color: light ? '#c22f45' : C.gold}}>{val}</span></div>);
};
const Pct: React.FC<{t: number; at: number; x: number; v: number; label: string}> = ({t, at, x, v, label}) => {
  const q = prog(t, at, 1.2); if (t < at) return null; const base = 1120, hh = 600;
  return (<>
    <div style={{position: 'absolute', left: x - 110, top: base - hh, width: 220, height: hh, border: '6px solid #17121f', background: 'rgba(255,255,255,.25)'}} />
    <div style={{position: 'absolute', left: x - 104, top: base - hh * (v / 100) * q, width: 208, height: hh * (v / 100) * q, background: v > 35 ? C.red : C.gold}} />
    <Txt t={t} at={at} x={x} y={base - hh - 60} size={72} color="#ffffff">{`${Math.round(v * q)}%`}</Txt>
    <Txt t={t} at={at} x={x} y={base + 50} size={42} color="#ffffff">{label}</Txt>
  </>);
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={260} size={100} color={PUBC}>TRƯỜNG CÔNG</Txt>
      <Txt t={t} at={0.8} y={360} size={56} color={C.ink}>hay</Txt>
      <Txt t={t} at={1.2} y={460} size={100} color={PRIC}>TRƯỜNG TƯ</Txt>
      <Pill t={t} at={1.8} x={W / 2} y={570} color={PRIC} text="10 triệu / tháng" size={50} />
      <Pill t={t} at={3.0} x={290} y={700} color="#24366e" text="Công: 0 đ?" size={46} />
      <Pill t={t} at={4.4} x={790} y={700} color="#24366e" text="Tư: 1,44 tỷ?" size={46} />
      <Txt t={t} at={7.4} y={830} size={72} color={C.red}>CẢ HAI ĐỀU SAI!</Txt>
    </>);
    case 1: return (<>
      <Txt t={t} at={0.2} y={L(18)} size={58} color="#24366e">CÙNG VÀO LỚP 1</Txt>
      <Pill t={t} at={1.6} x={270} y={L(46)} color={PUBC} dark text="Lan: trường công" size={44} />
      <Pill t={t} at={3.6} x={810} y={L(46)} color={PRIC} text="Hùng: trường tư" size={44} />
      <Pill t={t} at={5.2} x={W / 2} y={L(64)} color="#24366e" text="10 tr/tháng · lớp ít người · tiếng Anh sớm" size={36} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={170} color={PUBC} dark text="HOÁ ĐƠN TRƯỜNG CÔNG · LỚP 1" size={48} />
      <Row t={t} at={1.4} y={260} label="Học phí" val="0 đ" light />
      <Row t={t} at={3.0} y={370} label="Ăn bán trú" val="9 tr" light />
      <Row t={t} at={4.4} y={480} label="Đồng phục · sách vở · quỹ lớp" val="3 tr" light />
      <Row t={t} at={6.6} y={590} label="Trung tâm tiếng Anh" val="15 tr" light />
      <Pill t={t} at={8.6} x={W / 2} y={760} color={C.red} text="= 27 triệu / năm" size={64} />
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={200} size={58}>TRƯỜNG CÔNG · 12 NĂM</Txt>
      <Txt t={t} at={0.6} y={280} size={38} color="#c7cbe0">cấp 2 học thêm · cấp 3 ôn thi · trượt giá 4%/năm</Txt>
      <YearBars t={t} at={1.2} vals={PUB} max={290} color={PUBC} base={960} maxH={560} />
      <Num t={t} at={5.4} to={514e6} y={1110} size={110} color={PUBC} sign="≈ " />
      <Txt t={t} at={6.4} y={1210} size={50} color="#ffffff">Không hề miễn phí!</Txt>
    </>);
    case 4: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={170} color={PRIC} text="TRƯỜNG TƯ · NĂM ĐẦU 120 TRIỆU" size={46} />
      <Txt t={t} at={2.4} y={290} size={54} color="#24366e">2 chiếc thang máy ngầm</Txt>
      <Row t={t} at={4.2} y={360} label="① Lên cấp: phí nhảy bậc" val="+12%" light />
      <Row t={t} at={6.4} y={470} label="② Học phí tăng mỗi năm" val="≈ +6%" light />
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={200} size={58}>TRƯỜNG TƯ · 12 NĂM</Txt>
      <YearBars t={t} at={0.6} vals={PRI} max={290} color={PRIC} base={960} maxH={560} />
      <Txt t={t} at={3.4} y={300} size={44} color="#ffffff">lớp 12: ≈ 286 tr/năm (≈ 24 tr/tháng)</Txt>
      <Num t={t} at={5.6} to={2.27e9} y={1110} size={120} color={PRIC} sign="= " />
      <Txt t={t} at={7.0} y={1210} size={50} color="#c7cbe0"><span style={{textDecoration: 'line-through'}}>1,44 tỷ</span></Txt>
    </>);
    case 6: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={170} color={C.gold} dark text="CHI PHÍ CƠ HỘI" size={54} />
      <Txt t={t} at={0.6} y={290} size={50} color="#3a2a55">chênh lệch 12 năm</Txt>
      <Num t={t} at={0.8} to={1.76e9} y={390} size={96} color="#24366e" />
      <Txt t={t} at={3.4} y={490} size={44} color="#3a2a55">Lan gửi đều mỗi tháng · lãi 6%/năm</Txt>
      <Num t={t} at={5.4} to={2.42e9} y={620} size={130} color="#1f8a55" sign="+" />
      <Txt t={t} at={6.4} y={720} size={42} color="#3a2a55">khi con 18 tuổi (≈ 1,5 tỷ sức mua hôm nay)</Txt>
      <Pill t={t} at={9.0} x={W / 2} y={830} color="#1f8a55" text="Du học · căn nhà đầu đời" size={46} />
      <Sprite name="coin-drop" t={t} at={2.4} x={L(70)} y={L(330)} scale={3} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={L(36)} size={56} color="#3a2a55">NHƯNG TRƯỜNG TƯ CÓ…</Txt>
      <Pill t={t} at={1.6} x={W / 2} y={300} color="#24366e" text="👥 Lớp ít người" size={46} />
      <Pill t={t} at={2.6} x={W / 2} y={400} color="#24366e" text="👩‍🏫 Cô kèm sát hơn" size={46} />
      <Pill t={t} at={3.8} x={W / 2} y={500} color="#24366e" text="🗣 Tiếng Anh mỗi ngày" size={46} />
      <Pill t={t} at={5.2} x={W / 2} y={600} color="#24366e" text="🌙 Ít học thêm buổi tối" size={46} />
    </>);
    case 8: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={170} color={C.red} text="⚠ BẪY: TRƯỜNG CÔNG 'FULL OPTION'" size={46} />
      <Row t={t} at={3.0} y={270} label="Tiếng Anh cao cấp" val="+" />
      <Row t={t} at={3.8} y={380} label="Lớp kỹ năng" val="+" />
      <Row t={t} at={4.6} y={490} label="Gia sư ôn thi" val="+" />
      <Num t={t} at={6.0} to={812e6} y={680} size={120} color={C.red} sign="≈ " />
      <Txt t={t} at={7.2} y={780} size={44} color="#ffffff">+ hàng nghìn giờ đưa đón</Txt>
    </>);
    case 9: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={170} color={C.red} text="⚠ BẪY LỚN NHẤT: CHIẾC VÍ" size={50} />
      <Txt t={t} at={1.4} y={280} size={42} color="#ffffff">thu nhập 35 tr/tháng · tăng 5%/năm</Txt>
      <Txt t={t} at={3.4} y={350} size={38} color="#c7cbe0">tiền trường tư chiếm</Txt>
      <Pct t={t} at={4.4} x={340} v={29} label="Lớp 1" />
      <Pct t={t} at={7.0} x={740} v={40} label="Lớp 12" />
    </>);
    case 10: return (<>
      <Txt t={t} at={0.3} y={L(30)} size={64} color="#24366e">CÁCH Ở GIỮA: 9 + 3</Txt>
      <Pill t={t} at={1.8} x={W / 2} y={L(52)} color={PUBC} dark text="9 năm cấp 1-2: trường công + tiếng Anh" size={40} />
      <Pill t={t} at={4.6} x={W / 2} y={L(68)} color={PRIC} text="3 năm cấp 3: trường tư" size={44} />
      <Num t={t} at={7.0} to={1.14e9} y={L(96)} size={120} color="#c22f45" sign="≈ " />
      <Txt t={t} at={8.0} y={L(114)} size={38} color="#24366e">công 514 tr · 9+3 ≈ 1,14 tỷ · tư 2,27 tỷ</Txt>
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={L(30)} size={56} color="#3a2a55">QUY TẮC AN TOÀN</Txt>
      <Txt t={t} at={0.8} y={L(60)} size={150} color="#c22f45">≤ 20%</Txt>
      <Txt t={t} at={1.4} y={L(82)} size={46} color="#3a2a55">thu nhập cho tiền học các con</Txt>
      <Pill t={t} at={4.6} x={W / 2} y={L(104)} color="#1f8a55" text="Vẫn dư tích luỹ → trường tư rất đáng" size={42} />
      <Pill t={t} at={7.6} x={W / 2} y={L(120)} color={C.red} text="Phải gồng → công + tiếng Anh tốt" size={42} />
    </>);
    case 12: return (<>
      <Txt t={t} at={0.3} y={L(34)} size={52} color="#3a2a55">Điều con cần nhất là</Txt>
      <Txt t={t} at={1.2} y={L(52)} size={64} color="#c22f45">bố mẹ bình an tài chính</Txt>
      <Txt t={t} at={7.0} y={L(80)} size={60} color="#24366e">Công · Tư · hay 9+3?</Txt>
      <Pill t={t} at={8.0} x={W / 2} y={L(98)} color={C.hung} text="Bình luận cho mình biết nhé!" size={44} />
    </>);
    default: return null;
  }
};

export const SchoolExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={660} size={96} color={C.gold}>ĐỪNG CHỈ NHÌN</Txt>
        <Txt t={et} at={0.6} y={780} size={110} color={C.gold}>HỌC PHÍ</Txt>
        <Txt t={et} at={1.4} y={910} size={56} color={C.ink}>hãy tính đủ 12 năm</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,210,.06) 0%, rgba(0,0,0,0) 45%, rgba(5,8,24,.35) 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Số liệu minh hoạ · học phí, chi phí, mức tăng và lãi suất đều là giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
