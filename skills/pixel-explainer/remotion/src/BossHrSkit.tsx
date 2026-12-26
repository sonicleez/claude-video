/**
 * BossHrSkit — office comedy as a dialogue: Hùng (boss, right) scolds Lan (HR, left) for cutting the wrong people.
 * Night office with a big city window (as in the reference), plus cut-aways: the factory gate and the production line.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill} from './StickExplainer';

const RED = '#ff5d6c', GREEN = '#3fe08f', LAN = '#3fe08f', HUNG = '#4aa9ff', GOLD = '#ffd34d';
const SPEAKER = ['hung','lan','hung','hung','lan','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung'];
// shot per line: which set + who is on screen, and the face they make
const SHOT: [string, string][] = [
  ['hung','angry'], ['lan','nervous'], ['hung','angry'], ['hung','angry'], ['factory','smug'], ['lan','smug'], ['factory','neutral'],
  ['lan','nervous'], ['hung','angry'], ['lan','nervous'], ['line',''], ['lan','nervous'], ['hung','neutral'], ['lan','nervous'],
  ['hung','neutral'], ['lan','smug'], ['hung','shocked'], ['lan','smug'], ['hung','angry'], ['lan','neutral'], ['hung','shocked'],
  ['lan','neutral'], ['hung','shocked'], ['lan','shocked'], ['hung','neutral'],
];
const CAST = (f: string) => staticFile(`cast/boss-hr2/${f}.png`);
const px: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'};

// [lan face, hung face] per line in the two-shot; inset cut-away for factory / line
const FACE: [string, string][] = [
  ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','angry'], ['smug','neutral'], ['smug','shocked'], ['nervous','angry'],
  ['nervous','angry'], ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','neutral'], ['nervous','neutral'], ['nervous','neutral'],
  ['neutral','neutral'], ['smug','neutral'], ['smug','shocked'], ['smug','shocked'], ['nervous','angry'], ['neutral','neutral'], ['neutral','shocked'],
  ['neutral','shocked'], ['shocked','shocked'], ['shocked','neutral'], ['shocked','neutral'],
];
const Inset: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const shot = SHOT[k]?.[0]; if (shot !== 'factory' && shot !== 'line') return null;
  const o = interpolate(t, [0, 0.3], [0, 1], clamp);
  const stop = shot === 'line' && t / d > 0.45;
  return (<div style={{position: 'absolute', left: 290, top: 400, width: 500, height: 360, overflow: 'hidden', border: '8px solid #16101f', outline: '6px solid #ffd34d', borderRadius: 18, opacity: o, transform: `scale(${0.92 + 0.08 * o})`}}>
    <div style={{position: 'absolute', left: shot === 'factory' ? -128 : -74, top: shot === 'factory' ? -520 : -372, width: W, height: H, transformOrigin: '0 0', transform: `scale(${shot === 'factory' ? 0.7 : 0.6})`}}>
      <Img src={CAST(shot === 'factory' ? 'factory' : stop ? 'line_stop' : 'line_run')} style={px} />
      {shot === 'factory' && <Img src={CAST(`binh_${k === 5 ? 'neutral' : 'smug'}_0`)} style={{...px, transformOrigin: '50% 100%', transform: `translateY(${280 + Math.round(Math.sin(t * 2.4)) * 5}px) scale(1.25)`}} />}
    </div></div>);
};
const World: React.FC<{k: number; t: number; d: number; inEnd: boolean; et: number}> = ({k, t, d, inEnd, et}) => {
  const [lf, hf] = inEnd ? ['smug', 'shocked'] : (FACE[k] || ['neutral', 'neutral']);
  const spk = inEnd ? '' : SPEAKER[k];
  const mouth = Math.floor(t * 8) % 2 === 1 && t < d - 0.25;
  const bust = (who: string, e: string, dx: number) => {
    const me = spk === who; const bob = Math.round(Math.sin(t * 2.4 + (who === 'lan' ? 0 : 1.7))) * 4;
    const shake = me && e === 'angry' && t < 0.5 ? Math.round(Math.sin(t * 60) * 2) * 4 : 0;
    return <Img src={CAST(`${who}_${e}_${me && mouth ? 1 : 0}`)} style={{...px, transformOrigin: '50% 100%', filter: me || !spk ? 'none' : 'brightness(0.82)',
      transform: `translate(${dx + shake}px, ${bob}px) scale(${me ? 0.84 : 0.8})`}} />;
  };
  return (<><Img src={CAST('office')} style={px} />{bust('lan', lf, -262)}{bust('hung', hf, 262)}<Img src={CAST('desk')} style={px} />
    {!inEnd && <Inset k={k} t={t} d={d} />}</>);
};

const Speaker: React.FC<{k: number; t: number}> = ({k, t}) => {
  const who = SPEAKER[k]; if (!who) return null;
  const lan = who === 'lan'; const o = interpolate(t, [0, 0.25], [0, 1], clamp);
  return <div style={{position: 'absolute', top: 1660, [lan ? 'left' : 'right']: 60, opacity: o, background: lan ? LAN : HUNG, color: '#0b1230',
    fontFamily: T.sans, fontWeight: 800, fontSize: 40, padding: '10px 28px', borderRadius: 40, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{lan ? 'Lan (HR)' : 'Sếp Hùng'}</div>;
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
    case 0: return (<><Pill t={t} at={0.2} x={W / 2} y={190} color={RED} text="CÔ BỊ ĐIÊN À?!" size={56} />
      <Txt t={t} at={a(0.55)} y={300} size={40} color="#ffffff">Ai bảo đuổi Nam · thu hồi công nợ?</Txt></>);
    case 1: return (<Card t={t} at={0.3} x={W / 2} y={170} top="THU HỒI CÔNG NỢ" lines={['NAM', 'khiếu nại 17 lần']} color={RED} />);
    case 2: return (<><Txt t={t} at={0.2} y={190} size={46} color="#ffffff">Con nợ chấm KPI</Txt>
      <Pill t={t} at={a(0.3)} x={W / 2} y={290} color={RED} text="của người đòi nợ?!" size={46} /></>);
    case 3: return (<><Row t={t} at={0.3} y={180} label="Khách nợ công ty" val="28 tỷ" vc={RED} />
      <Row t={t} at={a(0.3)} y={290} label="Một mình Nam đòi về" val="21 tỷ" vc={GREEN} />
      <Txt t={t} at={a(0.7)} y={410} size={36} color={GOLD}>con nợ mang bằng khen tặng cô</Txt></>);
    case 4: return (<><Txt t={t} at={0.2} y={190} size={46} color="#ffffff">Bác Bình bảo vệ</Txt>
      <Pill t={t} at={a(0.5)} x={W / 2} y={290} color={LAN} dark text="Em cho nghỉ luôn rồi" size={44} /></>);
    case 5: return (<><Row t={t} at={0.2} y={180} label="Bác Bình · hơn 60 tuổi" val="20 tr" vc={RED} />
      <Row t={t} at={a(0.45)} y={290} label="Cậu trẻ, đẹp trai" val="8 tr" vc={GREEN} /></>);
    case 6: return (<><Txt t={t} at={0.3} y={190} size={44} color="#ffffff">Nhà xưởng là của bác ấy</Txt>
      <Pill t={t} at={a(0.7)} x={W / 2} y={290} color={GOLD} dark text="cho dùng 0 ĐỒNG" size={50} /></>);
    case 7: return (<Txt t={t} at={0.3} y={200} size={40} color="#ffffff">“Nhớ báo một tiếng với kế toán”</Txt>);
    case 8: return (<Card t={t} at={0.4} x={W / 2} y={170} top="20 TRIỆU / THÁNG" lines={['thuê cả nhà xưởng', '+ tặng 1 ông bảo vệ']} color={GREEN} />);
    case 9: return (<><Row t={t} at={0.3} y={180} label="Anh Tuấn bảo trì" val="70 tr/tháng" vc={RED} />
      <Row t={t} at={a(0.55)} y={290} label="Cả năm sửa máy" val="3 lần" vc={GOLD} /></>);
    case 10: return (<><Row t={t} at={0.2} y={150} label="Mời chuyên gia nước ngoài" val="300–400 tr" vc={RED} size={34} />
      <Row t={t} at={a(0.45)} y={240} label="Dây chuyền dừng 1 ngày" val="−1 tỷ" vc={RED} size={34} />
      <Row t={t} at={a(0.75)} y={330} label="Tuấn loay hoay" val="30 phút" vc={GREEN} size={34} /></>);
    case 11: return (<Txt t={t} at={0.2} y={200} size={40} color="#ffffff">“Ngày thường có làm gì đâu…”</Txt>);
    case 12: return (<><Pill t={t} at={0.3} x={W / 2} y={190} color={GOLD} dark text="Lương Tuấn = BẢO HIỂM" size={48} />
      <Txt t={t} at={a(0.55)} y={300} size={38} color="#ffffff">không đâm xe thì phí tiền à?</Txt></>);
    case 13: return (<><Row t={t} at={0.2} y={170} label="Bị khiếu nại" val="không được đuổi" vc={RED} size={34} />
      <Row t={t} at={a(0.25)} y={270} label="Lương cao" val="không được đuổi" vc={RED} size={34} />
      <Row t={t} at={a(0.5)} y={370} label="Ngồi không" val="không được đuổi" vc={RED} size={34} />
      <Txt t={t} at={a(0.8)} y={480} size={44} color={GOLD}>Đuổi ai bây giờ?</Txt></>);
    case 14: return (<Card t={t} at={0.3} x={W / 2} y={170} top="TIÊU CHÍ" lines={['lâu năm · lương cao', 'đóng góp ít · nói nhiều']} color={GOLD} />);
    case 15: return (<Txt t={t} at={0.3} y={200} size={46} color="#ffffff">Chỉ có đúng 1 người</Txt>);
    case 16: return (<Pill t={t} at={0.1} x={W / 2} y={220} color={HUNG} dark text="AI?" size={70} />);
    case 17: return (<Txt t={t} at={0.3} y={230} size={84} color={GOLD}>CHÍNH LÀ SẾP</Txt>);
    case 18: return (<Txt t={t} at={0.3} y={200} size={36} color="#ffffff">Không quan hệ · không chuyên môn · mới vào</Txt>);
    case 19: return (<><Card t={t} at={0.3} x={W / 2} y={160} top="THỰC TẬP SINH" lines={['LINH', 'vào tuần trước']} color={HUNG} />
      <Pill t={t} at={a(0.75)} x={W / 2} y={430} color={RED} text="Sáng nay em đuổi rồi" size={42} /></>);
    case 20: return (<Pill t={t} at={0.2} x={W / 2} y={220} color={HUNG} dark text="Nó có nói gì không?" size={46} />);
    case 21: return (<><Txt t={t} at={0.2} y={190} size={50} color="#ffffff">“Em về mách bố”</Txt>
      <Txt t={t} at={a(0.6)} y={280} size={36} color={GOLD}>tưởng công ty nhà mình chắc</Txt></>);
    case 22: return (<><Row t={t} at={0.3} y={180} label="Bố Linh sắp rót vốn" val="100 tỷ" vc={GOLD} />
      <Pill t={t} at={a(0.25)} x={W / 2} y={310} color={RED} text="Sắp là công ty nhà nó!" size={44} /></>);
    case 23: return (<Pill t={t} at={0.2} x={W / 2} y={220} color={LAN} dark text="Sao lại làm thực tập sinh?" size={44} />);
    case 24: return (<><Txt t={t} at={0.2} y={200} size={50} color="#ffffff">Thực tập…</Txt>
      <Txt t={t} at={a(0.4)} y={300} size={84} color={GOLD}>LÀM SẾP</Txt></>);
    default: return null;
  }})();
  return <>{body}<Speaker k={k} t={t} /></>;
};

export const BossHrSkit: React.FC<ExProps> = (p) => {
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
        <Txt t={et} at={0.2} y={680} size={84} color={C.gold}>THỰC TẬP LÀM SẾP</Txt>
        <Txt t={et} at={0.8} y={800} size={60} color={C.ink}>đừng đuổi nhầm người</Txt>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.7) 50%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Tiểu phẩm hài minh hoạ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
