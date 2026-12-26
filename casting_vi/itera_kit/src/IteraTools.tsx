/** ITERA how-to in three parts: two-voice dialogue, SRT to speech, voice cloning. Same tour as IteraGuide; after each part a short funny
 *  conversation plays in a chat window. The replies in the cloning chat are the user's own cloned voice. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Mic} from './IteraNight';
import {Head, List, RED, Scene, Shot, YEL} from './IteraGuide';
import raw from './itera_tools.data.json';

const D = raw as unknown as Data; const {order, start: S, at, total} = timeline(D, 0.28, 1.4);
export const ITERATOOLS_DURATION = sec(total);
const BG = '#0A0A0E', END = S.e0 - 0.2, MENU = 480, BTN = 1100;
const PLAY = [488, 1773, 417, 86], SET = [172, 1775, 206, 80];
const demo = (from: number, part: number, title: string): Scene => ({from, img: '', part, title, top: 0, hits: []});
const SC: Scene[] = [
  {from: S.a0 - 0.2, img: 'dialogue', part: 1, title: 'Tạo hội thoại', top: 130, hits: [[at('a0', 'menu'), 30, 156, 60, 60]]},
  {from: at('a0', 'chọn hội') - 0.2, img: 'menu', part: 1, title: 'Tạo hội thoại', top: MENU, hits: [[at('a0', 'chọn hội') + 0.3, 26, 717, 547, 78]]},
  {from: S.a1 - 0.15, img: 'dialogue', part: 1, title: 'Viết lời thoại', top: 330, hits: [[at('a1', 'tên nhân'), 44, 396, 152, 52, 1], [at('a1', 'hai chấm') + 0.1, 194, 396, 24, 52, 1], [at('a1', 'lời thoại'), 44, 396, 812, 104, 1]], chips: [{t: 'Tên: lời thoại', at: at('a1', 'hai chấm'), x: 230, y: 960, w: 560, c: YEL}]},
  {from: S.a2 - 0.15, img: 'dialogue', part: 1, title: 'Chọn giọng', top: BTN, hits: [[at('a2', 'cài đặt'), ...SET], [at('a2', 'tạo giọng'), ...PLAY]], chips: [{t: '👨 Speaker 1: giọng nam', at: at('a2', 'chọn giọng'), x: 130, y: 560, w: 760, until: at('a2', 'rồi bấm') + 0.9}, {t: '👩 Speaker 2: giọng nữ', at: at('a2', 'từng người'), x: 130, y: 705, w: 760, c: YEL, until: at('a2', 'rồi bấm') + 0.9}]},
  demo(at('a2', 'nghe thử') - 0.1, 1, 'Nghe thử hội thoại'),
  {from: S.b0 - 0.2, img: 'srt', part: 2, title: 'SRT thành giọng', top: 130, hits: [[at('b0', 'menu'), 30, 156, 60, 60]]},
  {from: at('b0', 'chọn srt') - 0.2, img: 'menu', part: 2, title: 'SRT thành giọng', top: MENU, hits: [[at('b0', 'chọn srt') + 0.4, 26, 802, 547, 78]]},
  {from: S.b1 - 0.15, img: 'srt', part: 2, title: 'Dán phụ đề', top: 460, hits: [[at('b1', 'dán phụ'), 40, 492, 836, 206, 1]]},
  {from: at('b1', 'hoặc tải') - 0.15, img: 'srt', part: 2, title: 'Hoặc tải file', top: BTN, hits: [[at('b1', 'tải file'), 22, 1783, 60, 66]], chips: [{t: 'File .srt hoặc .txt', at: at('b1', 'file'), x: 200, y: 720, w: 620, c: YEL}]},
  {from: at('b1', 'giọng sẽ') - 0.15, img: 'srt', part: 2, title: 'Khớp mốc thời gian', top: 460, hits: [[at('b1', 'theo đúng'), 44, 546, 516, 50, 1], [at('b1', 'mốc thời'), 44, 804, 506, 50, 1]]},
  {from: S.b2 - 0.15, img: 'srt', part: 2, title: 'Tạo giọng nói', top: BTN, hits: [[at('b2', 'cài đặt'), ...SET], [at('b2', 'tạo giọng'), ...PLAY]]},
  demo(at('b2', 'nghe thử') - 0.1, 2, 'Nghe thử phụ đề'),
  {from: S.c0 - 0.2, img: 'clone', part: 3, title: 'Nhân bản giọng', top: 130, hits: [[at('c0', 'menu'), 30, 156, 60, 60]]},
  {from: at('c0', 'chọn nhân') - 0.2, img: 'menu', part: 3, title: 'Nhân bản giọng', top: MENU, hits: [[at('c0', 'chọn nhân') + 0.4, 26, 1060, 547, 78]]},
  {from: at('c0', 'rồi bấm') - 0.2, img: 'clone', part: 3, title: 'Nhân bản giọng', top: 130, hits: [[at('c0', 'nút đỏ'), 34, 281, 854, 86]]},
  {from: S.c1 - 0.15, img: 'clone', part: 3, title: 'Tải giọng mẫu', top: 130, hits: [[S.c1 + 0.45, 34, 281, 854, 86, 1]], chips: [{t: '🎤 File ghi âm', at: at('c1', 'file ghi'), x: 210, y: 690, w: 600}, {t: '⏱️ 10 giây đến 5 phút', at: at('c1', '10 giây'), x: 130, y: 830, w: 760, c: YEL}, {t: '✏️ Đặt tên', at: at('c1', 'đặt tên'), x: 270, y: 970, w: 480}, {t: 'Ngôn ngữ + giới tính', at: at('c1', 'ngôn ngữ'), x: 150, y: 1110, w: 720, c: YEL}]},
  {from: S.c2 - 0.15, img: 'clone', part: 3, title: 'Dùng giọng mới', top: 690, hits: [[at('c2', 'sẵn sàng'), 431, 1200, 190, 47, 1], [at('c2', 'sử dụng'), 691, 1288, 169, 76]], chips: [{t: '1.000 credit / giọng', at: at('c2', '1000'), x: 170, y: 540, w: 680, c: YEL, until: at('c2', 'sẵn sàng') - 0.35}]},
  demo(S.k1 - 0.2, 3, 'Giọng nhân bản nè'),
  {from: S.c3 - 0.15, img: 'clone', part: 3, title: 'Xin phép trước nha', top: 690, hits: [[S.c3 + 0.4, 34, 1074, 854, 317, 1]], chips: [{t: '✅ Giọng của mình', at: at('c3', 'của mình'), x: 180, y: 480, w: 660}, {t: '🤝 Người đã đồng ý', at: at('c3', 'đã đồng'), x: 180, y: 625, w: 660, c: YEL}]},
];
const Words: React.FC<{k: string; on: string; off: string}> = ({k, on, off}) => { const t = useT(); return <>{D[k].words.map((w, i) => <span key={i} style={{color: t >= S[k] + w.s ? on : off}}>{w.t} </span>)}</>; };
const Panel: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const t = useT(); if (t < a || t > b + 0.25) return null; return <div style={{position: 'absolute', left: 60, top: 400, width: 900, height: 1080, borderRadius: 52, overflow: 'hidden', background: 'linear-gradient(#1C1C26, #14141A)', boxShadow: '0 0 0 5px #4A2A30, 0 40px 90px rgba(0,0,0,0.7)', opacity: ease(t, a, a + 0.18) * (1 - ease(t, b, b + 0.25))}}>{children}</div>; };
type Line = {k: string; who: string; name: string; right?: boolean};
/** Two people talking: the speaker's avatar bounces, words light up as they are said. */
const Chat: React.FC<{a: number; b: number; lines: Line[]}> = ({a, b, lines}) => { const t = useT(); return <Panel a={a} b={b}>{t < S[lines[0].k] - 0.12 && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 92, fontWeight: 800, letterSpacing: -3, color: YEL, transform: `scale(${pop(t, a, 10)})`}}>🎧 Nghe thử nè!</div>}{lines.map((l, i) => { const s = S[l.k]; if (t < s - 0.12) return null; const live = t < s + D[l.k].dur; const p = pop(t, s - 0.12, 11); return <div key={l.k} style={{position: 'absolute', left: 32, right: 32, top: 34 + i * 258, height: 240, display: 'flex', flexDirection: l.right ? 'row-reverse' : 'row', alignItems: 'center', gap: 20, transform: `scale(${p})`, transformOrigin: l.right ? '95% 50%' : '5% 50%'}}>
  <div style={{width: 132, height: 132, flex: 'none', borderRadius: 66, background: l.right ? RED : '#3A6EA5', display: 'grid', placeItems: 'center', fontSize: 84, boxShadow: live ? `0 0 0 ${8 + 5 * Math.sin(t * 16)}px ${YEL}` : 'none', transform: `translateY(${live ? -10 * Math.abs(Math.sin(t * 9)) : 0}px)`}}>{l.who}</div>
  <div style={{maxWidth: 672, boxSizing: 'border-box', borderRadius: 40, padding: '16px 34px 22px', background: l.right ? '#FFE9A8' : '#fff', color: BG}}><div style={{fontSize: 32, fontWeight: 700, color: l.right ? '#A33A36' : '#3A6EA5'}}>{l.name}</div><div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1.14}}><Words k={l.k} on={BG} off="#A9A9B4" /></div></div></div>; })}</Panel>; };
const code = (s: number) => `00:00:${String(Math.floor(s)).padStart(2, '0')},${String(Math.round((s % 1) * 1000)).padStart(3, '0')}`;
/** The subtitle file being read: each cue lights up inside its own time range. */
const Cues: React.FC<{a: number; b: number; ks: string[]}> = ({a, b, ks}) => { const t = useT(); const z = S[ks[0]], run = Math.max(0, Math.min(t, S[ks[2]] + D[ks[2]].dur) - z), len = S[ks[2]] + D[ks[2]].dur - z; return <Panel a={a} b={b}><div style={{position: 'absolute', left: 44, right: 44, top: 36, display: 'flex', alignItems: 'center', gap: 26}}><div style={{fontSize: 60}}>🔊</div><div style={{flex: 1, height: 20, borderRadius: 10, background: '#3A3A46'}}><div style={{width: `${(run / len) * 100}%`, height: 20, borderRadius: 10, background: YEL}} /></div><div style={{fontSize: 46, fontWeight: 800, color: '#fff', fontVariantNumeric: 'tabular-nums'}}>0:0{run.toFixed(1)}</div></div>
  {ks.map((k, i) => { const live = t >= S[k] - 0.05 && t < S[k] + D[k].dur; return <div key={k} style={{position: 'absolute', left: 36, right: 36, top: 150 + i * 304, height: 280, boxSizing: 'border-box', borderRadius: 38, padding: '22px 34px', background: live ? '#33290D' : '#22222C', border: `6px solid ${live ? YEL : '#34343F'}`, transform: `scale(${live ? 1.02 : 1})`}}><div style={{fontSize: 36, fontWeight: 700, color: live ? YEL : '#9A9AA6', fontVariantNumeric: 'tabular-nums'}}>{i + 1} · {code(S[k] - z)} → {code(S[k] - z + D[k].dur)}</div><div style={{marginTop: 8, fontSize: 62, fontWeight: 800, letterSpacing: -2, lineHeight: 1.14}}><Words k={k} on="#fff" off="#777784" /></div></div>; })}</Panel>; };
const CARDS = [['💬', 'Tạo hội thoại', 'Mỗi nhân vật một giọng'], ['📝', 'SRT thành giọng', 'Đọc đúng mốc thời gian'], ['🧬', 'Nhân bản giọng', 'Từ một đoạn ghi âm']];
const say = (t: number, a: number, x: number, txt: string, c: string) => <div style={{position: 'absolute', left: x, top: 408, width: 230, height: 104, borderRadius: 40, background: c, color: BG, display: 'grid', placeItems: 'center', paddingBottom: 6, boxSizing: 'border-box', fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${pop(t, a, 9)})`}}>{txt}</div>;
const Hook = () => { const t = useT(); const out = ease(t, S.a0 - 0.2, S.a0 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 165, textAlign: 'center', fontWeight: 800, letterSpacing: -3.6, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 80}}>Một mình bạn</div><div style={{fontSize: 104, color: YEL}}>Đủ mọi vai!</div></div>
  <Mic x={250} y={690} k={0.6} mood="happy" /><Mic x={770} y={690} k={0.6} mood={t > 1 ? 'groove' : 'happy'} />{say(t, 0.25, 350, 'Ê bạn!', '#fff')}{t > 0.9 && <div style={{position: 'absolute', left: 0, top: 122}}>{say(t, 0.95, 440, 'Hả? 😆', YEL)}</div>}
  <List cards={CARDS} times={[at('h0', 'ba cách') - 0.1, at('h0', 'ba cách') + 0.2, at('h0', 'có sẵn') - 0.1]} y={735} /></AbsoluteFill>; };
const End = () => { const t = useT(); if (t < END) return null; const x = (1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080; return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 185, textAlign: 'center', fontSize: 100, fontWeight: 800, letterSpacing: -4, color: YEL, whiteSpace: 'nowrap'}}>Thử cách nào trước?</div><Mic x={330} y={650} k={0.56} mood="groove" /><Mic x={690} y={650} k={0.56} mood="happy" /><List cards={CARDS} times={[S.e0, S.e0 + 0.12, S.e0 + 0.24]} y={680} />
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1246, textAlign: 'center', fontSize: 34, fontWeight: 600, color: '#B9B9C6'}}>Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
const TALK = /^[dfkv]\d$/; const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); const {k, c, s} = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; if (TALK.test(k) || SC.some((q, i) => !q.img && t >= q.from + 0.05 && t < SC[i + 1].from + 0.1)) return null; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.05);
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1350, textAlign: 'center', textWrap: 'balance', fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? YEL : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
const POPS = [...new Set([...SC.flatMap((s) => [...s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12), ...(s.chips ?? []).map((c) => c.at + 0.02)]), ...order.filter((k) => TALK.test(k)).map((k) => S[k] - 0.1)])];
const chatFrom = SC.filter((s) => !s.img).map((s) => s.from);
export const IteraTools = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #43181D, ${BG} 1150px)`}}>
  <Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} dir="itera_tools" />)}<Head scenes={SC} end={END} steps={['Hội thoại', 'SRT', 'Nhân bản']} />
  <Chat a={chatFrom[0]} b={S.b0 - 0.25} lines={[{k: 'd1', who: '👨', name: 'Speaker 1'}, {k: 'd2', who: '👩', name: 'Speaker 2', right: true}, {k: 'd3', who: '👨', name: 'Speaker 1'}, {k: 'd4', who: '👩', name: 'Speaker 2', right: true}]} />
  <Cues a={chatFrom[1]} b={S.c0 - 0.25} ks={['f1', 'f2', 'f3']} />
  <Chat a={chatFrom[2]} b={S.c3 - 0.2} lines={[{k: 'k1', who: '👨', name: 'Bạn của Dung'}, {k: 'v1', who: '🤖', name: 'Giọng nhân bản: Dung Dung', right: true}, {k: 'k2', who: '😱', name: 'Bạn của Dung'}, {k: 'v2', who: '🤖', name: 'Giọng nhân bản: Dung Dung', right: true}]} />
  <End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} loop volume={(n) => { const t = n / FPS; const quiet = order.some((k) => TALK.test(k) && t > S[k] - 0.3 && t < S[k] + D[k].dur + 0.1); return (quiet ? 0.025 : 0.065) * interpolate(t, [total - 1, total], [1, 0], cl); }} />
  {order.map((k) => <Sfx key={k} src={`itera_tools/${k}.wav`} t={S[k]} v={1} />)}
  {[S.a0, S.b0, S.c0, S.e0].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{POPS.map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
