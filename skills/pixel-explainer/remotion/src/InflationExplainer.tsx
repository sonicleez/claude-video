/**
 * InflationExplainer — why holding cash loses to inflation: Hùng (right) keeps 1 tỷ in cash, Lan (left) borrows 1 tỷ
 * for a rental flat. Adds a risk scene the source omits. Pixel city look.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, FLOOR, INK, room, bank, night, sunrise, billboard, piggy, coinStack} from './PixelExplainer';
import {cityRide} from './XeMayExplainer';

const SIDE = 300, RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

function flat(r: R, x: number, y: number, floors: number, t: number) {
  const w = 56, fh = 18, h = floors * fh + 10;
  r.rect(x - w / 2 - 2, y - h - 2, w + 4, h + 2, INK); r.rect(x - w / 2, y - h, w, h, '#c4553f'); r.rect(x - w / 2, y - h, w, 4, '#e07a5f');
  for (let f = 0; f < floors; f++) for (let c = 0; c < 3; c++) {const wx = x - 20 + c * 16, wy = y - h + 8 + f * fh, lit = ((f * 3 + c) * 7 + Math.floor(t * 1.5)) % 5 !== 0;
    r.rect(wx - 1, wy - 1, 10, 11, INK); r.rect(wx, wy, 8, 9, lit ? '#ffe08a' : '#55607a');}
  r.rect(x - 6, y - 14, 12, 14, INK); r.rect(x - 5, y - 13, 10, 13, '#6a4426');
}
function arrow(r: R, x: number, y: number, up: boolean, c: string) {
  for (let i = 0; i < 8; i++) r.rect(x - i, up ? y + i : y - i, i * 2 + 1, 1, c); r.rect(x - 3, up ? y + 8 : y - 20, 7, 13, c);
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  let y = FLOOR; const p = t / d; const P: [string, number, string, string, boolean][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false]);
  const H_ = (st = 'idle', face = 'smile', x = 176) => P.push(['hung', x, st, face, true]);
  switch (k) {
    case 0: cityRide(r, t, 0, true); y = SIDE; L_(); H_('think', 'flat'); break;
    case 1: room(r, t); piggy(r, 130, FLOOR - 4); coinStack(r, 100, FLOOR - 4, 80 * prog(t, d * 0.3, d * 0.5)); H_('coin'); break;
    case 2: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2040'); for (let i = 0; i < 5; i++) arrow(r, 30 + i * 38, 150 + ((i * 17) % 30), true, '#ff5d6c'); H_('shrug', 'o'); break;
    case 3: billboard(r, t); H_('sad', 'sad'); break;
    case 4: bank(r, t); L_('point'); break;
    case 5: cityRide(r, t, 0, true); y = SIDE; flat(r, 150, SIDE, 5, t); L_('cheer'); break;
    case 6: cityRide(r, t, 0, true); y = SIDE; flat(r, 150, SIDE, 5 + Math.round(2 * prog(t, d * 0.2, d * 0.5)), t); arrow(r, 196, 120, true, GREEN); L_('cheer'); break;
    case 7: bank(r, t); arrow(r, 150, 160, false, GREEN); L_('think'); break;
    case 8: billboard(r, t); L_('cheer'); H_('sad', 'sad'); break;
    case 9: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2040'); flat(r, 140, FLOOR, 5, 0); arrow(r, 190, 200, false, RED); L_('think', 'o'); break;
    case 10: sunrise(r, t); y = 330; L_('point', 'smile', 64); break;
    case 11: sunrise(r, t); y = 330; L_('wave', 'smile', 64); H_('wave', 'smile', 152); break;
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
const Bar2: React.FC<{t: number; at: number; items: [string, string, number, string][]; max: number}> = ({t, at, items, max}) => {
  if (t < at) return null; const base = 1240, h = 600;
  return (<>{items.map(([name, col, v, cap], i) => {const q = prog(t, at + i * 0.5, 1.1), x = [320, 760][i], hh = (v / max) * h * q;
    return (<React.Fragment key={i}>
      <div style={{position: 'absolute', left: x - 110, top: base - hh, width: 220, height: hh, background: col, border: '6px solid #17121f', boxSizing: 'border-box'}} />
      <Txt t={t} at={at + i * 0.5} x={x} y={base + 20} size={40} color={col}>{name}</Txt>
      <Txt t={t} at={at + i * 0.5 + 0.8} x={x} y={base - hh - 80} size={48} color="#ffffff">{cap}</Txt>
    </React.Fragment>);})}</>);
};
const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={150} size={56} color="#24366e">VÌ SAO CHĂM TIẾT KIỆM</Txt>
      <Txt t={t} at={a(0.15)} y={225} size={56} color="#c22f45">VẪN NGHÈO ĐI?</Txt>
      <Pill t={t} at={a(0.45)} x={290} y={350} color={LAN} dark text="Lan: mua tài sản" size={42} />
      <Pill t={t} at={a(0.55)} x={790} y={350} color={HUNG} dark text="Hùng: giữ tiền mặt" size={42} />
    </>);
    case 1: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={200} color={HUNG} dark text="HÙNG · CHĂM CHỈ TIẾT KIỆM" size={46} />
      <Txt t={t} at={a(0.35)} y={310} size={110} color={C.gold}>1 tỷ</Txt>
      <Txt t={t} at={a(0.5)} y={450} size={40} color="#ffffff">để nguyên tiền mặt, không kỳ hạn</Txt>
    </>);
    case 2: return (<>
      <Txt t={t} at={0.2} y={200} size={50}>TIỀN NHIỀU THÊM MỖI NĂM</Txt>
      <Row t={t} at={a(0.3)} y={300} label="Giá đồ ăn" val="↑" vc={RED} />
      <Row t={t} at={a(0.45)} y={410} label="Tiền thuê nhà" val="↑" vc={RED} />
      <Pill t={t} at={a(0.7)} x={W / 2} y={580} color={C.red} text="LẠM PHÁT" size={58} />
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={190} size={46}>LẠM PHÁT 4%/NĂM · 10 NĂM</Txt>
      <Bar2 t={t} at={a(0.25)} max={1100} items={[['Trên giấy', '#9fb6d8', 1000, '1 tỷ'], ['Sức mua thật', RED, 676, '≈ 676 tr']]} />
    </>);
    case 4: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={200} color={LAN} dark text="LAN · LÀM NGƯỢC LẠI" size={46} />
      <Txt t={t} at={a(0.4)} y={290} size={56} color="#3a2a55">Vay ngân hàng</Txt>
      <Txt t={t} at={a(0.5)} y={410} size={110} color="#1f8a55">1 tỷ</Txt>
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={200} size={50} color="#24366e">MUA CĂN HỘ CHO THUÊ</Txt>
      <Pill t={t} at={a(0.4)} x={W / 2} y={320} color={C.gold} dark text="Tài sản thật · sờ được" size={46} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={190} size={46} color="#24366e">Tiền mất giá, tài sản tăng theo</Txt>
      <Row t={t} at={a(0.3)} y={280} label="Căn hộ sau 10 năm" val="≈ 1,48 tỷ" vc={GREEN} />
      <Row t={t} at={a(0.55)} y={390} label="Tiền thuê nhà" val="tăng theo ↑" vc={GREEN} />
    </>);
    case 7: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.gold} dark text="BÍ MẬT" size={56} />
      <Row t={t} at={a(0.2)} y={300} label="Khoản nợ trên giấy" val="vẫn 1 tỷ" />
      <Row t={t} at={a(0.5)} y={410} label="Giá trị thật sau 10 năm" val="≈ 676 tr" vc={GREEN} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={190} size={46}>SAU 10 NĂM (giá trị thật)</Txt>
      <Bar2 t={t} at={a(0.2)} max={1600} items={[['Lan: căn hộ', LAN, 1480, '≈ 1,48 tỷ'], ['Hùng: tiền mặt', HUNG, 676, '≈ 676 tr']]} />
      <Txt t={t} at={a(0.75)} y={1390} size={34} color="#ffffff">Lan còn nợ 1 tỷ trên giấy · Hùng không nợ</Txt>
    </>);
    case 9: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.red} text="NHƯNG KHOAN ĐÃ" size={54} />
      <Row t={t} at={a(0.2)} y={300} label="Lãi vay trả mỗi tháng" val="−" vc={RED} />
      <Row t={t} at={a(0.4)} y={410} label="Giá nhà đứng yên, có thể giảm" val="↓" vc={RED} size={36} />
      <Row t={t} at={a(0.6)} y={520} label="Phòng trống, không ai thuê" val="0đ" vc={RED} />
    </>);
    case 10: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#3a2a55">MUỐN ĐI ĐƯỜNG CỦA LAN</Txt>
      <Row t={t} at={a(0.15)} y={290} label="1. Quỹ dự phòng ≥ 6 tháng" size={36} />
      <Row t={t} at={a(0.35)} y={400} label="2. Trả nợ < 1/3 thu nhập" size={36} />
      <Row t={t} at={a(0.55)} y={510} label="3. Tiền thuê đủ trả lãi" size={36} />
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={200} size={56} color="#3a2a55">BẠN CHỌN?</Txt>
      <Pill t={t} at={a(0.15)} x={300} y={350} color={LAN} dark text="Mua tài sản" size={44} />
      <Pill t={t} at={a(0.3)} x={780} y={350} color={HUNG} dark text="Giữ tiền mặt" size={44} />
      <Pill t={t} at={a(0.55)} x={W / 2} y={480} color={C.hung} text="Bình luận cho mình biết nhé!" size={42} />
    </>);
    default: return null;
  }
};

export const InflationExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>ĐỂ TIỀN LÀM VIỆC</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>nhưng chỉ vay vừa sức</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Số liệu minh hoạ · lạm phát 4%/năm là giả định<br />Không phải lời khuyên đầu tư · Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
