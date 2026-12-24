/**
 * FourThingsExplainer — "đời người chỉ cần 4 việc": Lan (left) keeps money sense, people sense, health and discipline;
 * Hùng (right) neglects money knowledge and health. Hụi-video backdrops.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK, FLOOR, room, night, sunrise, street, cafe, bank, billboard, coinStack} from './PixelExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff';

function paint(r: R, k: number, t: number, d: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const p = t / d; const P: [string, number, string, string, boolean, number][] = [];
  const L_ = (st = 'idle', face = 'smile', x = 40) => P.push(['lan', x, st, face, false, 1]);
  const H_ = (st = 'idle', face = 'smile', x = 182) => P.push(['hung', x, st, face, true, 1]);
  const D_ = (st = 'idle', face = 'smile', x = 150) => P.push(['dad', x, st, face, true, 1]);
  let y = FLOOR;
  switch (k) {
    case 0: street(r, t); L_('wave', 'smile', 60); H_('wave', 'smile', 160); break;
    case 1: bank(r, t); coinStack(r, 140, FLOOR - 4, Math.round(110 * prog(t, d * 0.2, d * 0.5))); L_('coin', 'smile', 60); break;
    case 2: cafe(r, t); H_('relax', 'smile', 140); break;
    case 3: street(r, t); L_('point', 'smile', 60); D_('think', 'flat', 140); break;
    case 4: room(r, t); r.rect(0, 0, LW, LH, '#050a1c', 0.35); H_(p < 0.5 ? 'idle' : 'sad', p < 0.5 ? 'flat' : 'sad', 150); break;
    case 5: sunrise(r, t); y = 330; L_(p < 0.5 ? 'think' : 'cheer', 'smile', 90); break;
    case 6: billboard(r, t); L_('cheer', 'smile', 52); break;
    case 7: sunrise(r, t); y = 330; L_('wave', 'smile', 64); H_('wave', 'smile', 152); break;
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
      <Txt t={t} at={0.2} y={170} size={58} color="#ffffff">ĐỜI NGƯỜI</Txt>
      <Txt t={t} at={a(0.15)} y={250} size={64} color={C.gold}>CHỈ CẦN 4 VIỆC</Txt>
      <Pill t={t} at={a(0.45)} x={290} y={380} color={LAN} dark text="Lan" size={44} />
      <Pill t={t} at={a(0.5)} x={790} y={380} color={HUNG} dark text="Hùng" size={44} />
      <Txt t={t} at={a(0.7)} y={460} size={38} color="#ffffff">10 năm sau · khác hẳn</Txt>
    </>);
    case 1: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={170} color={C.gold} dark text="1. HỌC VỀ TIỀN" size={52} />
      <Row t={t} at={a(0.3)} y={280} label="Vấn đề tiền giải quyết được" val="90%" vc={GREEN} size={36} />
      <Row t={t} at={a(0.6)} y={390} label="Còn lại tiền giúp xoa dịu" val="10%" vc={GREEN} size={36} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color={HUNG} dark text="Hùng: làm đủ sống" size={48} />
      <Txt t={t} at={a(0.4)} y={310} size={40} color="#ffffff">chưa từng tìm hiểu tiền vận hành</Txt>
    </>);
    case 3: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={180} color={C.gold} dark text="2. HIỂU CON NGƯỜI" size={52} />
      <Row t={t} at={a(0.35)} y={290} label="Ít bị lợi dụng" val="✓" vc={GREEN} />
      <Row t={t} at={a(0.55)} y={400} label="Biết đối nhân xử thế" val="✓" vc={GREEN} />
    </>);
    case 4: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={180} color={C.gold} dark text="3. THƯƠNG CƠ THỂ" size={52} />
      <Row t={t} at={a(0.2)} y={290} label="Hùng: thức khuya · bỏ bữa" val="✗" vc={RED} size={36} />
      <Row t={t} at={a(0.35)} y={400} label="Làm thêm triền miên" val="✗" vc={RED} size={36} />
      <Card t={t} at={a(0.6)} x={W / 2} y={520} top="Sai lầm lớn nhất" lines={['đổi sức khỏe', 'lấy thứ ngoài thân']} color={RED} />
    </>);
    case 5: return (<>
      <Pill t={t} at={0.1} x={W / 2} y={180} color={C.gold} dark text="4. KỶ LUẬT · HỌC SUỐT ĐỜI" size={44} />
      <Txt t={t} at={a(0.4)} y={300} size={46} color="#3a2a55">Mỗi ngày Lan</Txt>
      <Txt t={t} at={a(0.5)} y={370} size={46} color="#c22f45">đọc · tập · tiến lên một chút</Txt>
    </>);
    case 6: return (<>
      <Row t={t} at={0.2} y={520} label="Kiếm tiền" val="quyền lựa chọn" vc={C.gold} size={34} />
      <Row t={t} at={a(0.2)} y={630} label="Hiểu người" val="đối nhân xử thế" vc={C.gold} size={34} />
      <Row t={t} at={a(0.45)} y={740} label="Giữ sức khỏe" val="thời gian tận hưởng" vc={C.gold} size={34} />
      <Row t={t} at={a(0.7)} y={850} label="Giữ kỷ luật" val="không đánh mất mình" vc={C.gold} size={34} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.2} y={170} size={44} color="#3a2a55">4 thứ đều vững</Txt>
      <Txt t={t} at={a(0.15)} y={240} size={44} color="#c22f45">không cần cầu cạnh ai</Txt>
      <Pill t={t} at={a(0.55)} x={W / 2} y={360} color={C.hung} text="Bạn giữ được mấy việc?" size={44} />
    </>);
    default: return null;
  }
};

export const FourThingsExplainer: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>4 VIỆC ĐỀU VỮNG</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>không ai đánh gục được bạn</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Câu chuyện minh hoạ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
