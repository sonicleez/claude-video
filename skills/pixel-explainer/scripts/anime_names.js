// prints the sprite / set names in render order (mirrors AnimeAssets.tsx)
const W=['hung','lan'],E=['neutral','angry','shocked','nervous','smug','closed'];const s=[];
for(const w of W)for(const e of E){s.push(`${w}_${e}_0`);if(e!=='closed')s.push(`${w}_${e}_1`);}
s.push('nam_nervous_0','nam_nervous_1','nam_smug_0','binh_closed_0','binh_neutral_0','binh_neutral_1','tre_smug_0','tre_smug_1','tre_neutral_0');
for(const e of ['neutral','angry','shocked','nervous','cry'])s.push(`bin_${e}_0`,`bin_${e}_1`);
s.push('lan_cry_0','lan_cry_1');
for(const w of ['lk1','lk2','lk3','lk4','lk5','lk6'])s.push(`${w}_neutral_0`);
s.push('lk3_neutral_1','nam_neutral_0','nam_neutral_1');
for(const e of ['neutral','angry','nervous','closed'])s.push(`bo_${e}_0`,`bo_${e}_1`);
for(const e of ['neutral','angry','smug','shocked','closed'])s.push(`mc_${e}_0`,`mc_${e}_1`);
for(const e of ['neutral','angry','shocked','nervous','cry'])s.push(`lanp_${e}_0`,`lanp_${e}_1`);
s.push('lanp_closed_0');
s.push('na_angry_0','na_angry_1','na_cry_0','na_cry_1','na_shocked_0','na_neutral_0');
console.log(JSON.stringify({sprites:s,bgs:['office','desk','factory','machines_run','machines_stop','road','car','rays_red','rays_gold','rays_purple','party','home','dinner','peach']}));
