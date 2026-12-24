/**
 * ThreeLessonsExplainer — Lan and Hùng both grew up poor. Hùng (right) gives his son everything; Lan (left) teaches her
 * daughter three things: money is earned, learn to wait, failure is not scary. Mixed backdrops.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, FLOOR, room, night, sunrise, street, cafe, bank, vault, billboard, coinStack, piggy} from './PixelExplainer';
import {cityRide, calendar} from './XeMayExplainer';
import {car} from './OtoTaxiExplainer';
import {duskRoad, hills} from './OldCarExplainer';
import {jar, toyShop, kidRoom} from './KidsMoneyExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

function pond(r: R, t: number) {
  r.rect(120, 336, 90, 22, INK); r.rect(122, 338, 86, 18, '#3a9ad9'); for (let i = 0; i < 4; i++) r.rect(128 + i * 20, 342 + (i % 2) * 6, 10, 1, '#9fdcff', 0.6 + 0.4 * Math.sin(t * 3 + i));
  r.line(84, 300, 130, 262, '#6a4426'); const by = 342 + Math.sin(t * 4) * 1.5; r.line(130, 262, 140, by, '#ffffff'); r.disc(140, by, 2, RED);
  const fx = 160 + Math.sin(t * 1.5) * 20; r.rect(fx, 348, 8, 4, '#ffb03a'); r.rect(fx + 8, 347, 3, 6, '#ffb03a');
}
function vase(r: R, x: number, y: number, broken: boolean) {
  if (!broken) {r.rect(x - 6, y - 20, 12, 20, INK); r.rect(x - 5, y - 19, 10, 18, '#7fd4ff'); return;}
  r.rect(x - 12, y - 4, 8, 4, '#7fd4ff'); r.rect(x + 2, y - 3, 6, 3, '#7fd4ff'); r.rect(x - 2, y - 6, 5, 6, '#7fd4ff');
}
function house(r: R, x: number, y: number, a: number) {
  r.rect(x - 24, y - 30, 48, 30, '#e9d6b0', a); r.rect(x - 28, y - 32, 56, 4, '#a0412d', a);
  for (let i = 0; i < 14; i++) r.rect(x - 26 + i * 2, y - 46 + Math.abs(i - 7) * 2, 52 - i * 4 > 0 ? 4 : 0, 2, '#a0412d', a);
  r.rect(x - 6, y - 16, 12, 16, '#6a4426', a);
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const p = t / d; const P: [string, number, string, string, boolean, number][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false, 1]);
  const H_ = (st = 'idle', face = 'smile', x = 182) => P.push(['hung', x, st, face, true, 1]);
  const G_ = (st = 'idle', face = 'smile', x = 70) => P.push(['girl', x, st, face, false, 0.72]);
  const B_ = (st = 'idle', face = 'smile', x = 150) => P.push(['boy', x, st, face, true, 0.72]);
  let y = FLOOR;
  switch (k) {
    case 0: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2350'); L_('sad', 'sad', 60); H_('sad', 'sad', 160); break;
    case 1: street(r, t); L_('think', 'smile', 30); G_('idle', 'smile', 56); B_('cheer', 'smile', 150); H_('coin', 'smile', 184); break;
    case 2: street(r, t); car(r, 150, FLOOR, {body: '#e2474b', shade: '#b23338'}, {t, sc: 1.1});
      for (let i = 0; i < 6; i++) {const bx = 120 + ((i * 23 + t * 30) % 70), by = FLOOR - 50 - ((t * 40 + i * 13) % 30); r.disc(bx, by, 2, '#ffffff', 0.85);}
      L_('point'); G_('coin', 'smile', 96); break;
    case 3: room(r, t); jar(r, 90, FLOOR - 6, 0.2 + 0.7 * prog(t, d * 0.2, d * 0.6), '#3fe08f'); G_('cheer', 'smile', 50); break;
    case 4: billboard(r, t); G_(p < 0.5 ? 'think' : 'idle', p < 0.5 ? 'flat' : 'smile', 70); L_('idle', 'smile', 40); break;
    case 5: bank(r, t); jar(r, 130, FLOOR - 4, 0.3 + 0.65 * prog(t, d * 0.2, d * 0.7), '#3fe08f'); piggy(r, 170, FLOOR - 4); G_('cheer', 'smile', 96); L_('wave', 'smile', 40); break;
    case 6: room(r, t); vase(r, 110, FLOOR, true); G_('sad', 'sad', 90); L_('think', 'smile', 40); break;
    case 7: sunrise(r, t); y = 330; G_('cheer', 'smile', 100); L_('cheer', 'smile', 60); break;
    case 8: vault(r, t); coinStack(r, 120, FLOOR - 4, Math.round(130 * (p < 0.4 ? 1 : Math.max(0.05, 1 - (p - 0.4) * 2.2)))); H_('sad', 'sad', 182); L_('point', 'smile', 40); break;
    case 9: sunrise(r, t); y = 330; pond(r, t); G_('cheer', 'smile', 70); L_('wave', 'smile', 36); break;
  }
  for (const [who, x, st, face, flip, sc] of P) drawChar(r, {who: who as any, x, y, t, st: st as any, face: face as any, sc, flip});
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
const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#ffffff">Từng nghèo · từng thiếu thốn</Txt>
      <Txt t={t} at={a(0.3)} y={270} size={50} color="#ffffff">từng bị coi thường</Txt>
      <Pill t={t} at={a(0.6)} x={W / 2} y={390} color={C.gold} dark text="Thề con không phải khổ" size={48} />
    </>);
    case 1: return (<>
      <Card t={t} at={0.2} x={300} y={200} top="LAN" lines={['Cho tiền thôi', 'chưa đủ']} color={LAN} />
      <Card t={t} at={a(0.15)} x={780} y={200} top="HÙNG" lines={['Con xin gì', 'cho nấy']} color={HUNG} />
      <Pill t={t} at={a(0.6)} x={W / 2} y={530} color={LAN} dark text="3 điều Lan dạy con" size={48} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={C.gold} dark text="1. TIỀN = CÔNG SỨC" size={52} />
      <Row t={t} at={a(0.25)} y={300} label="Làm việc nhà" val="được thưởng" vc={GREEN} />
      <Row t={t} at={a(0.55)} y={410} label="Tự để dành" val="mua đồ mình thích" vc={GREEN} size={34} />
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={200} size={46} color="#ffffff">Hiểu giá trị đồng tiền</Txt>
      <Txt t={t} at={a(0.3)} y={280} size={46} color={C.gold}>→ không phung phí khi lớn</Txt>
    </>);
    case 4: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={C.gold} dark text="2. BIẾT CHỜ ĐỢI" size={52} />
      <Txt t={t} at={a(0.3)} x={540} y={760} size={80} color={C.gold}>1 tuần</Txt>
      <Txt t={t} at={a(0.6)} x={540} y={900} size={80} color="#ffffff">→ 1 tháng</Txt>
    </>);
    case 5: return (<>
      <Row t={t} at={0.2} y={190} label="Kiên nhẫn" val="✓" vc={GREEN} />
      <Row t={t} at={a(0.15)} y={300} label="Biết tiết kiệm" val="✓" vc={GREEN} />
      <Row t={t} at={a(0.3)} y={410} label="Không chạy theo hào nhoáng" val="✓" vc={GREEN} size={34} />
    </>);
    case 6: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={C.gold} dark text="3. THẤT BẠI KHÔNG ĐÁNG SỢ" size={46} />
      <Txt t={t} at={a(0.3)} y={300} size={42} color="#ff9aa8">Không mắng</Txt>
      <Card t={t} at={a(0.5)} x={W / 2} y={380} top="Lan hỏi" lines={['“Lần sau con sẽ', 'làm khác thế nào?”']} color={LAN} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={200} size={48} color="#3a2a55">Dám thử · không sợ sai</Txt>
      <Pill t={t} at={a(0.4)} x={W / 2} y={320} color={C.hung} text="làm nên chuyện lớn" size={48} />
    </>);
    case 8: return (<>
      <Card t={t} at={0.2} x={300} y={200} top="ĐỂ LẠI NHÀ, ĐẤT" lines={['tiêu hết', 'trong vài năm']} color={RED} />
      <Card t={t} at={a(0.35)} x={780} y={200} top="KHÔNG ĐỂ LẠI GÌ" lines={['con tự xây', 'cơ nghiệp']} color={GREEN} />
      <Txt t={t} at={a(0.7)} y={500} size={42} color={C.gold}>Khác biệt: bài học từ nhỏ</Txt>
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={170} size={46} color="#24366e">Đừng chỉ cho con cá</Txt>
      <Pill t={t} at={a(0.2)} x={W / 2} y={270} color={LAN} dark text="Dạy cách câu cá · và giữ cá" size={44} />
      <Pill t={t} at={a(0.6)} x={290} y={380} color={LAN} dark text="Giống Lan" size={40} />
      <Pill t={t} at={a(0.65)} x={790} y={380} color={HUNG} dark text="Giống Hùng" size={40} />
    </>);
    default: return null;
  }
};

export const ThreeLessonsExplainer: React.FC<ExProps> = (p) => {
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
      {inEnd && (<AbsoluteFill>
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>DẠY CON CÂU CÁ</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>và cả cách giữ cá</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Câu chuyện minh hoạ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
