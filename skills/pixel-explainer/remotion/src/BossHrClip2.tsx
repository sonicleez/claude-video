/**
 * BossHrClip2 — the "Cắt giảm nhân sự" skit staged like the user's reference cut: Hùng (boss, right) and Lan (HR, left)
 * share the desk with name tags, the header stays on screen, and cut-aways illustrate each point (Nam the debt
 * collector, the award from debtors, the old and the young guard, the free factory, the line, the car, the criteria,
 * intern Linh, the 100-billion investment). Characters from pixel_cast2.py.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, C, clamp, Txt} from './StickExplainer';

const SPEAKER = ['hung','lan','hung','hung','lan','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung'];
const EXPR = ['angry','nervous','angry','angry','neutral','smug','angry','nervous','angry','nervous','angry','nervous','neutral','nervous','neutral','smug','shocked','smug','angry','neutral','shocked','neutral','shocked','shocked','angry'];
const FACE: [string, string][] = [
  ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','angry'], ['smug','neutral'], ['smug','shocked'], ['nervous','angry'],
  ['nervous','angry'], ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','neutral'], ['nervous','neutral'], ['nervous','neutral'],
  ['neutral','neutral'], ['smug','neutral'], ['smug','shocked'], ['smug','shocked'], ['nervous','angry'], ['neutral','neutral'], ['neutral','shocked'],
  ['neutral','shocked'], ['shocked','shocked'], ['shocked','neutral'], ['shocked','neutral'],
];
const CAPS: string[][] = [["Cô bị điên à? Tôi bảo cô cắt giảm chi phí,", "nâng cao hiệu quả làm việc.", "Ai bảo cô đi đuổi thằng Nam bên phòng thu hồi công nợ hả?"], ["Ơ… nhưng mà riêng tháng trước,", "anh ấy bị khách hàng khiếu nại tận mười bảy lần sếp ạ.", "Điểm hài lòng của khách hàng thấp nhất cả công ty luôn đấy ạ."], ["Cô để cho con nợ chấm KPI của thằng đòi nợ à?", "Nó đi đòi nợ người ta thì người ta khiếu nại nó chứ sao."], ["Năm ngoái, khách nợ công ty hai mươi tám tỷ,", "một mình nó đòi về được hai mươi mốt tỷ.", "Cô đuổi nó đi,", "khéo mấy hôm nữa đám con nợ còn mang bằng khen đến tận công ty tặng cô đấy."], ["Thế còn bác Bình bảo vệ,", "suốt ngày ngồi phơi nắng ngoài cổng ấy ạ.", "Em cũng cho nghỉ luôn rồi."], ["Hơn sáu mươi tuổi,", "cả ngày chả làm gì mà tháng nào cũng lĩnh hai mươi triệu.", "Em tuyển được một cậu trẻ khỏe hơn,", "đẹp trai lắm, có tám triệu một tháng thôi."], ["Trời ơi,", "cô có biết cả cái nhà xưởng này là của ai không?", "Của ông ấy đấy. Ông ấy về hưu,", "ở nhà buồn quá nên mới sang đây làm bảo vệ cho vui.", "Còn cả cái nhà xưởng này,", "ông ấy cho công ty mình dùng miễn phí."], ["À,", "thảo nào lúc đi bác ấy còn dặn em báo một tiếng với phòng kế toán."], ["Thì đấy,", "từ tháng sau người ta bắt đầu thu tiền thuê xưởng chứ còn gì nữa.", "Tôi bỏ có hai mươi triệu một tháng,", "thuê được cả cái nhà xưởng,", "người ta còn khuyến mại thêm một ông bảo vệ.", "Cô lại đi cắt ông bảo vệ làm cái gì?"], ["Thế…", "thế anh Tuấn bên bảo trì thì chắc là cho nghỉ được chứ ạ?", "Lương tháng bảy mươi triệu,", "mà cả năm ngoái sửa máy có đúng ba lần."], ["Cô phải cầu cho nó cả năm không phải sửa lần nào ấy.", "Mấy cái máy nhập khẩu kia,", "mỗi lần mời chuyên gia nước ngoài sang sửa là mất ba bốn trăm triệu.", "Dây chuyền mà dừng một ngày,", "công ty mất cả tỷ bạc. Thằng Tuấn nó sang,", "loay hoay nửa tiếng là xong."], ["Thì em thấy ngày thường anh ấy cũng có việc gì làm đâu."], ["Tôi trả tiền cho nó là để mua bảo hiểm cho cả cái dây chuyền sản xuất này.", "Thế cô mua bảo hiểm ô tô,", "cuối năm không đâm phát nào thì cô thấy phí tiền à?"], ["Bị khách khiếu nại cũng không được đuổi,", "lương cao cũng không được đuổi,", "cả ngày ngồi không cũng không được đuổi.", "Thế thì em biết đuổi ai bây giờ?"], ["Thì cô tìm cho tôi cái đứa nào làm ở công ty lâu năm rồi,", "lương thì rõ cao,", "đóng góp thì chẳng được bao nhiêu,", "suốt ngày chỉ thấy nói nhiều hơn làm ấy."], ["À,", "thế thì cả công ty mình chỉ có đúng một người thôi sếp ạ."], ["Ai?"], ["Thì chính là sếp đấy ạ."], ["Thôi!", "Thế cô không tìm được đứa nào không có quan hệ,", "không có chuyên môn,", "lại mới vào công ty hay sao?"], ["Có chứ ạ.", "Ngoài sếp ra thì còn có con bé Linh,", "thực tập sinh mới vào tuần trước ấy.", "Đến cái Excel còn chẳng biết dùng.", "Sáng nay em đuổi luôn rồi."], ["Hả? Thế lúc đi nó có nói gì không?"], ["Nó bảo nó về mách bố.", "Em còn mắng cho nó một trận cơ.", "Lớn đầu rồi đi làm mà cứ động tí là về mách bố mách mẹ,", "tưởng công ty này là của nhà mình chắc."], ["Trời ơi! Sắp là của nhà nó rồi đấy.", "Bố nó đang chuẩn bị rót một trăm tỷ vào công ty mình.", "Người ta cho con gái sang đây trước để làm quen với công việc."], ["Hả? Thế sao lại cho nó làm thực tập sinh ạ?"], ["Nó đến đây thực tập làm sếp mà."]];
// shot list per line: [fraction, shot, sticker?]
const SEQ: [number, string, string?][][] = [
  [[0, 'two']], [[0, 'two', 'KHIẾU NẠI 17 LẦN']], [[0, 'two']], [[0, 'nam'], [0.6, 'award']],
  [[0, 'old']], [[0, 'old'], [0.5, 'young']], [[0, 'HA', 'NHÀ XƯỞNG LÀ CỦA ÔNG ẤY!'], [0.45, 'rent0']], [[0, 'two']],
  [[0, 'two'], [0.3, 'rent20']], [[0, 'two', '70 TRIỆU · SỬA 3 LẦN/NĂM']], [[0, 'run'], [0.5, 'stop'], [0.8, 'fix']], [[0, 'two']],
  [[0, 'car']], [[0, 'two', 'KHIẾU NẠI ✗|LƯƠNG CAO ✗|NGỒI KHÔNG ✗']], [[0, 'check']], [[0, 'two']], [[0, 'two']], [[0, 'two']],
  [[0, 'two']], [[0, 'intern']], [[0, 'two']], [[0, 'two']], [[0, 'invest']], [[0, 'two', '?!']], [[0, 'HA', 'THỰC TẬP LÀM SẾP!']],
];
const A = (f: string) => staticFile(`cast/boss-hr2/${f}.png`);
const px: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'};
const INK = '#16101f', PAPER = '#f6efdf', RED = '#e0303f', ORANGE = '#ff8a2a', GREEN = '#2fbf71';

const Bust: React.FC<{who: string; e: string; open: boolean; ty: number; sc: number; t: number}> = ({who, e, open, ty, sc, t}) => {
  const bob = Math.round(Math.sin(t * 2.4)) * 4;
  return <Img src={A(`${who}_${e}_${open ? 1 : 0}`)} style={{...px, transformOrigin: '50% 100%', transform: `translateY(${ty + bob}px) scale(${sc})`}} />;
};
const Sunburst: React.FC<{t: number; a?: string; b?: string}> = ({t, a = '#e8452a', b = '#ff7a2a'}) => (
  <div style={{position: 'absolute', inset: 0, background: `repeating-conic-gradient(from ${t * 12}deg at 50% 42%, ${a} 0deg 9deg, ${b} 9deg 18deg)`}}>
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
  <div style={{position: 'absolute', left: 70, right: 70, top: 250, height: 150, background: '#141a26', border: `8px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
    fontFamily: T.sans, fontWeight: 900, fontSize: 54, color: '#fff', whiteSpace: 'nowrap'}}><div style={{width: 56, height: 56, borderRadius: 30, background: red ? '#ff4a5a' : '#3fe08f', boxShadow: `0 0 30px ${red ? '#ff4a5a' : '#3fe08f'}`}} />{text}</div>);
const Office: React.FC<{dim?: boolean}> = ({dim}) => (<><Img src={A('office')} style={px} />{dim && <div style={{position: 'absolute', inset: 0, background: 'rgba(8,10,24,.55)'}} />}</>);

const CarScene: React.FC<{t: number}> = ({t}) => {
  const x = ((t * 260) % 1700) - 450;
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


const Tag: React.FC<{text: string; x: number; y: number; color: string}> = ({text, x, y, color}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', background: color, color: '#0b1230', border: `5px solid ${INK}`, fontFamily: T.sans, fontWeight: 900, fontSize: 34, padding: '4px 20px', whiteSpace: 'nowrap'}}>{text}</div>);
const Sticker: React.FC<{t: number; text: string; x: number; y: number; rot?: number}> = ({t, text, x, y, rot = -4}) => {
  const s = interpolate(t, [0, 0.15, 0.25], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${s}) rotate(${rot}deg)`, background: RED, color: '#fff', border: `6px solid ${INK}`, fontFamily: T.sans, fontWeight: 900, fontSize: 46, padding: '6px 22px', whiteSpace: 'nowrap', boxShadow: '8px 8px 0 rgba(0,0,0,.4)'}}>{text}</div>;
};
const Two: React.FC<{k: number; t: number; d: number; sticker?: string; lt: number}> = ({k, t, d, sticker, lt}) => {
  const [lf, hf] = FACE[k] || ['neutral', 'neutral']; const spk = SPEAKER[k];
  const mouth = Math.floor(t * 8) % 2 === 1 && t < d - 0.25;
  const bust = (who: string, e: string, dx: number) => {
    const me = spk === who; const bob = Math.round(Math.sin(t * 2.4 + (who === 'lan' ? 0 : 1.7))) * 4;
    const shake = me && e === 'angry' && t < 0.5 ? Math.round(Math.sin(t * 60) * 2) * 4 : 0;
    return <Img src={A(`${who}_${e}_${me && mouth ? 1 : 0}`)} style={{...px, transformOrigin: '50% 100%', filter: me ? 'none' : 'brightness(0.84)',
      transform: `translate(${dx + shake}px, ${-80 + bob}px) scale(${me ? 0.66 : 0.63})`}} />;
  };
  const parts = sticker ? sticker.split('|') : [];
  return (<><Img src={A('office')} style={px} />{bust('lan', lf, -250)}{bust('hung', hf, 250)}<Img src={A('desk')} style={px} />
    <Tag text="LAN · HR" x={290} y={1500} color="#3fe08f" /><Tag text="SẾP HÙNG" x={790} y={1500} color="#4aa9ff" />
    {parts.map((s, i) => <Sticker key={i} t={lt - i * 0.5} text={s} x={540} y={470 + i * 110} rot={i % 2 ? 3 : -4} />)}</>);
};
const Factory: React.FC<{t: number; who?: string; e?: string}> = ({t, who, e = 'smug'}) => (<><Img src={A('factory')} style={px} />{who && <Bust who={who} e={e} open={false} ty={60} sc={0.85} t={t} />}</>);
const Board: React.FC<{t: number; text: string; sub?: string; color?: string}> = ({t, text, sub, color = ORANGE}) => {
  const s = interpolate(t, [0, 0.15, 0.25], [0.4, 1.08, 1], clamp);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${s})`}}>
    <div style={{background: color, color: '#fff', border: `8px solid ${INK}`, fontFamily: T.sans, fontWeight: 900, fontSize: 64, padding: '10px 36px', boxShadow: '10px 10px 0 rgba(0,0,0,.4)'}}>{text}</div>
    {sub && <div style={{marginTop: 18, background: PAPER, color: INK, border: `5px solid ${INK}`, fontFamily: T.sans, fontWeight: 800, fontSize: 36, padding: '6px 22px'}}>{sub}</div>}</div>;
};

const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; st: number; d: number}> = ({k, shot, sticker, t, st, d}) => {
  const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const lt = t - st;
  switch (shot) {
    case 'two': return <Two k={k} t={t} d={d} sticker={sticker} lt={lt} />;
    case 'HA': return (<><Sunburst t={t} /><Bust who="hung" e="angry" open={talk} ty={-40} sc={interpolate(lt, [0, 0.2], [0.9, 0.97], clamp)} t={t * 3} />
      {sticker && <Board t={lt} text={sticker} color={RED} />}</>);
    case 'nam': {const got = interpolate(lt, [0.3, 2], [0, 21], clamp);
      return (<><Img src={A('office')} style={px} /><div style={{position: 'absolute', inset: 0, background: 'rgba(8,10,24,.5)'}} />
        <Bust who="nam" e="nervous" open={false} ty={60} sc={0.85} t={t} />
        <Paper t={lt} w={520}><div style={{fontSize: 40, fontWeight: 900, color: RED}}>Khiếu nại: 17</div>
          <div style={{fontSize: 34, marginTop: 12}}>Đòi về</div>
          <div style={{height: 40, border: `5px solid ${INK}`, marginTop: 8}}><div style={{height: '100%', width: `${got / 28 * 100}%`, background: GREEN}} /></div>
          <div style={{fontSize: 52, fontWeight: 900, textAlign: 'center', marginTop: 10}}>{Math.round(got)} / 28 tỷ</div></Paper>
        <Tag text="ANH NAM · THU HỒI CÔNG NỢ" x={540} y={1560} color="#ffd34d" /></>);}
    case 'award': return (<><Sunburst t={t} a="#d8324a" b="#f0566a" /><Bust who="lan" e="shocked" open={false} ty={-40} sc={0.95} t={t} />
      <Board t={lt} text="Con nợ tặng bằng khen" sub="Trân trọng trao tặng PHÒNG HR" color={ORANGE} /></>);
    case 'old': return (<><Factory t={t} who="binh" e="smug" /><Board t={lt} text="PHƠI NẮNG CẢ NGÀY" sub="BÁC BÌNH · 60+ · 20 TRIỆU" /></>);
    case 'young': return (<><Factory t={t} who="tre" e="smug" /><Board t={lt} text="TIẾT KIỆM 12 TRIỆU" sub="CẬU TRẺ ĐẸP TRAI · 8 TRIỆU" color={GREEN} /></>);
    case 'rent0': return (<><Factory t={t} who="binh" e="neutral" /><Board t={lt} text="TIỀN THUÊ: 0 ĐỒNG" sub="Ông chủ xưởng làm bảo vệ cho vui" color={GREEN} /></>);
    case 'rent20': return (<><Factory t={t} who="binh" e="smug" /><Board t={lt} text="TIỀN THUÊ: 20 TRIỆU/THÁNG" sub="+ tặng kèm 1 ông bảo vệ" color={ORANGE} /></>);
    case 'run': case 'stop': case 'fix': return (<><Img src={A(shot === 'stop' ? 'line_stop' : 'line_run')} style={{...px, transform: shot === 'stop' ? 'none' : `translateY(${Math.round(Math.sin(t * 20)) * 4}px)`}} />
      <Screen text={shot === 'run' ? 'ĐANG CHẠY' : shot === 'stop' ? 'DỪNG 1 NGÀY: −1 TỶ' : 'TUẤN SỬA: 30 PHÚT'} red={shot === 'stop'} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center'}}><span style={{background: PAPER, color: INK, border: `5px solid ${INK}`, fontFamily: T.sans, fontWeight: 800, fontSize: 38, padding: '6px 22px'}}>Chuyên gia ngoài: 300–400 triệu</span></div></>);
    case 'car': return (<><CarScene t={lt} />
      <div style={{position: 'absolute', left: 390, top: 520, width: 300, height: 340, background: GREEN, border: `10px solid ${INK}`, borderRadius: '30px 30px 150px 150px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 150, fontWeight: 900, fontFamily: T.sans}}>✓</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center'}}><span style={{background: PAPER, color: INK, border: `5px solid ${INK}`, fontFamily: T.sans, fontWeight: 800, fontSize: 40, padding: '6px 22px'}}>Cả năm không đâm… phí tiền à?</span></div></>);
    case 'check': {const items = ['Làm lâu năm', 'Lương rõ cao', 'Đóng góp ít', 'Nói nhiều hơn làm'];
      return (<><Img src={A('office')} style={px} /><div style={{position: 'absolute', inset: 0, background: 'rgba(8,10,24,.55)'}} /><Paper t={lt}>
        <div style={{fontWeight: 900, fontSize: 50, borderBottom: `6px solid ${ORANGE}`, paddingBottom: 12, marginBottom: 22}}>TIÊU CHÍ CHO NGHỈ</div>
        {items.map((it, i) => {const on = lt > 0.6 + i * (d - st) * 0.18;
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, fontSize: 46, fontWeight: 700, margin: '14px 0'}}>
            <div style={{width: 56, height: 56, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED, fontSize: 56, fontWeight: 900}}>{on ? '✓' : ''}</div>{it}</div>;})}</Paper></>);}
    case 'intern': return (<><Sunburst t={t} a="#6a4ad8" b="#8a6af0" /><Paper t={lt}>
      <div style={{fontWeight: 900, fontSize: 50, borderBottom: `6px solid ${ORANGE}`, paddingBottom: 12, marginBottom: 22}}>THỰC TẬP SINH</div>
      <div style={{display: 'flex', gap: 30, alignItems: 'center'}}><Head who="lan" /><div><div style={{fontSize: 60, fontWeight: 900}}>LINH</div><div style={{fontSize: 30}}>Vào tuần trước</div></div></div>
      <div style={{fontSize: 52, fontWeight: 900, marginTop: 24}}>Excel: <span style={{color: RED}}>✗</span></div>
      {lt > (d - st) * 0.7 && <div style={{position: 'absolute', right: 20, top: 20, transform: 'rotate(12deg)', border: `8px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 72, padding: '6px 24px'}}>CHO NGHỈ</div>}</Paper></>);
    case 'invest': return (<><Sunburst t={t} a="#e8a22a" b="#ffc84a" /><Bust who="hung" e="shocked" open={talk} ty={-40} sc={0.95} t={t * 2} />
      <Board t={lt} text="BỐ LINH RÓT 100 TỶ" color={RED} />
      <div style={{position: 'absolute', left: 760, top: 900, width: 220, height: 230, background: '#c9935a', border: `10px solid ${INK}`, borderRadius: '40% 40% 48% 48%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 56, color: INK}}>100 TỶ</div></>);
    default: return <Img src={A('office')} style={px} />;
  }
};

const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {acc += ch[i].length; if (t / d < acc / tot) break;}
  const txt = ch[Math.min(i, ch.length - 1)] || ''; const lan = SPEAKER[k] === 'lan';
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1640, textAlign: 'center', fontFamily: T.sans}}>
    <div style={{fontSize: 26, fontWeight: 800, color: lan ? '#3fe08f' : '#4aa9ff', marginBottom: 4}}>{lan ? 'Lan (HR)' : 'Sếp Hùng'}</div>
    <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.22, color: lan ? '#ffb347' : '#ffffff', textShadow: '0 4px 0 #000, 0 0 12px #000'}}>{txt}</div></div>);
};

export const BossHrClip2: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'two']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#050a1c'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} st={seq[si][0] * d} d={d} />}
      {inEnd && (<><Sunburst t={et} /><Bust who="hung" e="smug" open={false} ty={-40} sc={0.97} t={et} />
        <Txt t={et} at={0.2} y={200} size={96} color="#ffffff">THỰC TẬP</Txt><Txt t={et} at={0.5} y={320} size={110} color="#ffe27a">LÀM SẾP!</Txt></>)}
      <div style={{position: 'absolute', left: 40, top: 60, background: '#e0303f', color: '#fff', border: `6px solid ${INK}`, fontFamily: T.sans, fontWeight: 900, fontSize: 44, padding: '6px 24px', transform: 'rotate(-2deg)'}}>CẮT GIẢM NHÂN SỰ</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.9) 35%, rgba(5,10,28,.95) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 25, color: '#c7cbe0'}}>
        Tiểu phẩm hài minh hoạ · Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
