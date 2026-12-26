#!/usr/bin/env bash
# Render the anime pixel cast + sets to remotion/public/cast/anime/<name>.png
set -e
cd "$(dirname "$0")/../remotion"
OUT=public/cast/anime; TMP=$(mktemp -d); mkdir -p $OUT
npx remotion render src/index.ts AnimeSprite $TMP/s --sequence --image-format=png --log=error
npx remotion render src/index.ts AnimeBg $TMP/b --sequence --image-format=png --log=error
python3 - "$TMP" "$OUT" <<'PY'
import sys,os,re,shutil,glob,subprocess,json
tmp,out=sys.argv[1:3]
names=json.loads(subprocess.check_output(['node','-e',open('../scripts/anime_names.js').read()]).decode())
for kind,lst in (('s',names['sprites']),('b',names['bgs'])):
    fs=sorted(glob.glob(f'{tmp}/{kind}/*.png'))
    assert len(fs)==len(lst),(kind,len(fs),len(lst))
    for f,n in zip(fs,lst): shutil.copy(f,f'{out}/{n}.png')
print('assets',len(names['sprites'])+len(names['bgs']))
PY
rm -rf $TMP
