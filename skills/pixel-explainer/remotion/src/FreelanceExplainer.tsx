/**
 * FreelanceExplainer — "Tự do 25 triệu hay công ty 18 triệu?" with Lan (left, freelancer) and Hùng (right,
 * office job) in the pixel city of XeMay/SaleCity. 17 scenes; overlay timings are fractions of scene length.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, FLOOR, billboard, sunrise, night, room, bank, vault, cafe, coinStack} from './PixelExplainer';
import {cityRide, calendar} from './XeMayExplainer';

const K = 5, L = (v: number) => v * K;
const SIDE = 300, RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

type Setting = 'city' | 'room' | 'bank' | 'vault' | 'board' | 'cal' | 'night' | 'sun' | 'cafe';
type Pose = {st?: string; face?: string} | null;
// per scene: setting, Lan pose, Hùng pose (null = absent)
const SC: [Setting, Pose, Pose][] = [
  ['city', {st: 'idle'}, {st: 'idle'}],
  ['room', null, {st: 'think'}],
  ['room', null, {st: 'cheer'}],
  ['vault', null, {st: 'coin'}],
  ['cal', null, {st: 'relax'}],
  ['cafe', {st: 'coin'}, null],
  ['bank', {st: 'shrug', face: 'o'}, null],
  ['room', {st: 'think', face: 'flat'}, null],
  ['board', {st: 'sad', face: 'flat'}, {st: 'idle'}],
  ['board', {st: 'idle'}, {st: 'cheer'}],
  ['bank', {st: 'cheer'}, null],
  ['board', {st: 'cheer'}, {st: 'idle'}],
  ['night', {st: 'sad', face: 'sad'}, {st: 'idle'}],
  ['sun', {st: 'think'}, {st: 'think'}],
  ['board', {st: 'cheer'}, {st: 'shrug'}],
  ['sun', {st: 'point'}, {st: 'idle'}],
  ['sun', {st: 'wave'}, {st: 'wave'}],
];

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const [set, lp, hp] = SC[k];
  let y = FLOOR, lx = 40, hx = 176;
  switch (set) {
    case 'city': cityRide(r, t, 0, true); y = SIDE; lx = 70; hx = 146; break;
    case 'room': room(r, t); lx = 40; hx = 104; break;
    case 'bank': bank(r, t); break;
    case 'vault': {vault(r, t); const g = prog(t, d * 0.4, d * 0.4); coinStack(r, 60, FLOOR - 4, 60 * g); coinStack(r, 84, FLOOR - 4, 100 * g); coinStack(r, 108, FLOOR - 4, 140 * g); hx = 160; break;}
    case 'board': billboard(r, t); break;
    case 'cal': calendar(r, t); y = 340; hx = 150; break;
    case 'night': night(r, t); r.rect(0, FLOOR + 1, LW, 60, '#1a2040'); break;
    case 'sun': sunrise(r, t); y = 330; lx = 64; hx = 152; break;
    case 'cafe': cafe(r, t); lx = 70; break;
  }
  if (lp) drawChar(r, {who: 'lan', x: lx, y, t, st: (lp.st ?? 'idle') as any, face: (lp.face ?? 'smile') as any, sc: 1, flip: false});
  if (hp) drawChar(r, {who: 'hung', x: hx, y, t, st: (hp.st ?? 'idle') as any, face: (hp.face ?? 'smile') as any, sc: 1, flip: true});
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
const Who: React.FC<{t: number; at: number; y: number; who: 'lan' | 'hung'; text: string; size?: number}> = ({t, at, y, who, text, size = 46}) =>
  <Pill t={t} at={at} x={W / 2} y={y} color={who === 'lan' ? LAN : HUNG} text={text} size={size} dark />;
// stacked bars: [label, color, segments [value, color, caption]]
type Seg = [number, string, string?];
const Bars: React.FC<{t: number; at: number; max: number; items: [string, string, Seg[]][]; base?: number; h?: number}> = ({t, at, max, items, base = 1240, h = 620}) => {
  if (t < at) return null; const xs = items.length === 2 ? [320, 760] : [230, 540, 850];
  return (<>{items.map(([name, col, segs], i) => {
    const q = prog(t, at + i * 0.5, 1.1); let acc = 0; const total = segs.reduce((s, x) => s + x[0], 0);
    return (<React.Fragment key={i}>
      {segs.map(([v, c, cap], j) => {const hh = (v / max) * h * q, top = base - ((acc + v) / max) * h * q; acc += v;
        return <div key={j} style={{position: 'absolute', left: xs[i] - 110, top, width: 220, height: hh, background: c, border: '6px solid #17121f', boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 30, color: '#17121f', textAlign: 'center'}}>{q > 0.9 && cap ? cap : ''}</div>;})}
      <Txt t={t} at={at + i * 0.5} x={xs[i]} y={base + 20} size={40} color={col}>{name}</Txt>
      <Txt t={t} at={at + i * 0.5 + 0.8} x={xs[i]} y={base - (total / max) * h * q - 76} size={52} color="#ffffff">{`≈ ${total.toLocaleString('vi-VN')} tr`}</Txt>
    </React.Fragment>);})}</>);
};

const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={150} size={58} color="#24366e">TỰ DO hay CÔNG TY?</Txt>
      <Pill t={t} at={a(0.05)} x={290} y={300} color={LAN} dark text="Lan: tự do 25 tr" size={42} />
      <Pill t={t} at={a(0.2)} x={790} y={300} color={HUNG} dark text="Hùng: công ty 18 tr" size={42} />
      <Pill t={t} at={a(0.4)} x={W / 2} y={420} color={C.gold} dark text="Lan hơn 7 triệu/tháng?" size={48} />
      <Txt t={t} at={a(0.75)} y={510} size={48} color="#c22f45">Đặt lên bàn cân…</Txt>
    </>);
    case 1: return (<>
      <Who t={t} at={0.1} y={200} who="hung" text="HÙNG · LƯƠNG 18 TRIỆU" />
      <Row t={t} at={a(0.2)} y={290} label="Bảo hiểm 10,5%" val="−1,89 tr" vc={RED} />
      <Row t={t} at={a(0.45)} y={400} label="Giảm trừ bản thân" val="15,5 tr" />
      <Row t={t} at={a(0.7)} y={510} label="Thuế phải đóng" val="≈ 30 nghìn" vc={GREEN} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={260} color="#24366e" text="+ Lương tháng 13" size={46} />
      <Txt t={t} at={a(0.4)} y={350} size={110} color={C.gold}>≈ 17,5 tr</Txt>
      <Txt t={t} at={a(0.5)} y={490} size={44} color="#ffffff">tiền mặt mỗi tháng</Txt>
    </>);
    case 3: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.hung} text="CHIẾC VÍ VÔ HÌNH" size={54} />
      <Row t={t} at={a(0.25)} y={300} label="Công ty đóng thêm 21,5%" val="≈ 3,87 tr/tháng" vc={GREEN} size={36} />
      <Row t={t} at={a(0.5)} y={410} label="Một năm" val="≈ 46,4 tr" vc={GREEN} />
      <Row t={t} at={a(0.72)} y={520} label="Năm năm" val="≈ 232 tr" vc={GREEN} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} x={L(108)} y={L(118)} size={46} color="#c22f45">12 phép + 11 lễ Tết</Txt>
      <Txt t={t} at={a(0.15)} x={L(108)} y={L(150)} size={38} color="#24366e">vẫn hưởng nguyên lương</Txt>
      <Pill t={t} at={a(0.5)} x={W / 2} y={1120} color={C.gold} dark text="Gói giá trị ≈ 256 tr/năm" size={52} />
      <Txt t={t} at={a(0.6)} y={1200} size={40} color="#ffffff">tiền mặt + bảo hiểm công ty đóng</Txt>
    </>);
    case 5: return (<>
      <Who t={t} at={0.1} y={200} who="lan" text="LAN · 4 LỖ THỦNG" size={50} />
      <Row t={t} at={a(0.2)} y={290} label="1. Không làm = không tiền" vc={RED} />
      <Row t={t} at={a(0.45)} y={400} label="Không lương 13 · lễ Tết · ốm" val="đứng im" vc={RED} size={34} />
      <Row t={t} at={a(0.75)} y={510} label="11 tháng × 25 tr" val="= 275 tr/năm" />
    </>);
    case 6: return (<>
      <Row t={t} at={0.2} y={260} label="2. Không có hợp đồng lao động" size={36} />
      <Row t={t} at={a(0.3)} y={370} label="Tạm khấu trừ 10% (từ 2 tr)" val="−27,5 tr" vc={RED} size={36} />
    </>);
    case 7: return (<>
      <Row t={t} at={0.2} y={260} label="3. Tự nuôi văn phòng" val="−24 tr/năm" vc={RED} />
      <Txt t={t} at={a(0.2)} y={370} size={36} color="#ffffff">máy tính · phần mềm · điện · mạng · cà phê</Txt>
      <Row t={t} at={a(0.7)} y={450} label="4. Tự mua bảo hiểm y tế" val="−1,37 tr" vc={RED} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={200} size={54}>TIỀN MẶT MỖI THÁNG</Txt>
      <Row t={t} at={a(0.2)} y={560} label="Lan (tự do)" val="≈ 18,5 tr" vc={LAN} size={44} />
      <Row t={t} at={a(0.35)} y={680} label="Hùng (công ty)" val="≈ 17,5 tr" vc={HUNG} size={44} />
      <Pill t={t} at={a(0.6)} x={W / 2} y={900} color={C.red} text="Chỉ hơn đúng 1 triệu" size={52} />
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={190} size={50}>SAU 5 NĂM (tiêu 10 tr/tháng)</Txt>
      <Bars t={t} at={a(0.25)} max={800} items={[['Lan', LAN, [[594, LAN, 'tiết kiệm']]], ['Hùng', HUNG, [[521, HUNG, 'tiết kiệm'], [232, '#ffd34d', 'BH công ty']]]]} />
      <Pill t={t} at={a(0.85)} x={W / 2} y={300} color={C.red} text="Tổng tài sản: Lan thua" size={46} />
    </>);
    case 10: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color="#1f8a55" text="TỰ QUYẾT TOÁN THUẾ" size={54} />
      <Row t={t} at={a(0.2)} y={300} label="275 − 186 giảm trừ" val="= 89 tr" />
      <Row t={t} at={a(0.45)} y={410} label="Thuế thật (5%)" val="≈ 4,45 tr" vc={GREEN} />
      <Pill t={t} at={a(0.75)} x={W / 2} y={600} color={C.gold} dark text="Hoàn lại ≈ 23 triệu" size={56} />
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={190} size={50}>SAU 5 NĂM · ĐÃ QUYẾT TOÁN</Txt>
      <Bars t={t} at={a(0.2)} max={800} items={[['Lan', LAN, [[728, LAN, 'tiết kiệm']]], ['Lan + BHXH', '#9ff0c4', [[640, '#9ff0c4', 'tự nguyện']]], ['Hùng', HUNG, [[521, HUNG, 'tiết kiệm']]]]} />
    </>);
    case 12: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.red} text="MÙA Ế KHÁCH" size={54} />
      <Row t={t} at={a(0.15)} y={300} label="Chỉ làm 9,5 tháng" val="≈ 17,5 tr/tháng" vc={RED} size={36} />
      <Row t={t} at={a(0.3)} y={410} label="5 năm: Lan" val="≈ 521 tr" vc={RED} size={36} />
      <Txt t={t} at={a(0.55)} y={560} size={48} color="#ffffff">MẤT VIỆC 3 THÁNG</Txt>
      <Row t={t} at={a(0.62)} y={650} label="Hùng: bảo hiểm thất nghiệp" val="≈ 32,4 tr" vc={GREEN} size={36} />
      <Row t={t} at={a(0.85)} y={760} label="Lan" val="0 đồng" vc={RED} size={36} />
    </>);
    case 13: return (<>
      <Txt t={t} at={0.2} y={190} size={54} color="#3a2a55">MUỐN HOÀ VỐN</Txt>
      <Txt t={t} at={a(0.3)} y={280} size={120} color="#c22f45">≈ 26 triệu</Txt>
      <Pill t={t} at={a(0.6)} x={W / 2} y={520} color="#24366e" text="cao hơn lương công ty ≈ 45%" size={46} />
    </>);
    case 14: return (<>
      <Txt t={t} at={0.2} y={180} size={50}>CÚ LẬT KÈO NĂM 3–5</Txt>
      <Txt t={t} at={a(0.15)} y={250} size={34} color="#c7cbe0">Hùng +6%/năm · Lan tăng giá 25 lên 40 tr</Txt>
      <Bars t={t} at={a(0.3)} max={1250} items={[['Lan', LAN, [[1123, LAN, 'tiết kiệm']]], ['Hùng', HUNG, [[660, HUNG, 'tiết kiệm'], [262, '#ffd34d', 'BH công ty']]]]} />
    </>);
    case 15: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#3a2a55">TRƯỚC KHI NGHỈ VIỆC</Txt>
      <Row t={t} at={a(0.15)} y={290} label="1. Tự do ≥ 1,5× lương, 6 tháng" vc={GREEN} size={36} />
      <Row t={t} at={a(0.45)} y={400} label="2. Quỹ dự phòng 6 tháng" size={36} />
      <Row t={t} at={a(0.72)} y={510} label="3. Giữ chứng từ thuế" size={36} />
    </>);
    case 16: return (<>
      <Txt t={t} at={0.2} y={200} size={56} color="#3a2a55">BẠN CHỌN?</Txt>
      <Pill t={t} at={a(0.15)} x={300} y={350} color={HUNG} dark text="Công ty 18 tr" size={44} />
      <Pill t={t} at={a(0.3)} x={780} y={350} color={LAN} dark text="Tự do 25 tr" size={44} />
      <Pill t={t} at={a(0.55)} x={W / 2} y={480} color={C.hung} text="Bình luận cho mình biết nhé!" size={42} />
    </>);
    default: return null;
  }
};

export const FreelanceExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>TÍNH ĐỦ RỒI HÃY</Txt>
        <Txt t={et} at={0.8} y={800} size={84} color={C.ink}>NGHỈ VIỆC</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Số liệu minh hoạ · thuế, bảo hiểm, lãi suất là giả định<br />Kiểm tra quy định hiện hành · Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
