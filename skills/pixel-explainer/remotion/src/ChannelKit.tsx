/**
 * ChannelKit — signature brand set for "Chuyện nhà Lan & Hùng" built on the Season-1 chibi cast (version A):
 * channel avatar, YouTube/Facebook banner, 9:16 cover template. All drawn in code (free).
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AnimeChar, Expr} from './AnimeAssets';
import {SIG, HouseMark} from './Signature';

const F = 'Be Vietnam Pro, sans-serif';
// full body: viewBox "0 60 640 1580"; head+shoulders: "150 250 340 380"
const Body: React.FC<{who: string; e?: Expr; w: number; x: number; y: number; flip?: boolean; open?: boolean}> = ({who, e = 'neutral', w, x, y, flip, open}) => (
  <svg width={w} height={w * 1580 / 640} viewBox="0 60 640 1580" style={{position: 'absolute', left: x, top: y, transform: flip ? 'scaleX(-1)' : undefined}}>
    <AnimeChar who={who} e={e} open={!!open} s1 /></svg>);
const Bust: React.FC<{who: string; e?: Expr; w: number; x: number; y: number; flip?: boolean; open?: boolean}> = ({who, e = 'neutral', w, x, y, flip, open}) => (
  <svg width={w} height={w * 620 / 440} viewBox="100 190 440 620" style={{position: 'absolute', left: x, top: y, transform: flip ? 'scaleX(-1)' : undefined}}>
    <AnimeChar who={who} e={e} open={!!open} s1 /></svg>);
const Wordmark: React.FC<{s: number}> = ({s}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18 * s}}><HouseMark s={1.6 * s} />
    <div style={{fontFamily: F, fontWeight: 900, lineHeight: 0.95}}><div style={{fontSize: 56 * s, color: SIG.ink}}>{SIG.name1}</div>
      <div style={{fontSize: 74 * s, color: SIG.red, WebkitTextStroke: `${2 * s}px ${SIG.ink}`}}>{SIG.name2}</div></div></div>);
const BG = `radial-gradient(circle at 50% 38%, #fbe3cc 0%, ${SIG.peach} 58%, #d99a78 100%)`;

export const ChannelAvatar: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <div style={{position: 'absolute', left: 90, top: 90, width: 900, height: 900, borderRadius: '50%', background: SIG.cream, border: `16px solid ${SIG.ink}`}} />
    <svg width={760} height={420} viewBox="0 0 70 40" style={{position: 'absolute', left: 160, top: 150}}><path d="M 4 38 L 35 6 L 66 38 Z" fill={SIG.red} stroke={SIG.ink} strokeWidth={2.4} strokeLinejoin="round" /></svg>
    <Bust who="lanp" e="neutral" w={420} x={150} y={330} />
    <Bust who="hung" e="smug" w={420} x={510} y={330} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 830, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: SIG.ink, border: `8px solid ${SIG.cream}`, borderRadius: 40, padding: '6px 40px', fontFamily: F, fontWeight: 900, fontSize: 78, color: '#fff'}}>LAN <span style={{color: SIG.yel}}>&</span> HÙNG</div></div>
  </AbsoluteFill>
);

const LINE: [string, number][] = [['ut', 1], ['thu', 1], ['tam', 1], ['mc', 2], ['lanp', 3], ['na1', 3], ['hung', 3], ['bo', 2], ['trinh', 1], ['giang', 1], ['thao', 1]];
export const ChannelBanner: React.FC = () => (
  // 2560x1440; YouTube safe area is the centre 1546x423 (y 508–931)
  <AbsoluteFill style={{background: BG}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 480, background: '#e9b893'}} />
    {LINE.map(([w, z], i) => {const n = LINE.length, cw = 150, x = 1280 - (n * cw) / 2 + i * cw - 60, big = z === 3 ? 1.25 : 1;
      return <div key={w} style={{zIndex: z}}><Body who={w} w={270 * big} x={x - (big - 1) * 120} y={(w === 'na1' ? 620 : 470) - (big - 1) * 330 + 360} /></div>;})}
    <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}><Wordmark s={1.25} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: SIG.ink, color: '#fff', borderRadius: 26, fontFamily: F, fontWeight: 900, fontSize: 46, padding: '10px 36px'}}>Chuyện nhà ai cũng có <span style={{color: SIG.yel}}>· 19:00 & 21:30 mỗi ngày</span></div></div>
  </AbsoluteFill>
);

// 9:16 cover / thumbnail template: 2-line hook title (line 2 = twist), two characters reacting, A/B tag
export const CoverTemplate: React.FC<{title?: [string, string]; left?: [string, Expr]; right?: [string, Expr]; prop?: string}> = ({title = ['Thẻ lương của chồng', 'nằm trong ví mẹ 6 năm 😳'], left = ['lanp', 'shocked'], right = ['mc', 'smug'], prop = '💳'}) => (
  <AbsoluteFill style={{background: BG}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 18}).map((_, i) => {const a = (i / 18) * Math.PI * 2;
      return <path key={i} d={`M 540 1050 L ${540 + Math.cos(a) * 1600} ${1050 + Math.sin(a) * 1600} L ${540 + Math.cos(a + 0.17) * 1600} ${1050 + Math.sin(a + 0.17) * 1600} Z`} fill="rgba(255,246,232,.35)" />;})}</svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Wordmark s={0.8} /></div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 300, background: SIG.ink, border: `8px solid ${SIG.cream}`, borderRadius: 36, padding: '26px 30px', textAlign: 'center', fontFamily: F, fontWeight: 900, lineHeight: 1.05, boxShadow: '0 12px 0 rgba(0,0,0,.3)'}}>
      <div style={{fontSize: 70, color: '#fff'}}>{title[0]}</div><div style={{fontSize: 76, color: SIG.yel}}>{title[1]}</div></div>
    <Body who={left[0]} e={left[1]} w={560} x={-40} y={640} open />
    <Body who={right[0]} e={right[1]} w={560} x={560} y={640} flip />
    <div style={{position: 'absolute', left: 430, top: 1080, fontSize: 200}}>{prop}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1700, display: 'flex', justifyContent: 'center', gap: 30, fontFamily: F, fontWeight: 900, fontSize: 64}}>
      <div style={{background: '#4f9a6a', color: '#fff', border: `6px solid ${SIG.ink}`, borderRadius: 24, padding: '6px 34px'}}>A</div>
      <div style={{background: SIG.cream, color: SIG.ink, border: `6px solid ${SIG.ink}`, borderRadius: 24, padding: '6px 30px', fontSize: 50, lineHeight: '78px'}}>bạn chọn?</div>
      <div style={{background: SIG.red, color: '#fff', border: `6px solid ${SIG.ink}`, borderRadius: 24, padding: '6px 34px'}}>B</div></div>
  </AbsoluteFill>
);
