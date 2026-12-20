/**
 * FiveMillionExplainer — "Mỗi tháng dư 5 triệu: để yên, gửi tiết kiệm, học hay đầu tư?" in the pixel city
 * of XeMay/SaleCity (Lan left, Hùng right). 15 scenes; overlay timings are fractions of each scene's length.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, FLOOR, INK, billboard, sunrise, night, room, bank, vault, cafe, piggy, coinStack} from './PixelExplainer';
import {cityRide} from './XeMayExplainer';
import {classroom} from './SchoolExplainer';

const K = 5, L = (v: number) => v * K;
const CS = 1.0, SIDE = 300;
const LAN = '#3fe08f', HUNG = '#4aa9ff', RED = '#ff5d6c', GREEN = '#3fe08f';

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung', x: number, o: any = {}) => drawChar(r, {who, x, y: FLOOR, t, st: 'idle', face: 'smile', sc: CS, flip: x > LW / 2, ...o});
  const f = (x: number) => x * d;
  switch (k) {
    case 0: cityRide(r, t, 0, true); P('lan', 70, {y: SIDE, st: t > f(0.3) ? 'think' : 'idle'}); P('hung', 146, {y: SIDE, st: t > f(0.3) ? 'think' : 'idle'}); break;
    case 1: room(r, t); P('lan', 30, {st: t > f(0.7) ? 'cheer' : 'idle', flip: false}); P('hung', 104, {st: t > f(0.7) ? 'cheer' : 'idle', flip: false}); break;
    case 2: {vault(r, t); const h1 = 60 * prog(t, f(0.25), 1.2), h2 = 150 * prog(t, f(0.55), 1.6);
      coinStack(r, 84, FLOOR - 4, h1); coinStack(r, 132, FLOOR - 4, h2); P('lan', 36, {st: t > f(0.6) ? 'cheer' : 'idle'}); P('hung', 182, {st: t > f(0.6) ? 'cheer' : 'idle', face: t > f(0.6) ? 'o' : 'smile'}); break;}
    case 3: room(r, t); piggy(r, 74, 296); P('lan', 40, {st: t > f(0.3) ? 'point' : 'idle', flip: false}); P('hung', 110, {st: 'idle'}); break;
    case 4: cafe(r, t); P('lan', 70, {st: t > f(0.45) ? 'shrug' : 'think', face: t > f(0.45) ? 'o' : 'flat'}); P('hung', 146, {st: 'think', face: 'flat'}); break;
    case 5: billboard(r, t); P('lan', 64, {st: t > f(0.5) ? 'shrug' : 'point'}); P('hung', 152, {st: 'idle'}); break;
    case 6: case 7: bank(r, t); P('lan', 40, {st: k === 6 && t > f(0.75) ? 'cheer' : 'coin', flip: false}); P('hung', 178, {st: k === 7 ? 'think' : 'idle', face: 'smile'}); break;
    case 8: case 9: classroom(r, t, 0); {const s = (x: number, c: string) => {r.rect(x - 14, 300, 28, 4, '#c08a52'); r.rect(x - 14, 304, 2, 26, '#7a5236'); r.rect(x + 12, 304, 2, 26, '#7a5236'); r.rect(x - 6, 294, 12, 6, c);}; s(70, '#f4f6ff'); s(150, '#ffd24a');}
      P('lan', 52, {st: k === 9 ? 'think' : t > f(0.6) ? 'cheer' : 'coin', flip: false}); P('hung', 132, {st: k === 9 ? 'point' : 'think', flip: false}); break;
    case 10: billboard(r, t); P('lan', 40, {st: 'think', face: 'flat'}); P('hung', 176, {st: t > f(0.55) ? 'sad' : 'cheer', face: t > f(0.55) ? 'sad' : 'smile'}); break;
    case 11: night(r, t); r.rect(0, FLOOR + 1, LW, 60, '#1a2040'); P('lan', 40, {st: 'point'}); P('hung', 176, {st: t > f(0.3) ? 'shrug' : 'idle', face: 'o'}); break;
    case 12: sunrise(r, t); P('lan', 40, {y: 330, st: 'idle'}); P('hung', 176, {y: 330, st: 'think'}); break;
    case 13: billboard(r, t); P('lan', 40, {st: 'idle'}); P('hung', 176, {st: 'idle'}); break;
    case 14: sunrise(r, t); P('lan', 64, {y: 330, st: 'wave'}); P('hung', 152, {y: 330, st: 'wave'}); break;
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

const Row: React.FC<{t: number; at: number; y: number; label: string; val?: string; valColor?: string; light?: boolean; size?: number}> = ({t, at, y, label, val, valColor = C.gold, light, size = 40}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: 80, right: 80, top: y, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, padding: '16px 30px',
    background: light ? 'rgba(255,255,255,.93)' : 'rgba(10,14,40,.86)', border: '5px solid #17121f', borderRadius: 18, opacity: p, transform: `translateX(${(1 - p) * -80}px)`,
    fontFamily: T.sans, fontWeight: 800, fontSize: size, color: light ? '#24366e' : '#e8eeff', whiteSpace: 'nowrap'}}>
    <span>{label}</span>{val && <span style={{color: light && valColor === C.gold ? '#c22f45' : valColor}}>{val}</span>}</div>);
};
const Big: React.FC<{t: number; at: number; y: number; text: string; color?: string; size?: number}> = ({t, at, y, text, color = C.gold, size = 130}) => <Txt t={t} at={at} y={y} size={size} color={color}>{text}</Txt>;
const Head: React.FC<{t: number; n: string; text: string; color: string}> = ({t, n, text, color}) => <Pill t={t} at={0.2} x={W / 2} y={200} color={color} text={`${n}. ${text}`} size={58} />;
// zig-zag price line drawn on the billboard
const Chart: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = prog(t, at, 2.2); if (p <= 0) return null;
  const pts = [[0, 60], [12, 45], [22, 52], [34, 30], [44, 38], [55, 18], [64, 40], [74, 55], [84, 35], [100, 62]].map(([x, y]) => [130 + x * 8.2, 620 + y * 8]);
  const n = Math.max(2, Math.ceil(pts.length * p)), sub = pts.slice(0, n);
  return <svg style={{position: 'absolute', left: 0, top: 0}} width={W} height={H}><polyline points={sub.map((q) => q.join(',')).join(' ')} fill="none" stroke={p < 0.6 ? GREEN : RED} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /></svg>;
};

const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={110} size={60} color="#24366e">MỖI THÁNG DƯ</Txt>
      <Big t={t} at={0.6} y={290} text="5 TRIỆU" color="#c22f45" size={160} />
      <Pill t={t} at={a(0.35)} x={W / 2} y={500} color="#24366e" text="bạn sẽ làm gì?" size={50} />
      <Pill t={t} at={a(0.5)} x={300} y={620} color={C.hung} text="Để yên" size={40} />
      <Pill t={t} at={a(0.58)} x={780} y={620} color="#1f8a55" text="Gửi tiết kiệm" size={40} />
      <Pill t={t} at={a(0.66)} x={300} y={730} color="#8a4fd8" text="Đi học" size={40} />
      <Pill t={t} at={a(0.74)} x={780} y={730} color={C.red} text="Đầu tư" size={40} />
    </>);
    case 1: return (<>
      <Row t={t} at={a(0.12)} y={240} label="Tiền ăn" val="✓" valColor={GREEN} />
      <Row t={t} at={a(0.2)} y={350} label="Tiền nhà" val="✓" valColor={GREEN} />
      <Row t={t} at={a(0.28)} y={460} label="Sinh hoạt" val="✓" valColor={GREEN} />
      <Pill t={t} at={a(0.4)} x={W / 2} y={640} color={C.gold} dark text="Còn dư: 5 triệu/tháng" size={56} />
      <Txt t={t} at={a(0.6)} y={730} size={38} color="#ffffff">không vay · không thưởng · tự quyết</Txt>
    </>);
    case 2: return (<>
      <Txt t={t} at={0.2} y={200} size={56}>GIỮ ĐỀU MỖI THÁNG</Txt>
      <Row t={t} at={a(0.25)} y={330} label="1 năm" val="60 triệu" />
      <Row t={t} at={a(0.55)} y={450} label="5 năm" val="300 triệu" />
      <Txt t={t} at={a(0.7)} y={570} size={38} color="#c7cbe0">(tiền gốc, chưa tính lãi)</Txt>
    </>);
    case 3: return (<>
      <Head t={t} n="1" text="ĐỂ YÊN TRONG TÀI KHOẢN" color={C.hung} />
      <Row t={t} at={a(0.35)} y={340} label="Cần lúc nào rút lúc đó" val="✓" valColor={GREEN} />
      <Row t={t} at={a(0.6)} y={460} label="Không lo thị trường lên xuống" val="✓" valColor={GREEN} />
    </>);
    case 4: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={C.red} text="LẠM PHÁT BÀO MÒN" size={56} />
      <Txt t={t} at={a(0.18)} y={280} size={36} color="#c7cbe0">(giả định giá cả +4%/năm)</Txt>
      <Row t={t} at={a(0.3)} y={360} label="Hôm nay: 5 triệu mua được" val="100% giỏ hàng" valColor={GREEN} size={36} />
      <Row t={t} at={a(0.5)} y={470} label="5 năm sau: 5 triệu mua được" val="≈ 4,1 triệu" valColor={RED} size={36} />
      <Txt t={t} at={a(0.75)} y={590} size={44} color="#ffffff">con số giữ nguyên · sức mua teo lại</Txt>
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} y={200} size={54}>ĐỂ YÊN HỢP VỚI…</Txt>
      <Pill t={t} at={a(0.15)} x={W / 2} y={720} color="#1f8a55" text="Quỹ dự phòng khẩn cấp ✓" size={46} />
      <Pill t={t} at={a(0.5)} x={W / 2} y={880} color={C.red} text="Toàn bộ tiền nhàn rỗi, nhiều năm ✗" size={40} />
    </>);
    case 6: return (<>
      <Head t={t} n="2" text="GỬI TIẾT KIỆM" color="#1f8a55" />
      <Row t={t} at={a(0.3)} y={320} label="5 tr/tháng · 5 năm · lãi 5%/năm" light size={36} />
      <Row t={t} at={a(0.55)} y={430} label="Tiền gốc" val="300 tr" light />
      <Row t={t} at={a(0.62)} y={540} label="Tiền lãi" val="≈ 40 tr" light />
      <Pill t={t} at={a(0.72)} x={W / 2} y={720} color={C.gold} dark text="Tổng ≈ 340 triệu" size={60} />
    </>);
    case 7: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={260} color="#24366e" text="Lãi suất thay đổi · số liệu minh hoạ" size={40} />
      <Pill t={t} at={a(0.35)} x={W / 2} y={380} color="#1f8a55" text="Không giàu nhanh, nhưng tạo thói quen" size={40} />
      <Pill t={t} at={a(0.65)} x={W / 2} y={500} color={C.red} text="Chưa có dự phòng? Làm việc này trước" size={40} />
    </>);
    case 8: return (<>
      <Head t={t} n="3" text="ĐẦU TƯ CHO VIỆC HỌC" color="#8a4fd8" />
      <Txt t={t} at={a(0.12)} y={300} size={40} color="#24366e">ngoại ngữ · công nghệ · bán hàng</Txt>
      <Row t={t} at={a(0.4)} y={400} label="Thu nhập tăng thêm" val="+2 tr/tháng" light />
      <Pill t={t} at={a(0.7)} x={W / 2} y={590} color={C.gold} dark text="= +24 triệu mỗi năm" size={58} />
    </>);
    case 9: return (<>
      <Txt t={t} at={0.2} y={200} size={48} color="#24366e">MUA KHOÁ HỌC ≠ TỰ RA TIỀN</Txt>
      <Row t={t} at={a(0.3)} y={320} label="1. Chọn đúng kỹ năng" light />
      <Row t={t} at={a(0.5)} y={430} label="2. Học nghiêm túc" light />
      <Row t={t} at={a(0.7)} y={540} label="3. Làm ra thứ người khác trả tiền" light size={36} />
    </>);
    case 10: return (<>
      <Head t={t} n="4" text="ĐẦU TƯ" color={C.red} />
      <Txt t={t} at={a(0.12)} y={300} size={40} color="#ffffff">quỹ · cổ phiếu · tài sản tài chính khác</Txt>
      <Chart t={t} at={a(0.3)} />
      <Pill t={t} at={a(0.55)} x={W / 2} y={1200} color={C.red} text="Lợi nhuận luôn đi cùng rủi ro" size={44} />
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={200} size={64} color={RED}>ĐỪNG…</Txt>
      <Row t={t} at={a(0.08)} y={330} label="Nhầm đầu tư với đánh cược" val="✗" valColor={RED} size={38} />
      <Row t={t} at={a(0.28)} y={440} label="Vay tiền đầu tư thứ chưa hiểu" val="✗" valColor={RED} size={38} />
      <Row t={t} at={a(0.5)} y={550} label="Dồn hết vào một mã, một đồng coin" val="✗" valColor={RED} size={36} />
      <Row t={t} at={a(0.75)} y={660} label="Tin lãi cao mà không rủi ro" val="✗" valColor={RED} size={38} />
    </>);
    case 12: return (<>
      <Txt t={t} at={0.2} y={180} size={54} color="#3a2a55">CHỌN THEO HOÀN CẢNH</Txt>
      <Row t={t} at={a(0.2)} y={290} label="Chưa có dự phòng" val="Tích luỹ" size={36} />
      <Row t={t} at={a(0.38)} y={400} label="Có dự phòng" val="Gửi tiết kiệm" size={36} />
      <Row t={t} at={a(0.58)} y={510} label="Kỹ năng còn yếu" val="Đi học" size={36} />
      <Row t={t} at={a(0.76)} y={620} label="Vững nền, hiểu rủi ro" val="Đầu tư dài hạn" size={36} />
    </>);
    case 13: return (<>
      <Txt t={t} at={0.2} y={200} size={56}>CÙNG LÀ 5 TRIỆU</Txt>
      <Row t={t} at={a(0.05)} y={540} label="Để yên" val="vẫn là 5 triệu" size={36} />
      <Row t={t} at={a(0.2)} y={650} label="Gửi tiết kiệm" val="quỹ dự phòng" size={36} />
      <Row t={t} at={a(0.38)} y={760} label="Đi học" val="thu nhập mới" size={36} />
      <Row t={t} at={a(0.55)} y={870} label="Đầu tư" val="tăng trưởng / mất vốn" size={36} />
    </>);
    case 14: return (<>
      <Txt t={t} at={0.2} y={200} size={60} color="#3a2a55">CÒN BẠN,</Txt>
      <Txt t={t} at={0.5} y={290} size={84} color="#c22f45">chọn cách nào?</Txt>
      <Pill t={t} at={a(0.4)} x={W / 2} y={500} color={C.hung} text="Bình luận cho mình biết nhé!" size={44} />
    </>);
    default: return null;
  }
};

export const FiveMillionExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={88} color={C.gold}>5 TRIỆU ĐẦU TIÊN</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>quyết định tương lai tài chính</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: '#c7cbe0'}}>
        Số liệu minh hoạ · lạm phát và lãi suất là giả định · không phải lời khuyên đầu tư<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
