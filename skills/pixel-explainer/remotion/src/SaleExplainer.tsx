/**
 * SaleExplainer — "Mua 3 áo sale: tiết kiệm 600k hay tiêu 600k?" on a clean cream "paper" background
 * (light, minimal look like hand-drawn finance shorts) with pixel characters: Cam (orange shirt, left)
 * buys three discounted shirts, Xanh (blue shirt, right) walks on. 8 scenes.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {ExProps, clamp, prog, pop} from './StickExplainer';
import {R, RWW, RHH, drawChar, LW, LH, INK} from './PixelExplainer';

const K = 5, L = (v: number) => v * K;
const PAPER = '#f7f4ec', LINE = '#d9d2c3', TXT = '#3b3a40', RED = '#e2474b', GREEN = '#3c9a5b', ORANGE = '#ff9a3c', BLUE = '#4aa9ff';
const CS = 1.25, FL = 300;

// ---------- pixel props ----------
function paper(r: R) {
  r.rect(0, 0, LW, LH, PAPER);
  for (let i = 0; i < 260; i++) {const x = (i * 73.13) % LW, y = (i * 41.7) % LH; r.rect(x, y, 1, 1, '#efe9dc');}
  r.rect(18, FL + 1, LW - 36, 1, LINE);
}
function shirt(r: R, x: number, y: number, col: string, shade: string, s = 1) {
  const R_ = (u: number, v: number, w: number, h: number, c: string) => r.rect(x + u * s, y + v * s, w * s, h * s, c);
  R_(-11, 0, 22, 4, INK); R_(-12, 1, 6, 9, INK); R_(6, 1, 6, 9, INK); R_(-8, 3, 16, 18, INK);
  R_(-11, 2, 4, 7, col); R_(7, 2, 4, 7, col); R_(-7, 1, 14, 19, col); R_(-7, 15, 14, 5, shade);
  R_(-3, 1, 6, 2, '#fff4ea');
}
function hanger(r: R, x: number, y: number) {r.rect(x - 1, y - 8, 2, 4, '#8a8a92'); r.rect(x - 10, y - 4, 20, 2, '#8a8a92');}
function awning(r: R, y: number) {for (let i = 0; i < 12; i++) r.rect(14 + i * 16, y, 16, 9, i % 2 ? '#ffffff' : RED); r.rect(14, y, 188, 1, INK); r.rect(14, y + 9, 188, 1, INK);}
function tag(r: R, x: number, y: number, col: string) {r.rect(x, y, 30, 12, INK); r.rect(x + 1, y + 1, 28, 10, col); r.rect(x - 3, y + 4, 3, 4, INK);}
function calendar(r: R, x: number, y: number) {r.rect(x, y, 44, 40, INK); r.rect(x + 1, y + 1, 42, 38, '#ffffff'); r.rect(x + 1, y + 1, 42, 10, RED);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) r.rect(x + 4 + j * 6.5, y + 15 + i * 6, 4, 3, i === 3 && j === 5 ? RED : '#d6d0c6');}
function wallet(r: R, x: number, y: number, fat: boolean) {r.rect(x, y, 22, 14, INK); r.rect(x + 1, y + 1, 20, 12, '#8a5a32'); r.rect(x + 14, y + 5, 7, 4, '#c78a4e');
  if (fat) for (let i = 0; i < 3; i++) {r.rect(x + 3 + i * 2, y - 4 - i, 14, 4, INK); r.rect(x + 4 + i * 2, y - 3 - i, 12, 2, '#7fd18b');}}
function closet(r: R, x: number, y: number) {r.rect(x, y, 46, 40, INK); r.rect(x + 1, y + 1, 44, 38, '#e8dcc4'); r.rect(x + 1, y + 1, 44, 2, '#c9b894');
  shirt(r, x + 10, y + 8, ORANGE, '#d9701c', 0.55); shirt(r, x + 23, y + 8, '#ffd24a', '#d9a521', 0.55); shirt(r, x + 36, y + 8, '#ff7fb0', '#d95488', 0.55);}
function shareBtn(r: R, x: number, y: number) {r.rect(x, y, 40, 16, INK); r.rect(x + 1, y + 1, 38, 14, '#5b8fd8'); r.disc(x + 7, y + 8, 2, '#ffffff'); r.disc(x + 12, y + 5, 2, '#ffffff'); r.disc(x + 12, y + 11, 2, '#ffffff');}

function paint(r: R, k: number, t: number, inEnd: boolean) {
  paper(r);
  const C = (who: 'cam' | 'hung', x: number, o: any = {}) => drawChar(r, {who, x, y: FL, t, st: 'idle', face: 'smile', sc: CS, flip: who === 'hung', ...o});
  if (inEnd) {C('cam', 70, {st: 'think', face: 'flat'}); C('hung', 146, {st: 'wave'}); return;}
  switch (k) {
    case 0: C('cam', 62, {st: t > 1.5 ? 'think' : 'idle', face: 'flat'}); C('hung', 154, {st: t > 1.5 ? 'think' : 'idle', face: 'flat'}); break;
    case 1: {awning(r, 118); hanger(r, 108, 150); shirt(r, 108, 150, '#ff9fb0', '#e07088', 1.3);
      if (t > 2.2) tag(r, 128, 158, '#ffe9a8'); if (t > 4.2) tag(r, 128, 175, '#ffd1d1');
      const wx = (who: 'cam' | 'hung', a: number, b: number) => interpolate(t, [0, 2], [a, b], clamp);
      C('cam', wx('cam', -20, 44), {st: t < 2 ? 'walk' : 'idle', flip: false}); C('hung', wx('hung', 236, 172), {st: t < 2 ? 'walk' : 'idle'}); break;}
    case 2: case 3: {r.rect(108, 96, 1, 210, LINE);
      shirt(r, 50, 150, '#ff9fb0', '#e07088', 1); shirt(r, 162, 150, '#ff9fb0', '#e07088', 1);
      const n = k === 2 ? Math.min(3, Math.floor(prog(t, 2.2, 3) * 3.99)) : 3;
      const cols = [[ORANGE, '#d9701c'], ['#ffd24a', '#d9a521'], ['#ff7fb0', '#d95488']];
      for (let i = 0; i < n; i++) shirt(r, 46 + i * 4, 236 - i * 5, cols[i][0], cols[i][1], 0.7);
      C('cam', 54, {st: k === 2 && t > 4 ? 'cheer' : 'idle', face: k === 2 && t > 4 ? 'smile' : 'o', flip: false});
      const hx = k === 3 ? interpolate(t, [1.2, 3.8], [162, 236], clamp) : 162;
      C('hung', hx, {st: k === 3 && t > 1.2 ? 'walk' : k === 3 ? 'think' : 'idle', flip: k === 3 && t > 1.2 ? false : true}); break;}
    case 4: {r.rect(108, 120, 1, 186, LINE); calendar(r, 150, 56);
      if (t > 4) closet(r, 30, 150);
      wallet(r, 74, 246, false); wallet(r, 176, 246, true);
      C('cam', 48, {st: t > 3 ? 'sad' : 'idle', face: t > 3 ? 'sad' : 'flat', flip: false}); C('hung', 154, {st: t > 6.4 ? 'cheer' : 'idle'}); break;}
    case 5: C('cam', 70, {st: t > 4.6 ? 'shrug' : 'idle', face: 'flat', flip: false}); C('hung', 146, {st: t > 2 ? 'point' : 'idle'}); break;
    case 6: C('cam', 70, {st: 'think', face: 'flat', flip: false}); C('hung', 146, {st: 'idle'}); break;
    case 7: {shareBtn(r, 40, 236); const p = prog(t, 1, 0.8); r.rect(84, 243, 30 * p, 2, RED);
      C('cam', 148, {st: t > 2 ? 'wave' : 'idle', hold: 'bags', flip: true}); break;}
  }
}
const World: React.FC<{k: number; t: number; inEnd: boolean}> = ({k, t, inEnd}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext('2d')!;
    const r = new R(); paint(r, k, t, inEnd);
    ctx.putImageData(new ImageData(new Uint8ClampedArray(r.d.buffer), RWW, RHH), 0, 0);
  }, [k, t, inEnd]);
  return <canvas ref={ref} width={RWW} height={RHH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

// ---------- overlays (clean, paper style) ----------
const Tx: React.FC<{t: number; at: number; x?: number; y: number; size: number; color?: string; strike?: boolean; children: React.ReactNode; w?: number}> = ({t, at, x, y, size, color = TXT, strike, children, w = 1000}) => {
  const p = prog(t, at, 0.4); if (p <= 0) return null; const s = 0.85 + 0.15 * pop(t, at);
  return <div style={{position: 'absolute', left: (x ?? W / 2) - w / 2, width: w, top: y, textAlign: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: size, color, opacity: p, transform: `scale(${s})`, lineHeight: 1.15, letterSpacing: 1,
    textDecoration: strike ? 'line-through' : 'none', textDecorationThickness: 6}}>{children}</div>;
};
const Box: React.FC<{t: number; at: number; y: number; children: React.ReactNode; color?: string; fill?: string; textColor?: string; size?: number}> = ({t, at, y, children, color = RED, fill = '#ffffff', textColor = RED, size = 58}) => {
  const p = prog(t, at, 0.35); if (p <= 0) return null;
  return <div style={{position: 'absolute', left: 110, right: 110, top: y, padding: '28px 20px', border: `6px solid ${color}`, background: fill, borderRadius: 10, textAlign: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: size, color: textColor, opacity: p, transform: `scale(${0.9 + 0.1 * pop(t, at)})`, lineHeight: 1.2}}>{children}</div>;
};
const Bubble: React.FC<{t: number; at: number; x: number; y: number; text: string}> = ({t, at, x, y, text}) => {
  const p = prog(t, at, 0.3); if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x - 120, top: y, width: 240, padding: '14px 0', borderRadius: 60, border: `5px solid ${TXT}`, background: '#ffffff', textAlign: 'center', fontFamily: T.sans, fontWeight: 700, fontSize: 34, color: TXT, opacity: p}}>{text}</div>;
};

const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Tx t={t} at={0.2} y={190} size={80}>MUA 3 ÁO SALE:</Tx>
      <Tx t={t} at={0.8} y={300} size={58} color={RED}>TIẾT KIỆM 600K hay TIÊU 600K?</Tx>
      <Box t={t} at={1.4} y={420} fill={RED} textColor="#ffffff" color={RED} size={80}>SALE 50%</Box>
      <Bubble t={t} at={2.4} x={L(62)} y={880} text="chưa cần" /><Bubble t={t} at={2.8} x={L(154)} y={880} text="chưa cần" />
    </>);
    case 1: return (<>
      <Tx t={t} at={0.2} y={240} size={80}>CHIẾC ÁO ĐANG SALE</Tx>
      <Tx t={t} at={2.2} x={L(143)} y={L(158) + 4} size={40} w={300} color={TXT} strike={t > 4.2}>400K</Tx>
      <Tx t={t} at={4.2} x={L(143)} y={L(175) + 4} size={40} w={300} color={RED}>200K</Tx>
      <Tx t={t} at={6.6} y={1140} size={44} color="#8a8790">CẢ HAI ĐỀU</Tx>
      <Tx t={t} at={6.9} y={1200} size={86} color={RED}>CHƯA CẦN</Tx>
      <Tx t={t} at={7.2} y={1305} size={40} color="#8a8790">ÁO MỚI</Tx>
    </>);
    case 2: return (<>
      <Tx t={t} at={0.6} x={L(54)} y={L(110)} w={540} size={36} color={RED}>TIẾC QUÁ, MUA LUÔN!</Tx>
      <Tx t={t} at={2.4} x={L(54)} y={L(168)} w={520} size={52}>3 × 200K</Tx>
      <Tx t={t} at={4.2} x={L(54)} y={L(180)} w={520} size={44} color={GREEN}>"TIẾT KIỆM" 600K!</Tx>
    </>);
    case 3: return (<>
      <Tx t={t} at={0.6} x={L(54)} y={L(110)} w={540} size={36} color={RED}>TIẾC QUÁ, MUA LUÔN!</Tx>
      <Tx t={t} at={0.9} x={L(162)} y={L(110)} w={540} size={36} color={GREEN}>CHƯA CẦN, ĐI TIẾP</Tx>
    </>);
    case 4: return (<>
      <Tx t={t} at={0.2} x={L(172)} y={L(57) + 8} w={300} size={26} color="#ffffff">CUỐI THÁNG</Tx>
      <Tx t={t} at={1.6} x={L(54)} y={L(122)} w={500} size={56} color={GREEN} strike={t > 4.8}>TIẾT KIỆM</Tx>
      <Tx t={t} at={4.8} x={L(54)} y={L(134)} w={500} size={62} color={RED}>TIÊU THÊM</Tx>
      <Tx t={t} at={2.2} x={L(85)} y={L(232)} w={400} size={56} color={RED}>−600K</Tx>
      <Tx t={t} at={4.4} x={L(53)} y={L(192)} w={400} size={34} color="#8a6a3a">chưa cần</Tx>
      <Tx t={t} at={6.4} x={L(187)} y={L(222)} w={400} size={60} color={GREEN}>600K ✓</Tx>
    </>);
    case 5: return (<>
      <Tx t={t} at={0.3} y={330} size={62} color={GREEN}>GIẢM GIÁ CHỈ LÀ TIẾT KIỆM</Tx>
      <Tx t={t} at={0.9} y={420} size={62} color={GREEN}>KHI BẠN VỐN ĐÃ CẦN</Tx>
      <Tx t={t} at={3.4} y={580} size={54} color={RED}>KHÔNG CẦN = TIÊU THÊM TIỀN</Tx>
      <Tx t={t} at={5.4} y={700} size={42} color="#8a8790">chỉ vì tiếc món hời</Tx>
    </>);
    case 6: return (<>
      <Tx t={t} at={0.2} y={300} size={50} color="#8a8790">TRƯỚC KHI MUA, HÃY HỎI:</Tx>
      <Box t={t} at={1.6} y={420}>NẾU KHÔNG GIẢM GIÁ,<br />MÌNH CÓ MUA KHÔNG?</Box>
    </>);
    case 7: return (<>
      <Tx t={t} at={0.2} y={300} size={74}>GỬI CHO NGƯỜI BẠN</Tx>
      <Tx t={t} at={0.6} y={400} size={86} color={RED}>HAY SĂN SALE</Tx>
      <Tx t={t} at={1.0} x={L(67)} y={L(239) + 6} w={300} size={24} color="#ffffff">CHIA SẺ</Tx>
    </>);
    default: return null;
  }
};

export const SaleExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart, local = t - p.scenes[k].start;
  const fade = interpolate(local, [0, 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <AbsoluteFill style={{opacity: inEnd ? 1 : fade}}>
        <World k={k} t={inEnd ? et : local} inEnd={inEnd} />
        {!inEnd && <Overlay k={k} t={local} />}
      </AbsoluteFill>
      {inEnd && (<AbsoluteFill>
        <Tx t={et} at={0.2} y={380} size={64}>TRƯỚC KHI MUA</Tx>
        <Tx t={et} at={0.7} y={480} size={92} color={RED}>MÌNH CÓ CẦN KHÔNG?</Tx>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: '#a39f98'}}>
        Ví dụ minh hoạ · Giọng kể AI · ITERA
      </div>
    </AbsoluteFill>
  );
};
