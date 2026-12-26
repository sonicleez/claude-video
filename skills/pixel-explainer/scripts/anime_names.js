// prints the sprite / set names in render order (mirrors AnimeAssets.tsx)
const W=['hung','lan'],E=['neutral','angry','shocked','nervous','smug','closed'];const s=[];
for(const w of W)for(const e of E){s.push(`${w}_${e}_0`);if(e!=='closed')s.push(`${w}_${e}_1`);}
s.push('nam_nervous_0','nam_nervous_1','nam_smug_0','binh_closed_0','binh_neutral_0','binh_neutral_1','tre_smug_0','tre_smug_1','tre_neutral_0');
console.log(JSON.stringify({sprites:s,bgs:['office','desk','factory','machines_run','machines_stop','road','car','rays_red','rays_gold','rays_purple']}));
