/**
 * CutExplainer — "Tiết kiệm: cắt mỗi thứ một ít hay bỏ hẳn thứ không cần?" with Lan (left, cuts 2 things
 * completely) and Hùng (right, trims everything a little) in the pixel city of XeMay/SaleCity. 9 scenes;
 * overlay timings are fractions of each scene's length.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, FLOOR, INK, billboard, sunrise, night, room, cafe} from './PixelExplainer';
import {cityRide, calendar} from './XeMayExplainer';

const K = 5, L = (v: number) => v * K;
const SIDE = 300, RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

// glass savings jar, fill 0..1
function jar(r: R, x: number, y: number, fill: number) {
  r.rect(x - 12, y - 34, 24, 34, INK); r.rect(x - 11, y - 33, 22, 32, '#e6f4ff');
  const h = Math.round(30 * Math.max(0, Math.min(1, fill))); if (h > 0) {r.rect(x - 10, y - 2 - h, 20, h, '#ffd34d'); for (let j = 0; j < h; j += 4) r.rect(x - 10, y - 2 - h + j, 20, 1, '#e6a82e');}
  r.rect(x - 13, y - 38, 26, 5, INK); r.rect(x - 12, y - 37, 24, 3, '#c78a4e'); r.rect(x - 9, y - 31, 3, 20, '#ffffff', 0.6);
}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const P = (who: 'lan' | 'hung', x: number, o: any = {}) => drawChar(r, {who, x, y: FLOOR, t, st: 'idle', face: 'smile', sc: 1, flip: x > LW / 2, ...o});
  const f = (x: number) => x * d;
  switch (k) {
    case 0: cityRide(r, t, 0, true); P('lan', 64, {y: SIDE, st: 'think'}); P('hung', 152, {y: SIDE, st: 'think'}); break;
    case 1: room(r, t); jar(r, 74, FLOOR, 0); jar(r, 150, FLOOR, 0); P('lan', 44, {st: t > f(0.3) ? 'cheer' : 'idle', flip: false}); P('hung', 180, {st: t > f(0.3) ? 'cheer' : 'idle'}); break;
    case 2: room(r, t); jar(r, 150, FLOOR, 0.33 * prog(t, f(0.45), 1)); P('hung', 180, {st: t > f(0.7) ? 'sad' : 'coin', face: t > f(0.7) ? 'sad' : 'smile'}); break;
    case 3: room(r, t); jar(r, 74, FLOOR, 0.5 * prog(t, f(0.72), 1)); P('lan', 44, {st: t > f(0.72) ? 'cheer' : 'point', flip: false}); break;
    case 4: cafe(r, t); P('lan', 70, {st: 'cheer'}); P('hung', 146, {st: 'idle', face: 'flat'}); break;
    case 5: calendar(r, t); P('hung', 160, {y: 340, st: t > f(0.15) ? 'relax' : 'sad', face: 'sad'}); P('lan', 50, {y: 340, st: t > f(0.55) ? 'cheer' : 'coin', flip: false}); break;
    case 6: billboard(r, t); P('lan', 40, {st: t > f(0.55) ? 'cheer' : 'idle'}); P('hung', 176, {st: t > f(0.2) ? 'sad' : 'idle', face: t > f(0.2) ? 'sad' : 'smile'}); break;
    case 7: sunrise(r, t); P('lan', 64, {y: 330, st: t > f(0.5) ? 'cheer' : 'idle'}); P('hung', 152, {y: 330, st: t > f(0.5) ? 'wave' : 'think'}); break;
    case 8: sunrise(r, t); P('lan', 64, {y: 330, st: 'wave'}); P('hung', 152, {y: 330, st: 'think', face: 'o'}); break;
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

// budget line: label + bar that shrinks ("bớt") or is crossed out ("bỏ hẳn") or kept (✓)
type Mode = 'trim' | 'cut' | 'keep' | 'plain';
const Budget: React.FC<{t: number; at: number; x: number; y: number; w: number; label: string; mode: Mode; act: number; size?: number}> = ({t, at, x, y, w, label, mode, act, size = 34}) => {
  const p = prog(t, at, 0.3); if (p <= 0) return null; const q = prog(t, act, 0.5);
  const fill = mode === 'trim' ? 1 - 0.3 * q : mode === 'cut' ? 1 - q : 1;
  return (<div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, padding: '12px 18px', background: 'rgba(255,255,255,.93)', border: '5px solid #17121f', borderRadius: 14,
    fontFamily: T.sans, fontWeight: 800, fontSize: size, color: mode === 'cut' && q > 0.5 ? '#9a96a6' : '#24366e'}}>
    <div style={{display: 'flex', justifyContent: 'space-between'}}><span style={{textDecoration: mode === 'cut' && q > 0.5 ? 'line-through' : 'none', textDecorationThickness: 5}}>{label}</span>
      <span style={{color: mode === 'keep' ? '#1f8a55' : RED}}>{q > 0 ? (mode === 'trim' ? 'bớt' : mode === 'cut' ? 'bỏ hẳn' : mode === 'keep' ? '✓ giữ' : '') : ''}</span></div>
    <div style={{marginTop: 8, height: 14, borderRadius: 7, background: '#e7e2d6'}}><div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 7, background: mode === 'keep' ? GREEN : '#ffcf4a'}} /></div>
  </div>);
};
const Faces: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center'}}>
    {Array.from({length: 14}, (_, i) => {const p = prog(t, at + i * 0.08, 0.2); return <div key={i} style={{width: 112, height: 70, borderRadius: 12, border: '5px solid #17121f', background: '#ffffff', opacity: p,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 40, color: '#6a6488'}}>:(</div>;})}
  </div>);
const Months: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => (
  <div style={{position: 'absolute', left: 140, right: 140, top: y, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12}}>
    {Array.from({length: 12}, (_, i) => {const p = prog(t, at + i * 0.1, 0.2); return <div key={i} style={{height: 88, borderRadius: 12, border: '5px solid #17121f', background: '#ffffff', opacity: p,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 48, color: '#1f8a55'}}>✓</div>;})}
  </div>);
const Bars: React.FC<{t: number; at: number}> = ({t, at}) => {
  const bar = (x: number, v: number, col: string, name: string, dl: number) => {const q = prog(t, at + dl, 1.1), h = (v / 18) * 560 * q;
    return (<><div style={{position: 'absolute', left: x - 120, top: 1240 - h, width: 240, height: h, background: col, border: '6px solid #17121f', borderBottom: 'none', boxShadow: `0 0 50px ${col}66`}} />
      <Txt t={t} at={at + dl} x={x} y={1290} size={42} color={col}>{name}</Txt>
      {q > 0 && <Txt t={t} at={at + dl} x={x} y={1240 - h - 80} size={70} color="#ffffff">{`${Math.round(v * q)} triệu`}</Txt>}</>);};
  return t < at ? null : <>{bar(320, 18, LAN, 'Lan', 1.4)}{bar(760, 3, HUNG, 'Hùng', 0)}</>;
};
const Card: React.FC<{t: number; at: number; x: number; y: number; top: string; bottom: string; color: string; mark: string}> = ({t, at, x, y, top, bottom, color, mark}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return (<div style={{position: 'absolute', left: x - 210, top: y, width: 420, padding: '24px 10px', textAlign: 'center', background: '#ffffff', border: `7px solid ${color}`, borderRadius: 22, opacity: p,
    transform: `scale(${0.9 + 0.1 * p})`, fontFamily: T.sans, fontWeight: 800, color: '#24366e'}}>
    <div style={{fontSize: 70, color}}>{mark}</div><div style={{fontSize: 38, lineHeight: 1.2}}>{top}<br />{bottom}</div></div>);
};

const Overlay: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const a = (x: number) => x * d;
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={170} size={80} color="#24366e">MUỐN TIẾT KIỆM?</Txt>
      <Pill t={t} at={a(0.2)} x={W / 2} y={320} color={C.red} text="Cắt mỗi thứ một ít?" size={46} />
      <Pill t={t} at={a(0.6)} x={W / 2} y={430} color="#1f8a55" text="Hay có cách hiệu quả hơn?" size={46} />
      <Pill t={t} at={0.6} x={L(64)} y={L(206)} color={LAN} text="Lan" size={34} dark /><Pill t={t} at={0.6} x={L(152)} y={L(206)} color={HUNG} text="Hùng" size={34} dark />
    </>);
    case 1: return (<><Pill t={t} at={0.2} x={W / 2} y={330} color={C.gold} dark text="Cùng muốn để dành tiền" size={56} /></>);
    case 2: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={HUNG} text="HÙNG: BỚT MỖI THỨ MỘT CHÚT" size={44} dark />
      <Budget t={t} at={0.3} x={100} y={270} w={880} label="Ăn uống" mode="trim" act={a(0.06)} />
      <Budget t={t} at={0.4} x={100} y={390} w={880} label="Cà phê" mode="trim" act={a(0.14)} />
      <Budget t={t} at={0.5} x={100} y={510} w={880} label="Đi chơi" mode="trim" act={a(0.22)} />
      <Txt t={t} at={a(0.45)} y={650} size={56} color="#ffffff">Để dành: 1 triệu/tháng</Txt>
      <Faces t={t} at={a(0.7)} y={730} />
      <Txt t={t} at={a(0.75)} y={910} size={42} color="#ffffff">…nhưng ngày nào cũng thấy thiếu thốn</Txt>
    </>);
    case 3: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={190} color={LAN} text="LAN: BỎ HẲN 2 THỨ KHÔNG CẦN" size={44} dark />
      <Budget t={t} at={0.3} x={100} y={270} w={880} label="Ăn trưa bên ngoài" mode="cut" act={a(0.3)} />
      <Budget t={t} at={0.4} x={100} y={390} w={880} label="Gói cước điện thoại dư" mode="cut" act={a(0.5)} />
      <Budget t={t} at={0.5} x={100} y={510} w={880} label="Cà phê với bạn" mode="plain" act={99} />
      <Budget t={t} at={0.6} x={100} y={630} w={880} label="Ăn uống cuối tuần" mode="plain" act={99} />
      <Txt t={t} at={a(0.72)} y={800} size={58} color={C.gold}>Để dành: 1,5 triệu/tháng</Txt>
    </>);
    case 4: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={200} color={LAN} text="VẪN GIỮ NGUYÊN" size={52} dark />
      <Budget t={t} at={0.3} x={100} y={300} w={880} label="Cà phê với bạn bè" mode="keep" act={a(0.2)} />
      <Budget t={t} at={0.4} x={100} y={420} w={880} label="Ăn uống cuối tuần" mode="keep" act={a(0.45)} />
    </>);
    case 5: return (<>
      <Txt t={t} at={0.2} x={L(108)} y={L(80)} size={58} color="#ffffff">3 THÁNG SAU</Txt>
      <Pill t={t} at={a(0.15)} x={L(150)} y={L(150)} color={C.red} text="Hùng: mệt quá, bỏ cuộc" size={38} />
      <Txt t={t} at={a(0.5)} x={L(108)} y={L(168)} size={44} color="#24366e">Lan: đều đặn cả năm</Txt>
      <Months t={t} at={a(0.55)} y={1030} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0.2} y={200} size={64}>CUỐI NĂM</Txt>
      <Bars t={t} at={0.5} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={200} size={56} color="#3a2a55">TIẾT KIỆM ≠ SỐNG KHỔ</Txt>
      <Card t={t} at={a(0.35)} x={300} y={330} top="Cắt hẳn" bottom="thứ không cần" color={RED} mark="✂" />
      <Card t={t} at={a(0.6)} x={780} y={330} top="Sống vui với" bottom="thứ mình yêu" color="#1f8a55" mark="♥" />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={200} size={60} color="#3a2a55">NẾU LÀ BẠN</Txt>
      <Txt t={t} at={0.5} y={290} size={70} color="#c22f45">tiết kiệm theo cách nào?</Txt>
      <Card t={t} at={a(0.3)} x={300} y={430} top="Cắt mỗi thứ" bottom="một ít" color={HUNG} mark="A" />
      <Card t={t} at={a(0.45)} x={780} y={430} top="Bỏ hẳn" bottom="thứ không cần" color={LAN} mark="B" />
    </>);
    default: return null;
  }
};

export const CutExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>CẮT ĐÚNG CHỖ</Txt>
        <Txt t={et} at={0.8} y={800} size={64} color={C.ink}>để tiết kiệm được lâu</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: '#c7cbe0'}}>Ví dụ minh hoạ · Giọng kể AI · ITERA</div>
    </AbsoluteFill>
  );
};
