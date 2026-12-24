/**
 * TwoTeachersExplainer — Lan (left) and Hùng (right), classmates taught money two ways: his dad ("study, get a stable job") vs her mom
 * (left, "make money work for you"). Asset vs liability, saving vs investing, selling, spending, school, a book tip.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, FLOOR, room, bank, cafe} from './PixelExplainer';
import {classroom} from './SchoolExplainer';
import {duskRoad, showroom, hills} from './OldCarExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

function sign(r: R, x: number, y: number, txtCol: string, left: boolean) {
  r.rect(x - 1, y - 60, 3, 60, '#6a4426'); const w = 44, bx = left ? x - w : x;
  r.rect(bx - 1, y - 62, w + 2, 18, INK); r.rect(bx, y - 61, w, 16, txtCol);
  for (let i = 0; i < 8; i++) r.rect(left ? bx - 1 - i * 0.6 : bx + w + i * 0.6, y - 61 + i, 1, 16 - i * 2, txtCol);
}
function book(r: R, x: number, y: number, t: number) {
  const bob = Math.sin(t * 2) * 2; y += bob;
  r.rect(x - 32, y - 82, 64, 84, INK); r.rect(x - 30, y - 80, 60, 80, '#7a3aa8'); r.rect(x - 30, y - 80, 8, 80, '#5a2a80');
  r.rect(x - 18, y - 70, 42, 10, '#ffd34d'); r.rect(x - 18, y - 54, 42, 4, '#ffffff', 0.8); r.rect(x - 18, y - 46, 30, 4, '#ffffff', 0.8);
  r.disc(x + 4, y - 22, 9, '#ffd34d'); r.rect(x + 1, y - 26, 6, 8, '#7a3aa8');
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {duskRoad(r, et, 0.3); return;}
  const p = t / d; const P: [string, number, string, string, boolean, number][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false, 1]);
  const H_ = (st = 'idle', face = 'smile', x = 182) => P.push(['hung', x, st, face, true, 1]);
  const B_ = (st = 'idle', face = 'smile', x = 110, flip = false) => P.push(['boy', x, st, face, flip, 0.72]);
  let y = FLOOR;
  const G_ = (st = 'idle', face = 'smile', x = 70) => P.push(['girl', x, st, face, false, 0.72]);
  const D_ = (st = 'idle', face = 'smile', x = 170) => P.push(['dad', x, st, face, true, 1]);
  switch (k) {
    case 0: hills(r, t); y = 300; L_(); H_(); break;
    case 1: classroom(r, t, 0); D_('point'); B_('think', 'flat', 120, true); break;
    case 2: bank(r, t); G_('cheer', 'smile', 70); break;
    case 3: duskRoad(r, t, 0.4); y = 312; sign(r, 70, 300, '#3fe08f', true); sign(r, 150, 300, '#7fd4ff', false); G_('think', 'smile', 84); B_('think', 'flat', 136, true); break;
    case 4: room(r, t); L_('point'); break;
    case 5: bank(r, t); L_('coin'); H_('shrug', 'flat'); break;
    case 6: cafe(r, t); L_('cheer'); H_('shrug', 'o'); break;
    case 7: showroom(r, t); y = 300; L_('point'); H_('cheer'); break;
    case 8: classroom(r, t, 10); L_('think'); H_('think', 'flat'); break;
    case 9: room(r, t); book(r, 140, FLOOR - 30, t); L_('point'); break;
    case 10: hills(r, t); y = 300; L_('wave'); H_('wave'); break;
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
      <Txt t={t} at={0.2} y={160} size={58} color="#24366e">CÙNG MỘT ĐỨA TRẺ</Txt>
      <Txt t={t} at={a(0.2)} y={240} size={58} color="#c22f45">HAI CON ĐƯỜNG</Txt>
      <Pill t={t} at={a(0.4)} x={290} y={350} color={LAN} dark text="Lan" size={46} />
      <Pill t={t} at={a(0.45)} x={790} y={350} color={HUNG} dark text="Hùng" size={46} />
      <Txt t={t} at={a(0.6)} y={430} size={40} color="#24366e">cùng lớp · hai cách dạy về tiền</Txt>
    </>);
    case 1: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={160} color={HUNG} dark text="BỐ CỦA HÙNG DẠY" size={46} />
      <Card t={t} at={a(0.3)} x={W / 2} y={850} top="Học thật giỏi" lines={['→ công việc ổn định', '→ thế là đủ']} color={HUNG} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={LAN} dark text="MẸ CỦA LAN DẠY" size={46} />
      <Card t={t} at={a(0.3)} x={W / 2} y={300} top="Học giỏi là tốt" lines={['+ học cách để tiền', 'làm việc cho mình']} color={LAN} />
    </>);
    case 3: return (<>
      <Pill t={t} at={0.2} x={290} y={250} color={LAN} dark text="TỰ DO · Lan" size={44} />
      <Pill t={t} at={a(0.25)} x={790} y={250} color={HUNG} dark text="AN TOÀN · Hùng" size={44} />
      <Txt t={t} at={a(0.5)} y={360} size={40} color="#ffffff">hai đứa trẻ, hai cách nghĩ</Txt>
    </>);
    case 4: return (<>
      <Card t={t} at={0.2} x={300} y={200} top="TÀI SẢN" lines={['bỏ tiền', 'vào túi', '↓']} color={GREEN} />
      <Card t={t} at={a(0.4)} x={780} y={200} top="TIÊU SẢN" lines={['lấy tiền', 'ra khỏi túi', '↑']} color={RED} />
      <Txt t={t} at={a(0.65)} y={520} size={34} color="#ffffff">căn hộ cho thuê, cổ phần · xe trả góp, đồ hiệu</Txt>
    </>);
    case 5: return (<>
      <Row t={t} at={0.2} y={200} label="Hùng: chỉ gửi tiết kiệm" vc={HUNG} size={36} />
      <Row t={t} at={a(0.3)} y={310} label="Lan: để dành trước" vc={GREEN} size={36} />
      <Row t={t} at={a(0.5)} y={420} label="+ đầu tư dần từ vốn nhỏ" val="rủi ro có tính toán" vc={GREEN} size={32} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={200} size={44} color="#ffffff">Hùng: ngại bán hàng</Txt>
      <Pill t={t} at={a(0.45)} x={W / 2} y={320} color={LAN} dark text="Bán đúng thứ có giá trị" size={46} />
      <Txt t={t} at={a(0.6)} y={420} size={44} color={C.gold}>= giúp người khác</Txt>
    </>);
    case 7: return (<>
      <Card t={t} at={0.2} x={300} y={200} top="HÙNG" lines={['tiêu cho', 'niềm vui trước mắt']} color={HUNG} />
      <Card t={t} at={a(0.4)} x={780} y={200} top="LAN" lines={['mua tài sản', 'xây hệ thống']} color={LAN} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={190} size={46} color="#3a2a55">Cả hai đều học giỏi · trường dạy</Txt>
      <Pill t={t} at={a(0.15)} x={W / 2} y={290} color={HUNG} dark text="Làm nhân viên giỏi ✓" size={46} />
      <Txt t={t} at={a(0.45)} y={840} size={46} color="#3a2a55">nhưng hiếm khi dạy</Txt>
      <Pill t={t} at={a(0.55)} x={W / 2} y={940} color={C.red} text="Quản lý dòng tiền" size={46} />
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={170} size={50} color="#ffffff">GỢI Ý SÁCH</Txt>
      <Pill t={t} at={a(0.1)} x={W / 2} y={260} color={C.gold} dark text="Cha giàu cha nghèo" size={52} />
      <Txt t={t} at={a(0.15)} y={350} size={36} color="#c7cbe0">Robert Kiyosaki</Txt>
      <Row t={t} at={a(0.35)} y={430} label="Tài sản & tiêu sản" size={34} />
      <Row t={t} at={a(0.5)} y={530} label="Dòng tiền cá nhân" size={34} />
    </>);
    case 10: return (<>
      <Txt t={t} at={0.2} y={170} size={44} color="#24366e">Đừng để 10 năm nữa phải tiếc</Txt>
      <Txt t={t} at={a(0.15)} y={240} size={50} color="#c22f45">“Giá mà biết sớm hơn”</Txt>
      <Pill t={t} at={a(0.45)} x={290} y={360} color={LAN} dark text="Giống Lan" size={42} />
      <Pill t={t} at={a(0.5)} x={790} y={360} color={HUNG} dark text="Giống Hùng" size={42} />
    </>);
    default: return null;
  }
};

export const TwoTeachersExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>HIỂU TIỀN SỚM</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>để tiền làm việc cho mình</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Câu chuyện minh hoạ · không phải lời khuyên đầu tư<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
