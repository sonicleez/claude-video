/**
 * BietThieuExplainer — "Dạy con trai biết thiếu" as a conversation: Hùng (right) used to say yes to everything, Lan (left)
 * explains why a son should learn to wait and earn. Each scene shows who is speaking. Hụi-video backdrops.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, FLOOR, room, night, sunrise, street, cafe, billboard} from './PixelExplainer';
import {jar, toyShop} from './KidsMoneyExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';
const SPEAKER = ['hung', 'hung', 'lan', 'lan', 'lan', 'hung', 'lan', 'lan', 'lan', 'hung', 'lan', 'lan'];

function sandals(r: R, x: number, y: number) {for (const dx of [0, 10]) {r.rect(x + dx, y - 3, 8, 3, INK); r.rect(x + dx + 1, y - 2, 6, 1, '#c98a4a'); r.rect(x + dx + 3, y - 5, 2, 2, '#e2474b');}}
function toys(r: R, t: number, n: number) {
  const cols = ['#ffb03a', '#e2474b', '#4aa9ff', '#3fe08f', '#c77dff', '#ffd34d'];
  for (let i = 0; i < n; i++) {const x = 20 + (i * 37) % 180, y = FLOOR - 4 - ((i * 7) % 3) * 6; r.rect(x - 1, y - 9, 14, 10, INK); r.rect(x, y - 8, 12, 8, cols[i % 6]); r.rect(x + 2, y - 10, 8, 2, '#ffffff', 0.7);}
}
function shoes(r: R, x: number, y: number) {r.rect(x - 1, y - 7, 20, 8, INK); r.rect(x, y - 6, 18, 6, '#ffffff'); r.rect(x, y - 2, 18, 2, '#e2474b'); r.rect(x + 12, y - 9, 6, 3, '#ffffff');}

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const p = t / d; const P: [string, number, string, string, boolean, number][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false, 1]);
  const H_ = (st = 'idle', face = 'smile', x = 182) => P.push(['hung', x, st, face, true, 1]);
  const B_ = (st = 'idle', face = 'smile', x = 110, flip = false) => P.push(['boy', x, st, face, flip, 0.72]);
  let y = FLOOR;
  switch (k) {
    case 0: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2350'); sandals(r, 120, FLOOR); H_('think', 'sad', 170); break;
    case 1: toyShop(r, t); B_('cheer', 'smile', 120); H_(p < 0.5 ? 'coin' : 'idle', 'smile', 184); break;
    case 2: room(r, t); L_('think', 'flat', 40); H_('idle', 'o', 182); break;
    case 3: room(r, t); toys(r, t, Math.round(6 + 6 * p)); B_('relax', 'flat', 110); break;
    case 4: room(r, t); toys(r, t, 12); r.rect(0, 0, LW, LH, '#050a1c', 0.3); B_('sad', 'flat', 110); L_('think', 'sad', 40); break;
    case 5: cafe(r, t); H_('shrug', 'o', 150); break;
    case 6: night(r, t); r.rect(0, FLOOR + 1, LW, LH - FLOOR, '#1a2350'); L_('point', 'smile', 60); H_('idle', 'smile', 160); break;
    case 7: billboard(r, t); L_('wave', 'smile', 52); break;
    case 8: street(r, t); shoes(r, 120, FLOOR); B_('point', 'smile', 96); L_('idle', 'smile', 40); break;
    case 9: room(r, t); B_('think', 'o', 100); H_('point', 'smile', 170); break;
    case 10: room(r, t); jar(r, 140, FLOOR - 6, 0.15 + 0.8 * prog(t, d * 0.15, d * 0.7), '#3fe08f'); B_(p < 0.75 ? 'coin' : 'cheer', 'smile', 100); break;
    case 11: sunrise(r, t); y = 330; shoes(r, 108, 330); L_('cheer', 'smile', 50); B_('cheer', 'smile', 120); H_('cheer', 'smile', 180); break;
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

const Speaker: React.FC<{k: number; t: number}> = ({k, t}) => {
  const who = SPEAKER[k]; if (!who) return null;
  const lan = who === 'lan'; const o = interpolate(t, [0, 0.25], [0, 1], clamp);
  return <div style={{position: 'absolute', top: 1250, [lan ? 'left' : 'right']: 60, opacity: o, background: lan ? LAN : HUNG, color: '#0b1230',
    fontFamily: T.sans, fontWeight: 800, fontSize: 40, padding: '10px 28px', borderRadius: 40, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{lan ? 'Lan' : 'Hùng'} đang nói…</div>;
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
  const body = (() => { switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.2} y={190} size={50} color="#ffffff">Ngày xưa · thiếu thốn</Txt>
      <Pill t={t} at={a(0.45)} x={W / 2} y={300} color={C.gold} dark text="Đôi dép mới · chờ Tết mới dám mơ" size={40} />
    </>);
    case 1: return (<>
      <Txt t={t} at={0.2} y={190} size={46} color="#3a2a55">Con thích gì</Txt>
      <Pill t={t} at={a(0.2)} x={W / 2} y={290} color={HUNG} dark text="Ba gật đầu ngay tắp lự" size={44} />
      <Txt t={t} at={a(0.6)} y={400} size={38} color="#c22f45">“Mình khổ rồi, con không được thiệt”</Txt>
    </>);
    case 2: return (<>
      <Txt t={t} at={0.2} y={200} size={44} color="#ffffff">Sự đủ đầy không cần cố gắng</Txt>
      <Pill t={t} at={a(0.45)} x={W / 2} y={310} color={RED} text="lấy đi thứ quý giá nhất?" size={44} />
    </>);
    case 3: return (<>
      <Row t={t} at={0.2} y={190} label="Mất khả năng trân trọng" val="✗" vc={RED} />
      <Row t={t} at={a(0.45)} y={300} label="Mất động lực vươn lên" val="✗" vc={RED} />
    </>);
    case 4: return (<>
      <Txt t={t} at={0.2} y={200} size={44} color="#ffffff">Không biết khao khát</Txt>
      <Txt t={t} at={a(0.45)} y={280} size={44} color={C.gold}>chu cấp = điều hiển nhiên</Txt>
    </>);
    case 5: return (<Pill t={t} at={0.2} x={W / 2} y={220} color={HUNG} dark text="Vậy phải làm sao?" size={52} />);
    case 6: return (<>
      <Txt t={t} at={0.3} y={200} size={44} color="#ffffff">Ông bà xưa dạy</Txt>
      <Txt t={t} at={a(0.4)} y={480} size={72} color={C.gold}>DẠY CON TRAI</Txt>
      <Txt t={t} at={a(0.5)} y={570} size={72} color={C.gold}>BIẾT THIẾU</Txt>
    </>);
    case 7: return (<>
      <Row t={t} at={0.2} y={520} label="Bắt con sống kham khổ" val="✗" vc={RED} size={34} />
      <Row t={t} at={a(0.2)} y={630} label="Gieo mặc cảm nghèo hèn" val="✗" vc={RED} size={34} />
      <Row t={t} at={a(0.45)} y={740} label="Giữ một khoảng trống vừa đủ" val="✓" vc={GREEN} size={34} />
      <Txt t={t} at={a(0.75)} y={880} size={36} color="#ffffff">Không có quà nào tự rơi xuống</Txt>
    </>);
    case 8: return (<>
      <Txt t={t} at={0.2} y={190} size={44} color="#ffffff">Con đòi giày mới, đồ chơi đắt</Txt>
      <Txt t={t} at={a(0.4)} y={270} size={40} color={C.gold}>dù ví vẫn đủ tiền…</Txt>
    </>);
    case 9: return (<>
      <Card t={t} at={0.2} x={W / 2} y={170} top="“Vượt mức ba mẹ chi rồi”" lines={['Ba mẹ góp 1/2', 'con tự lo 1/2']} color={HUNG} />
      <Pill t={t} at={a(0.65)} x={W / 2} y={500} color={C.gold} dark text="tiết kiệm · hoặc làm việc nhà lớn" size={38} />
    </>);
    case 10: return (<>
      <Txt t={t} at={0.2} y={190} size={44} color="#ffffff">Tự gom từng đồng lẻ</Txt>
      <Pill t={t} at={a(0.45)} x={W / 2} y={300} color={LAN} dark text="tự tôn · bản lĩnh bắt đầu" size={44} />
    </>);
    case 11: return (<>
      <Txt t={t} at={0.2} y={180} size={42} color="#3a2a55">Không thể bao bọc con mãi</Txt>
      <Pill t={t} at={a(0.35)} x={W / 2} y={290} color={C.hung} text="chuẩn bị hành trang vững vàng" size={42} />
    </>);
    default: return null;
  }})();
  return <>{body}<Speaker k={k} t={t} /></>;
};

export const BietThieuExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>DẠY CON BIẾT THIẾU</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>để con biết tự đủ</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Câu chuyện minh hoạ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
