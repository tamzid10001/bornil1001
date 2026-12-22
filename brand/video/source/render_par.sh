#!/bin/bash
# render_par.sh <film.html> <out.mp4> <K samples per frame> [parts=4]
# split the film on its own hard cuts (never inside a shot, where a fresh start could shift the type by a fraction of a
# pixel), render the parts side by side, join them without re-encoding, then add a silent stereo track of the same length
set -euo pipefail
HTML=$(realpath "$1"); mkdir -p "$(dirname "$2")"; OUT=$(realpath -m "$2"); K=$3; N=${4:-4}; FPS=30
cd "$(dirname "$0")"
D=$(mktemp -d "$PWD/parts.XXXX"); trap 'rm -rf "$D"' EXIT
# the N-1 cuts nearest to an even split, then the end
read -r -a T < <(node -e "
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage(); await p.goto('file://$HTML');
  const d = await p.evaluate(() => window.READY), c = await p.evaluate(() => CUTS.map(x => x[0] * FILM.BEAT));
  const t = [0]; for (let i = 1; i < $N; i++) t.push(c.reduce((a, x) => Math.abs(x - d * i / $N) < Math.abs(a - d * i / $N) ? x : a));
  console.log([...new Set(t), d].join(' ')); await b.close(); })()")
pids=(); : > "$D/list.txt"
for ((i = 0; i < ${#T[@]} - 1; i++)); do
  echo "file '$D/p$i.mp4'" >> "$D/list.txt"
  K=$K NOAUDIO=1 node render.cjs "$HTML" film "$D/p$i.mp4" $FPS "${T[i]}" "${T[i+1]}" > "$D/p$i.log" 2>&1 & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p" || { cat "$D"/p*.log; exit 1; }; done
echo "split at: ${T[*]}"; tail -qn1 "$D"/p*.log
ffmpeg -y -loglevel error -f concat -safe 0 -i "$D/list.txt" -c copy "$D/video.mp4"
ffmpeg -y -loglevel error -i "$D/video.mp4" -f lavfi -t "${T[-1]}" -i anullsrc=channel_layout=stereo:sample_rate=48000 \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -movflags +faststart -map_metadata -1 "$OUT"
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,nb_read_frames,duration,color_space,color_primaries,color_transfer,color_range -show_entries format=duration,size -of default=nw=1 "$OUT"
