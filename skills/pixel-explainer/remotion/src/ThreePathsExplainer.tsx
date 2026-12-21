/**
 * ThreePathsExplainer — "Con nhà nghèo muốn giàu: 3 con đường" told with Lan (left) and Hùng (right) in the
 * pixel city of XeMay/SaleCity. 9 scenes; overlay timings are fractions of each scene's length.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, FLOOR, INK, sunrise, night, room, coinStack} from './PixelExplainer';
import {cityRide} from './XeMayExplainer';

const K = 5, L = (v: number) => v * K;
const SIDE = 300, RED = '#ff5d6c', GREEN = '#3fe08f';

function star(r: R, cx: number, cy: number, s: number, c = '#ffd34d') {
  const rows = ['....k....', '...kYk...', '...kYk...', 'kkkkYkkkk', 'kYYYYYYYk', '.kYYYYYk.', '..kYYYk..', '.kYYkYYk.', 'kYk...kYk', 'kk.....kk'];
  rows.forEach((row, j) => [...row].forEach((ch, i) => {if (ch !== '.') r.rect(cx + (i - 4.5) * s, cy + (j - 5) * s, s, s, ch === 'k' ? INK : c);}));
}
function stall(r: R, x: number, y: number) {
  r.rect(x - 26, y - 50, 52, 6, INK); for (let i = 0; i < 6; i++) r.rect(x - 25 + i * 8.5, y - 49, 8.5, 5, i % 2 ? '#ffffff' : '#ff5d6c');
  r.rect(x - 24, y - 44, 2, 44, '#5b3b22'); r.rect(x + 22, y - 44, 2, 44, '#5b3b22');
  r.rect(x - 26, y - 18, 52, 18, INK); r.rect(x - 25, y - 17, 50, 16, '#c08a52'); r.rect(x - 25, y - 17, 50, 3, '#d9a26a');
  for (let i = 0; i < 4; i++) {r.rect(x - 20 + i * 11, y - 26, 8, 8, INK); r.rect(x - 19 + i * 11, y - 25, 6, 6, ['#ffd24a', '#7fd18b', '#ff9a3c', '#ff7fb0'][i]);}
}
function threeRoads(r: R, t: number) {
  sunrise(r, t); const cx = 108, cy = 330;
  for (const [ex, ey] of [[20, 250], [108, 230], [196, 250]] as const) for (let s = 0; s < 1; s += 0.01) {const x = cx + (ex - cx) * s, y = cy + (ey - cy) * s, w = 6 * (1 - s) + 1; r.rect(x - w / 2, y, w, 2, '#fff4d8', 0.85);}
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung' | 'dad', x: number, o: any = {}) => drawChar(r, {who, x, y: SIDE, t, st: 'idle', face: 'smile', sc: 1, flip: x > LW / 2, ...o});
  const f = (x: number) => x * d;
  switch (k) {
    case 0: {cityRide(r, t, 0, false); if (t > f(0.75)) {const a = prog(t, f(0.75), 0.8); r.rect(0, 0, LW, 400, '#ffd6a6', 0.25 * a);}
      P('lan', 76, {st: 'sad', face: 'flat'}); P('hung', 140, {st: t > f(0.75) ? 'think' : 'sad', face: 'flat'}); break;}
    case 1: room(r, t); P('lan', 150, {y: FLOOR, st: t > f(0.55) ? 'point' : 'think', flip: true}); break;
    case 2: {cityRide(r, t, 0, true); stall(r, 108, SIDE); P('dad', 34, {st: 'point', flip: false}); P('lan', 108, {st: t > f(0.7) ? 'cheer' : 'coin', flip: false}); P('hung', 184, {st: 'wave'}); break;}
    case 3: room(r, t); P('hung', 150, {y: FLOOR, st: t > f(0.7) ? 'coin' : 'think', face: 'flat', flip: true});
      if (t > f(0.55)) P('lan', 36, {y: FLOOR, st: 'relax', flip: false}); break;
    case 4: {sunrise(r, t); r.rect(0, 330, LW, 54, '#7a6a8a'); const off = (t * 40) % 24; for (let x = -24; x < LW + 24; x += 24) r.rect(x - off, 352, 12, 2, '#fff4d8');
      P('hung', 108, {y: 340, st: 'walk', flip: false}); break;}
    case 5: {cityRide(r, t, 0, true); P('lan', 90, {st: t > f(0.15) ? 'point' : 'idle', flip: false}); P('hung', 126, {st: t > f(0.15) ? 'point' : 'idle', flip: true});
      if (t > f(0.6)) star(r, 108, 150 + Math.sin(t * 3) * 3, 3 * prog(t, f(0.6), 0.4) + 0.01); break;}
    case 6: {cityRide(r, t, 0, true); star(r, 108, 142, 2);
      P('dad', 24, {st: t > f(0.1) ? 'point' : 'idle', flip: false}); P('lan', 86, {st: t > f(0.4) ? 'cheer' : 'idle'}); P('hung', 130, {st: t > f(0.4) ? 'cheer' : 'idle', flip: true}); P('dad', 194, {st: t > f(0.6) ? 'wave' : 'idle'}); break;}
    case 7: {threeRoads(r, t); const g = prog(t, f(0.6), 1.5); coinStack(r, 30, 328, 40 * g); coinStack(r, 186, 328, 50 * g);
      P('lan', 84, {y: 330, st: t > f(0.6) ? 'cheer' : 'walk'}); P('hung', 132, {y: 330, st: t > f(0.6) ? 'cheer' : 'walk'}); break;}
    case 8: threeRoads(r, t); P('lan', 70, {y: 330, st: 'wave'}); P('hung', 146, {y: 330, st: 'wave'}); break;
  }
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

const Head: React.FC<{t: number; n: string; text: string; color: string}> = ({t, n, text, color}) => <Pill t={t} at={0.2} x={W / 2} y={330} color={color} text={`ĐƯỜNG ${n}: ${text}`} size={56} />;
const Strike: React.FC<{t: number; at: number; y: number; text: string}> = ({t, at, y, text}) => {
  const p = prog(t, at, 0.3); if (p <= 0) return null; const s = prog(t, at + 0.5, 0.3);
  return <div style={{position: 'absolute', left: W / 2 - 300, width: 600, top: y, textAlign: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 54, color: '#ffffff', opacity: p}}>
    <span style={{position: 'relative'}}>{text}<span style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 8, background: RED, transform: `scaleX(${s})`, transformOrigin: 'left'}} /></span> <span style={{color: RED, opacity: s}}>✗</span></div>;
};
const Grid: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => {
  const items = ['IT', 'Vẽ', 'Nấu', 'Bán', 'Sửa', 'Nhạc'];
  return (<div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'space-between'}}>
    {items.map((e, i) => {const p = prog(t, at + i * 0.12, 0.3), x = prog(t, at + 1.4, 0.3), keep = i === 3;
      return <div key={i} style={{width: 130, height: 130, borderRadius: 18, border: `6px solid ${keep && x > 0 ? C.gold : '#17121f'}`, background: keep && x > 0 ? '#fff6d0' : '#ffffff', opacity: p * (keep ? 1 : 1 - 0.65 * x),
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontFamily: T.sans, fontWeight: 800, color: '#24366e', position: 'relative', transform: `scale(${keep ? 1 + 0.15 * x : 1})`}}>{e}
        {!keep && x > 0 && <span style={{position: 'absolute', color: RED, fontSize: 110, fontWeight: 900, fontFamily: T.sans}}>✗</span>}</div>;})}
  </div>);
};
const Clock: React.FC<{t: number; at: number; x: number; y: number; label: string; extra?: boolean}> = ({t, at, x, y, label, extra}) => {
  const p = prog(t, at, 0.3); if (p <= 0) return null; const a = (extra ? 300 : 240) * prog(t, at, 1.2);
  return (<div style={{position: 'absolute', left: x - 220, top: y, width: 440, textAlign: 'center', opacity: p}}>
    <div style={{width: 200, height: 200, margin: '0 auto', borderRadius: 100, border: '10px solid #17121f', background: '#ffffff', position: 'relative'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 100, background: `conic-gradient(${extra ? RED : '#4aa9ff'} ${a}deg, transparent ${a}deg)`, opacity: 0.55}} />
      <div style={{position: 'absolute', left: 95, top: 30, width: 10, height: 72, background: '#17121f', borderRadius: 5, transformOrigin: '50% 100%', transform: `rotate(${a}deg)`}} /></div>
    <div style={{marginTop: 16, fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: '#ffffff'}}>{label}</div></div>);
};

const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Strike t={t} at={a(0.22)} y={420} text="Cha mẹ giàu" />
      <Strike t={t} at={a(0.38)} y={510} text="Quan hệ" />
      <Strike t={t} at={a(0.52)} y={600} text="Vốn liếng" />
      <Pill t={t} at={a(0.78)} x={W / 2} y={760} color={C.gold} dark text="Chỉ có 3 con đường" size={56} />
    </>);
    case 1: return (<>
      <Head t={t} n="1" text="GIỎI MỘT NGHỀ" color="#1f8a55" />
      <Grid t={t} at={a(0.3)} y={470} />
      <Pill t={t} at={a(0.75)} x={W / 2} y={720} color={C.gold} dark text="Giỏi 1 việc xã hội cần" size={50} />
    </>);
    case 2: return (<>
      <Pill t={t} at={a(0.05)} x={L(34)} y={L(196)} color="#8a5a32" text="Thợ giỏi" size={32} />
      <Pill t={t} at={a(0.18)} x={L(108)} y={L(232)} color={C.red} text="Bán hàng giỏi" size={32} />
      <Pill t={t} at={a(0.32)} x={L(184)} y={L(196)} color={C.hung} text="Dịch vụ giỏi" size={32} />
      <Pill t={t} at={a(0.48)} x={W / 2} y={420} color="#1f8a55" text="Không bao giờ thiếu việc" size={50} />
      <Txt t={t} at={a(0.72)} y={510} size={44} color="#24366e">Lan chọn bán hàng · luyện mỗi ngày</Txt>
    </>);
    case 3: return (<>
      <Head t={t} n="2" text="CHỊU KHÓ HƠN" color={C.red} />
      <Clock t={t} at={a(0.15)} x={300} y={440} label="Người ta: 8 tiếng" />
      <Clock t={t} at={a(0.3)} x={780} y={440} label="Hùng: +2 tiếng" extra />
      <Pill t={t} at={a(0.55)} x={W / 2} y={880} color="#24366e" text="Cuối tuần: người ta nghỉ · Hùng học thêm" size={36} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} y={330} size={56} color="#3a2a55">XUẤT PHÁT ĐIỂM THẤP</Txt>
      <Txt t={t} at={a(0.45)} y={440} size={96} color="#c22f45">→ CHẠY BỀN HƠN</Txt>
    </>);
    case 5: return (<>
      <Head t={t} n="3" text="GIỮ CHỮ TÍN" color="#c28a00" />
      <Pill t={t} at={a(0.35)} x={300} y={460} color="#24366e" text="Hứa là làm" size={40} />
      <Pill t={t} at={a(0.45)} x={780} y={460} color="#24366e" text="Hẹn là đến" size={40} />
      <Pill t={t} at={a(0.68)} x={W / 2} y={570} color={C.gold} dark text="Uy tín = vốn đầu tiên" size={54} />
    </>);
    case 6: return (<>
      <Pill t={t} at={a(0.12)} x={W / 2} y={340} color="#1f8a55" text="Được giao việc" size={46} />
      <Pill t={t} at={a(0.38)} x={W / 2} y={450} color="#1f8a55" text="Được giới thiệu khách" size={46} />
      <Pill t={t} at={a(0.64)} x={W / 2} y={560} color="#1f8a55" text="Được giúp đỡ" size={46} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={300} size={54} color="#3a2a55">KHÔNG CÓ ĐƯỜNG NÀO NHANH</Txt>
      <Pill t={t} at={a(0.3)} x={L(20)} y={L(232)} color="#1f8a55" text="Nghề giỏi" size={34} />
      <Pill t={t} at={a(0.38)} x={L(108)} y={L(218)} color={C.red} text="Chịu khó" size={34} />
      <Pill t={t} at={a(0.46)} x={L(196)} y={L(232)} color="#c28a00" text="Chữ tín" size={34} />
      <Pill t={t} at={a(0.7)} x={W / 2} y={440} color={C.gold} dark text="→ Trở thành người khá giả" size={50} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={320} size={60} color="#3a2a55">CÒN BẠN</Txt>
      <Txt t={t} at={0.5} y={410} size={78} color="#c22f45">đang đi con đường nào?</Txt>
      <Pill t={t} at={a(0.4)} x={W / 2} y={620} color={C.hung} text="Bình luận cho mình biết nhé!" size={44} />
    </>);
    default: return null;
  }
};

export const ThreePathsExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const wipe = Math.min(interpolate(local, [0, 0.25], [0, 1], clamp), interpolate(t, [next - 0.22, next], [1, 0], clamp));
  return (
    <AbsoluteFill style={{background: '#050a1c'}}>
      <AbsoluteFill style={{clipPath: `circle(${inEnd ? 2000 : wipe * 1300}px at 50% 55%)`}}>
        <World k={k} t={local} d={d} inEnd={inEnd} et={et} />
        {!inEnd && <Overlay k={k} t={local} d={d} />}
      </AbsoluteFill>
      {/* standing title, like the reference */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, lineHeight: 1.1, textShadow: '0 6px 0 #17121f, 0 0 20px rgba(0,0,0,.4)'}}>
        <div style={{fontSize: 64, color: '#ffffff'}}>CON NHÀ NGHÈO MUỐN GIÀU</div>
        <div style={{fontSize: 80, color: C.red}}>CHỈ CÓ 3 CÁCH</div>
      </div>
      {inEnd && (<AbsoluteFill>
        <Txt t={et} at={0.2} y={700} size={84} color={C.gold}>KHÔNG CÓ ĐƯỜNG TẮT</Txt>
        <Txt t={et} at={0.8} y={820} size={64} color={C.ink}>chỉ có đường bền</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: '#c7cbe0'}}>Truyện minh hoạ · Giọng kể AI · ITERA</div>
    </AbsoluteFill>
  );
};
