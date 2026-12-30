# bash assets/plan30/d14/prep.sh: collect the (already masked) screens this video taps through, all at 923x2000
for p in getit_tt2/share getit_tt2/home getit_tt2/ready itera_capcut/editor itera_capcut/history itera_capcut/timeline_toon itera_capcut/result_toon; do ffmpeg -nostdin -y -v error -i public/$p.jpg -vf scale=923:2000 -q:v 2 public/plan30/d14/$(basename $p).jpg; done
