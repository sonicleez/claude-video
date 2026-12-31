/**
 * Signature — the channel's recurring brand pieces for "Chuyện nhà Lan & Hùng":
 * SeriesBadge (top logo + episode, on screen all video) and Outro (logo, A/B comment poll, follow line).
 * Pair with public/fx/signature_sting.wav (mixed at the outro by make_explainer.py when spec.sting is set).
 */
import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {W, H, T} from './brand';
import {clamp} from './StickExplainer';

export const SIG = {name1: 'CHUYỆN NHÀ', name2: 'LAN & HÙNG', ink: '#2a1f2e', red: '#c8464f', yel: '#e2bb4e', cream: '#fff6e8', peach: '#f3c9a8'};
const pop = (t: number) => interpolate(t, [0, 0.15, 0.26], [0.4, 1.08, 1], clamp);
export const HouseMark: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={70 * s} height={64 * s} viewBox="0 0 70 64"><path d="M 6 30 L 35 6 L 64 30 Z" fill={SIG.red} stroke={SIG.ink} strokeWidth={4} strokeLinejoin="round" />
    <rect x={14} y={30} width={42} height={30} fill={SIG.cream} stroke={SIG.ink} strokeWidth={4} /><path d="M 35 40 c -6 -7 -15 -1 -8 7 l 8 7 l 8 -7 c 7 -8 -2 -14 -8 -7 Z" fill={SIG.red} /></svg>);

export const SeriesBadge: React.FC<{ep?: number; label?: string; t: number; title?: [string, string]}> = ({ep, label, t, title}) => {
  const tag = label ?? (ep ? `TẬP ${ep}` : '');
  if (title) {
    // v2: fixed title banner (brand row + 2-line story title), on screen the whole video
    const big = interpolate(t, [0, 0.3, 1.6, 2.0], [0.5, 1.12, 1.12, 1], clamp);
    return (<div style={{position: 'absolute', left: 0, right: 0, top: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${big})`, transformOrigin: '50% 0%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, background: SIG.cream, border: `4px solid ${SIG.ink}`, borderRadius: 16, padding: '2px 12px 2px 6px', marginBottom: -6, zIndex: 2}}>
        <HouseMark s={0.5} /><div style={{fontFamily: T.sans, fontWeight: 900, fontSize: 24, color: SIG.ink}}>{SIG.name1} <span style={{color: SIG.red}}>{SIG.name2}</span></div>
        {tag && <div style={{marginLeft: 4, background: SIG.red, color: '#fff', borderRadius: 10, fontFamily: T.sans, fontWeight: 900, fontSize: 22, padding: '2px 10px'}}>{tag}</div>}</div>
      <div style={{background: SIG.ink, border: `5px solid ${SIG.cream}`, borderRadius: 24, padding: '14px 34px 12px', textAlign: 'center', fontFamily: T.sans, fontWeight: 900, lineHeight: 1.08, boxShadow: '0 8px 0 rgba(0,0,0,.3)', maxWidth: 980}}>
        <div style={{fontSize: 54, color: '#fff'}}>{title[0]}</div><div style={{fontSize: 60, color: SIG.yel}}>{title[1]}</div></div></div>);
  }
  const big = interpolate(t, [0, 0.3, 1.6, 2.0], [0, 1.25, 1.25, 1], clamp);
  return (<div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${big})`, background: SIG.cream, border: `5px solid ${SIG.ink}`, borderRadius: 22, padding: '6px 18px 6px 10px', boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
      <HouseMark s={0.75} /><div style={{fontFamily: T.sans, fontWeight: 900, fontSize: 30, color: SIG.ink, lineHeight: 1}}>{SIG.name1}<br /><span style={{color: SIG.red}}>{SIG.name2}</span></div>
      {tag && <div style={{marginLeft: 6, background: SIG.red, color: '#fff', borderRadius: 12, fontFamily: T.sans, fontWeight: 900, fontSize: 28, padding: '4px 12px'}}>{tag}</div>}</div></div>);
};

export const Outro: React.FC<{ep?: number; t: number; a: string; b: string; next?: boolean; lesson?: string; s1?: boolean}> = ({ep, t, a, b, next, lesson, s1}) => {
  const card = (k: 'A' | 'B', txt: string, x: number, bg: string, d: number) => (
    <div style={{position: 'absolute', left: x, top: 1060, width: 400, height: 260, transform: `scale(${pop(t - d)})`, background: bg, border: `7px solid ${SIG.ink}`, borderRadius: 30, textAlign: 'center', fontFamily: T.sans, boxShadow: '0 10px 0 rgba(0,0,0,.25)'}}>
      <div style={{fontWeight: 900, fontSize: 110, color: '#fff', lineHeight: '140px', WebkitTextStroke: `4px ${SIG.ink}`}}>{k}</div><div style={{fontWeight: 900, fontSize: 46, color: SIG.ink}}>{txt}</div></div>);
  return (<div style={{position: 'absolute', inset: 0, width: W, height: H, background: `radial-gradient(circle at 50% 40%, #fbe3cc 0%, ${SIG.peach} 55%, #d99a78 100%)`}}>
    {lesson ? (<>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `scale(${pop(t)})`}}>
        <HouseMark s={1.4} /><div style={{fontFamily: T.sans, fontWeight: 900, fontSize: 60, color: SIG.ink, lineHeight: 1}}>{SIG.name1}<br /><span style={{color: SIG.red}}>{SIG.name2}</span></div></div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 330, transform: `scale(${pop(t - 0.2)})`, background: SIG.cream, border: `7px solid ${SIG.ink}`, borderRadius: 34, padding: '26px 40px', textAlign: 'center', fontFamily: T.sans, boxShadow: '0 10px 0 rgba(0,0,0,.25)'}}>
        <div style={{fontWeight: 900, fontSize: 96, color: SIG.red, lineHeight: 0.6, height: 50}}>“</div>
        <div style={{fontWeight: 900, fontSize: 50, color: SIG.ink, lineHeight: 1.22}}>{lesson}</div></div>
    </>) : (
    <div style={{position: 'absolute', left: 0, right: 0, top: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop(t)})`}}>
      <HouseMark s={3} /><div style={{fontFamily: T.sans, fontWeight: 900, fontSize: 96, color: SIG.ink, lineHeight: 1, marginTop: 10}}>{SIG.name1}</div>
      <div style={{fontFamily: T.sans, fontWeight: 900, fontSize: 110, color: SIG.red, lineHeight: 1.05, WebkitTextStroke: `3px ${SIG.ink}`}}>{SIG.name2}</div></div>)}
    <Img src={staticFile(s1 ? 'cast/s1/lanp_neutral_0.png' : 'cast/anime/lanp_neutral_1.png')} style={{position: 'absolute', left: 90, top: 640, width: 180, height: 450}} />
    <Img src={staticFile(s1 ? 'cast/s1/hung_smug_0.png' : 'cast/anime/hung_smug_1.png')} style={{position: 'absolute', left: 810, top: 640, width: 180, height: 450}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 54, color: next ? SIG.red : SIG.ink, opacity: interpolate(t, [0.4, 0.7], [0, 1], clamp)}}>{next ? 'CÒN TIẾP… Nếu là bạn?' : 'Bạn chọn bên nào?'}</div>
    {card('A', a, 110, '#4f9a6a', 0.6)}{card('B', b, 570, SIG.red, 0.8)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1400, textAlign: 'center', fontFamily: T.sans, fontWeight: 900, fontSize: 48, color: SIG.ink, opacity: interpolate(t, [1.0, 1.3], [0, 1], clamp)}}>Bình luận A hoặc B 👇</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1490, display: 'flex', justifyContent: 'center', opacity: interpolate(t, [1.3, 1.6], [0, 1], clamp)}}>
      <div style={{background: SIG.ink, color: '#fff', borderRadius: 20, fontFamily: T.sans, fontWeight: 900, fontSize: 40, padding: '12px 30px'}}>{next ? <>Xem tiếp <span style={{color: SIG.yel}}>Phần 2</span> trên kênh 👉</> : <>Theo dõi để xem <span style={{color: SIG.yel}}>{ep ? `Tập ${ep + 1}` : 'tập sau'}</span></>}</div></div>
  </div>);
};
