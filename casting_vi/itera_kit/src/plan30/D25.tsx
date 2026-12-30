/** Day 25: a friend is fooled by a cloned voice, then the cloning steps and the consent rule. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Chat, Cues, DARK, Full, GOLD, Person, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d25.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.3, 1.8); const {start: S, at, total} = tl; const dur = (k: string) => S[k] + D[k].dur;
export const D25_DURATION = sec(total);
const TOOL = S.c0 - 0.25, END = S.z - 0.2, REV = S.h - 0.15;
const SC: Scene[] = [
  {from: TOOL, img: 'menu', part: 1, title: 'Nhân bản giọng nói', top: 480, hits: [[at('c0', 'chọn nhân') + 0.4, 26, 1060, 547, 78]]},
  {from: at('c0', 'rồi bấm') - 0.2, img: 'clone', part: 1, title: 'Bấm nút đỏ', top: 130, hits: [[at('c0', 'nút đỏ'), 34, 281, 854, 86]]},
  {from: S.c1 - 0.15, img: 'clone', part: 1, title: 'Tải giọng mẫu', top: 130, hits: [[S.c1 + 0.45, 34, 281, 854, 86, 1]], chips: [{t: '🎤 File ghi âm', at: at('c1', 'file ghi'), x: 210, y: 690, w: 600}, {t: '⏱️ 10 giây đến 5 phút', at: at('c1', '10 giây'), x: 130, y: 830, w: 760, c: GOLD}, {t: '✏️ Đặt tên', at: at('c1', 'đặt tên'), x: 270, y: 970, w: 480}, {t: 'Ngôn ngữ + giới tính', at: at('c1', 'ngôn ngữ'), x: 150, y: 1110, w: 720, c: GOLD}]},
  {from: S.c2 - 0.15, img: 'clone', part: 2, title: 'Dùng giọng mới', top: 690, hits: [[at('c2', 'sẵn sàng'), 431, 1200, 190, 47, 1], [at('c2', 'sử dụng'), 691, 1288, 169, 76]], chips: [{t: '1.000 credit / giọng', at: at('c2', '1000'), x: 170, y: 540, w: 680, c: GOLD, until: at('c2', 'sẵn sàng') - 0.35}]},
  {from: S.c3 - 0.15, img: 'clone', part: 3, title: 'Xin phép trước nha', top: 690, hits: [[S.c3 + 0.4, 34, 1074, 854, 317, 1]], chips: [{t: '✅ Giọng của mình', at: at('c3', 'của mình'), x: 180, y: 480, w: 660}, {t: '🤝 Người đã đồng ý', at: at('c3', 'đã đồng'), x: 180, y: 625, w: 660, c: GOLD}]},
];
export const D25 = () => { const t = useT(); return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #43181D, #0A0A0E 1150px)'}}>
  {t < TOOL + 0.4 && <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #FF6F91, #7B1D6B 1150px)', transform: `translateX(${-1080 * ease(t, TOOL, TOOL + 0.35)}px)`}}><Rays c="#fff" o={0.13} />{t < REV ? <Title a="Ai đang nói vậy?" b="Dung thiệt hả? 🤔" /> : <Title a="Không phải Dung!" b="Giọng nhân bản!" from={REV} />}<Chat D={D} tl={tl} b={REV - 0.05} lines={[{k: 'k1', who: '👨', name: 'Bạn của Dung'}, {k: 'v1', who: '🤖', name: 'Giọng nhân bản: Dung Dung', right: true}, {k: 'k2', who: '😱', name: 'Bạn của Dung'}, {k: 'v2', who: '🤖', name: 'Giọng nhân bản: Dung Dung', right: true}]} />
    {t > REV && <><Mic x={300} y={1180} k={0.85} mood="groove" /><Mic x={725} y={1180} k={0.85} mood="groove" /><Tag x={120} y={500} from={REV + 0.2} rot={-6}>Bản gốc</Tag><Tag x={570} y={500} from={at('h', 'giọng nhân')} rot={5} bg={GOLD}>Bản sao AI</Tag></>}</AbsoluteFill>}
  {SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} dir="itera_tools" />)}<Head scenes={SC} end={END} steps={['Tải mẫu', 'Dùng', 'Xin phép']} />
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #35C3E8, #1B3F9C 1150px)"><Rays c="#fff" o={0.12} /><Title a="Có giọng nhân bản" b="cho đọc gì trước?" from={END + 0.1} sb={100} />{['📖 Truyện ru con ngủ', '🛒 Livestream bán hàng', '💌 Lời chúc cho mẹ'].map((l, i) => <div key={l} style={{position: 'absolute', left: 110, top: 490 + i * 165, width: 800, height: 138, boxSizing: 'border-box', borderRadius: 46, background: i === 1 ? GOLD : '#fff', color: DARK, border: `9px solid ${DARK}`, display: 'grid', placeItems: 'center', paddingBottom: 8, fontSize: 62, fontWeight: 800, letterSpacing: -2, transform: `scale(${pop(t, END + 0.4 + i * 0.3, 9)})`}}>{l}</div>)}<Mic x={510} y={1245} k={0.42} mood="happy" /><AiLine y={1266} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} hide={(k) => /^[kv]/.test(k)} /><Bed v={0.065} total={total} duck={(x) => x < REV} /><Voice dir="d25" tl={tl} />
  {[REV, TOOL, S.c2, S.c3, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.05} v={0.2} />)}{[S.v1, S.k2, S.v2, at('h', 'giọng nhân'), at('c0', 'nút đỏ') + 0.12, at('c1', '10 giây'), at('c2', '1000'), at('c2', 'sử dụng') + 0.12, at('c3', 'đã đồng')].map((x) => <Sfx key={x} src="fx/pop.wav" t={x - 0.02} v={0.28} />)}</AbsoluteFill>; };
