/**
 * HuiExplainer — "chơi hụi hay gửi tiết kiệm" in the pixel world of PixelExplainer (same rig, settings and props).
 * Illustrative numbers (computed in examples/choi-hui-hay-gui-tiet-kiem.json notes): a 10-person hụi line,
 * 3 triệu per share, Hùng waits to take the last turn; Lan saves the same 2,7 triệu a month at 6%/year.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Sprite} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, FLOOR, INK, rnd, street, room, cafe, bank, vault, billboard, sunrise, night, piggy, coinStack} from './PixelExplainer';

const K = 5, L = (v: number) => v * K;
const fmt = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} triệu` : `${Math.round(v / 1e3)} nghìn`);
const Num: React.FC<{t: number; at: number; to: number; x?: number; y: number; size: number; color: string; sign?: string; dur?: number}> = ({t, at, to, x, y, size, color, sign = '', dur = 1.2}) =>
  t < at ? null : <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{sign + fmt(to * prog(t, at, dur))}</Txt>;

// a ring of ten small people round a pot of coins: the hụi line
function huiRing(r: R, t: number, cx: number, cy: number, hot = -1) {
  r.disc(cx, cy, 13, INK); r.disc(cx, cy, 11, '#5a3a22'); r.rect(cx - 13, cy - 4, 27, 4, '#3a2416');
  for (let i = 0; i < 9; i++) r.disc(cx - 7 + (i % 5) * 3.5, cy - 5 - Math.floor(i / 5) * 3, 2, i % 2 ? '#ffd34d' : '#e8b93a');
  const cols = ['#4aa9ff', '#ff8fb1', '#3fe08f', '#ffd34d', '#9b6bff', '#ff6b6b', '#7fd3ff', '#e8b93a', '#c7cbe0', '#ff9a6b'];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + t * 0.15, x = cx + Math.cos(a) * 46, y = cy + Math.sin(a) * 16, up = i === hot ? Math.abs(Math.sin(t * 6)) * 4 : 0;
    r.rect(x - 3, y - 9 - up, 7, 9, INK); r.rect(x - 2, y - 8 - up, 5, 7, cols[i]); r.disc(x, y - 13 - up, 3, INK); r.disc(x, y - 13 - up, 2, '#f3c49d');
  }
}
function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const walkTo = (a: number, b: number, d = 1.4) => interpolate(t, [0, d], [a, b], clamp);
  switch (k) {
    case 0: {street(r, t); const w = t < 1.5;
      drawChar(r, {who: 'lan', x: walkTo(-20, 64), t, st: w ? 'walk' : t > 4 ? 'point' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: walkTo(240, 152), t, st: w ? 'walk' : t > 4.5 ? 'cheer' : 'idle', face: 'smile', flip: true}); break;}
    case 1: {night(r, t); r.rect(0, FLOOR - 2, LW, LH - FLOOR + 2, '#1a2350'); huiRing(r, t, 128, 286);
      piggy(r, 40, FLOOR - 4);
      drawChar(r, {who: 'lan', x: 26, t, st: t > 1 ? 'coin' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 128, y: 262, t, st: t > 3 ? 'wave' : 'idle', face: 'smile'}); break;}
    case 2: {cafe(r, t);
      drawChar(r, {who: 'hung', x: interpolate(t, [0, 1.4], [240, 120], clamp), t, st: t < 1.4 ? 'walk' : t < 4.5 ? 'relax' : 'coin', face: 'smile', flip: true, hold: t < 4.5 ? 'tea' : null}); break;}
    case 3: {vault(r, t);
      coinStack(r, 66, 300, Math.round(122 * prog(t, 0.6, 1.4))); coinStack(r, 150, 300, Math.round(136 * prog(t, 3.0, 1.2)));
      drawChar(r, {who: 'hung', x: 108, t, st: t > 4.2 ? 'cheer' : 'idle', face: 'smile'}); break;}
    case 4: {bank(r, t);
      drawChar(r, {who: 'dad', x: 156, t, st: t > 1.4 ? 'coin' : 'idle', face: 'smile', flip: true});
      drawChar(r, {who: 'hung', x: 60, t, st: t > 3.2 ? 'shrug' : 'idle', face: t > 3.2 ? 'o' : 'smile'}); break;}
    case 5: {billboard(r, t);
      drawChar(r, {who: 'lan', x: 52, t, st: t > 2 ? 'wave' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 164, t, st: t > 5 ? 'think' : 'idle', face: t > 5 ? 'flat' : 'smile', flip: true}); break;}
    case 6: {street(r, t);
      drawChar(r, {who: 'dad', x: 60, t, st: t < 3.5 ? 'coin' : 'sad', face: t < 3.5 ? 'o' : 'sad'});
      drawChar(r, {who: 'hung', x: 160, t, st: t > 4.5 ? 'think' : 'point', face: 'flat', flip: true}); break;}
    case 7: {night(r, t); r.rect(0, FLOOR - 2, LW, LH - FLOOR + 2, '#1a2350');
      if (t < 1.1) huiRing(r, t, 128, 286);
      for (let i = 0; i < 12; i++) if (t > 1.1) {const a = rnd(i) * 6.28, d = (t - 1.1) * 40; r.disc(128 + Math.cos(a) * d, 280 + Math.sin(a) * d * 0.5 + (t - 1.1) * (t - 1.1) * 30, 2, '#ffd34d');}
      drawChar(r, {who: 'hung', x: 44, t, st: t > 1.3 ? 'sad' : 'idle', face: t > 1.3 ? 'sad' : 'o'}); break;}
    case 8: {sunrise(r, t);
      drawChar(r, {who: 'lan', x: 56, t, st: t > 4 ? 'wave' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 150, t, st: t < 3 ? 'think' : 'idle', face: t < 3 ? 'flat' : 'smile', flip: true}); break;}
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

const Bars: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = prog(t, at, 1.4), base = 1180, maxH = 440;
  const bar = (x: number, v: number, col: string, name: string, d: number) => {const q = prog(t, at + d, 1.2), h = (v / 1.2e6) * maxH * q;
    return (<>
      <div style={{position: 'absolute', left: x - 110, top: base - h, width: 220, height: h, background: col, border: '6px solid #17121f', borderBottom: 'none', boxShadow: `0 0 40px ${col}55`}} />
      <Txt t={t} at={at + d} x={x} y={base + 50} size={44} color={col}>{name}</Txt>
      <Num t={t} at={at + d} to={v} x={x} y={base - h - 50} size={56} color="#ffffff" sign="+" />
    </>);};
  return p <= 0 ? null : (<>{bar(330, 607500, C.lan, 'Lan · tiết kiệm', 0)}{bar(750, 1.2e6, C.hung, 'Hùng · chơi hụi', 0.8)}</>);
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={300} size={110} color={C.gold}>CHƠI HỤI</Txt>
      <Txt t={t} at={0.9} y={410} size={60} color={C.ink}>hay</Txt>
      <Txt t={t} at={1.4} y={520} size={96} color={C.lan}>GỬI TIẾT KIỆM?</Txt>
      <Pill t={t} at={3.2} x={L(64)} y={L(220)} color={C.lan} dark text="6% / năm" size={48} />
      <Pill t={t} at={4.4} x={L(152)} y={L(220)} color={C.gold} dark text="20% / năm ?!" size={48} />
    </>);
    case 1: return (<>
      <Pill t={t} at={0.4} x={W / 2} y={260} color={C.hung} text="DÂY HỤI 10 NGƯỜI" size={60} />
      <Txt t={t} at={1.0} x={430} y={370} size={50} color="#ffffff">3 triệu / phần · 10 kỳ</Txt>
      <Txt t={t} at={1.6} x={430} y={440} size={44} color="#c7cbe0">mỗi tháng 1 người hốt</Txt>
      <Pill t={t} at={0.8} x={230} y={L(228)} color={C.lan} dark text="Lan: gửi tiết kiệm" size={36} />
    </>);
    case 2: return (<>
      <Txt t={t} at={0.4} y={L(70)} size={110} color={C.gold}>HỤI SỐNG</Txt>
      <Txt t={t} at={1.2} y={L(96)} size={46} color="#ffffff">chưa hốt · chờ hốt chót</Txt>
      <Pill t={t} at={3.0} x={W / 2} y={L(200)} color={C.red} text="trừ tiền thăm −300 nghìn" size={44} />
      <Pill t={t} at={4.6} x={W / 2} y={L(232)} color={C.gold} dark text="Đóng 2,7 triệu / kỳ" size={52} />
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={300} size={68}>KỲ CUỐI · HÙNG HỐT</Txt>
      <Txt t={t} at={0.6} x={L(66)} y={L(300 - 122 - 30)} size={36} color={C.hung}>đã đóng</Txt>
      <Num t={t} at={0.6} to={24.3e6} x={L(66)} y={L(300 - 122 - 16)} size={50} color={C.hung} />
      <Txt t={t} at={3.0} x={L(150)} y={L(300 - 136 - 30)} size={36} color={C.gold}>hốt về</Txt>
      <Num t={t} at={3.0} to={27e6} x={L(150)} y={L(300 - 136 - 16)} size={50} color={C.gold} />
      <Pill t={t} at={4.6} x={W / 2} y={470} color={C.lan} dark text="Lời 2,7 triệu!" size={60} />
      <Sprite name="coin-drop" t={t} at={4.4} x={L(108)} y={L(318)} scale={3} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.1} y={L(32)} size={62} color="#5b3b22">KHOAN ĐÃ…</Txt>
      <Pill t={t} at={0.9} x={L(156)} y={L(200)} color="#7a3b10" text="Phí chủ hụi" size={44} />
      <Txt t={t} at={1.6} y={L(80)} size={80} color={C.red}>−1,5 triệu</Txt>
      <Txt t={t} at={1.8} y={L(100)} size={34} color="#3a2a55">(giả định)</Txt>
      <Txt t={t} at={3.4} y={L(128)} size={56} color="#3a2a55">Lời còn</Txt>
      <Txt t={t} at={3.8} y={L(150)} size={110} color="#1f8a55">1,2 triệu</Txt>
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={L(74)} size={58}>TIỀN LỜI SAU 10 THÁNG</Txt>
      <Pill t={t} at={0.4} x={W / 2} y={L(108)} color="#24366e" text="cùng góp 2,7 triệu / tháng" size={38} />
      <Bars t={t} at={0.8} />
      <Pill t={t} at={4.6} x={W / 2} y={240} color={C.gold} dark text="Hơn chừng 600 nghìn 🤏" size={50} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={300} size={62}>LỜI TỪ ĐÂU RA?</Txt>
      <Pill t={t} at={0.8} x={L(60)} y={L(212)} color="#ff9a6b" dark text="cần tiền gấp · hốt kỳ 1" size={34} />
      <Txt t={t} at={1.6} y={460} size={48} color="#ffffff">bỏ thăm 600 nghìn để hốt sớm</Txt>
      <Txt t={t} at={2.6} y={580} size={64} color={C.lan}>nhận 20,1 triệu</Txt>
      <Txt t={t} at={3.4} y={690} size={64} color={C.red}>trả lại 27 triệu</Txt>
      <Pill t={t} at={5.0} x={W / 2} y={820} color={C.gold} dark text="Lời của người này = lỗ của người kia" size={40} />
    </>);
    case 7: return (<>
      <Sprite name="cartoon-pow" t={t} at={0.9} x={L(128)} y={L(300)} scale={3} />
      <Txt t={t} at={1.3} y={300} size={130} color={C.red}>VỠ HỤI!</Txt>
      <Txt t={t} at={2.0} y={430} size={46} color="#ffffff">ở kỳ thứ 7</Txt>
      <Num t={t} at={2.6} to={16.2e6} y={560} size={100} color={C.red} sign="−" />
      <Pill t={t} at={4.6} x={W / 2} y={720} color={C.gold} dark text="Gỡ lại ≈ 27 dây ≈ hơn 20 năm" size={46} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.4} y={330} size={58} color="#3a2a55">Lời thêm vài trăm nghìn…</Txt>
      <Txt t={t} at={2.4} y={470} size={58} color="#3a2a55">đánh cược cả số vốn?</Txt>
      <Txt t={t} at={3.6} y={610} size={120} color={C.red}>CÓ ĐÁNG?</Txt>
    </>);
    default: return null;
  }
};

export const HuiExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={110} color={C.lan}>LỜI ÍT</Txt>
        <Txt t={et} at={0.8} y={820} size={110} color={C.red}>RỦI RO LỚN</Txt>
        <Txt t={et} at={1.6} y={950} size={44} color="#c7cbe0">Hiểu rõ trước khi chơi hụi</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,210,.06) 0%, rgba(0,0,0,0) 45%, rgba(5,8,24,.35) 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Số liệu minh hoạ · lãi tiết kiệm giả định 6%/năm · phí chủ hụi giả định<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
