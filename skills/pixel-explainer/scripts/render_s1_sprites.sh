#!/usr/bin/env bash
# Render the Season-1 chibi cast (s1 costumes) to remotion/public/cast/s1/<who>_<expr>_<0|1>.png
set -e
cd "$(dirname "$0")/../remotion"
OUT=public/cast/s1; TMP=$(mktemp -d); mkdir -p $OUT
npx remotion render src/index.ts AnimeSpriteS1 $TMP/s --sequence --image-format=png --log=error
python3 - "$TMP" "$OUT" <<'PY'
import sys,glob,shutil
tmp,out=sys.argv[1:3]
W=['lanp','hung','mc','bo','trinh','giang','thu','tam','thao','ut','na1']; E=['neutral','angry','shocked','nervous','smug','closed','cry']
names=[f'{w}_{e}_{o}' for w in W for e in E for o in (0,1)]
fs=sorted(glob.glob(f'{tmp}/s/*.png')); assert len(fs)==len(names),(len(fs),len(names))
for f,n in zip(fs,names): shutil.copy(f,f'{out}/{n}.png')
print('s1 sprites',len(names))
PY
rm -rf $TMP
