/** AiBShot — one line of an episode drawn with the casting-B (soft 2D AI) cut-outs. */
import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {LivelyRoom} from './LivelyRoom';

export type AiPlan = {room?: 'living' | 'kitchen' | 'bedroom' | 'yard'; cast?: string[]; talk?: string; close?: string; card?: string; cardC?: string; mood?: 'angry' | 'sad' | 'shock' | 'warm'; ex?: Record<string, string>};
const MOODEX: Record<string, string> = {angry: 'angry', sad: 'sad', shock: 'shock'};
const file = (p: AiPlan, w: string) => { const e = p.ex?.[w] ?? ((p.talk === w || p.close === w) && p.mood ? MOODEX[p.mood] : undefined); return `cast/ai2/${w}${e ? '_' + e : ''}.png`; };
const H0: Record<string, number> = {lan: 1060, hung: 1110, me: 1060, bo: 1110};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const AiBShot: React.FC<{p: AiPlan; t: number; d: number}> = ({p, t, d}) => {
  const cast = p.cast ?? []; const n = cast.length;
  const zoom = interpolate(t, [0, Math.max(d, 1)], [1, p.mood === 'shock' ? 1.12 : 1.05], clamp);
  const people = p.close
    ? [<div key="c" style={{position: 'absolute', left: 540, bottom: -1000, transform: `translateX(-50%) translateY(${-Math.abs(Math.sin(t * 7)) * 8}px)`}}><Img src={staticFile(file(p, p.close))} style={{height: 2600}} /></div>]
    : cast.map((w, i) => {
      const talking = p.talk === w; const slot = n === 1 ? 540 : n === 2 ? [300, 780][i] : n === 3 ? [200, 540, 880][i] : [150, 400, 680, 930][i];
      const h = (H0[w] ?? 1080) * (n >= 4 ? 0.82 : n === 3 ? 0.92 : 1);
      const bob = talking ? Math.abs(Math.sin(t * 7)) * 7 : Math.sin(t * 1.6 + i) * 2;
      return (<div key={w} style={{position: 'absolute', left: slot, bottom: 330, transform: `translateX(-50%) translateY(${-bob}px) scale(${talking ? 1.03 : 1})`, transformOrigin: 'bottom center', filter: p.talk && !talking ? 'brightness(0.78) saturate(0.85)' : 'drop-shadow(0 18px 24px rgba(0,0,0,.28))', zIndex: talking ? 2 : 1}}>
        <Img src={staticFile(file(p, w))} style={{height: h}} /></div>);
    });
  const tint = p.mood === 'angry' ? 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 35%, rgba(170,20,30,.6) 100%)' : p.mood === 'sad' ? 'linear-gradient(180deg, rgba(40,60,110,.28), rgba(20,30,60,.35))' : p.mood === 'warm' ? 'linear-gradient(180deg, rgba(255,200,120,.18), rgba(255,170,90,.12))' : 'none';
  const pop = interpolate(t, [0.1, 0.45], [0.6, 1], clamp);
  return (<div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 60%'}}>
      {p.room === 'yard' ? (<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#f3dcbc,#e2bf92)'}}><svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: 'blur(3px)'}}><rect x={0} y={1250} width={1080} height={670} fill="#c9a27a" /><g transform="translate(540 700)"><rect x={-300} y={-120} width={600} height={300} fill="#9a3a2a" /><rect x={-250} y={-260} width={500} height={150} fill="#b8842a" /><text y={-165} fontSize={66} fontWeight={900} textAnchor="middle" fill="#fff4d0" fontFamily="Be Vietnam Pro, sans-serif">GIỖ CỤ</text>{[-160, 0, 160].map((x) => <rect key={x} x={x - 7} y={-40} width={14} height={110} fill="#e8d08a" />)}</g></svg></div>)
        : <div style={{position: 'absolute', inset: 0, filter: 'blur(3px) saturate(0.9)'}}><LivelyRoom kind={p.room ?? 'living'} /></div>}
      {people}
    </div>
    <div style={{position: 'absolute', inset: 0, background: tint}} />
    {p.card && <div style={{position: 'absolute', left: 90, right: 90, top: 1090, padding: '26px 34px', borderRadius: 26, background: 'rgba(255,250,242,.96)', border: `6px solid ${p.cardC ?? '#2e2228'}`, boxShadow: '0 20px 40px rgba(0,0,0,.35)', transform: `scale(${pop}) rotate(-1.5deg)`, fontFamily: 'Be Vietnam Pro, sans-serif', textAlign: 'center', whiteSpace: 'pre-line', fontWeight: 900, fontSize: 52, lineHeight: 1.3, color: p.cardC ?? '#2e2228'}}>{p.card}</div>}
  </div>);
};
