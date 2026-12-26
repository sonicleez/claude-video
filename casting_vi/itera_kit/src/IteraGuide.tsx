/** ITERA how-to in three parts: pick a voice (ElevenLabs, MiniMax, community), add emotion tags, dub a video.
 *  Real screenshots in a window; the control being named gets a ring and a tap. Real voice samples play where the narrator says "listen". */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Mic} from './IteraNight';
import raw from './itera_guide.data.json';

const D = raw as unknown as Data; const {order, start: S, at, total} = timeline(D, 0.3, 1.3);
export const ITERAGUIDE_DURATION = sec(total);
export const RED = '#E5534F', YEL = '#FFD84D';
const BG = '#0A0A0E';
const X = 60, Y = 400, W = 900, H = 900, K = W / 923;
export type Chip = {t: string; at: number; x: number; y: number; w: number; c?: string; until?: number};
/** hits: [time, x, y, w, h] in 923x2000 screenshot pixels; a 6th value 1 = ring only. top = first visible row. */
export type Scene = {from: number; img: string; part: number; title: string; top: number; hits: number[][]; chips?: Chip[]};
const SAMPLE = 1140;
const SC: Scene[] = [
  {from: S.g1 - 0.2, img: 'editor', part: 1, title: 'Chọn giọng', top: 1040, hits: [[at('g1', 'cài đặt'), 470, 1593, 435, 76]]},
  {from: at('g1', 'là thấy') - 0.1, img: 'eleven', part: 1, title: 'Chọn giọng', top: 330, hits: [[at('g1', 'nhà cung'), 28, 492, 868, 100, 1], [at('g2', 'elevenlabs'), 34, 501, 274, 81], [at('g3', 'bấm qua'), 325, 501, 273, 81]], chips: [{t: '🎧 Giọng ElevenLabs', at: S.el - 0.1, x: 190, y: SAMPLE, w: 640, c: YEL, until: S.g3 - 0.15}]},
  {from: at('g3', 'đây') + 0.15, img: 'minimax', part: 1, title: 'Giọng MiniMax', top: 330, hits: [[at('g3', 'đây') + 0.5, 325, 501, 273, 81, 1]]},
  {from: at('g3', 'chỉnh được') - 0.15, img: 'minimax', part: 1, title: 'Giọng MiniMax', top: 880, hits: [[at('g3', 'tốc độ'), 28, 1200, 868, 148, 1], [at('g3', 'cao độ'), 28, 1374, 868, 148, 1], [at('g3', 'âm lượng'), 28, 1548, 868, 148, 1]], chips: [{t: '🎧 Giọng MiniMax', at: S.mm - 0.1, x: 210, y: 440, w: 600, c: YEL, until: S.g4 - 0.2}]},
  {from: S.g4 - 0.15, img: 'minimax', part: 1, title: 'Chọn giọng nói', top: 480, hits: [[at('g4', 'ô chọn'), 34, 678, 854, 88], [at('g4', 'ngôn ngữ'), 34, 1093, 854, 77]]},
  {from: S.g5 - 0.15, img: 'eleven', part: 1, title: 'Giọng cộng đồng', top: 330, hits: [[at('g5', 'giọng cộng'), 26, 770, 330, 56]], chips: [{t: '🔍 Gõ tên giọng cần tìm', at: at('g5', 'gõ tên'), x: 150, y: 1010, w: 720, c: YEL}]},
  {from: S.g6 - 0.2, img: 'editor', part: 2, title: 'Thẻ cảm xúc', top: 270, hits: [[at('g6', 'dán chữ') + 0.1, 16, 280, 884, 892, 1]]},
  {from: at('g6', 'bấm thêm') - 0.15, img: 'editor', part: 2, title: 'Thêm thẻ tự động', top: 1040, hits: [[at('g6', 'thẻ cảm') < at('g6', 'bấm thêm') ? at('g6', 'thêm thẻ') + 0.2 : at('g6', 'thẻ cảm'), 18, 1593, 434, 76]], chips: [{t: '🪄 Máy tự chèn thẻ', at: at('g6', 'máy tự'), x: 190, y: 660, w: 640, c: YEL}]},
  {from: S.g7 - 0.15, img: 'editor', part: 2, title: 'Tự chèn thẻ', top: 270, hits: [[at('g7', 'gõ thẻ'), 20, 284, 172, 48, 1], [S.fun + 0.3, 18, 562, 830, 104, 1], [S.sad + 0.3, 18, 450, 880, 104, 1]],
    chips: [{t: '[laughs] + câu nói', at: at('g7', 'ngoặc vuông'), x: 200, y: SAMPLE, w: 620, until: S.fun - 0.15}, {t: '[laughs] 😂', at: S.fun - 0.1, x: 300, y: SAMPLE, w: 420, c: YEL, until: S.sad - 0.12}, {t: '[sad] 😢', at: S.sad - 0.1, x: 330, y: SAMPLE, w: 360, c: '#9CC4FF', until: S.g8 - 0.2}]},
  {from: S.g8 - 0.15, img: 'eleven', part: 2, title: 'Gõ đúng loại ngoặc', top: 330, hits: [[at('g8', 'elevenlabs'), 34, 501, 274, 81, 1], [at('g8', 'minimax'), 325, 501, 273, 81, 1]], chips: [{t: 'ElevenLabs: [laughs]', at: at('g8', 'elevenlabs'), x: 130, y: 860, w: 760, c: '#fff'}, {t: 'MiniMax 2.8: (laughs)', at: at('g8', 'gõ thẻ'), x: 130, y: 1010, w: 760, c: YEL}]},
  {from: S.g9 - 0.15, img: 'eleven', part: 2, title: 'Chỉnh độ biểu cảm', top: 880, hits: [[at('g9', 'ổn định'), 28, 1374, 868, 148, 1]], chips: [{t: '← Kéo qua trái', at: at('g9', 'xuống thấp'), x: 80, y: 1090, w: 520, c: YEL}]},
  {from: at('g9', 'xong thì') - 0.15, img: 'editor', part: 2, title: 'Tạo giọng nói', top: 1040, hits: [[at('g9', 'tạo giọng'), 300, 1687, 605, 86]]},
  {from: S.g10 - 0.2, img: 'editor', part: 3, title: 'Lồng tiếng video', top: 40, hits: [[at('g10', 'menu'), 30, 70, 60, 60]]},
  {from: at('g10', 'chọn lồng') - 0.2, img: 'menu', part: 3, title: 'Lồng tiếng video', top: 480, hits: [[at('g10', 'chọn lồng') + 0.35, 26, 974, 547, 78]]},
  {from: S.g11 - 0.15, img: 'dub', part: 3, title: 'Tải video lên', top: 200, hits: [[at('g11', 'tải file'), 354, 604, 215, 84]], chips: [{t: 'MP4, MOV, MP3... tối đa 1 GB', at: at('g11', 'video'), x: 70, y: 1110, w: 880, c: YEL}]},
  {from: S.g12 - 0.15, img: 'dub', part: 3, title: 'Chọn ngôn ngữ', top: 1040, hits: [[at('g12', 'cài đặt'), 18, 1692, 202, 80]], chips: [{t: 'Ngôn ngữ gốc', at: at('g12', 'ngôn ngữ gốc'), x: 190, y: 560, w: 640}, {t: 'Ngôn ngữ muốn lồng', at: at('g12', 'ngôn ngữ muốn'), x: 150, y: 705, w: 720, c: YEL}, {t: 'Số người nói', at: at('g12', 'số người'), x: 190, y: 850, w: 640}]},
  {from: S.g13 - 0.15, img: 'dub', part: 3, title: 'Xem chi phí trước', top: 200, hits: [[at('g13', 'chi phí'), 120, 718, 682, 80, 1]], chips: [{t: '3.000 credit / phút', at: at('g13', '3000'), x: 190, y: 1110, w: 640, c: YEL}]},
  {from: at('g13', 'rồi bấm') - 0.15, img: 'dub', part: 3, title: 'Tạo lồng tiếng', top: 1040, hits: [[at('g13', 'tạo lồng'), 637, 1687, 268, 86]]},
];
const chip = (c: Chip, t: number) => t < c.at || (c.until && t > c.until) ? null : <div key={c.t} style={{position: 'absolute', left: c.x, top: c.y, width: c.w, height: 118, boxSizing: 'border-box', borderRadius: 62, background: c.c ?? '#fff', color: BG, fontSize: 56, fontWeight: 800, letterSpacing: -1.6, whiteSpace: 'nowrap', display: 'grid', placeItems: 'center', paddingBottom: 8, boxShadow: '0 16px 40px rgba(0,0,0,0.55)', transform: `scale(${pop(t, c.at, 10)})`}}>{c.t}</div>;
/** end = when the last scene leaves; a scene with an empty img is drawn elsewhere (IteraTools' chats). */
export const Shot: React.FC<{i: number; scenes?: Scene[]; end?: number; dir?: string}> = ({i, scenes = SC, end = S.g14 - 0.2, dir = 'itera_guide'}) => { const t = useT(); const s = scenes[i], next = scenes[i + 1]; const a = s.from, b = next ? next.from : end; const slideIn = !i || scenes[i - 1].part !== s.part, slideOut = !next || next.part !== s.part;
  if (!s.img || t < a || t > b + (slideOut ? 0.35 : 0.22)) return null; const oc = Easing.out(Easing.cubic);
  const x = (slideIn ? (1 - ease(t, a, a + 0.35, oc)) * 1080 : 0) - (slideOut ? ease(t, b, b + 0.35, oc) * 1080 : 0); const fade = slideIn ? 1 : ease(t, a, a + 0.2);
  const h = s.hits.filter((q) => t >= q[0] - 0.35).pop() ?? s.hits[0]; const last = s.hits[s.hits.length - 1]; const ox = (last[1] + last[3] / 2) * K, oy = Math.max(0, Math.min(H, (last[2] + last[4] / 2 - s.top) * K)); const z = 1 + 0.045 * ease(t, a + 0.3, last[0] + 0.3);
  const first = h === s.hits[0]; const hold = s.hits.some((q) => q[0] > h[0]) || h[5] ? 9 : 1.6; const ring = ease(t, h[0] - (first ? 0.6 : 0.35), h[0] - (first ? 0.3 : 0.15)) * (1 - ease(t, h[0] + hold, h[0] + hold + 0.3)); const P = 9;
  return <div style={{position: 'absolute', inset: 0, transform: `translateX(${x}px)`, opacity: fade}}>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, borderRadius: 52, overflow: 'hidden', background: BG, boxShadow: '0 0 0 5px #4A2A30, 0 40px 90px rgba(0,0,0,0.7)'}}><div style={{position: 'absolute', inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${z})`}}>
      <Img src={staticFile(`${dir}/${s.img}.jpg`)} style={{position: 'absolute', left: 0, top: -s.top * K, width: W, height: 2000 * K, maxWidth: 'none'}} />
      <div style={{position: 'absolute', left: h[1] * K - P, top: (h[2] - s.top) * K - P, width: h[3] * K + P * 2, height: h[4] * K + P * 2, boxSizing: 'border-box', borderRadius: 30, border: `8px solid ${YEL}`, boxShadow: '0 0 0 2000px rgba(0,0,0,0.5)', opacity: ring, transform: `scale(${1.1 - 0.1 * Math.min(1, ring)})`}} /></div></div>
    {(s.chips ?? []).map((c) => chip(c, t))}
    {s.hits.filter((q) => !q[5]).map((q) => { const gx = ox + ((q[1] + q[3] / 2) * K - ox) * z, gy = oy + ((q[2] + q[4] / 2 - s.top) * K - oy) * z; return <Hand key={q[0]} x={X + gx} y={Y + gy + 14} at={q[0] + 0.12} />; })}
  </div>; };
/** Title and the 1-2-3 progress stay put while the screenshots change underneath. */
export const Head: React.FC<{scenes?: Scene[]; end?: number; steps?: string[]}> = ({scenes = SC, end = S.g14 - 0.2, steps = ['Chọn giọng', 'Cảm xúc', 'Lồng tiếng']}) => { const t = useT(); const i = scenes.filter((s) => t >= s.from).length - 1; if (i < 0 || t > end + 0.1) return null; const s = scenes[i]; let j = i; while (j > 0 && scenes[j - 1].title === s.title) j--;
  return <><div style={{position: 'absolute', left: 0, width: 1020, top: 168, display: 'flex', justifyContent: 'center', gap: 16}}>{steps.map((l, k) => <div key={l} style={{height: 58, padding: '0 26px 4px', borderRadius: 30, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 700, background: k + 1 === s.part ? RED : k + 1 < s.part ? '#2E7D55' : '#24242C', color: k + 1 > s.part ? '#9A9AA6' : '#fff'}}>{k + 1 < s.part ? '✓' : `${k + 1}.`} {l}</div>)}</div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 252, textAlign: 'center', fontSize: 92, fontWeight: 800, letterSpacing: -3.6, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${pop(t, scenes[j].from, 12)})`}}>{s.title}</div></>; };
const CARDS = [['🎙️', 'Chọn giọng', 'ElevenLabs, MiniMax, cộng đồng'], ['🎭', 'Thẻ cảm xúc', 'Cười, buồn, thì thầm...'], ['🎬', 'Lồng tiếng', 'Đổi ngôn ngữ cho video']];
export const List: React.FC<{times: number[]; y: number; cards?: string[][]}> = ({times, y, cards = CARDS}) => { const t = useT(); return <>{cards.map(([e, a, b], i) => <div key={a} style={{position: 'absolute', left: 70, top: y + i * 186, width: 880, height: 162, boxSizing: 'border-box', borderRadius: 44, background: '#1B1B22', border: '4px solid #4A2A30', display: 'flex', alignItems: 'center', gap: 32, padding: '0 36px', transform: `scale(${pop(t, times[i], 10)})`}}><div style={{fontSize: 84}}>{e}</div><div><div style={{fontSize: 62, fontWeight: 800, letterSpacing: -2, color: '#fff', lineHeight: 1.1}}>{i + 1}. {a}</div><div style={{fontSize: 38, fontWeight: 600, color: '#B9B9C6'}}>{b}</div></div></div>)}</>; };
const Hook = () => { const t = useT(); const out = ease(t, S.g1 - 0.2, S.g1 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 170, textAlign: 'center', fontWeight: 800, letterSpacing: -3.6, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 80}}>Mới dùng ITERA?</div><div style={{fontSize: 104, color: YEL}}>Biết 3 món này</div></div><Mic x={510} y={690} k={0.62} mood={t > 1.5 ? 'groove' : 'happy'} /><List times={[at('g0', 'chọn giọng') - 0.1, at('g0', 'thêm cảm') - 0.1, at('g0', 'lồng tiếng') - 0.15]} y={735} /></AbsoluteFill>; };
const End = () => { const t = useT(); if (t < S.g14 - 0.2) return null; const x = (1 - ease(t, S.g14 - 0.2, S.g14 + 0.15, Easing.out(Easing.cubic))) * 1080; const q = at('g14', 'bạn muốn'); return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 185, textAlign: 'center', fontSize: 100, fontWeight: 800, letterSpacing: -4, color: YEL, whiteSpace: 'nowrap', transform: `scale(${pop(t, t < q ? S.g14 : q, 11)})`}}>{t < q ? 'Đủ nghề rồi!' : 'Thử món nào trước?'}</div><Mic x={510} y={650} k={0.56} mood="groove" /><List times={[S.g14, S.g14 + 0.12, S.g14 + 0.24]} y={680} />
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1242, textAlign: 'center', fontSize: 32, fontWeight: 600, lineHeight: 1.35, color: '#B9B9C6'}}>Chỉ lồng tiếng video của bạn hoặc được phép dùng<br />Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); const {k, c, s} = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.05); const demo = !k.startsWith('g');
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1350, textAlign: 'center', textWrap: 'balance', fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? (demo ? '#8FE3B0' : YEL) : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
const POPS = [...new Set(SC.flatMap((s) => [...s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12), ...(s.chips ?? []).map((c) => c.at + 0.02)]))];
export const IteraGuide = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #43181D, ${BG} 1150px)`}}>
  <Hook />{SC.map((_, i) => <Shot key={i} i={i} />)}<Head /><End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} loop volume={(n) => { const t = n / FPS; const quiet = ['el', 'mm', 'fun', 'sad'].some((k) => t > S[k] - 0.25 && t < S[k] + D[k].dur + 0.1); return (quiet ? 0.015 : 0.065) * interpolate(t, [total - 1, total], [1, 0], cl); }} />
  {order.map((k) => <Sfx key={k} src={`itera_guide/${k}.wav`} t={S[k]} v={1} />)}
  {[S.g1, S.g6, S.g10, S.g14].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{POPS.map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
