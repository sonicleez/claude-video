/** Shared parts of the 30-day plan videos: word-lit captions, narration track, music bed, AI-voice line. */
import React from 'react';
import {Audio, interpolate, staticFile} from 'remotion';
import {FPS} from '../brand';
import {Data} from '../timeline';
import {Sfx, cl, useT} from '../LinkWorld';

export type TL = {order: string[]; start: Record<string, number>; total: number};
export const Captions: React.FC<{D: Data; tl: TL; hot?: string; alt?: string[]; altC?: string; top?: number; stroke?: string}> = ({D, tl, hot = '#FFD84D', alt = [], altC = '#8FE3B0', top = 1350, stroke = '#000'}) => { const t = useT();
  const cues = tl.order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: tl.start[k] + c.s}))); const {k, c, s} = cues.filter((x) => t >= x.s).pop() ?? cues[0]; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.01);
  return <div style={{position: 'absolute', left: 50, width: 920, top, textAlign: 'center', textWrap: 'balance', fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: `16px ${stroke}`, paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= tl.start[k] + x.s ? (alt.includes(k) ? altC : hot) : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
export const Voice: React.FC<{dir: string; tl: TL}> = ({dir, tl}) => <>{tl.order.map((k) => <Sfx key={k} src={`plan30/${dir}/${k}.wav`} t={tl.start[k]} v={1} />)}</>;
export const Bed: React.FC<{src?: string; v: number; total: number; duck?: (t: number) => boolean}> = ({src = 'getit_fb/music.wav', v, total, duck}) => <Audio src={staticFile(src)} loop volume={(n) => { const t = n / FPS; return v * (duck?.(t) ? 0.45 : 1) * interpolate(t, [total - 1, total], [1, 0], cl); }} />;
export const AiLine: React.FC<{y?: number; c?: string; children?: React.ReactNode}> = ({y = 1285, c = '#fff', children = 'Giọng đọc AI làm bằng ITERA'}) => <div style={{position: 'absolute', left: 0, width: 1020, top: y, textAlign: 'center', fontSize: 34, fontWeight: 600, color: c, opacity: 0.9}}>{children}</div>;
