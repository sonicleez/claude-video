/**
 * "Tutorial" template — step-by-step app walkthrough from phone screenshots / a screen recording (user 2026-12-06).
 * Each step: step chip + caption on top, the screenshot in a rounded phone card that eases in to the element to tap,
 * a pulsing red box + tap ripple on it, narrator line. A "play" step shows a screen recording with its own sound.
 * Props from assets/make_tutorial.py. Coordinates are in a 923x2000 screenshot space.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FPS, T, sec} from './brand';

export type Step = {media: string; kind: 'image' | 'video'; label: string; caption: string; box?: [number, number, number, number];
  zoom?: number; voiceDur: number; voice?: string; playDur?: number};
export type TutorialProps = {id: string; steps: Step[]; outro: {caption: string; voiceDur: number; brand?: boolean}; music?: string; logo?: boolean};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SW = 923, SH = 2000;
const CARD = {x: 215, y: 455, w: 650}; // phone card fits inside the 1920 frame (650 * 2000 / 923 = 1408 tall)
const CH = CARD.w * SH / SW;
export const stepDur = (s: Step) => (s.kind === 'video' ? (s.voiceDur ? 0.4 + s.voiceDur + 0.4 : 0) + (s.playDur ?? 0) + 0.6 : Math.max(3.2, 0.5 + s.voiceDur + 0.8));
export const tutorialTimeline = (p: TutorialProps) => {
  let c = 0; const starts = p.steps.map((s) => { const st = c; c += stepDur(s); return st; });
  const outro = c; return {starts, outro, total: c + Math.max(4, 0.4 + p.outro.voiceDur + 1.6)};
};
export const tutorialDuration = (p: TutorialProps) => sec(tutorialTimeline(p).total);

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(120% 70% at 50% 30%, #2A1416 0%, #121318 50%, #09090C 100%)'}} />
);
const Logo: React.FC = () => (
  <div style={{position: 'absolute', left: 64, top: 70, display: 'flex', alignItems: 'center', gap: 12}}>
    <div style={{width: 16, height: 16, borderRadius: 8, background: T.red, boxShadow: `0 0 14px ${T.red}`}} />
    <span style={{fontFamily: T.sans, fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: 5}}>ITERA</span>
  </div>
);

const StepView: React.FC<{s: Step; i: number; n: number; id: string; frames: number}> = ({s, i, n, id, frames}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const inP = spring({frame: f, fps: FPS, config: {damping: 16, stiffness: 120}});
  const out = interpolate(f, [frames - 8, frames], [1, 0], clamp);
  // ease the card toward the target box
  const z = s.box ? 1 + ((s.zoom ?? 1.6) - 1) * interpolate(t, [0.5, 1.4], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}) : 1;
  const k = CARD.w / SW;
  const cx = s.box ? (s.box[0] + s.box[2] / 2) * k : CARD.w / 2, cy = s.box ? (s.box[1] + s.box[3] / 2) * k : CH / 2;
  const g = (z - 1) / Math.max(1e-6, (s.zoom ?? 1.6) - 1);
  const lim = (v: number, half: number) => Math.max(-half * (z - 1), Math.min(half * (z - 1), v));
  const tx = lim((CARD.w / 2 - cx) * z * g, CARD.w / 2), ty = lim((CH / 2 - cy) * z * g, CH / 2);
  const boxOn = s.box ? interpolate(t, [1.3, 1.6], [0, 1], clamp) : 0;
  const tap = s.box ? t - 1.7 : -1;
  const media = s.kind === 'video'
    ? <OffthreadVideo src={staticFile(`tutorial/${id}/${s.media}`)} volume={(fr) => (fr / FPS < (s.voiceDur ? 0.4 + s.voiceDur + 0.4 : 0) ? 0 : 1)} style={{width: '100%', height: '100%'}}
        startFrom={0} />
    : <Img src={staticFile(`tutorial/${id}/${s.media}`)} style={{width: '100%', height: '100%'}} />;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <div style={{position: 'absolute', left: 64, top: 175, display: 'flex', alignItems: 'center', gap: 18, opacity: inP, transform: `translateY(${(1 - inP) * 20}px)`}}>
        <div style={{padding: '10px 26px', borderRadius: 30, background: T.red, fontFamily: T.sans, fontWeight: 800, fontSize: 38, color: '#fff', letterSpacing: 2}}>{s.label}</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 268, fontFamily: T.sans, fontWeight: 700, fontSize: 56, lineHeight: 1.2, color: '#fff',
        opacity: interpolate(t, [0.15, 0.6], [0, 1], clamp)}}>{s.caption}</div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CH, borderRadius: 46, overflow: 'hidden',
        border: '6px solid #2B2C31', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', transform: `scale(${0.94 + 0.06 * inP})`, opacity: inP}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
          {media}
          {s.box && (
            <div style={{position: 'absolute', left: s.box[0] * k - 8, top: s.box[1] * k - 8, width: s.box[2] * k + 16, height: s.box[3] * k + 16, borderRadius: 18,
              border: `${4 / z + 2}px solid ${T.red}`, opacity: boxOn, boxShadow: `0 0 ${20 + 14 * Math.sin(t * 6)}px ${T.red}`}} />
          )}
          {s.box && tap > 0 && tap < 0.7 && (() => { const r = 10 + tap * 90; return (
            <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '5px solid #fff', opacity: 1 - tap / 0.7}} />
          ); })()}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{caption: string; brand?: boolean}> = ({caption, brand = true}) => {
  const f = useCurrentFrame(); const p = spring({frame: f, fps: FPS, config: {damping: 14, stiffness: 140}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '0 80px', textAlign: 'center'}}>
      <div style={{fontFamily: T.sans, fontWeight: 700, fontSize: 60, color: '#fff', lineHeight: 1.25, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>{caption}</div>
      {brand && <><div style={{marginTop: 70, display: 'flex', alignItems: 'center', gap: 22, opacity: interpolate(f, [12, 30], [0, 1], clamp)}}>
        <div style={{width: 30, height: 30, borderRadius: 15, background: T.red, boxShadow: `0 0 30px ${T.red}`}} />
        <span style={{fontFamily: T.sans, fontWeight: 800, fontSize: 130, color: '#fff', letterSpacing: 14}}>ITERA</span>
      </div>
      <div style={{marginTop: 20, fontFamily: T.mono, fontSize: 36, color: 'rgba(255,255,255,0.8)', letterSpacing: 3, opacity: interpolate(f, [20, 40], [0, 1], clamp)}}>itera102.space</div></>}
    </AbsoluteFill>
  );
};

export const Tutorial: React.FC<TutorialProps> = (p) => {
  const {starts, outro, total} = tutorialTimeline(p);
  const voiceWin = p.steps.map((s, i) => [starts[i] + 0.5, starts[i] + 0.5 + s.voiceDur] as [number, number]).concat([[outro + 0.4, outro + 0.4 + p.outro.voiceDur]]);
  const playWin = p.steps.map((s, i) => s.kind === 'video' ? [starts[i] + (s.voiceDur ? 0.8 + s.voiceDur : 0), starts[i] + stepDur(s)] : [0, 0]);
  return (
    <AbsoluteFill>
      <Bg />
      {p.steps.map((s, i) => (
        <Sequence key={i} from={sec(starts[i])} durationInFrames={sec(stepDur(s))}><StepView s={s} i={i} n={p.steps.length} id={p.id} frames={sec(stepDur(s))} /></Sequence>
      ))}
      <Sequence from={sec(outro)}><Outro caption={p.outro.caption} brand={p.outro.brand} /></Sequence>
      {p.logo !== false && <Logo />}
      {p.music && <Audio src={staticFile(p.music)} volume={(fr) => { const x = fr / FPS; const fade = interpolate(x, [0, 1, total - 1.5, total], [0, 1, 1, 0], clamp);
        const v = voiceWin.some(([a, b]) => x >= a - 0.2 && x < b + 0.3); const pl = playWin.some(([a, b]) => x >= a && x < b);
        return fade * (pl ? 0.05 : v ? 0.14 : 0.3); }} />}
      {p.steps.map((s, i) => s.voiceDur ? <Sequence key={i} from={sec(starts[i] + 0.5)}><Audio src={staticFile(`tutorial/${p.id}/v${i}.wav`)} /></Sequence> : null)}
      <Sequence from={sec(outro + 0.4)}><Audio src={staticFile(`tutorial/${p.id}/vo.wav`)} /></Sequence>
    </AbsoluteFill>
  );
};
