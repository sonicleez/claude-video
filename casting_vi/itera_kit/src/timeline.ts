/** Narration timeline shared by the GetIt tutorials: clip start times, total length and phrase lookup. */
export type Item = {t: string; s: number; e: number};
export type Data = Record<string, {dur: number; words: Item[]; cues: Item[]}>;
const norm = (s: string) => s.toLowerCase().replace(/[.,!?]/g, '');

export const timeline = (D: Data, gap = 0.22, tail = 1.3) => {
  const order = Object.keys(D);
  const start: Record<string, number> = {};
  let acc = 0.1;
  for (const k of order) { start[k] = acc; acc += D[k].dur + gap; }
  /** Absolute time (s) when a phrase starts being spoken. */
  const at = (clip: string, phrase: string) => {
    const p = phrase.split(' '), w = D[clip].words;
    const i = w.findIndex((_, k) => p.every((x, j) => w[k + j] && norm(w[k + j].t) === x));
    if (i < 0) throw new Error(`phrase not found: ${clip} "${phrase}"`);
    return start[clip] + w[i].s;
  };
  return {order, start, at, total: acc + tail};
};
