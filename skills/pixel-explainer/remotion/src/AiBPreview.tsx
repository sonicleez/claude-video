/** Preview: casting B (soft 2D AI) cut-outs placed in the channel's episode layout. */
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {LivelyRoom} from './LivelyRoom';

const Who: React.FC<{f: string; x: number; h: number; talk?: boolean; flip?: boolean; dim?: boolean}> = ({f, x, h, talk, flip, dim}) => {
  const t = useCurrentFrame() / 30; const b = talk ? Math.abs(Math.sin(t * 7)) * 6 : Math.sin(t * 1.6) * 2;
  return (<div style={{position: 'absolute', left: x, bottom: 330, height: h, transform: `translateY(${-b}px) scaleX(${flip ? -1 : 1})`, transformOrigin: 'bottom center', filter: dim ? 'brightness(0.82)' : 'drop-shadow(0 18px 24px rgba(0,0,0,.25))'}}>
    <Img src={staticFile(`cast/ai2/${f}.png`)} style={{height: h}} /></div>);
};
const Frame: React.FC<{title: [string, string]; speaker: string; cap: string; hi: string; kids: React.ReactNode; room?: 'living' | 'kitchen' | 'bedroom'}> = ({title, speaker, cap, hi, kids, room = 'living'}) => {
  const f = useCurrentFrame(); const pop = interpolate(f, [0, 8], [0.9, 1], {extrapolateRight: 'clamp'});
  const [a, b] = cap.split(hi);
  return (<AbsoluteFill style={{fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', inset: 0, filter: 'blur(3px) saturate(0.9)'}}><LivelyRoom kind={room} /></div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(255,240,225,.15),rgba(40,20,30,.15))'}} />
    {kids}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 520, background: 'linear-gradient(180deg,rgba(0,0,0,0),rgba(25,12,20,.85))'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 70, padding: '22px 30px', borderRadius: 24, background: 'rgba(30,18,26,.88)', textAlign: 'center', transform: `scale(${pop})`}}>
      <div style={{fontSize: 30, fontWeight: 800, color: '#f2c94c', letterSpacing: 2}}>🏠 CHUYỆN NHÀ LAN & HÙNG</div>
      <div style={{fontSize: 56, fontWeight: 900, color: '#fff', lineHeight: 1.2}}>{title[0]}</div>
      <div style={{fontSize: 56, fontWeight: 900, color: '#f2c94c', lineHeight: 1.2}}>{title[1]}</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 250, textAlign: 'center'}}>
      <span style={{background: '#c8374f', color: '#fff', fontWeight: 900, fontSize: 30, padding: '6px 20px', borderRadius: 12}}>{speaker}</span>
      <div style={{marginTop: 18, fontSize: 56, fontWeight: 900, color: '#fff', textShadow: '0 4px 12px rgba(0,0,0,.7)', padding: '0 60px'}}>{a}<span style={{color: '#f2c94c'}}>{hi}</span>{b}</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,.8)'}}>Câu chuyện minh hoạ · Voice by ITERA · hình và giọng tạo bằng AI</div>
  </AbsoluteFill>);
};
export const AiBScene1: React.FC = () => <Frame title={['Chồng rút 5 triệu tiền mua nhà', 'đi góp giỗ, không nói vợ']} speaker="LAN" cap="Sao anh không nói với em một câu?" hi="một câu" kids={<><Who f="hung" x={560} h={1130} dim /><Who f="lan" x={150} h={1080} talk /></>} room="bedroom" />;
export const AiBScene2: React.FC = () => <Frame title={['Cháu khóc là bà cho kẹo', 'mẹ dạy thì bị bảo hành con']} speaker="MẸ CHỒNG" cap="Cô hành cháu tôi vừa thôi!" hi="hành cháu" kids={<><Who f="lan" x={110} h={1060} dim /><Who f="me" x={560} h={1080} talk /></>} />;
export const AiBScene3: React.FC = () => <Frame title={['Bố chồng im lặng cả năm', 'một câu làm cả nhà im bặt']} speaker="BỐ CHỒNG" cap="Sâu răng thì cháu đau." hi="cháu đau" kids={<><Who f="me" x={40} h={1000} dim /><Who f="bo" x={360} h={1120} talk /><Who f="hung" x={700} h={1090} dim /></>} room="kitchen" />;
