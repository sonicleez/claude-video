// node assets/songni/plates.cjs -> public/songni/{bg-<màu>.jpg, ring.png, clouds.png, lantern-*.png}. Nền tự vẽ bằng SVG (phong cách phòng vàng, vòng 12 con giáp).
const {chromium} = require('playwright');
const G = ['#FFF3C4', '#F6C453', '#B9741C'], OUT = 'public/songni/';
const TINT = {do: '#A3301A', vang: '#A8741F', ngoc: '#1F7F6B', tim: '#6D3A8C', cam: '#B5561A', la: '#4F7F2C', lam: '#2A639C', nau: '#85552B', xam: '#66748A'};
let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const defs = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${G[0]}"/><stop offset=".45" stop-color="${G[1]}"/><stop offset="1" stop-color="${G[2]}"/></linearGradient>
<linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G[0]}"/><stop offset=".5" stop-color="#E9A93A"/><stop offset="1" stop-color="#7A430F"/></linearGradient>
<filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs>`;
const curl = (x, y, r, fl) => { // cuộn mây: đĩa tối viền vàng + đường xoắn ốc
  let d = ''; for (let a = 0; a <= Math.PI * 4.6; a += 0.12) { const q = r * 0.84 * (1 - a / (Math.PI * 5)); d += `${d ? 'L' : 'M'}${(x + fl * Math.cos(a - 1.6) * q).toFixed(1)} ${(y + Math.sin(a - 1.6) * q).toFixed(1)}`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#4B2A0F" stroke="url(#g)" stroke-width="7"/><path d="${d}" fill="none" stroke="url(#g)" stroke-width="${Math.max(4, r * 0.075)}" stroke-linecap="round"/>`; };
const cloudSide = (fl) => { const X = (v) => (fl > 0 ? v : 1080 - v);
  return [[30, 1130, 74], [120, 1205, 84], [10, 1260, 104], [215, 1290, 78], [110, 1345, 112], [295, 1385, 66], [10, 1430, 120], [205, 1440, 104], [345, 1470, 58], [100, 1510, 92]].map(([x, y, r]) => curl(X(x), y, r, fl)).join(''); };
const stack = (x, y, n) => Array.from({length: n}, (_, i) => `<g transform="translate(${x + (i % 2) * 5} ${y - i * 19})"><path d="M-62 0v18a62 19 0 0 0 124 0v-18z" fill="#A8651A"/><ellipse rx="62" ry="19" fill="url(#g)" stroke="#8A4E12" stroke-width="2"/><ellipse rx="44" ry="12" fill="none" stroke="#9A5B17" stroke-width="3"/></g>`).join('');
const bg = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">${defs}
<defs><radialGradient id="w" gradientUnits="userSpaceOnUse" cx="540" cy="820" r="1050"><stop offset="0" stop-color="#C98F3C"/><stop offset=".3" stop-color="${t}"/><stop offset=".62" stop-color="#2E190C"/><stop offset="1" stop-color="#0E0704"/></radialGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7B4A1C"/><stop offset=".25" stop-color="#3D2210"/><stop offset="1" stop-color="#120905"/></linearGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A0" stop-opacity=".5"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></linearGradient></defs>
<rect width="1080" height="1920" fill="url(#w)"/>
<g stroke="#D9A24A" stroke-opacity=".16" stroke-width="7" fill="none">${[0, 1].map((s) => { const x0 = s ? 850 : 0; let o = `<rect x="${x0 + 14}" y="330" width="202" height="800"/>`; for (let y = 330; y < 1130; y += 100) o += `<path d="M${x0 + 14} ${y + 50}h70v-50M${x0 + 216} ${y + 50}h-70v50M${x0 + 84} ${y + 50}h62"/>`; return o; }).join('')}</g>
<g filter="url(#b40)"><path d="M430 -40L650 -40L960 1480L120 1480z" fill="url(#ray)"/><path d="M60 -40L190 -40L560 1300L330 1300z" fill="url(#ray)" opacity=".6"/><path d="M890 -40L1020 -40L750 1300L520 1300z" fill="url(#ray)" opacity=".6"/></g>
<rect y="1500" width="1080" height="420" fill="url(#f)"/>
<g filter="url(#b40)" opacity=".75"><ellipse cx="540" cy="1660" rx="430" ry="130" fill="#F2B54A" opacity=".55"/>${[90, 230, 850, 990].map((x) => `<rect x="${x - 22}" y="1510" width="44" height="400" fill="#FFC765" opacity=".45"/>`).join('')}</g>
<rect y="1496" width="1080" height="5" fill="#FFD98A" opacity=".5" filter="url(#b6)"/>
${Array.from({length: 26}, () => { const r = 4 + R() * 22; return `<circle cx="${R() * 1080}" cy="${R() * 1450}" r="${r}" fill="#FFD27A" opacity="${(0.08 + R() * 0.22).toFixed(2)}" filter="url(#b6)"/>`; }).join('')}</svg>`;
const clouds = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">${defs}<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset=".76" stop-color="#fff"/><stop offset=".81" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="k"><rect width="1080" height="1920" fill="url(#m)"/></mask></defs>
<g opacity=".25" transform="translate(0 3070) scale(1 -1)" filter="url(#b6)">${cloudSide(1)}${cloudSide(-1)}</g><g mask="url(#k)">${cloudSide(1)}${cloudSide(-1)}</g>
${stack(90, 1600, 5)}${stack(205, 1640, 3)}${stack(990, 1600, 6)}${stack(878, 1640, 3)}</svg>`;
const CHI = 'TÝ SỬU DẦN MÃO THÌN TỴ NGỌ MÙI THÂN DẬU TUẤT HỢI'.split(' ');
const ring = `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="1160" viewBox="-580 -580 1160 1160">${defs}<g filter="url(#gl)" fill="none" stroke="url(#g)">
<circle r="520" stroke-width="9"/><circle r="500" stroke-width="3"/><circle r="380" stroke-width="7"/><circle r="362" stroke-width="2"/><circle r="250" stroke-width="2" stroke-opacity=".6"/>
${CHI.map((_, i) => `<path transform="rotate(${i * 30 + 15})" d="M0 -380V-500" stroke-width="5"/>`).join('')}
${Array.from({length: 72}, (_, i) => `<path transform="rotate(${i * 5})" d="M0 -${i % 6 ? 340 : 325}V-356" stroke-width="3" stroke-opacity=".8"/>`).join('')}
${Array.from({length: 24}, (_, i) => `<path transform="rotate(${i * 15})" d="M0 -262V-${i % 2 ? 290 : 312}" stroke-width="4" stroke-opacity=".7"/>`).join('')}</g>
<g stroke="#5A2A06" stroke-width="9" paint-order="stroke">${CHI.map((c, i) => `<text transform="rotate(${i * 30}) translate(0 -418)" text-anchor="middle" font-family="BV" font-weight="800" font-size="66" fill="#FFE9A6">${c}</text>`).join('')}</g></svg>`;
const lantern = (txt, a, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="520">${defs}<defs><radialGradient id="l" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>
<ellipse cx="130" cy="230" rx="118" ry="105" fill="${a}" opacity=".45" filter="url(#b40)"/><path d="M130 0V130" stroke="url(#gv)" stroke-width="6"/><rect x="88" y="126" width="84" height="24" rx="7" fill="url(#gv)"/>
<ellipse cx="130" cy="230" rx="104" ry="84" fill="url(#l)"/>${[104, 74, 40].map((r) => `<ellipse cx="130" cy="230" rx="${r}" ry="84" fill="none" stroke="#F6C453" stroke-width="4" stroke-opacity=".75"/>`).join('')}
<text x="130" y="248" text-anchor="middle" font-family="BV" font-weight="800" font-size="50" fill="#FFF3C4" stroke="#6B1006" stroke-width="7" paint-order="stroke">${txt}</text>
<rect x="88" y="310" width="84" height="24" rx="7" fill="url(#gv)"/><circle cx="130" cy="352" r="13" fill="url(#g)"/>${[-14, -7, 0, 7, 14].map((d) => `<path d="M${130 + d * 0.5} 364L${130 + d} 490" stroke="${b}" stroke-width="6"/>`).join('')}</svg>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const font = require('fs').readFileSync('public/fonts/BeVietnamPro-ExtraBold.ttf').toString('base64');
  const shot = async (svg, w, h, path, jpg) => { await p.setViewportSize({width: w, height: h});
    await p.setContent(`<style>@font-face{font-family:BV;font-weight:800;src:url(data:font/ttf;base64,${font})}body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
    await p.evaluate(() => document.fonts.load('800 50px BV', 'TÝ').then(() => document.fonts.ready)); await p.screenshot({path: OUT + path, omitBackground: !jpg, ...(jpg ? {type: 'jpeg', quality: 92} : {})}); };
  for (const [k, t] of Object.entries(TINT)) { seed = 7; await shot(bg(t), 1080, 1920, `bg-${k}.jpg`, true); }
  await shot(clouds, 1080, 1920, 'clouds.png'); await shot(ring, 1160, 1160, 'ring.png');
  for (const [i, t] of ['PHÚC', 'LỘC', 'THỌ', 'TÀI'].entries()) await shot(lantern(t, '#FF7A2E', '#A81409'), 260, 520, `lantern-${i}.png`);
  await b.close();
})();
