/**
 * BossHrClip — the boss/HR comedy re-staged shot for shot like the reference clip: single close-ups of whoever speaks,
 * a red sunburst when someone explodes, paper cards (debt file, award, criteria, intern), the factory gate and the
 * production line, with running subtitles. Characters from pixel_cast2.py (2x detail): Hùng = boss, Lan = HR.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, Txt} from './StickExplainer';

const SPEAKER = ['hung','lan','hung','hung','lan','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung'];
const EXPR = ['angry','nervous','angry','angry','neutral','smug','angry','nervous','angry','nervous','angry','nervous','neutral','nervous','neutral','smug','shocked','smug','angry','neutral','shocked','neutral','shocked','shocked','angry'];
const CAPS: string[][] = [["Cô bị điên à? Tôi bảo cô cắt giảm chi phí,", "nâng cao hiệu quả làm việc.", "Ai bảo cô đi đuổi thằng Nam bên phòng thu hồi công nợ hả?"], ["Ơ… nhưng mà riêng tháng trước,", "anh ấy bị khách hàng khiếu nại tận mười bảy lần sếp ạ.", "Điểm hài lòng của khách hàng thấp nhất cả công ty luôn đấy ạ."], ["Cô để cho con nợ chấm KPI của thằng đòi nợ à?", "Nó đi đòi nợ người ta thì người ta khiếu nại nó chứ sao."], ["Năm ngoái, khách nợ công ty hai mươi tám tỷ,", "một mình nó đòi về được hai mươi mốt tỷ.", "Cô đuổi nó đi,", "khéo mấy hôm nữa đám con nợ còn mang bằng khen đến tận công ty tặng cô đấy."], ["Thế còn bác Bình bảo vệ,", "suốt ngày ngồi phơi nắng ngoài cổng ấy ạ.", "Em cũng cho nghỉ luôn rồi."], ["Hơn sáu mươi tuổi,", "cả ngày chả làm gì mà tháng nào cũng lĩnh hai mươi triệu.", "Em tuyển được một cậu trẻ khỏe hơn,", "đẹp trai lắm, có tám triệu một tháng thôi."], ["Trời ơi,", "cô có biết cả cái nhà xưởng này là của ai không?", "Của ông ấy đấy. Ông ấy về hưu,", "ở nhà buồn quá nên mới sang đây làm bảo vệ cho vui.", "Còn cả cái nhà xưởng này,", "ông ấy cho công ty mình dùng miễn phí."], ["À,", "thảo nào lúc đi bác ấy còn dặn em báo một tiếng với phòng kế toán."], ["Thì đấy,", "từ tháng sau người ta bắt đầu thu tiền thuê xưởng chứ còn gì nữa.", "Tôi bỏ có hai mươi triệu một tháng,", "thuê được cả cái nhà xưởng,", "người ta còn khuyến mại thêm một ông bảo vệ.", "Cô lại đi cắt ông bảo vệ làm cái gì?"], ["Thế…", "thế anh Tuấn bên bảo trì thì chắc là cho nghỉ được chứ ạ?", "Lương tháng bảy mươi triệu,", "mà cả năm ngoái sửa máy có đúng ba lần."], ["Cô phải cầu cho nó cả năm không phải sửa lần nào ấy.", "Mấy cái máy nhập khẩu kia,", "mỗi lần mời chuyên gia nước ngoài sang sửa là mất ba bốn trăm triệu.", "Dây chuyền mà dừng một ngày,", "công ty mất cả tỷ bạc. Thằng Tuấn nó sang,", "loay hoay nửa tiếng là xong."], ["Thì em thấy ngày thường anh ấy cũng có việc gì làm đâu."], ["Tôi trả tiền cho nó là để mua bảo hiểm cho cả cái dây chuyền sản xuất này.", "Thế cô mua bảo hiểm ô tô,", "cuối năm không đâm phát nào thì cô thấy phí tiền à?"], ["Bị khách khiếu nại cũng không được đuổi,", "lương cao cũng không được đuổi,", "cả ngày ngồi không cũng không được đuổi.", "Thế thì em biết đuổi ai bây giờ?"], ["Thì cô tìm cho tôi cái đứa nào làm ở công ty lâu năm rồi,", "lương thì rõ cao,", "đóng góp thì chẳng được bao nhiêu,", "suốt ngày chỉ thấy nói nhiều hơn làm ấy."], ["À,", "thế thì cả công ty mình chỉ có đúng một người thôi sếp ạ."], ["Ai?"], ["Thì chính là sếp đấy ạ."], ["Thôi!", "Thế cô không tìm được đứa nào không có quan hệ,", "không có chuyên môn,", "lại mới vào công ty hay sao?"], ["Có chứ ạ.", "Ngoài sếp ra thì còn có con bé Linh,", "thực tập sinh mới vào tuần trước ấy.", "Đến cái Excel còn chẳng biết dùng.", "Sáng nay em đuổi luôn rồi."], ["Hả? Thế lúc đi nó có nói gì không?"], ["Nó bảo nó về mách bố.", "Em còn mắng cho nó một trận cơ.", "Lớn đầu rồi đi làm mà cứ động tí là về mách bố mách mẹ,", "tưởng công ty này là của nhà mình chắc."], ["Trời ơi! Sắp là của nhà nó rồi đấy.", "Bố nó đang chuẩn bị rót một trăm tỷ vào công ty mình.", "Người ta cho con gái sang đây trước để làm quen với công việc."], ["Hả? Thế sao lại cho nó làm thực tập sinh ạ?"], ["Nó đến đây thực tập làm sếp mà."]];
// shot list per line: [fraction of the line, shot]
const SEQ: [number, string][][] = [
  [[0, 'HA'], [0.3, 'H']], [[0, 'L'], [0.35, 'debt'], [0.7, 'L']], [[0, 'HA'], [0.5, 'H']], [[0, 'H'], [0.58, 'award'], [0.88, 'H']],
  [[0, 'L'], [0.3, 'factory']], [[0, 'L']], [[0, 'HA'], [0.25, 'H'], [0.72, 'zero']], [[0, 'L']],
  [[0, 'HA'], [0.22, 'H'], [0.42, 'rent'], [0.66, 'guard'], [0.86, 'HA']], [[0, 'L']],
  [[0, 'HA'], [0.14, 'run'], [0.38, 'cost'], [0.58, 'stop'], [0.8, 'fix']], [[0, 'L']],
  [[0, 'H'], [0.55, 'car'], [0.85, 'H']], [[0, 'L'], [0.62, 'LA']], [[0, 'H'], [0.35, 'check']], [[0, 'L']], [[0, 'H']], [[0, 'L']],
  [[0, 'HA'], [0.4, 'H']], [[0, 'L'], [0.3, 'intern'], [0.6, 'excel'], [0.8, 'fired']], [[0, 'H']], [[0, 'L']], [[0, 'H']], [[0, 'L']], [[0, 'HA']],
];
const A = (f: string) => staticFile(`cast/boss-hr2/${f}.png`);
const px: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'};
const INK = '#16101f', PAPER = '#f6efdf', RED = '#e0303f', ORANGE = '#ff8a2a';

const Bust: React.FC<{who: string; e: string; open: boolean; ty: number; sc: number; t: number}> = ({who, e, open, ty, sc, t}) => {
  const bob = Math.round(Math.sin(t * 2.4)) * 4;
  return <Img src={A(`${who}_${e}_${open ? 1 : 0}`)} style={{...px, transformOrigin: '50% 100%', transform: `translateY(${ty + bob}px) scale(${sc})`}} />;
};
const Sunburst: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: `repeating-conic-gradient(from ${t * 12}deg at 50% 42%, #e8452a 0deg 9deg, #ff7a2a 9deg 18deg)`}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, rgba(255,214,120,.55) 0, rgba(255,214,120,0) 45%)'}} /></div>);
const Paper: React.FC<{t: number; children: React.ReactNode; w?: number}> = ({t, children, w = 640}) => {
  const s = interpolate(t, [0, 0.18, 0.28], [0.6, 1.06, 1], clamp);
  return <div style={{position: 'absolute', left: (W - w) / 2, top: 360, width: w, transform: `scale(${s}) rotate(-2deg)`, background: PAPER, border: `8px solid ${INK}`,
    boxShadow: `14px 16px 0 rgba(0,0,0,.45)`, padding: '34px 40px', fontFamily: T.sans, color: INK}}>{children}</div>;
};
const Head: React.FC<{who: string}> = ({who}) => (
  <div style={{width: 150, height: 170, border: `6px solid ${INK}`, background: '#7fb0e0', overflow: 'hidden', position: 'relative', flex: 'none'}}>
    <Img src={A(`${who}_neutral_0`)} style={{position: 'absolute', width: 540, height: 960, left: -195, top: -270, imageRendering: 'pixelated'}} /></div>);
const Title: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontWeight: 900, fontSize: 52, borderBottom: `6px solid ${ORANGE}`, paddingBottom: 12, marginBottom: 26}}>{children}</div>);
const Banner: React.FC<{t: number; text: string; color?: string}> = ({t, text, color = RED}) => {
  const s = interpolate(t, [0, 0.15, 0.25], [0.4, 1.1, 1], clamp);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center'}}>
    <div style={{transform: `scale(${s}) rotate(-3deg)`, background: color, color: '#fff', border: `8px solid ${INK}`, fontFamily: T.sans, fontWeight: 900, fontSize: 92, padding: '10px 44px', boxShadow: '12px 12px 0 rgba(0,0,0,.4)'}}>{text}</div></div>;
};
const Screen: React.FC<{text: string; red?: boolean}> = ({text, red}) => (
  <div style={{position: 'absolute', left: 140, right: 140, top: 250, height: 150, background: '#141a26', border: `8px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
    fontFamily: T.sans, fontWeight: 900, fontSize: 70, color: '#fff'}}><div style={{width: 56, height: 56, borderRadius: 30, background: red ? '#ff4a5a' : '#3fe08f', boxShadow: `0 0 30px ${red ? '#ff4a5a' : '#3fe08f'}`}} />{text}</div>);
const Office: React.FC<{dim?: boolean}> = ({dim}) => (<><Img src={A('office')} style={px} />{dim && <div style={{position: 'absolute', inset: 0, background: 'rgba(8,10,24,.55)'}} />}</>);

const CarScene: React.FC<{t: number}> = ({t}) => {
  const x = interpolate(t, [0, 3], [-420, 1100], clamp);
  return (<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#8fd3ff, #ffe9b8 62%)'}}>
    <div style={{position: 'absolute', left: 720, top: 220, width: 200, height: 200, borderRadius: 100, background: '#ffe27a', border: '10px solid #fff3b0'}} />
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}} shapeRendering="crispEdges">
      <polygon points="0,1100 260,760 520,1100" fill="#7fa6b8" /><polygon points="360,1100 700,700 1080,1100" fill="#6a93a8" />
      <rect x="0" y="1100" width="1080" height="820" fill="#5a9a5a" /><rect x="0" y="1180" width="1080" height="260" fill="#3a3f4a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 40} y="1300" width="140" height="20" fill="#f4f1ea" />)}
      <g transform={`translate(${x},1060)`}><rect x="0" y="80" width="400" height="120" fill={INK} /><rect x="8" y="88" width="384" height="104" fill="#ff8a2a" />
        <rect x="80" y="10" width="220" height="90" fill={INK} /><rect x="90" y="18" width="200" height="74" fill="#ff8a2a" /><rect x="104" y="28" width="80" height="56" fill="#bfe6ff" /><rect x="196" y="28" width="80" height="56" fill="#bfe6ff" />
        <rect x="8" y="88" width="384" height="16" fill="#ffb066" /><circle cx="90" cy="200" r="46" fill={INK} /><circle cx="90" cy="200" r="22" fill="#c7ccd6" /><circle cx="310" cy="200" r="46" fill={INK} /><circle cx="310" cy="200" r="22" fill="#c7ccd6" /></g>
    </svg></div>);
};

const Shot: React.FC<{k: number; shot: string; t: number; st: number; d: number}> = ({k, shot, t, st, d}) => {
  const who = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const e = EXPR[k];
  const lt = t - st;
  switch (shot) {
    case 'H': case 'L': {const w = shot === 'H' ? 'hung' : 'lan';
      return (<><Office /><Bust who={w} e={w === who ? e : 'neutral'} open={w === who && talk} ty={40} sc={1.3} t={t} /><Img src={A('desk')} style={px} /></>);}
    case 'HA': case 'LA': {const w = shot === 'HA' ? 'hung' : 'lan'; const s = interpolate(lt, [0, 0.2], [1.55, 1.7], clamp);
      return (<><Sunburst t={t} /><Bust who={w} e="angry" open={talk} ty={450} sc={s} t={t * 3} /></>);}
    case 'debt': {const n = Math.round(interpolate(lt, [0.3, 1.2], [13, 17], clamp));
      return (<><Office dim /><Paper t={lt}><Title>THU HỒI CÔNG NỢ</Title>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}><Head who="binh" /><div><div style={{fontSize: 60, fontWeight: 900}}>NAM</div><div style={{fontSize: 34}}>Khiếu nại</div></div></div>
        <div style={{fontSize: 120, fontWeight: 900, color: RED, textAlign: 'center', marginTop: 20}}>{n} lần</div></Paper></>);}
    case 'award': return (<><Office dim /><Paper t={lt}><div style={{fontWeight: 900, fontSize: 64, textAlign: 'center'}}>BẰNG KHEN</div>
      <div style={{fontSize: 34, textAlign: 'center', margin: '18px 0'}}>Trân trọng trao tặng</div>
      <div style={{fontSize: 80, fontWeight: 900, color: RED, textAlign: 'center'}}>PHÒNG HR</div>
      <div style={{fontSize: 32, textAlign: 'center', marginTop: 24}}>Hội con nợ</div><div style={{fontSize: 60, textAlign: 'center', transform: 'rotate(-8deg)'}}>~∿~</div></Paper></>);
    case 'factory': case 'zero': case 'rent': case 'guard': return (<><Img src={A('factory')} style={px} />
      {shot !== 'rent' && <Bust who="binh" e={shot === 'factory' ? 'smug' : 'neutral'} open={false} ty={300} sc={1.15} t={t} />}
      {shot === 'zero' && <Banner t={lt} text="0 ĐỒNG" />}{shot === 'rent' && <Banner t={lt} text="20 TRIỆU" color={ORANGE} />}{shot === 'guard' && <Banner t={lt} text="+1 BẢO VỆ" color="#2a8a5a" />}</>);
    case 'run': case 'cost': case 'stop': case 'fix': {const stop = shot === 'stop' || shot === 'fix';
      return (<><Img src={A(stop && shot === 'stop' ? 'line_stop' : 'line_run')} style={{...px, transform: shot === 'stop' ? 'none' : `translateY(${Math.round(Math.sin(t * 20)) * 4}px)`}} />
        <Screen text={shot === 'run' ? 'ĐANG CHẠY' : shot === 'cost' ? '300–400 TR' : shot === 'stop' ? '−1 TỶ' : '30 PHÚT'} red={shot === 'stop'} /></>);}
    case 'car': return <CarScene t={lt} />;
    case 'check': {const items = ['Lâu năm', 'Lương cao', 'Đóng góp ít', 'Nói nhiều'];
      return (<><Office dim /><Paper t={lt}><Title>TIÊU CHÍ</Title>{items.map((it, i) => {const on = lt > 0.6 + i * (d - st) * 0.18;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, fontSize: 48, fontWeight: 700, margin: '14px 0'}}>
          <div style={{width: 56, height: 56, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED, fontSize: 56, fontWeight: 900}}>{on ? '✓' : ''}</div>{it}</div>;})}</Paper></>);}
    case 'intern': case 'excel': case 'fired': return (<><Office dim /><Paper t={shot === 'intern' ? lt : 1}><Title>THỰC TẬP SINH</Title>
      <div style={{display: 'flex', gap: 30, alignItems: 'center'}}><Head who="lan" /><div><div style={{fontSize: 60, fontWeight: 900}}>LINH</div><div style={{fontSize: 34}}>Tuần đầu</div></div></div>
      {shot !== 'intern' && <div style={{marginTop: 26, border: `5px solid ${INK}`, display: 'flex', fontSize: 44, fontFamily: 'monospace'}}><div style={{padding: '8px 20px', borderRight: `5px solid ${INK}`}}>fx</div><div style={{padding: '8px 20px', color: RED, fontWeight: 900}}>#REF!</div></div>}
      {shot === 'fired' && <div style={{position: 'absolute', right: 30, bottom: 40, transform: `rotate(-14deg) scale(${interpolate(lt, [0, 0.15, 0.25], [2, 0.9, 1], clamp)})`, border: `8px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 76, padding: '6px 24px'}}>CHO NGHỈ</div>}
    </Paper></>);
    default: return <Office />;
  }
};

const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {acc += ch[i].length; if (t / d < acc / tot) break;}
  const txt = ch[Math.min(i, ch.length - 1)] || ''; const lan = SPEAKER[k] === 'lan';
  return (<div style={{position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', fontFamily: T.sans}}>
    <div style={{fontSize: 30, fontWeight: 800, color: lan ? '#3fe08f' : '#4aa9ff', marginBottom: 8}}>{lan ? 'Lan (HR)' : 'Sếp Hùng'}</div>
    <div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.25, color: lan ? '#ffb347' : '#ffffff', textShadow: '0 4px 0 #000, 0 0 12px #000'}}>{txt}</div></div>);
};

export const BossHrClip: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'H']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#050a1c'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} t={local} st={seq[si][0] * d} d={d} />}
      {inEnd && (<><Sunburst t={et} /><Bust who="hung" e="smug" open={false} ty={450} sc={1.7} t={et} />
        <Txt t={et} at={0.2} y={180} size={96} color="#ffffff">THỰC TẬP</Txt><Txt t={et} at={0.5} y={300} size={110} color="#ffe27a">LÀM SẾP</Txt></>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 520, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.85) 30%, rgba(5,10,28,.95) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Tiểu phẩm hài minh hoạ<br />Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
