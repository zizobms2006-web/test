#!/bin/bash
# HLG (bt2020) -> SDR bt709 intermediates, native size/fps, all-intra crf 10.
set -e
for n in "$@"; do
  out=public/media/lexus/IMG_$n.mp4
  [ -f "$out" ] && continue
  ffmpeg -v error -y -i materials/lexus/IMG_$n.MOV -an \
    -vf "zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p" \
    -c:v libx264 -preset medium -crf 10 -g 1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart "$out"
  echo "done $n"
done
