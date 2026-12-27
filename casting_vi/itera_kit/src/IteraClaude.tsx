/** Beginner guide: connect ITERA to Claude in four steps. ITERA screens are real screenshots; the Claude connector screens are plain drawings
 *  (marked "Hình minh họa") that use the button names from Claude's help page, with the Vietnamese meaning under each. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Mic} from './IteraNight';
import {Head, List, RED, Scene, Shot, YEL} from './IteraGuide';
import raw from './itera_claude.data.json';

const D = raw as unknown as Data; const {order, start: S, at, total} = timeline(D, 0.8, 1.7);
export const ITERACLAUDE_DURATION = sec(total);
const BG = '#0A0A0E', INK = '#1F1E1D', ORG = '#D97757', END = S.z0 - 0.2, URL = 'https://api.itera102.space/mcp';
const draw = (from: number, part: number, title: string): Scene => ({from, img: '', part, title, top: 0, hits: []});
const SC: Scene[] = [
  {from: S.a0 - 0.2, img: 'app', part: 1, title: 'Sao chép địa chỉ', top: 130, hits: [[at('a0', 'menu'), 30, 156, 60, 60]]},
  {from: at('a0', 'tài liệu') - 0.25, img: 'menu', part: 1, title: 'Mở Tài liệu API', top: 690, hits: [[at('a0', 'tài liệu') + 0.4, 26, 1307, 547, 78]]},
  {from: S.a1 - 0.15, img: 'docs', part: 1, title: 'Sao chép địa chỉ', top: 190, hits: [[at('a1', 'kết nối'), 74, 232, 650, 62, 1], [at('a1', 'thẻ claude'), 102, 856, 153, 69], [at('a1', 'sao chép'), 747, 605, 69, 69]], chips: [{t: '✅ Đã sao chép', at: at('a1', 'sao chép') + 0.55, x: 250, y: 610, w: 520, c: YEL}]},
  draw(S.b0 - 0.2, 2, 'Mở trang kết nối'), draw(S.b1 - 0.1, 2, 'Bấm Add'), draw(S.b2 - 0.1, 2, 'Dán địa chỉ'),
  draw(S.c0 - 0.2, 3, 'Đăng nhập'), draw(S.c1 - 0.1, 3, 'Yên tâm nha'),
  draw(S.d0 - 0.2, 4, 'Bật ITERA lên'),
  {from: S.d1 - 0.15, img: 'chat', part: 4, title: 'Nhắn cho Claude', top: 110, hits: [[at('d1', 'nhắn'), 618, 266, 272, 109, 1]]},
  draw(S.u1 - 0.2, 4, 'Ví dụ nè'), draw(S.e1 - 0.15, 4, 'Nhớ hai điều'), draw(S.e2 - 0.1, 4, 'Gói miễn phí'),
];
const X = 60, Y = 400;
type Box = [number, number, number, number];
/** A light window; children are placed in its own 900x900 space. */
export const Win: React.FC<{a: number; b: number; dark?: boolean; children: React.ReactNode}> = ({a, b, dark, children}) => { const t = useT(); if (t < a || t > b + 0.2) return null; return <div style={{position: 'absolute', left: X, top: Y, width: 900, height: 900, borderRadius: 52, overflow: 'hidden', background: dark ? '#15151C' : '#FAF9F5', color: INK, boxShadow: '0 0 0 5px #4A2A30, 0 40px 90px rgba(0,0,0,0.7)', opacity: ease(t, a, a + 0.18) * (1 - ease(t, b, b + 0.2))}}>{children}</div>; };
export const At: React.FC<{q: Box; s?: React.CSSProperties; children?: React.ReactNode}> = ({q, s, children}) => <div style={{position: 'absolute', left: q[0], top: q[1], width: q[2], height: q[3], boxSizing: 'border-box', ...s}}>{children}</div>;
/** English button name with its Vietnamese meaning. */
export const Btn: React.FC<{q: Box; en: string; vi?: string; c?: string; f?: string}> = ({q, en, vi, c = INK, f = '#fff'}) => <At q={q} s={{borderRadius: 34, background: c, color: f, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1.15, whiteSpace: 'nowrap'}}><div style={{fontSize: 50, fontWeight: 800, letterSpacing: -1.2}}>{en}</div>{vi && <div style={{fontSize: 32, fontWeight: 600, opacity: 0.8}}>{vi}</div>}</At>;
export type Tap = {q: Box; at: number; until: number};
const TAPS: Tap[] = [
  {q: [600, 40, 260, 126], at: at('b1', 'nút thêm'), until: at('b1', 'chọn dòng') - 0.1}, {q: [230, 200, 630, 150], at: at('b1', 'kết nối tùy'), until: S.b2 - 0.15},
  {q: [40, 610, 820, 140], at: at('b2', 'tiếp tục'), until: at('b2', 'rồi bấm') - 0.05}, {q: [40, 610, 820, 140], at: at('b2', 'thêm lần'), until: S.c0 - 0.25},
  {q: [590, 260, 270, 130], at: at('c0', 'kết nối'), until: at('c0', 'đăng nhập itera') - 0.1}, {q: [460, 690, 400, 140], at: at('c0', 'cho phép'), until: S.c1 - 0.15},
  {q: [40, 700, 120, 120], at: at('d0', 'dấu cộng'), until: at('d0', 'rồi bật') - 0.1}, {q: [660, 420, 170, 110], at: at('d0', 'bật itera') + 0.25, until: S.d1 - 0.2},
];
export const Taps: React.FC<{taps?: Tap[]}> = ({taps = TAPS}) => { const t = useT(); return <>{taps.map((k) => t > k.at - 0.6 && t < k.until && <React.Fragment key={k.at}><div style={{position: 'absolute', left: X + k.q[0] - 10, top: Y + k.q[1] - 10, width: k.q[2] + 20, height: k.q[3] + 20, boxSizing: 'border-box', borderRadius: 42, border: `9px solid ${RED}`, opacity: ease(t, k.at - 0.6, k.at - 0.35)}} /><Hand x={X + k.q[0] + k.q[2] / 2} y={Y + k.q[1] + k.q[3] / 2 + 14} at={k.at + 0.1} /></React.Fragment>)}</>; };
export const typed = (s: string, t: number, a: number, d: number) => s.slice(0, Math.round(s.length * ease(t, a, a + d, Easing.linear)));
export const Big: React.FC<{y: number; a: number; e: string; t1: string; t2: string}> = ({y, a, e, t1, t2}) => { const t = useT(); return <At q={[40, y, 820, 250]} s={{borderRadius: 44, background: '#fff', border: '4px solid #E6E2D8', display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', transform: `scale(${pop(t, a, 11)})`}}><div style={{fontSize: 120}}>{e}</div><div><div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{t1}</div><div style={{marginTop: 8, fontSize: 42, fontWeight: 600, color: '#6B6860', lineHeight: 1.2}}>{t2}</div></div></At>; };
const Draws = () => { const t = useT(); const cont = at('b2', 'rồi bấm') - 0.05, ok = at('c0', 'đăng nhập itera') - 0.1, menu = at('d0', 'rồi bật') - 0.15, on = t > at('d0', 'bật itera') + 0.35; const play = S.r1 + 1.5, live = t > play && t < S.r1 + D.r1.dur;
  return <>
    <Win a={S.b0 - 0.2} b={S.b1 - 0.1}>
      <At q={[0, 0, 900, 150]} s={{background: '#E9E6DC', display: 'flex', alignItems: 'center', gap: 16, padding: '0 34px'}}>{['#E5534F', '#F2B84B', '#5BB974'].map((c) => <div key={c} style={{width: 28, height: 28, borderRadius: 14, background: c}} />)}<div style={{flex: 1, height: 88, borderRadius: 44, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 28px 4px', fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap', letterSpacing: -0.8}}>{typed('claude.ai/customize/connectors', t, at('b0', 'mở claude'), 1.6)}</div></At>
      <At q={[0, 230, 900, 130]} s={{textAlign: 'center', fontSize: 130, transform: `scale(${pop(t, at('b0', 'thêm vào'), 10)})`}}>🌐</At>
      <At q={[40, 430, 820, 130]} s={{textAlign: 'center', fontSize: 76, fontWeight: 800, letterSpacing: -2.6}}>Mở bằng trình duyệt</At>
      <At q={[90, 600, 720, 170]} s={{borderRadius: 44, background: ORG, color: '#fff', textAlign: 'center', paddingTop: 18, transform: `scale(${pop(t, at('b0', 'trang kết'), 10)})`}}><div style={{fontSize: 66, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1}}>Connectors</div><div style={{fontSize: 38, fontWeight: 600}}>trang kết nối</div></At>
    </Win>
    <Win a={S.b1 - 0.1} b={S.b2 - 0.1}>
      <At q={[44, 58, 540, 100]} s={{fontSize: 74, fontWeight: 800, letterSpacing: -2.6}}>Connectors</At><Btn q={[600, 40, 260, 126]} en="+ Add" vi="thêm" />
      {t > at('b1', 'chọn dòng') - 0.15 && <At q={[230, 200, 630, 150]} s={{borderRadius: 34, background: '#fff', border: '4px solid #D9D4C7', boxShadow: '0 20px 50px rgba(0,0,0,0.18)', padding: '20px 34px', transformOrigin: '80% 0', transform: `scale(${pop(t, at('b1', 'chọn dòng') - 0.15, 12)})`}}><div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1.4, whiteSpace: 'nowrap', lineHeight: 1.15}}>Add custom connector</div><div style={{fontSize: 36, fontWeight: 600, color: '#6B6860'}}>thêm kết nối tùy chỉnh</div></At>}
      {[0, 1, 2].map((i) => <At key={i} q={[40, 420 + i * 150, 820, 124]} s={{borderRadius: 30, background: '#F0EDE4'}}><div style={{position: 'absolute', left: 28, top: 26, width: 72, height: 72, borderRadius: 20, background: '#DDD8CB'}} /><div style={{position: 'absolute', left: 130, top: 48, width: 330 - i * 50, height: 28, borderRadius: 14, background: '#DDD8CB'}} /></At>)}
    </Win>
    <Win a={S.b2 - 0.1} b={S.c0 - 0.2}>
      <At q={[40, 44, 820, 80]} s={{fontSize: 58, fontWeight: 800, letterSpacing: -2, whiteSpace: 'nowrap'}}>Add custom connector</At>
      <At q={[44, 170, 800, 56]} s={{fontSize: 40, fontWeight: 700, color: '#6B6860'}}>{t < cont ? 'Dán địa chỉ vào đây' : 'Tên kết nối'}</At>
      <At q={[40, 236, 820, 130]} s={{borderRadius: 30, background: '#fff', border: `6px solid ${ORG}`, display: 'flex', alignItems: 'center', padding: '0 30px 4px', fontSize: t < cont ? 46 : 58, fontWeight: 800, letterSpacing: -1, whiteSpace: 'nowrap'}}>{t < cont ? (t > at('b2', 'dán địa') + 0.35 ? URL : '') : 'ITERA'}</At>
      <At q={[40, 410, 820, 150]} s={{fontSize: 40, fontWeight: 600, color: '#6B6860', lineHeight: 1.3}}>{t < cont ? 'Giữ ngón tay vào ô, rồi chọn Dán' : 'Kiểm tra tên, giữ nguyên các mục còn lại'}</At>
      {t < cont ? <Btn q={[40, 610, 820, 140]} en="Continue" vi="tiếp tục" /> : <Btn q={[40, 610, 820, 140]} en="Add" vi="thêm" c={ORG} />}
    </Win>
    <Win a={S.c0 - 0.2} b={ok}>
      <At q={[44, 58, 800, 100]} s={{fontSize: 74, fontWeight: 800, letterSpacing: -2.6}}>Connectors</At>
      <At q={[30, 230, 840, 190]} s={{borderRadius: 40, background: '#fff', border: '4px solid #D9D4C7'}}><div style={{position: 'absolute', left: 34, top: 32, width: 120, height: 120, borderRadius: 32, background: RED, display: 'grid', placeItems: 'center', fontSize: 70}}>🎙️</div><div style={{position: 'absolute', left: 186, top: 52, fontSize: 66, fontWeight: 800, letterSpacing: -2}}>ITERA</div></At>
      <Btn q={[590, 260, 270, 130]} en="Connect" vi="kết nối" c={ORG} />
    </Win>
    <Win a={ok} b={S.c1 - 0.1} dark>
      <At q={[40, 50, 820, 200]} s={{color: '#fff', textAlign: 'center', fontSize: 58, fontWeight: 800, letterSpacing: -2, lineHeight: 1.2}}>Claude muốn kết nối với tài khoản ITERA của bạn</At>
      <At q={[60, 290, 780, 360]} s={{color: '#D5D5DE', fontSize: 42, fontWeight: 600, lineHeight: 1.25}}>{['Xem danh sách giọng', 'Tạo giọng nói bằng credit của bạn', 'Xem và quản lý lịch sử tạo', 'Xem email và số dư credit'].map((x) => <div key={x} style={{display: 'flex', gap: 20, marginBottom: 24}}><span style={{color: '#8FE3B0'}}>✓</span>{x}</div>)}</At>
      <Btn q={[40, 690, 390, 140]} en="Từ chối" c="#2A2A34" /><Btn q={[460, 690, 400, 140]} en="Cho phép" c={RED} />
    </Win>
    <Win a={S.c1 - 0.1} b={S.d0 - 0.2}><Big y={130} a={S.c1} e="🔑" t1="Không cần API key" t2="Chỉ cần đăng nhập ITERA" /><Big y={450} a={at('c1', 'muốn ngắt')} e="🔌" t1="Ngắt lúc nào tùy bạn" t2="Trong trang Tài liệu API" /></Win>
    <Win a={S.d0 - 0.2} b={S.d1 - 0.15}>
      <At q={[40, 70, 820, 110]} s={{textAlign: 'center', fontSize: 70, fontWeight: 800, letterSpacing: -2.4}}>Cuộc trò chuyện mới</At>
      {t > menu && <At q={[40, 260, 820, 320]} s={{borderRadius: 40, background: '#fff', border: '4px solid #D9D4C7', boxShadow: '0 20px 50px rgba(0,0,0,0.18)', transformOrigin: '8% 100%', transform: `scale(${pop(t, menu, 12)})`}}><div style={{position: 'absolute', left: 36, top: 30, fontSize: 48, fontWeight: 800}}>Connectors <span style={{fontSize: 38, fontWeight: 600, color: '#6B6860'}}>· kết nối</span></div><div style={{position: 'absolute', left: 36, top: 166, fontSize: 62, fontWeight: 800, letterSpacing: -2}}>🎙️ ITERA</div></At>}
      {t > menu + 0.2 && <At q={[670, 430, 150, 90]} s={{borderRadius: 45, background: on ? '#3B82D6' : '#CFCABD'}}><div style={{position: 'absolute', left: on ? 68 : 8, top: 8, width: 74, height: 74, borderRadius: 37, background: '#fff'}} /></At>}
      <At q={[30, 680, 840, 160]} s={{borderRadius: 80, background: '#fff', border: '4px solid #D9D4C7'}}><div style={{position: 'absolute', left: 6, top: 16, width: 120, height: 120, borderRadius: 60, background: '#F0EDE4', display: 'grid', placeItems: 'center', paddingBottom: 12, boxSizing: 'border-box', fontSize: 90, fontWeight: 500}}>+</div><div style={{position: 'absolute', left: 160, top: 46, fontSize: 44, color: '#98948A'}}>Nhắn cho Claude</div></At>
    </Win>
    <Win a={S.u1 - 0.2} b={S.e1 - 0.15}>
      <At q={[130, 50, 730, 250]} s={{borderRadius: 44, background: '#E4EEFA', padding: '24px 36px', fontSize: 54, fontWeight: 700, letterSpacing: -1.4, lineHeight: 1.2, transformOrigin: '95% 50%', transform: `scale(${pop(t, S.u1 - 0.1, 12)})`}}>{D.u1.words.map((w, i) => <span key={i} style={{color: t >= S.u1 + w.s ? INK : '#A3B2C4'}}>{w.t} </span>)}</At>
      {t > S.r1 - 0.3 && <At q={[40, 350, 820, 70]} s={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 42, fontWeight: 600, color: '#6B6860'}}><span style={{color: ORG, fontWeight: 800}}>Claude</span>{t < play - 0.2 ? `đang tạo giọng bằng ITERA${'.'.repeat(1 + Math.floor(t * 4) % 3)}` : 'Xong rồi, bạn nghe thử nha:'}</At>}
      {t > play - 0.2 && <At q={[40, 450, 820, 390]} s={{borderRadius: 44, background: '#fff', border: `5px solid ${live ? ORG : '#D9D4C7'}`, transform: `scale(${pop(t, play - 0.2, 12)})`}}><div style={{position: 'absolute', left: 34, top: 40, width: 120, height: 120, borderRadius: 60, background: ORG, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 58}}>{live ? '❚❚' : '▶'}</div><div style={{position: 'absolute', left: 190, top: 40, height: 120, display: 'flex', alignItems: 'center', gap: 9}}>{Array.from({length: 32}, (_, i) => <div key={i} style={{width: 9, borderRadius: 5, background: (t - play) / (D.r1.dur - 1.5) > i / 32 ? ORG : '#DDD8CB', height: 24 + 80 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6 + (live ? t * 6 : 0)))}} />)}</div><div style={{position: 'absolute', left: 36, right: 30, top: 190, fontSize: 60, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.18}}>{D.r1.words.map((w, i) => <span key={i} style={{color: t >= S.r1 + w.s ? INK : '#B5B1A6'}}>{w.t} </span>)}</div></At>}
    </Win>
    <Win a={S.e1 - 0.15} b={S.e2 - 0.1}><Big y={130} a={S.e1} e="✋" t1="Claude hỏi xin phép" t2="Đọc kỹ rồi mới đồng ý" /><Big y={450} a={at('e1', 'mỗi lần')} e="🪙" t1="Trừ credit ITERA" t2="Mỗi lần tạo giọng" /></Win>
    <Win a={S.e2 - 0.1} b={END}><Big y={130} a={S.e2} e="🆓" t1="Claude miễn phí" t2="Vẫn kết nối được" /><Big y={450} a={at('e2', 'chỉ thêm')} e="1️⃣" t1="Chỉ 1 kết nối" t2="Loại tùy chỉnh" /></Win>
    {[[S.b0 - 0.2, S.c1 - 0.1], [S.d0 - 0.2, S.d1 - 0.15], [S.u1 - 0.2, S.e1 - 0.15]].map(([a, b]) => t > a && t < b && <div key={a} style={{position: 'absolute', left: 0, width: 1020, top: 1254, textAlign: 'center', fontSize: 28, fontWeight: 600, color: '#8A867C'}}>Hình minh họa</div>)}
    <Taps />
  </>; };
const CARDS = [['📋', 'Sao chép địa chỉ', 'Trong Tài liệu API của ITERA'], ['➕', 'Thêm vào Claude', 'Add custom connector'], ['🔐', 'Đăng nhập', 'Connect rồi Cho phép'], ['💬', 'Dùng thử', 'Bật ITERA, rồi nhắn Claude']];
const Pair: React.FC<{y: number}> = ({y}) => { const t = useT(); const k = ease(t, 0.5, 1.1); return <><div style={{position: 'absolute', left: 405, top: y - 82, width: 250 * k, height: 14, borderRadius: 7, background: YEL}} /><div style={{position: 'absolute', left: 150, top: y - 135, width: 270, height: 120, borderRadius: 60, background: ORG, color: '#fff', display: 'grid', placeItems: 'center', paddingBottom: 8, boxSizing: 'border-box', fontSize: 62, fontWeight: 800, letterSpacing: -2}}>Claude</div><Mic x={740} y={y} k={0.37} mood="groove" /></>; };
const Hook = () => { const t = useT(); const out = ease(t, S.a0 - 0.2, S.a0 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; const b = at('h0', 'chỉ bốn'); return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 150, textAlign: 'center', fontWeight: 800, letterSpacing: -3.6, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 84}}>Nối ITERA với Claude</div><div style={{fontSize: 108, color: YEL}}>4 bước là xong!</div></div><Pair y={582} /><List cards={CARDS} times={[b - 0.1, b + 0.15, b + 0.4, b + 0.65]} y={600} /></AbsoluteFill>; };
const End = () => { const t = useT(); if (t < END) return null; const x = (1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080; return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 190, textAlign: 'center', fontSize: 104, fontWeight: 800, letterSpacing: -4, color: YEL, whiteSpace: 'nowrap'}}>Lưu lại làm theo!</div><Pair y={540} /><List cards={CARDS} times={[0, 1, 2, 3].map((i) => S.z0 + i * 0.12)} y={560} />
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1292, textAlign: 'center', fontSize: 32, fontWeight: 600, color: '#B9B9C6'}}>Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
const CUES = order.filter((k) => k !== 'u1' && k !== 'r1').flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); if (t > S.u1 - 0.2 && t < S.e1) return null; const {k, c, s} = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.05);
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1350, textAlign: 'center', textWrap: 'balance', fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? YEL : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
const POPS = [...SC.flatMap((s) => [...s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12), ...(s.chips ?? []).map((c) => c.at)]), ...TAPS.map((k) => k.at + 0.1), S.c1, at('c1', 'muốn ngắt'), S.u1 - 0.1, S.r1 + 1.3, S.e1, at('e1', 'mỗi lần'), S.e2, at('e2', 'chỉ thêm')];
export const IteraClaude = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #3A2219, ${BG} 1150px)`}}>
  <Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} dir="itera_claude" />)}<Draws /><Head scenes={SC} end={END} steps={['Sao chép', 'Thêm', 'Đăng nhập', 'Dùng thử']} /><End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} loop volume={(n) => { const t = n / FPS; const quiet = t > S.u1 - 0.3 && t < S.r1 + D.r1.dur + 0.1; return (quiet ? 0.025 : 0.065) * interpolate(t, [total - 1, total], [1, 0], cl); }} />
  {order.map((k) => <Sfx key={k} src={`itera_claude/${k}.wav`} t={S[k]} v={1} />)}
  {[S.a0, S.b0, S.c0, S.d0, S.z0].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{[...new Set(POPS)].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
