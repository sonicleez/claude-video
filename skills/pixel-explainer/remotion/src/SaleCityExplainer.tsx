/**
 * SaleCityExplainer — "Mua 3 áo sale" told in the pixel city of XeMayExplainer (same sky, skyline, street,
 * calendar room, billboard, sunrise) with the Lan/Hùng character looks, named Minh (left, buys 3 shirts)
 * and Sơn (right, walks on). 8 scenes.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, INK, billboard, sunrise, night} from './PixelExplainer';
import {cityRide, calendar} from './XeMayExplainer';
import {shirt, hanger, wallet, closet, shareBtn} from './SaleExplainer';

const K = 5, L = (v: number) => v * K;
const CS = 1.0, SIDE = 300;
const MINH = '#3fe08f', SON = '#4aa9ff', RED = '#ff5d6c', GREEN = '#3fe08f';
const SHIRTS: [string, string][] = [['#ff9a3c', '#d9701c'], ['#ffd24a', '#d9a521'], ['#ff7fb0', '#d95488']];

function shop(r: R, t: number) {
  cityRide(r, t, 0, true);
  r.rect(22, 132, 172, 168, INK); r.rect(24, 134, 168, 166, '#fff1e6');
  r.rect(24, 134, 168, 24, '#e2474b'); for (let i = 0; i < 8; i++) r.rect(24 + i * 21, 158, 21, 10, i % 2 ? '#ffffff' : '#e2474b');
  r.rect(36, 178, 144, 82, '#bfe3ff'); r.rect(36, 178, 144, 2, INK); r.rect(36, 258, 144, 2, INK); r.rect(107, 178, 2, 82, INK);
  r.rect(36, 178, 144, 30, '#ffffff', 0.25);
  for (let i = 0; i < 3; i++) {const x = 54 + i * 18; hanger(r, x, 198); shirt(r, x, 198, ...SHIRTS[i], 0.7);}
  hanger(r, 144, 196); shirt(r, 144, 196, '#ff9fb0', '#e07088', 1.1);
  r.rect(80, 262, 56, 38, INK); r.rect(82, 264, 52, 36, '#8a5a32'); r.rect(107, 264, 2, 36, INK);
}

function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung', x: number, o: any = {}) => drawChar(r, {who, x, y: SIDE, t, st: 'idle', face: 'smile', sc: CS, flip: x > LW / 2, ...o});
  switch (k) {
    case 0: cityRide(r, t, 0, true); P('lan', 70, {st: t > 1.6 ? 'think' : 'idle'}); P('hung', 146, {st: t > 1.6 ? 'think' : 'idle'}); break;
    case 1: {shop(r, t); const w = t < 2;
      P('lan', interpolate(t, [0, 2], [-16, 40], clamp), {st: w ? 'walk' : 'point', flip: false}); P('hung', interpolate(t, [0, 2], [232, 176], clamp), {st: w ? 'walk' : 'idle'}); break;}
    case 2: {shop(r, t); P('lan', 52, {st: t > 3.6 ? 'cheer' : 'idle', face: t > 3.6 ? 'smile' : 'o', flip: false, hold: t > 1.6 && t < 3.6 ? 'bags' : null});
      const n = Math.min(3, Math.floor(prog(t, 1.4, 2) * 3.99)); for (let i = 0; i < n; i++) shirt(r, 22 + i * 14, 236, ...SHIRTS[i], 0.55);
      P('hung', 176, {st: 'think', face: 'flat'}); break;}
    case 3: {cityRide(r, t, 26, true); P('hung', 120, {st: 'walk', flip: false}); P('lan', interpolate(t, [0, 3.5], [40, -30], clamp), {st: 'idle', hold: 'bags', flip: false}); break;}
    case 4: {calendar(r, t); if (t > 4.4) closet(r, 6, 254);
      wallet(r, 58, 318, false); wallet(r, 176, 318, true);
      P('lan', 36, {y: 340, st: t > 2.4 ? 'sad' : 'idle', face: t > 2.4 ? 'sad' : 'flat', flip: false}); P('hung', 156, {y: 340, st: t > 6.4 ? 'cheer' : 'idle'}); break;}
    case 5: billboard(r, t); P('lan', 64, {y: 352, st: t > 4.6 ? 'shrug' : 'think', face: 'flat'}); P('hung', 152, {y: 352, st: t > 1.4 ? 'point' : 'idle'}); break;
    case 6: sunrise(r, t); P('lan', 64, {y: 330, st: 'think', face: 'flat'}); P('hung', 152, {y: 330, st: 'idle'}); break;
    case 7: {sunrise(r, t); shareBtn(r, 34, 280); const p = prog(t, 1, 0.8); r.rect(78, 287, 40 * p, 2, RED);
      P('lan', 140, {y: 330, st: t > 2 ? 'wave' : 'idle', hold: 'bags'}); P('hung', 186, {y: 330, st: 'wave'}); break;}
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

const Row: React.FC<{t: number; at: number; y: number; label: string; val: string; valColor?: string}> = ({t, at, y, label, val, valColor = C.gold}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 34px',
    background: 'rgba(10,14,40,.85)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: 42, color: '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span><span style={{color: valColor}}>{val}</span></div>);
};
const Name: React.FC<{t: number; x: number; y: number; name: string; color: string}> = ({t, x, y, name, color}) => <Pill t={t} at={0.6} x={x} y={y} color={color} text={name} size={34} dark />;

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={190} size={78} color="#24366e">MUA 3 ÁO SALE</Txt>
      <Pill t={t} at={0.9} x={W / 2} y={340} color={C.red} text="Tiết kiệm 600K hay tiêu 600K?" size={48} />
      <Name t={t} x={L(70)} y={L(205)} name="Minh" color={MINH} /><Name t={t} x={L(146)} y={L(205)} name="Sơn" color={SON} />
    </>);
    case 1: return (<>
      <Txt t={t} at={0.1} x={L(108)} y={L(136)} size={58} color="#ffffff">SALE 50%</Txt>
      <Pill t={t} at={2.4} x={790} y={300} color="#24366e" text="Áo 400K" size={44} />
      <Pill t={t} at={3.6} x={790} y={400} color={C.red} text="Giảm còn 200K" size={44} />
      <Pill t={t} at={5.4} x={W / 2} y={520} color={C.gold} dark text="Cả hai đều CHƯA CẦN áo mới" size={44} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.3} x={W / 2} y={260} color={C.red} text="Minh: Tiếc quá, mua luôn 3 chiếc!" size={42} />
      <Row t={t} at={1.6} y={350} label="3 áo × 200K" val="600K" />
      <Pill t={t} at={3.6} x={W / 2} y={540} color="#1f8a55" text={'“Tiết kiệm” được 600K!'} size={50} />
    </>);
    case 3: return (<>
      <Pill t={t} at={0.4} x={W / 2} y={300} color={SON} text="Sơn: Mình chưa cần" size={50} dark />
      <Txt t={t} at={1.4} y={420} size={56} color="#24366e">… rồi đi tiếp</Txt>
    </>);
    case 4: return (<>
      <Txt t={t} at={0.4} x={L(108)} y={L(80)} size={54} color="#ffffff">CUỐI THÁNG</Txt>
      <Row t={t} at={1.2} y={L(108)} label="Ví Minh" val="−600K" valColor={RED} />
      <Row t={t} at={3.4} y={L(108) + 120} label="Tủ Minh" val="+3 áo chưa cần" valColor={RED} />
      <Row t={t} at={6.0} y={L(108) + 240} label="Ví Sơn" val="còn 600K ✓" valColor={GREEN} />
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={190} size={56}>GIẢM GIÁ CHỈ LÀ TIẾT KIỆM</Txt>
      <Txt t={t} at={0.7} y={270} size={56} color={C.gold}>khi bạn vốn đã cần</Txt>
      <Pill t={t} at={1.6} x={W / 2} y={760} color="#1f8a55" text="Đang cần + giảm giá = TIẾT KIỆM" size={44} />
      <Pill t={t} at={3.4} x={W / 2} y={900} color={C.red} text="Không cần + giảm giá = TIÊU THÊM" size={44} />
      <Txt t={t} at={5.0} y={1010} size={44} color="#c7cbe0">chỉ vì tiếc món hời</Txt>
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={260} size={52} color="#3a2a55">TRƯỚC KHI MUA, HÃY HỎI:</Txt>
      <div style={{position: 'absolute', left: 110, right: 110, top: 380, padding: '30px 20px', background: '#ffffff', border: '8px solid #17121f', borderRadius: 24, textAlign: 'center',
        fontFamily: T.sans, fontWeight: 800, fontSize: 60, color: '#c22f45', lineHeight: 1.2, opacity: prog(t, 1.4, 0.4), transform: `scale(${0.9 + 0.1 * prog(t, 1.4, 0.4)})`}}>
        Nếu không giảm giá,<br />mình có mua không?</div>
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={240} size={66} color="#3a2a55">GỬI CHO NGƯỜI BẠN</Txt>
      <Txt t={t} at={0.6} y={340} size={92} color="#c22f45">HAY SĂN SALE</Txt>
      <Txt t={t} at={1.0} x={L(61)} y={L(283)} size={26} color="#ffffff">CHIA SẺ</Txt>
    </>);
    default: return null;
  }
};

export const SaleCityExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={92} color={C.gold}>TRƯỚC KHI MUA</Txt>
        <Txt t={et} at={0.8} y={810} size={78} color={C.ink}>mình có cần không?</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 27, color: '#c7cbe0'}}>
        Ví dụ minh hoạ · Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
