/** Day 11: a joke read by AI, then how the emotion tags that make it funny are added (screens from the long guide). */
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot, YEL} from '../IteraGuide';
import {AiLine, Bed, Captions, Voice} from './kit';
import raw from './d11.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.35, 1.6); const {start: S, at, total} = tl;
export const D11_DURATION = sec(total);
const BG = '#0A0A0E', END = S.z - 0.25, INK = '#17101F';
const SC: Scene[] = [
  {from: S.g6 - 0.2, img: 'editor', part: 1, title: 'Dán chữ vào', top: 270, hits: [[at('g6', 'dán chữ') + 0.2, 16, 280, 884, 892, 1]]},
  {from: at('g6', 'bấm thêm') - 0.15, img: 'editor', part: 1, title: 'Thêm thẻ tự động', top: 1040, hits: [[at('g6', 'thẻ cảm'), 18, 1593, 434, 76]], chips: [{t: '🪄 Máy tự chèn thẻ', at: at('g6', 'máy tự'), x: 190, y: 660, w: 640, c: YEL}]},
  {from: S.g7 - 0.15, img: 'editor', part: 2, title: 'Tự gõ thẻ', top: 270, hits: [[at('g7', 'gõ thẻ'), 20, 284, 172, 48, 1], [S.sad + 0.3, 18, 450, 880, 104, 1]], chips: [{t: '[laughs] + câu nói', at: at('g7', 'ngoặc vuông'), x: 200, y: 1140, w: 620, until: S.sad - 0.15}, {t: '[sad] 😢', at: S.sad - 0.1, x: 330, y: 1140, w: 360, c: '#9CC4FF', until: S.g9 - 0.2}]},
  {from: S.g9 - 0.15, img: 'eleven', part: 3, title: 'Chỉnh độ biểu cảm', top: 880, hits: [[at('g9', 'ổn định'), 28, 1374, 868, 148, 1]], chips: [{t: '← Kéo qua trái', at: at('g9', 'xuống thấp'), x: 80, y: 1090, w: 520, c: YEL}]},
  {from: at('g9', 'xong thì') - 0.15, img: 'editor', part: 3, title: 'Tạo giọng nói', top: 1040, hits: [[at('g9', 'tạo giọng'), 300, 1687, 605, 86]]},
];
const Title: React.FC<{a: string; b: string; from?: number; c?: string}> = ({a, b, from = -1, c = '#fff'}) => { const t = useT(); return <div style={{position: 'absolute', left: 0, width: 1020, top: 190, textAlign: 'center', fontWeight: 800, letterSpacing: -4, lineHeight: 1.12, color: c, whiteSpace: 'nowrap', WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${from < 0 ? 1 : pop(t, from, 11)})`}}><div style={{fontSize: 88}}>{a}</div><div style={{fontSize: 112, color: YEL}}>{b}</div></div>; };
const Hook = () => { const t = useT(); const out = ease(t, S.g6 - 0.2, S.g6 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; const p = at('fun', 'là kiêng'), h = S.h - 0.15, tg = at('h', 'thẻ cảm'); return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`, background: 'radial-gradient(circle at 510px 800px, #FF9A3D, #C2321F 1150px)'}}><Rays c="#fff" o={0.16} spin={t > p ? 40 : 8} />
  {t < h ? <Title a="Người đọc" b="hay AI đọc?" /> : <Title a="AI đọc đó!" b="Nhờ thẻ cảm xúc" from={h} />}
  {['🍗', '🍕', '🧋', '🍩', '🍜', '🍰'].map((e, i) => { const a = i * Math.PI / 3 + t * 1.5; return <div key={e} style={{position: 'absolute', left: 445 + Math.cos(a) * 385, top: 800 + Math.sin(a) * 260, fontSize: 118, lineHeight: 1, transform: `scale(${t < 1 ? 1 : pop(t, 0, 9)}) rotate(${Math.sin(t * 8 + i) * 16}deg)`}}>{e}</div>; })}
  <Mic x={510} y={1120} k={1.02} mood={t > p ? 'laugh' : 'happy'} />
  {t > p + 0.3 && t < h && <div style={{position: 'absolute', left: 590, top: 520, background: '#fff', color: INK, border: `9px solid ${INK}`, borderRadius: 34, padding: '2px 26px 14px', fontSize: 66, fontWeight: 800, letterSpacing: -2, transform: `scale(${pop(t, p + 0.3, 6)}) rotate(6deg)`}}>Tới 9 giờ! 🕘</div>}
  {t > tg && ['[laughs]', '[sad]', '[whispers]'].map((g, i) => <div key={g} style={{position: 'absolute', left: [70, 640, 560][i], top: [560, 520, 1160][i], background: ['#FFD84D', '#9CC4FF', '#fff'][i], color: INK, border: `9px solid ${INK}`, borderRadius: 34, padding: '4px 26px 14px', fontSize: 60, fontWeight: 800, letterSpacing: -2, transform: `scale(${pop(t, tg + i * 0.12, 7)}) rotate(${[-6, 5, -4][i]}deg)`}}>{g}</div>)}</AbsoluteFill>; };
const End = () => { const t = useT(); if (t < END) return null; const g = at('z', 'gửi mình'); return <AbsoluteFill style={{transform: `translateX(${(1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080}px)`, background: 'radial-gradient(circle at 510px 800px, #7A5CFF, #2E1A78 1150px)'}}><Rays c="#fff" o={0.1} /><Title a="Gửi mình một câu" b="mình gợi ý thẻ" />
  <div style={{position: 'absolute', left: 60, top: 500, width: 640, background: '#fff', color: INK, border: `9px solid ${INK}`, borderRadius: '48px 48px 48px 14px', padding: '20px 36px 34px', boxSizing: 'border-box', fontSize: 56, fontWeight: 700, letterSpacing: -1.6, lineHeight: 1.2}}>“Lương về rồi... mà lương lại đi rồi.”</div>
  {t > g && <div style={{position: 'absolute', right: 120, top: 760, width: 640, background: YEL, color: INK, border: `9px solid ${INK}`, borderRadius: '48px 48px 14px 48px', padding: '20px 36px 34px', boxSizing: 'border-box', fontSize: 56, fontWeight: 700, letterSpacing: -1.6, lineHeight: 1.2, transform: `scale(${pop(t, g, 9)})`}}><b style={{color: '#1F8F5F'}}>[excited]</b> Lương về rồi... <b style={{color: '#2F6BFF'}}>[sad]</b> mà lương lại đi rồi.</div>}<Mic x={215} y={1240} k={0.5} mood={t > g ? 'laugh' : 'happy'} /><AiLine y={1262} /></AbsoluteFill>; };
export const D11 = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #43181D, ${BG} 1150px)`}}><Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} />)}<Head scenes={SC} end={END} steps={['Máy chèn', 'Tự gõ', 'Tạo giọng']} /><End />
  <Captions D={D} tl={tl} alt={['fun', 'sad']} /><Bed v={0.065} total={total} duck={(x) => x < S.h - 0.1 || (x > S.sad - 0.2 && x < S.g9)} /><Voice dir="d11" tl={tl} />
  {[S.g6, S.g7, S.g9, S.z].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{[S.h, at('g6', 'thẻ cảm') + 0.12, at('g7', 'ngoặc vuông'), at('g9', 'tạo giọng') + 0.12, at('z', 'gửi mình')].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
