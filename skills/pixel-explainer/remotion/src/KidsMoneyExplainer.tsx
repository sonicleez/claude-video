/**
 * KidsMoneyExplainer — "Dạy con về tiền": Hùng (right) buys whatever his son asks for, Lan (left) teaches her
 * daughter to earn, split into three jars, and matches her savings. Pixel city look of XeMay/SaleCity.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, FLOOR, INK, room, bank, night, sunrise} from './PixelExplainer';
import {cityRide, calendar} from './XeMayExplainer';
import {car} from './OtoTaxiExplainer';

const SIDE = 300, RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

export function jar(r: R, x: number, y: number, fill: number, lid: string) {
  r.rect(x - 14, y - 40, 28, 40, INK); r.rect(x - 13, y - 39, 26, 38, '#e6f4ff');
  const h = Math.round(36 * Math.max(0, Math.min(1, fill)));
  if (h > 0) {r.rect(x - 12, y - 2 - h, 24, h, '#ffd34d'); for (let j = 0; j < h; j += 4) r.rect(x - 12, y - 2 - h + j, 24, 1, '#e6a82e');}
  r.rect(x - 15, y - 45, 30, 6, INK); r.rect(x - 14, y - 44, 28, 4, lid); r.rect(x - 10, y - 36, 3, 24, '#ffffff', 0.6);
}
export function toyShop(r: R, t: number) {
  r.rect(0, 0, LW, LH, '#f4e9ff'); r.band(0, 90, '#e2cff7', '#f4e9ff');
  for (let s = 0; s < 2; s++) {const y = 150 + s * 50; r.rect(10, y + 36, 196, 4, '#8a5a32');
    for (let i = 0; i < 9; i++) {const c = ['#ff7aa8', '#7fd4ff', '#ffd34d', '#8de08f', '#c79cff'][(i + s) % 5]; const hh = 18 + ((i * 7 + s * 3) % 12);
      r.rect(16 + i * 21, y + 36 - hh, 16, hh, INK); r.rect(17 + i * 21, y + 37 - hh, 14, hh - 2, c); r.rect(19 + i * 21, y + 40 - hh, 4, 4, '#ffffff', 0.5);}}
  r.rect(0, FLOOR, LW, LH - FLOOR, '#c9a77a'); for (let x = 0; x < LW; x += 24) r.rect(x, FLOOR, 1, LH - FLOOR, '#b08e62');
  r.rect(96, 262, 80, 68, INK); r.rect(98, 264, 76, 66, '#5a6bd8'); r.rect(98, 264, 76, 6, '#8a99ff');
  r.rect(150, 240, 20, 22, INK); r.rect(151, 241, 18, 14, '#a6f0d0'); r.rect(118, 252, 22, 12, INK); r.rect(119, 253, 20, 10, '#7fe0b0');
}
export function kidRoom(r: R, t: number, plush: number) {
  room(r, t);
  r.rect(110, 270, 96, 60, INK); r.rect(112, 272, 92, 40, '#ffb0d0'); r.rect(112, 300, 92, 30, '#8a5a32'); r.rect(112, 262, 26, 14, '#ffffff');
  const n = Math.round(11 * plush);
  for (let i = 0; i < n; i++) {const x = 120 + (i % 6) * 14, y = 266 - Math.floor(i / 6) * 12, c = ['#ffffff', '#ffd6f0', '#c79cff', '#9fe0ff'][i % 4];
    r.disc(x, y, 6, INK); r.disc(x, y, 5, c); r.rect(x - 1, y - 9, 2, 4, '#ffd34d'); r.rect(x - 3, y - 1, 1, 1, INK); r.rect(x + 2, y - 1, 1, 1, INK);}
}
function skates(r: R, x: number, y: number) {
  for (const dx of [0, 26]) {r.rect(x + dx, y - 16, 20, 14, INK); r.rect(x + dx + 1, y - 15, 18, 12, '#ff7aa8'); r.rect(x + dx + 1, y - 15, 8, 5, '#ffffff');
    for (const w of [4, 15]) {r.disc(x + dx + w, y, 3, INK); r.disc(x + dx + w, y, 2, '#7fd4ff');}}
}

type Pose = {who: 'lan' | 'hung' | 'boy' | 'girl'; x: number; st?: string; face?: string; flip?: boolean};
function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P: Pose[] = []; let y = FLOOR;
  const H_ = (st = 'idle', face = 'smile') => P.push({who: 'hung', x: 172, st, face, flip: true});
  const B_ = (st = 'idle', face = 'smile') => P.push({who: 'boy', x: 144, st, face, flip: true});
  const L_ = (st = 'idle', face = 'smile') => P.push({who: 'lan', x: 40, st, face});
  const G_ = (st = 'idle', face = 'smile', x = 68) => P.push({who: 'girl', x, st, face});
  const p = t / d;
  switch (k) {
    case 0: cityRide(r, t, 0, true); y = SIDE; L_(); G_('wave'); B_(); H_(); break;
    case 1: toyShop(r, t); B_(p < 0.5 ? 'point' : 'cheer'); H_(p < 0.5 ? 'idle' : 'coin', p < 0.5 ? 'flat' : 'smile'); break;
    case 2: kidRoom(r, t, prog(t, d * 0.15, d * 0.5)); B_('cheer'); break;
    case 3: cityRide(r, t, 0, false); y = SIDE; H_('shrug', 'flat'); B_('cheer'); break;
    case 4: bank(r, t); B_('think'); break;
    case 5: calendar(r, t); y = 340; H_(p < 0.5 ? 'idle' : 'sad', p < 0.5 ? 'smile' : 'sad'); break;
    case 6: cityRide(r, t, 0, true); y = SIDE; L_('point'); G_('idle'); break;
    case 7: cityRide(r, t, 0, true); y = SIDE; car(r, 150, 297, {body: '#e2474b', shade: '#b23338'}, {t, sc: 1.1});
      for (let i = 0; i < 6; i++) {const bx = 120 + ((i * 23 + t * 30) % 70), by = 250 - ((t * 40 + i * 13) % 30); r.disc(bx, by, 2, '#ffffff', 0.85);}
      L_('point'); G_('coin', 'smile', 96); break;
    case 8: room(r, t); { const f = prog(t, d * 0.4, d * 0.5); jar(r, 104, FLOOR - 6, 0.5 * f, '#ff7aa8'); jar(r, 140, FLOOR - 6, 0.7 * f, '#3fe08f'); jar(r, 176, FLOOR - 6, 0.3 * f, '#7fd4ff'); }
      L_(); G_('coin', 'smile', 60); break;
    case 9: bank(r, t); jar(r, 120, FLOOR - 6, 0.25 + 0.6 * prog(t, d * 0.2, d * 0.6), '#3fe08f'); L_('cheer'); G_('cheer'); break;
    case 10: toyShop(r, t); L_(); G_(p < 0.6 ? 'point' : 'think', p < 0.6 ? 'smile' : 'flat', 76); break;
    case 11: toyShop(r, t); L_('cheer'); G_('think', 'smile', 76); break;
    case 12: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2040'); L_(); G_('sad', 'sad'); break;
    case 13: sunrise(r, t); y = 330; jar(r, 108, y - 4, 0.95, '#3fe08f'); if (p > 0.55) skates(r, 130, y - 2); L_('cheer'); G_('cheer', 'smile', 72); break;
    case 14: sunrise(r, t); y = 330; L_('wave'); G_('wave'); B_('idle'); H_('wave'); break;
  }
  for (const c of P) drawChar(r, {who: c.who, x: c.x, y, t, st: c.st as any, face: c.face as any, sc: c.who === 'boy' || c.who === 'girl' ? 0.72 : 1, flip: !!c.flip});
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
const JarLabels: React.FC<{t: number; at: number}> = ({t, at}) => (<>{[['CHI TIÊU', '#ff7aa8', 520], ['TIẾT KIỆM', GREEN, 700], ['GIÚP ĐỠ', '#7fd4ff', 880]].map(([s, c, x], i) =>
  <Pill key={i} t={t} at={at + i * 0.35} x={x as number} y={1180 + i * 70} color={c as string} dark text={s as string} size={30} />)}</>);

const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={150} size={64} color="#24366e">DẠY CON VỀ TIỀN</Txt>
      <Pill t={t} at={a(0.25)} x={290} y={290} color={LAN} dark text="Lan: dạy con kiếm" size={42} />
      <Pill t={t} at={a(0.4)} x={790} y={290} color={HUNG} dark text="Hùng: mua cho con" size={42} />
      <Txt t={t} at={a(0.7)} y={400} size={48} color="#c22f45">Kết quả khác hẳn…</Txt>
    </>);
    case 1: return (<>
      <Who t={t} at={0.1} y={200} c={HUNG} text="HÙNG · CON TRAI 6 TUỔI" />
      <Pill t={t} at={a(0.2)} x={W / 2} y={320} color={C.gold} dark text="Bộ slime 80.000đ" size={50} />
      <Txt t={t} at={a(0.35)} y={420} size={44} color="#3a2a55">“Bố ơi, mua cho con nhé!”</Txt>
      <Pill t={t} at={a(0.75)} x={W / 2} y={530} color={C.red} text="Mua luôn ✓" size={50} />
    </>);
    case 2: return (<>
      <Txt t={t} at={0.2} y={200} size={52}>NHỮNG KHOẢN CHI NHỎ</Txt>
      <Row t={t} at={a(0.15)} y={300} label="Chỗ này" val="20.000đ" vc={RED} />
      <Row t={t} at={a(0.3)} y={410} label="Chỗ kia" val="40.000đ" vc={RED} />
      <Pill t={t} at={a(0.6)} x={W / 2} y={580} color={C.hung} text="11 thú bông · nhớ tên 2" size={46} />
    </>);
    case 3: return (<>
      <Txt t={t} at={0.2} y={200} size={44} color="#ffffff">“Nhà mình chưa đủ tiền mua xe đạp…”</Txt>
      <Pill t={t} at={a(0.45)} x={W / 2} y={320} color={C.gold} dark text="“Thì bố cứ quẹt thẻ đi!”" size={50} />
      <Txt t={t} at={a(0.7)} y={430} size={40} color="#ffffff">Bé chưa biết tiền từ đâu ra</Txt>
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#3a2a55">THÓI QUEN TIỀN BẠC</Txt>
      <Txt t={t} at={a(0.15)} y={270} size={40} color="#3a2a55">hình thành từ khoảng</Txt>
      <Txt t={t} at={a(0.3)} y={340} size={120} color="#c22f45">5–7 tuổi</Txt>
      <Pill t={t} at={a(0.75)} x={W / 2} y={540} color={HUNG} dark text="Con của Hùng: 6 tuổi" size={46} />
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} x={540} y={590} size={48} color="#c22f45">10 năm sau</Txt>
      <Txt t={t} at={a(0.2)} x={540} y={680} size={40} color="#24366e">lương làm thêm đầu tiên</Txt>
      <Pill t={t} at={a(0.55)} x={W / 2} y={1120} color={C.red} text="Chủ nhật: tiêu sạch" size={50} />
      <Txt t={t} at={a(0.7)} y={1200} size={38} color="#ffffff">vì chưa ai dạy cách giữ tiền</Txt>
    </>);
    case 6: return (<>
      <Who t={t} at={0.1} y={200} c={LAN} text="LAN · CON GÁI 6 TUỔI" />
      <Txt t={t} at={a(0.3)} y={300} size={48} color="#24366e">Cùng bộ slime đó, nhưng…</Txt>
      <Pill t={t} at={a(0.55)} x={W / 2} y={410} color={C.gold} dark text="4 việc khác" size={54} />
      <Row t={t} at={a(0.8)} y={510} label="1. Chia việc nhà làm 2 loại" size={36} />
    </>);
    case 7: return (<>
      <Card t={t} at={0.2} x={300} y={200} top="TRÁCH NHIỆM" lines={['Dọn giường', '0đ']} color="#c79cff" />
      <Card t={t} at={a(0.35)} x={780} y={200} top="VIỆC KIẾM TIỀN" lines={['Rửa xe 20.000đ', 'Gấp đồ 10.000đ']} color={GREEN} />
    </>);
    case 8: return (<>
      <Row t={t} at={0.2} y={220} label="2. Ba chiếc lọ trong suốt" size={40} />
      <Txt t={t} at={a(0.3)} y={340} size={40} color="#ffffff">đồng nào kiếm được cũng chia ra</Txt>
      <JarLabels t={t} at={a(0.4)} />
    </>);
    case 9: return (<>
      <Row t={t} at={0.2} y={220} label="3. Thưởng cho tiết kiệm" size={40} />
      <Txt t={t} at={a(0.15)} y={350} size={84} color="#1f8a55">10k → +5k</Txt>
      <Txt t={t} at={a(0.3)} y={470} size={36} color="#3a2a55">mỗi 10 nghìn con để dành, mẹ góp thêm 5 nghìn</Txt>
      <Pill t={t} at={a(0.65)} x={W / 2} y={570} color={C.hung} text="như công ty góp quỹ hưu trí" size={40} />
    </>);
    case 10: return (<>
      <Row t={t} at={0.2} y={200} label="4. Tiền của con, con tự quyết" size={38} />
      <Pill t={t} at={a(0.3)} x={W / 2} y={320} color={C.gold} dark text="80.000đ = 4 lần rửa xe" size={50} />
      <Txt t={t} at={a(0.45)} y={420} size={56} color="#1f8a55">Rửa xe × 4</Txt>
      <Txt t={t} at={a(0.75)} y={530} size={40} color="#3a2a55">Bé đặt món đồ xuống</Txt>
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={220} size={40} color="#3a2a55">Không hỏi “mẹ cho mua không?”</Txt>
      <Pill t={t} at={a(0.3)} x={W / 2} y={340} color={LAN} dark text="“Có đáng 4 lần rửa xe không?”" size={46} />
    </>);
    case 12: return (<>
      <Txt t={t} at={0.2} y={200} size={50}>HAI MỨC GIÁ PHẢI TRẢ</Txt>
      <Card t={t} at={a(0.3)} x={300} y={290} top="6 TUỔI" lines={['Đồ chơi hỏng', '−30.000đ']} color={GREEN} />
      <Card t={t} at={a(0.6)} x={780} y={290} top="25 TUỔI" lines={['Nợ thẻ tín dụng', '−30 triệu']} color={RED} />
    </>);
    case 13: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#3a2a55">MÙA HÈ</Txt>
      <Row t={t} at={a(0.1)} y={270} label="Bé tiết kiệm" val="250.000đ" vc={GREEN} />
      <Row t={t} at={a(0.25)} y={380} label="Mẹ thưởng thêm" val="+125.000đ" vc={GREEN} />
      <Pill t={t} at={a(0.55)} x={W / 2} y={540} color={C.gold} dark text="Giày patin 375.000đ" size={50} />
      <Txt t={t} at={a(0.75)} y={640} size={38} color="#3a2a55">tối nào cũng lau từng bánh xe</Txt>
    </>);
    case 14: return (<>
      <Pill t={t} at={0.2} x={290} y={230} color={LAN} dark text="Dạy con kiếm tiền" size={42} />
      <Pill t={t} at={a(0.1)} x={790} y={230} color={HUNG} dark text="Cho con tiền" size={42} />
      <Txt t={t} at={a(0.3)} y={340} size={46} color="#3a2a55">Cùng một món đồ chơi</Txt>
      <Txt t={t} at={a(0.4)} y={410} size={46} color="#c22f45">hai bài học trái ngược</Txt>
      <Pill t={t} at={a(0.7)} x={W / 2} y={540} color={C.hung} text="Bạn dạy con theo cách nào?" size={42} />
    </>);
    default: return null;
  }
};
const Who: React.FC<{t: number; at: number; y: number; c: string; text: string}> = ({t, at, y, c, text}) =>
  <Pill t={t} at={at} x={W / 2} y={y} color={c} text={text} size={46} dark />;

export const KidsMoneyExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>DẠY CON KIẾM TIỀN</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>đừng chỉ cho con tiền</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Câu chuyện minh hoạ · số tiền là ví dụ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
