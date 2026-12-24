/**
 * OldCarExplainer — keep the paid-off car (Lan, left) vs trade up on a new loan every cycle (Hùng, right).
 * New backdrops: dusk mountain highway, neon showroom, night parking deck, green-hill sunrise.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, stars} from './PixelExplainer';
import {car} from './OtoTaxiExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff', GROUND = 300;
const OLD = {body: '#7fbf9a', shade: '#4f8f6a'}, NEW = {body: '#e2474b', shade: '#a8282e'};

function mountains(r: R, base: number, amp: number, col: string, seed: number, shift: number) {
  for (let x = 0; x < LW; x++) {const u = x + shift; const h = amp * (0.55 + 0.25 * Math.sin(u * 0.045 + seed) + 0.2 * Math.sin(u * 0.11 + seed * 2));
    r.rect(x, Math.round(base - h), 1, Math.round(h) + 2, col);}
}
export function duskRoad(r: R, t: number, speed = 0) {
  r.band(0, 120, '#2a1650', '#7a2d6e'); r.band(120, 210, '#7a2d6e', '#ff8a5c'); r.band(210, 250, '#ff8a5c', '#ffc27a');
  stars(r, t, 40, 90); r.disc(150, 222, 30, '#ffe2a0'); r.disc(150, 222, 26, '#fff0c4');
  for (let i = 0; i < 4; i++) r.rect(118, 214 + i * 6, 64, 2, '#ff9a6a');
  mountains(r, 250, 70, '#5a2a6a', 1, t * speed * 4); mountains(r, 268, 46, '#3a1d52', 4, t * speed * 10);
  for (let i = 0; i < 9; i++) {const x = ((i * 31 - t * speed * 30) % 240 + 240) % 240 - 12; r.rect(x + 3, 262, 2, 12, '#24123a');
    for (let k = 0; k < 4; k++) r.rect(x + 4 - (4 - k) * 1.5, 248 + k * 4, (4 - k) * 3 + 1, 4, '#24123a');}
  r.rect(0, 274, LW, 4, '#9b8fb0'); for (let x = 0; x < LW; x += 12) r.rect(x + ((-t * speed * 60) % 12 + 12) % 12, 270, 2, 6, '#9b8fb0');
  r.rect(0, 278, LW, LH - 278, '#2b2540'); r.rect(0, 278, LW, 2, '#3d3558');
  for (let x = -40; x < LW + 40; x += 40) r.rect(x + ((-t * speed * 120) % 40 + 40) % 40, 316, 20, 3, '#ffd34d');
  r.rect(0, 340, LW, LH - 340, '#211c33');
}
export function showroom(r: R, t: number) {
  r.band(0, LH, '#140c2a', '#24163f');
  r.rect(0, 40, LW, 6, '#ff4fb0'); r.rect(0, 46, LW, 2, '#ff4fb0', 0.4);
  for (const cx of [60, 160]) for (let y = 50; y < 300; y++) {const w = (y - 50) * 0.32; r.rect(cx - w, y, w * 2, 1, '#ffe9ff', 0.05);}
  r.rect(0, GROUND, LW, LH - GROUND, '#1d1235'); for (let y = GROUND + 4; y < LH; y += 9) r.rect(0, y, LW, 1, '#2c1c4d');
  r.rect(110, GROUND - 2, 100, 6, '#3a2a60'); r.disc(160, GROUND + 2, 46, '#ff4fb0', 0.08);
  for (let i = 0; i < 5; i++) {const x = 20 + i * 44; r.rect(x, 70, 2, 2, '#ffe08a', 0.6 + 0.4 * Math.sin(t * 3 + i));}
}
export function parking(r: R, t: number) {
  r.rect(0, 0, LW, LH, '#1b2230'); r.rect(0, 0, LW, 60, '#141a25');
  for (let i = 0; i < 3; i++) {const x = 30 + i * 78; r.rect(x - 20, 56, 40, 4, '#d8f4ff', 0.55 + 0.45 * ((Math.floor(t * 8 + i * 5) % 37) ? 1 : 0));
    for (let y = 60; y < 200; y++) r.rect(x - 20 - (y - 60) * 0.2, y, 40 + (y - 60) * 0.4, 1, '#d8f4ff', 0.03);}
  for (const x of [8, 200]) {r.rect(x, 60, 14, GROUND - 60, '#2c3546'); r.rect(x, 200, 14, 10, '#ffd34d');}
  r.rect(0, GROUND, LW, LH - GROUND, '#252d3c'); for (let x = 20; x < LW; x += 60) r.rect(x, GROUND + 6, 3, 50, '#ffd34d');
}
export function hills(r: R, t: number) {
  r.band(0, 280, '#8fd3ff', '#ffe3b8'); r.disc(170, 120, 20, '#fff4c4');
  for (let i = 0; i < 3; i++) {const x = ((i * 90 + t * 6) % 280) - 40; r.disc(x, 50 + i * 18, 9, '#ffffff'); r.disc(x + 10, 46 + i * 18, 11, '#ffffff'); r.disc(x + 22, 50 + i * 18, 8, '#ffffff');}
  mountains(r, 250, 60, '#7cc48a', 2, 0); mountains(r, 280, 40, '#4fa368', 5, 0);
  r.rect(0, 278, LW, LH - 278, '#3f8a56'); r.rect(0, 278, LW, 34, '#5a5470'); for (let x = 0; x < LW; x += 30) r.rect(x + 6, 294, 14, 2, '#ffffff');
}
function loopArrow(r: R, cx: number, cy: number, rad: number, t: number) {
  for (let a = 0; a < 6.1; a += 0.05) {const q = a + t * 2; r.rect(cx + Math.cos(q) * rad, cy + Math.sin(q) * rad * 0.45, 3, 3, RED, 0.35 + 0.65 * (a / 6.1));}
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {duskRoad(r, et, 0.3); return;}
  const p = t / d; const P: [string, number, string, string, boolean][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false]);
  const H_ = (st = 'idle', face = 'smile', x = 182) => P.push(['hung', x, st, face, true]);
  let y = GROUND;
  switch (k) {
    case 0: duskRoad(r, t, 1); car(r, 140, 312, OLD, {t, roll: t * 6, sc: 1.2}); L_('point', 'smile', 40); y = 312; break;
    case 1: showroom(r, t); car(r, 150, GROUND, NEW, {t, sc: 1.2}); L_('think'); break;
    case 2: showroom(r, t); car(r, 130, GROUND, NEW, {t, sc: 1.2}); H_('cheer'); break;
    case 3: parking(r, t); car(r, 130, GROUND, NEW, {t, sc: 1.2}); H_('coin'); break;
    case 4: parking(r, t); car(r, 130, GROUND, NEW, {t, sc: 1.2}); H_('shrug', 'o'); break;
    case 5: parking(r, t); car(r, 110, GROUND, {body: p < 0.4 ? NEW.body : '#a86a6a', shade: '#6a3a3a'}, {t, sc: 1.2}); H_('sad', 'sad'); break;
    case 6: parking(r, t); loopArrow(r, 120, GROUND - 14, 70, t); car(r, 120, GROUND, NEW, {t, sc: 1.2}); H_('shrug', 'flat'); break;
    case 7: hills(r, t); car(r, 130, 300, OLD, {t, roll: t * 4, sc: 1.2}); L_('cheer', 'smile', 40); y = 300; break;
    case 8: hills(r, t); car(r, 160, 300, OLD, {t, sc: 1.2}); L_('coin', 'smile', 60); y = 300; break;
    case 9: showroom(r, t); car(r, 130, GROUND, NEW, {t, sc: 1.2}); H_('cheer'); break;
    case 10: parking(r, t); car(r, 120, GROUND, OLD, {t, sc: 1.2}); L_('think', 'smile', 30); break;
    case 11: duskRoad(r, t, 0.6); car(r, 120, 312, OLD, {t, roll: t * 3, sc: 1.2}); L_('wave', 'smile', 30); H_('wave', 'smile', 196); y = 312; break;
  }
  for (const [who, x, st, face, flip] of P) drawChar(r, {who: who as any, x, y, t, st: st as any, face: face as any, sc: 1, flip});
}
const World: React.FC<{k: number; t: number; d: number; inEnd: boolean; et: number}> = ({k, t, d, inEnd, et}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext('2d')!;
    const r = new R(); paint(r, k, t, d, inEnd, et);
    ctx.putImageData(new ImageData(new Uint8ClampedArray(r.d.buffer), RWW, RHH), 0, 0);
  }, [k, t, d, inEnd, et]);
  return <canvas ref={ref} width={RWW} height={RHH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

const Row: React.FC<{t: number; at: number; y: number; label: string; val?: string; vc?: string; size?: number}> = ({t, at, y, label, val, vc = C.gold, size = 38}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 70, right: 70, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '15px 28px',
    background: 'rgba(10,14,40,.88)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: size, color: '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span>{val && <span style={{color: vc}}>{val}</span>}</div>);
};
const Card: React.FC<{t: number; at: number; x: number; y: number; top: string; lines: string[]; color: string}> = ({t, at, x, y, top, lines, color}) => {
  const p = prog(t, at, 0.4); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: x - 230, top: y, width: 460, padding: '22px 20px', background: 'rgba(10,14,40,.9)', border: `6px solid ${color}`, borderRadius: 22,
    opacity: p, transform: `scale(${0.8 + 0.2 * p})`, fontFamily: T.sans, fontWeight: 800, color: '#fff', textAlign: 'center'}}>
    <div style={{fontSize: 40, color}}>{top}</div>{lines.map((l, i) => <div key={i} style={{fontSize: 34, marginTop: 10}}>{l}</div>)}</div>);
};
const Odo: React.FC<{t: number; at: number; to: number; y: number}> = ({t, at, to, y}) => {
  const p = prog(t, at, 2.2); if (t < at) return null; const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
  return (<div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', gap: 6, padding: '14px 18px', background: '#0b0716', border: '6px solid #ffd34d', borderRadius: 18}}>
      {String(v).padStart(6, '0').split('').map((c, i) => <span key={i} style={{width: 74, textAlign: 'center', background: i === 5 ? '#ffd34d' : '#1e1736', color: i === 5 ? '#0b0716' : '#fff', fontFamily: T.sans, fontWeight: 800, fontSize: 84, borderRadius: 8}}>{c}</span>)}
      <span style={{alignSelf: 'flex-end', color: '#ffd34d', fontFamily: T.sans, fontWeight: 800, fontSize: 36, marginLeft: 8}}>km</span></div></div>);
};
const Phone: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = prog(t, at, 0.5); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 300, top: 480, width: 480, height: 640, border: '10px solid #e8eeff', borderRadius: 50, background: 'rgba(20,12,42,.55)', opacity: p, transform: `translateY(${(1 - p) * 60}px)`}}>
    <div style={{position: 'absolute', left: 30, top: 30, fontFamily: T.sans, fontWeight: 800, fontSize: 34, color: '#fff'}}>@hung.xe.moi</div>
    <div style={{position: 'absolute', left: 30, top: 300, fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: '#ffd34d'}}>#xemoi #thanhcong</div>
    <div style={{position: 'absolute', right: 30, bottom: 40, fontFamily: T.sans, fontWeight: 800, fontSize: 44, color: '#ff4fb0'}}>♥ {Math.round(830 * prog(t, at + 0.4, 2))}</div></div>);
};
const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={170} color={LAN} dark text="LAN · ĐỦ TIỀN MUA XE MỚI" size={46} />
      <Txt t={t} at={a(0.25)} y={270} size={44} color="#ffffff">nhưng vẫn lái xe cũ</Txt>
      <Odo t={t} at={a(0.35)} to={240000} y={350} />
    </>);
    case 1: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#ffffff">Không phải keo kiệt</Txt>
      <Pill t={t} at={a(0.35)} x={W / 2} y={300} color={C.gold} dark text="Xe mới = phí hằng tháng" size={50} />
      <Txt t={t} at={a(0.6)} y={400} size={42} color="#ffb0e0">để trông như rất thành công</Txt>
    </>);
    case 2: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={HUNG} dark text="HÙNG · THÍCH XE MỚI" size={46} />
      <Txt t={t} at={a(0.3)} y={290} size={40} color="#ffffff">Giá xe mới (giả định)</Txt>
      <Txt t={t} at={a(0.4)} y={380} size={120} color={RED}>1,326 tỷ</Txt>
    </>);
    case 3: return (<>
      <Row t={t} at={0.2} y={200} label="Trả trước" val="≈ 150 tr" />
      <Row t={t} at={a(0.25)} y={310} label="Vay 6 năm · lãi 7%" val="≈ 1,17 tỷ" />
      <Pill t={t} at={a(0.6)} x={W / 2} y={490} color={C.red} text="≈ 20 triệu / tháng" size={56} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} y={200} size={50} color="#ffffff">RIÊNG TIỀN LÃI 6 NĂM</Txt>
      <Txt t={t} at={a(0.25)} y={320} size={130} color={RED}>≈ 260 tr</Txt>
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={200} size={50} color="#ffffff">MẤT GIÁ 5 NĂM ĐẦU</Txt>
      <Txt t={t} at={a(0.25)} y={320} size={130} color={RED}>−55%</Txt>
      <Row t={t} at={a(0.6)} y={520} label="Còn lại" val="≈ 600 tr" vc={RED} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={200} size={46} color="#ffffff">Trả xong · đổi xe · vay tiếp</Txt>
      <Pill t={t} at={a(0.4)} x={W / 2} y={310} color={C.red} text="20 tr/tháng không bao giờ hết" size={46} />
    </>);
    case 7: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={LAN} dark text="LAN · TRẢ XONG, LÁI TIẾP" size={46} />
      <Txt t={t} at={a(0.4)} y={300} size={44} color="#24366e">đến khi xe thật sự hết chạy</Txt>
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={190} size={46} color="#24366e">9 NĂM KHÔNG TRẢ GÓP</Txt>
      <Row t={t} at={a(0.15)} y={280} label="20 tr × 108 tháng" val="≈ 2,16 tỷ" vc={GREEN} />
      <Row t={t} at={a(0.5)} y={390} label="Nếu gửi lãi 6%" val="≈ 2,86 tỷ" vc={GREEN} />
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={200} size={44} color="#ffffff">Hơn 2 tỷ để xe trông thật ngầu</Txt>
      <Phone t={t} at={a(0.2)} />
    </>);
    case 10: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={190} color={C.gold} dark text="NHƯNG NHỚ" size={50} />
      <Row t={t} at={a(0.15)} y={290} label="Bảo dưỡng đều, còn an toàn" vc={GREEN} size={36} />
      <Row t={t} at={a(0.45)} y={400} label="Tiền sửa/năm ≈ tiền góp/năm" val="→ đổi xe" size={34} />
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={180} size={50} color="#ffffff">Xe đã trả hết nợ</Txt>
      <Txt t={t} at={a(0.15)} y={250} size={50} color={C.gold}>= xe rẻ nhất bạn từng có</Txt>
      <Pill t={t} at={a(0.55)} x={W / 2} y={380} color={C.hung} text="Gửi cho người bạn giống Lan" size={42} />
    </>);
    default: return null;
  }
};

export const OldCarExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const wipe = Math.min(interpolate(local, [0, 0.25], [0, 1], clamp), interpolate(t, [next - 0.22, next], [1, 0], clamp));
  return (
    <AbsoluteFill style={{background: '#120a24'}}>
      <AbsoluteFill style={{clipPath: `circle(${inEnd ? 2000 : wipe * 1300}px at 50% 55%)`}}>
        <World k={k} t={local} d={d} inEnd={inEnd} et={et} />
        {!inEnd && <Overlay k={k} t={local} d={d} />}
      </AbsoluteFill>
      {inEnd && (<AbsoluteFill>
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>XE TRẢ HẾT NỢ</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>là chiếc xe rẻ nhất</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Số liệu minh hoạ · giá xe, lãi suất, mất giá là giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
