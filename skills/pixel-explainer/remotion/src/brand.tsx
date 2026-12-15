/** Shared constants + font loading for the pixel-explainer templates (Be Vietnam Pro, SIL OFL). */
import {continueRender, delayRender, staticFile} from 'remotion';
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const T = {sans: 'PX Sans', mono: 'monospace'};
if (typeof window !== 'undefined' && !(window as any).__pxFonts) {
  (window as any).__pxFonts = true;
  const h = delayRender('fonts');
  const faces: [string, string][] = [['BeVietnamPro-Regular.ttf', '400'], ['BeVietnamPro-SemiBold.ttf', '600'], ['BeVietnamPro-Bold.ttf', '700'], ['BeVietnamPro-ExtraBold.ttf', '800']];
  Promise.all(faces.map(([file, weight]) => new FontFace(T.sans, `url(${staticFile(`fonts/${file}`)})`, {weight}).load().then((f) => (document as any).fonts.add(f))))
    .then(() => continueRender(h));
}
