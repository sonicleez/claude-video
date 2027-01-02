#!/bin/bash
# clip.sh KEY a|b : try a clip until it has the full length, then last picture, contact sheet, speech check
S=${S:-/tmp/ke_chuyen}; mkdir -p $S; cd "$(dirname "$(readlink -f "$0")")/$1"; O=clip_$2.mp4; L=$S/$1_$2.log
for i in 1 2 3 4 5 6 7 8; do python3 ../../muse.py batch $2.json . >> $L 2>&1
if [ -f $O ]; then d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O); [ ${d%.*} -ge 20 ] && break; echo "SHORT $d" >> $L; mv $O $S/ngan_$1_$2_$i.mp4; fi; sleep 15; done; tail -4 $L
[ -f $O ] || exit 1
[ $2 = a ] && ffmpeg -v error -y -sseof -0.08 -i $O -update 1 -q:v 2 cuoi_a.jpg
[ $2 = b ] && echo "SEAM (should be > 0.8) $(ffmpeg -hide_banner -i cuoi_a.jpg -i $O -filter_complex "[0]scale=180:320,format=gray[x];[1]trim=end_frame=1,scale=180:320,format=gray[y];[x][y]ssim" -frames:v 1 -f null - 2>&1 | grep -oE "All:[0-9.]+")"
echo "CUTS: $(ffmpeg -hide_banner -i $O -vf "select=gt(scene\,0.12),showinfo" -an -f null - 2>&1 | grep -oE "pts_time:[0-9.]+" | tr "\n" " ")"
ffmpeg -v error -y -i $O -vf "fps=1/2,scale=300:-2,tile=8x2" -frames:v 1 $S/$1_$2.jpg; HF_HUB_OFFLINE=1 timeout 200 python3 ../nghe.py $O
