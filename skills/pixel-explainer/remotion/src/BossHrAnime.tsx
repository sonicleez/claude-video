/**
 * BossHrAnime — anime pixel-art cast and detailed pixel sets (AnimeAssets). Old header:
 * BossHrToon — "Cắt giảm nhân sự": soft flat chibi style (round heads, pink cheeks, dot eyes, rounded outlines) and the
 * navy / orange / yellow palette of the reference cut. Hùng = boss (right), Lan = HR (left). Pure SVG, no bitmaps.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp} from './StickExplainer';

const SPEAKER = ['hung','lan','hung','hung','lan','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung','lan','hung'];
const FACE: [string, string][] = [
  ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','angry'], ['smug','neutral'], ['smug','shocked'], ['nervous','angry'],
  ['nervous','angry'], ['nervous','angry'], ['nervous','neutral'], ['nervous','angry'], ['nervous','neutral'], ['nervous','neutral'], ['nervous','neutral'],
  ['neutral','neutral'], ['smug','neutral'], ['smug','shocked'], ['smug','shocked'], ['nervous','angry'], ['neutral','neutral'], ['neutral','shocked'],
  ['neutral','shocked'], ['shocked','shocked'], ['shocked','neutral'], ['shocked','neutral'],
];
const CAPS: string[][] = [["Cô bị điên à? Tôi bảo cô cắt giảm chi phí,", "nâng cao hiệu quả làm việc.", "Ai bảo cô đi đuổi thằng Nam bên phòng thu hồi công nợ hả?"], ["Ơ… nhưng mà riêng tháng trước,", "anh ấy bị khách hàng khiếu nại tận mười bảy lần sếp ạ.", "Điểm hài lòng của khách hàng thấp nhất cả công ty luôn đấy ạ."], ["Cô để cho con nợ chấm KPI của thằng đòi nợ à?", "Nó đi đòi nợ người ta thì người ta khiếu nại nó chứ sao."], ["Năm ngoái, khách nợ công ty hai mươi tám tỷ,", "một mình nó đòi về được hai mươi mốt tỷ.", "Cô đuổi nó đi,", "khéo mấy hôm nữa đám con nợ còn mang bằng khen đến tận công ty tặng cô đấy."], ["Thế còn bác Bình bảo vệ,", "suốt ngày ngồi phơi nắng ngoài cổng ấy ạ.", "Em cũng cho nghỉ luôn rồi."], ["Hơn sáu mươi tuổi,", "cả ngày chả làm gì mà tháng nào cũng lĩnh hai mươi triệu.", "Em tuyển được một cậu trẻ khỏe hơn,", "đẹp trai lắm, có tám triệu một tháng thôi."], ["Trời ơi,", "cô có biết cả cái nhà xưởng này là của ai không?", "Của ông ấy đấy. Ông ấy về hưu,", "ở nhà buồn quá nên mới sang đây làm bảo vệ cho vui.", "Còn cả cái nhà xưởng này,", "ông ấy cho công ty mình dùng miễn phí."], ["À,", "thảo nào lúc đi bác ấy còn dặn em báo một tiếng với phòng kế toán."], ["Thì đấy,", "từ tháng sau người ta bắt đầu thu tiền thuê xưởng chứ còn gì nữa.", "Tôi bỏ có hai mươi triệu một tháng,", "thuê được cả cái nhà xưởng,", "người ta còn khuyến mại thêm một ông bảo vệ.", "Cô lại đi cắt ông bảo vệ làm cái gì?"], ["Thế…", "thế anh Tuấn bên bảo trì thì chắc là cho nghỉ được chứ ạ?", "Lương tháng bảy mươi triệu,", "mà cả năm ngoái sửa máy có đúng ba lần."], ["Cô phải cầu cho nó cả năm không phải sửa lần nào ấy.", "Mấy cái máy nhập khẩu kia,", "mỗi lần mời chuyên gia nước ngoài sang sửa là mất ba bốn trăm triệu.", "Dây chuyền mà dừng một ngày,", "công ty mất cả tỷ bạc. Thằng Tuấn nó sang,", "loay hoay nửa tiếng là xong."], ["Thì em thấy ngày thường anh ấy cũng có việc gì làm đâu."], ["Tôi trả tiền cho nó là để mua bảo hiểm cho cả cái dây chuyền sản xuất này.", "Thế cô mua bảo hiểm ô tô,", "cuối năm không đâm phát nào thì cô thấy phí tiền à?"], ["Bị khách khiếu nại cũng không được đuổi,", "lương cao cũng không được đuổi,", "cả ngày ngồi không cũng không được đuổi.", "Thế thì em biết đuổi ai bây giờ?"], ["Thì cô tìm cho tôi cái đứa nào làm ở công ty lâu năm rồi,", "lương thì rõ cao,", "đóng góp thì chẳng được bao nhiêu,", "suốt ngày chỉ thấy nói nhiều hơn làm ấy."], ["À,", "thế thì cả công ty mình chỉ có đúng một người thôi sếp ạ."], ["Ai?"], ["Thì chính là sếp đấy ạ."], ["Thôi!", "Thế cô không tìm được đứa nào không có quan hệ,", "không có chuyên môn,", "lại mới vào công ty hay sao?"], ["Có chứ ạ.", "Ngoài sếp ra thì còn có con bé Linh,", "thực tập sinh mới vào tuần trước ấy.", "Đến cái Excel còn chẳng biết dùng.", "Sáng nay em đuổi luôn rồi."], ["Hả? Thế lúc đi nó có nói gì không?"], ["Nó bảo nó về mách bố.", "Em còn mắng cho nó một trận cơ.", "Lớn đầu rồi đi làm mà cứ động tí là về mách bố mách mẹ,", "tưởng công ty này là của nhà mình chắc."], ["Trời ơi! Sắp là của nhà nó rồi đấy.", "Bố nó đang chuẩn bị rót một trăm tỷ vào công ty mình.", "Người ta cho con gái sang đây trước để làm quen với công việc."], ["Hả? Thế sao lại cho nó làm thực tập sinh ạ?"], ["Nó đến đây thực tập làm sếp mà."]];
// shot list per line: [fraction, shot, sticker?]
const SEQ: [number, string, string?][][] = [
  [[0, 'two']], [[0, 'two'], [0.35, 'two', 'KHIẾU NẠI 17 LẦN']], [[0, 'two'], [0.6, 'nam']], [[0, 'nam'], [0.45, 'two'], [0.7, 'award']],
  [[0, 'two'], [0.25, 'old']], [[0, 'old'], [0.7, 'young']], [[0, 'two'], [0.15, 'HA', 'NHÀ XƯỞNG LÀ CỦA ÔNG ẤY!'], [0.55, 'rent0']], [[0, 'two']],
  [[0, 'two'], [0.3, 'rent20']], [[0, 'two', '70 TRIỆU · SỬA 3 LẦN/NĂM']], [[0, 'two'], [0.15, 'run'], [0.55, 'stop'], [0.82, 'fix']], [[0, 'two']],
  [[0, 'two'], [0.2, 'car']], [[0, 'two', 'KHIẾU NẠI ✗|LƯƠNG CAO ✗|NGỒI KHÔNG ✗']], [[0, 'two'], [0.2, 'check']], [[0, 'two']], [[0, 'two']], [[0, 'two']],
  [[0, 'two']], [[0, 'two'], [0.25, 'intern']], [[0, 'two']], [[0, 'two']], [[0, 'invest']], [[0, 'two', '?!']], [[0, 'two'], [0.4, 'HA', 'THỰC TẬP LÀM SẾP!']],
];

const INK = '#2a1f2e', YEL = '#e2bb4e', RED = '#c8464f', GREEN = '#3e9468';
const A = (n: string) => staticFile(`cast/anime/${n}.png`);
const PX: React.CSSProperties = {position: 'absolute', imageRendering: 'pixelated'};
const BG: React.FC<{n: string; dark?: number}> = ({n, dark}) => <Img src={A(n)} style={{...PX, left: 0, top: 0, width: W, height: H, filter: dark ? `brightness(${dark})` : undefined}} />;
const MAP: Record<string, string> = {neutral: 'neutral', angry: 'angry', shocked: 'shocked', nervous: 'nervous', smug: 'smug', closed: 'closed'};
const sprite = (who: string, e: string, open: boolean, t: number, seed: number) => {
  let ex = MAP[e] || 'neutral';
  const blink = ex !== 'shocked' && ex !== 'closed' && ((t * 1.1 + seed) % 3.7) < 0.1;
  if (who === 'binh') return `binh_${ex === 'closed' ? 'closed' : 'neutral'}_${open && ex !== 'closed' ? 1 : 0}`;
  if (who === 'tre') return `tre_${ex === 'neutral' ? 'neutral' : 'smug'}_${open && ex !== 'neutral' ? 1 : 0}`;
  if (who === 'nam') return `nam_${ex === 'smug' ? 'smug' : 'nervous'}_${open && ex !== 'smug' ? 1 : 0}`;
  if (blink && !open) ex = 'closed';
  return `${who}_${ex}_${open && ex !== 'closed' ? 1 : 0}`;
};
// sprite canvas 160x400 (feet at 388). k = integer pixel scale; (x, y) = screen position of the canvas top-left
const Ch: React.FC<{who: string; e: string; open?: boolean; x: number; y: number; k: number; t: number; dim?: boolean; seed?: number}> = ({who, e, open = false, x, y, k, t, dim, seed = 0}) => {
  const bob = Math.round(Math.sin(t * 2.4 + seed) * 1.2) * k; const shake = e === 'angry' && open ? Math.round(Math.sin(t * 40)) * k : 0;
  return <Img src={A(sprite(who, e, open, t, seed))} style={{...PX, left: x + shake, top: y + bob, width: 160 * k, height: 400 * k, filter: dim ? 'brightness(0.86)' : undefined}} />;
};
// ---------- HTML bits
const pop = (t: number) => interpolate(t, [0, 0.15, 0.26], [0.4, 1.08, 1], clamp);
const Sign: React.FC<{t: number; text: string; sub?: string; color?: string; y?: number}> = ({t, text, sub, color = YEL, y = 380}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop(t)})`}}>
    <div style={{background: color, color: color === YEL ? INK : '#fff', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: T.sans, fontWeight: 900, fontSize: 60, padding: '10px 34px', transform: 'rotate(-3deg)', boxShadow: '0 10px 0 rgba(0,0,0,.25)'}}>{text}</div>
    {sub && <div style={{marginTop: 22, background: '#fff', color: INK, border: `5px solid ${INK}`, borderRadius: 16, fontFamily: T.sans, fontWeight: 800, fontSize: 34, padding: '6px 22px'}}>{sub}</div>}</div>);
const Card: React.FC<{t: number; children: React.ReactNode; w?: number; y?: number}> = ({t, children, w = 640, y = 420}) => (
  <div style={{position: 'absolute', left: (W - w) / 2, top: y, width: w, transform: `scale(${pop(t)}) rotate(-2deg)`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28,
    boxShadow: '0 14px 0 rgba(0,0,0,.25)', padding: '30px 40px', fontFamily: T.sans, color: INK}}>{children}</div>);
const Sticker: React.FC<{t: number; text: string; y: number; rot: number}> = ({t, text, y, rot}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${pop(t)}) rotate(${rot}deg)`, background: RED, color: '#fff',
    border: `6px solid ${INK}`, borderRadius: 18, fontFamily: T.sans, fontWeight: 900, fontSize: 44, padding: '6px 24px', boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>{text}</div></div>);
const Tag: React.FC<{text: string; x: number; bg: string}> = ({text, x, bg}) => (
  <div style={{position: 'absolute', left: x, top: 1450, transform: 'translateX(-50%)', background: bg, color: INK, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 900, fontSize: 32, padding: '2px 18px'}}>{text}</div>);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;

const Shot: React.FC<{k: number; shot: string; sticker?: string; t: number; st: number; d: number}> = ({k, shot, sticker, t, st, d}) => {
  const spk = SPEAKER[k]; const talk = t < d - 0.25 && Math.floor(t * 8) % 2 === 1; const lt = t - st;
  const [lf, hf] = FACE[k] || ['neutral', 'neutral'];
  const svg = (c: React.ReactNode) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{c}</svg>;
  switch (shot) {
    case 'two': {const parts = sticker ? sticker.split('|') : [];
      return (<><BG n="office" />
        <Ch who="hung" e={hf} open={spk === 'hung' && talk} x={50} y={860} k={3} t={t} dim={spk !== 'hung'} seed={1} />
        <Ch who="lan" e={lf} open={spk === 'lan' && talk} x={550} y={860} k={3} t={t} dim={spk !== 'lan'} seed={2} />
        <BG n="desk" />
        <Tag text="SẾP HÙNG" x={290} bg="#c8dcff" /><Tag text="LAN · HR" x={790} bg="#ffc8d6" />
        {parts.map((s, i) => <Sticker key={i} t={lt - i * 0.45} text={s} y={520 + i * 100} rot={i % 2 ? 3 : -4} />)}</>);}
    case 'HA': return (<><BG n="rays_red" /><Ch who="hung" e="angry" open={talk} x={220} y={540} k={4} t={t} />{sticker && <Sign t={lt} text={sticker} color={YEL} y={300} />}</>);
    case 'nam': {const got = interpolate(lt, [0.3, 2], [0, 21], clamp);
      return (<><BG n="office" dark={0.55} /><Ch who="nam" e="nervous" x={100} y={660} k={2} t={t} />
        <div style={{position: 'absolute', left: 230, top: 0, width: W}}><Card t={lt} w={420} y={600}><div><div style={{fontSize: 38, fontWeight: 900, color: RED}}>Khiếu nại: 17</div><div style={{fontSize: 30, marginTop: 10}}>Đòi về</div>
          <div style={{height: 34, border: `5px solid ${INK}`, borderRadius: 18, marginTop: 6, overflow: 'hidden'}}><div style={{height: '100%', width: `${got / 28 * 100}%`, background: GREEN}} /></div>
          <div style={{fontSize: 50, fontWeight: 900, marginTop: 8}}>{Math.round(got)} / 28 tỷ</div></div></Card></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 900, fontSize: 32, padding: '4px 18px', color: INK}}>ANH NAM · THU HỒI CÔNG NỢ</span></div></>);}
    case 'award': return (<><BG n="rays_red" /><Ch who="lan" e="shocked" x={100} y={720} k={2} t={t} />
      {[0, 1, 2].map((i) => <Ch key={i} who="nam" e="smug" x={520 + i * 150} y={760 + (i % 2) * 30} k={2} t={t} seed={i} />)}
      {svg(<g transform={`translate(800 ${760 + Math.round(Math.sin(t * 4) * 2) * 3}) rotate(-4)`}><rect x={-180} y={-70} width={360} height={140} rx={10} fill={YEL} stroke={INK} strokeWidth={8} />
        <text x={0} y={-8} fontSize={46} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>BẰNG KHEN</text><text x={0} y={42} fontSize={30} fontWeight={800} textAnchor="middle" fill={RED} fontFamily={T.sans}>PHÒNG HR</text></g>)}
      <Sign t={lt} text="Con nợ tặng bằng khen" y={300} /></>);
    case 'old': case 'rent0': case 'rent20': return (<><BG n="factory" /><Ch who="binh" e={shot === 'old' ? 'closed' : 'neutral'} open={false} x={380} y={780} k={2} t={t} />
      {shot === 'old' && <Sign t={lt} text="PHƠI NẮNG CẢ NGÀY" sub="BÁC BÌNH · 60+ · 20 TRIỆU" y={420} />}
      {shot === 'rent0' && <Sign t={lt} text="TIỀN THUÊ: 0 ĐỒNG" sub="Ông chủ xưởng làm bảo vệ cho vui" color={GREEN} y={420} />}
      {shot === 'rent20' && <Sign t={lt} text="TIỀN THUÊ: 20 TRIỆU/THÁNG" sub="+ tặng kèm 1 ông bảo vệ" color="#cf6e2a" y={420} />}</>);
    case 'young': return (<><BG n="factory" /><Ch who="tre" e="smug" x={380} y={780} k={2} t={t} /><Sign t={lt} text="TIẾT KIỆM 12 TRIỆU" sub="CẬU TRẺ ĐẸP TRAI · 8 TRIỆU" color={GREEN} y={420} /></>);
    case 'run': case 'stop': case 'fix': return (<><BG n={shot === 'stop' ? 'machines_stop' : 'machines_run'} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center'}}><div style={{background: '#1c2436', color: '#fff', border: `7px solid ${INK}`, borderRadius: 20, fontFamily: T.sans, fontWeight: 900, fontSize: 52, padding: '10px 30px', display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{width: 40, height: 40, borderRadius: 20, background: shot === 'stop' ? RED : GREEN, display: 'inline-block'}} />{shot === 'run' ? 'ĐANG CHẠY' : shot === 'stop' ? 'DỪNG 1 NGÀY: −1 TỶ' : 'TUẤN SỬA: 30 PHÚT'}</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 800, fontSize: 36, padding: '6px 20px', color: INK}}>Chuyên gia ngoài: 300–400 triệu</span></div></>);
    case 'car': {const cx = Math.round((((lt * 260) % 1900) - 1500) / 3) * 3;
      return (<><BG n="road" /><Img src={A('car')} style={{...PX, left: cx, top: 420, width: W, height: H}} />
      {svg(<g transform="translate(540 760)"><path d="M 0 -150 L 130 -100 L 120 40 C 110 100, 60 140, 0 160 C -60 140, -110 100, -120 40 L -130 -100 Z" fill={GREEN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M -50 0 L -12 40 L 60 -40" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center'}}><span style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: T.sans, fontWeight: 800, fontSize: 38, padding: '6px 20px', color: INK}}>Cả năm không đâm… phí tiền à?</span></div></>);}
    case 'check': {const items = ['Làm lâu năm', 'Lương rõ cao', 'Đóng góp ít', 'Nói nhiều hơn làm'];
      return (<><BG n="office" dark={0.5} /><Card t={lt} y={440}><div style={{fontWeight: 900, fontSize: 50, color: RED, marginBottom: 18}}>TIÊU CHÍ CHO NGHỈ</div>
        {items.map((it, i) => {const on = lt > 0.6 + i * (d - st) * 0.18;
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 46, fontWeight: 700, margin: '14px 0'}}>
            <div style={{width: 54, height: 54, border: `6px solid ${INK}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: GREEN, fontSize: 50, fontWeight: 900}}>{on ? '✓' : ''}</div>{it}</div>;})}</Card></>);}
    case 'intern': return (<><BG n="rays_purple" /><Card t={lt} y={480}>
      <div style={{fontWeight: 900, fontSize: 46, textAlign: 'center', marginBottom: 16}}>THỰC TẬP SINH</div>
      <div style={{display: 'flex', gap: 28, alignItems: 'center'}}><div style={{width: 150, height: 170, border: `6px solid ${INK}`, borderRadius: 14, background: '#b9cddb', overflow: 'hidden', position: 'relative', flex: 'none'}}>
          <Img src={A('lan_neutral_0')} style={{...PX, left: -105, top: -15, width: 360, height: 900}} /></div>
        <div><div style={{fontSize: 60, fontWeight: 900}}>LINH</div><div style={{fontSize: 30}}>Vào tuần trước</div><div style={{fontSize: 44, fontWeight: 900, marginTop: 10}}>Excel <span style={{color: RED}}>✗</span></div></div></div>
      <div style={{height: 96}} />{lt > (d - st) * 0.7 && <div style={{position: 'absolute', right: 24, bottom: 24, transform: 'rotate(-10deg)', border: `8px solid ${RED}`, borderRadius: 12, color: RED, fontWeight: 900, fontSize: 64, padding: '4px 20px'}}>CHO NGHỈ</div>}</Card></>);
    case 'invest': return (<><BG n="rays_gold" /><Ch who="hung" e="shocked" open={talk} x={80} y={560} k={4} t={t} />
      {svg(<g transform="translate(830 1000)"><path d="M -110 60 C -130 -60, -60 -110, 0 -110 C 60 -110, 130 -60, 110 60 C 100 120, -100 120, -110 60 Z" fill="#b8874f" stroke={INK} strokeWidth={8} />
        <path d="M -40 -110 L -20 -150 L 20 -150 L 40 -110" fill="#b8874f" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><text x={0} y={30} fontSize={64} fontWeight={900} textAnchor="middle" fill={INK} fontFamily={T.sans}>100 TỶ</text></g>)}
      <Sign t={lt} text="BỐ LINH RÓT 100 TỶ" color={RED} y={300} /></>);
    default: return <><BG n="office" /><BG n="desk" /></>;
  }
};

const Caption: React.FC<{k: number; t: number; d: number}> = ({k, t, d}) => {
  const ch = CAPS[k] || []; const tot = ch.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0, i = 0; for (; i < ch.length; i++) {if (t / d < (acc + ch[i].length) / tot) break; acc += ch[i].length;}
  i = Math.min(i, ch.length - 1); const txt = ch[i] || ''; const start = acc / tot * d, len = txt.length / tot * d;
  const words = txt.split(' '); const wi = Math.floor(interpolate(t, [start, start + len], [0, words.length], clamp));
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1560, textAlign: 'center', fontFamily: T.sans, fontSize: 52, fontWeight: 900, lineHeight: 1.25, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.45)'}}>
    {words.map((w, j) => <span key={j} style={{color: j === wi ? YEL : '#fff'}}>{w} </span>)}</div>);
};

export const BossHrAnime: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart, d = next - p.scenes[k].start;
  const seq = SEQ[k] || [[0, 'two']]; let si = 0; while (si + 1 < seq.length && local / d >= seq[si + 1][0]) si++;
  return (
    <AbsoluteFill style={{background: '#1f2a44'}}>
      {!inEnd && <Shot k={k} shot={seq[si][1]} sticker={seq[si][2]} t={local} st={seq[si][0] * d} d={d} />}
      {inEnd && (<><BG n="rays_red" /><Ch who="hung" e="smug" x={220} y={560} k={4} t={et} /><Sign t={et} text="THỰC TẬP LÀM SẾP!" color={YEL} y={340} /></>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{background: '#2a2235', color: YEL, borderRadius: 16, fontFamily: T.sans, fontWeight: 900, fontSize: 46, padding: '8px 30px', boxShadow: '0 6px 0 rgba(0,0,0,.3)'}}>CẮT GIẢM NHÂN SỰ</div></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'linear-gradient(180deg, rgba(20,16,30,0) 0%, rgba(20,16,30,.55) 40%, rgba(20,16,30,.78) 100%)'}} />
      {!inEnd && <Caption k={k} t={local} d={d} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 26, color: '#e8e4f0'}}>Voice by ITERA · giọng đọc tạo bằng AI</div>
    </AbsoluteFill>
  );
};
