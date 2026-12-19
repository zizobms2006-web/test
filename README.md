# KMQ Shield reels (Remotion template)

One Remotion template renders both end-of-year reels (1080x1920, 30fps):

| Composition | Config | Output |
|---|---|---|
| `KMQ-Matte-Yukon` | `src/reels/matte-yukon.ts` | `out/KMQ_Matte_Yukon_1080x1920.mp4` |
| `KMQ-Gloss-Lexus` | `src/reels/gloss-lexus.ts` | `out/KMQ_Gloss_Lexus_1080x1920.mp4` |

Everything that changes between reels (shots, timings, text, prices, audio) lives in the config file. The components in `src/components/` hold no prices or copy.

## Layout of the repo
- `materials/` raw footage (never edited). `brand/KMQ_logo.svg` logo.
- `public/media/` working copies (gitignored): H.264 crf 10 all-intra bt709 at native size. Lexus HLG clips are converted with `scripts/hlg2sdr.sh <numbers>`.
- `public/audio/` VO, music, SFX (ElevenLabs) and the final pre-mix `<reel>_mix.wav`.
- `src/plates/` per-clip plate tracks (CSRT, `work/plates/csrt.py`).
- `work/shotmap.md` shot list and which shot goes where.

## Making a new reel
1. Copy the raw footage into `materials/<car>/`. Make working copies in `public/media/<car>/`:
   - SDR clip: `ffmpeg -i in.MOV -c:v libx264 -crf 10 -g 1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -an out.mp4`
   - iPhone HLG clip: `scripts/hlg2sdr.sh` (uses the tone-map filter from the brief).
2. Record the VO with ElevenLabs (voice Firas / Saudi `T9KaXxyeFWyP8DFgs9bx`, `eleven_v4`), word-level alignment on. Save it as `public/audio/<reel>_vo.wav`. No speed-up.
3. Copy `src/reels/gloss-lexus.ts` to `src/reels/<reel>.ts` and edit it:
   - `durationSec`, `mixSrc`, `vo`, `music`, `sfx` (seconds).
   - `speech`: VO phrase ranges, `titles` / `captions`: on-screen text (max 5 words per line, `\n` for a second line, `highlight` = the one accent word).
   - `scenes`: `hexReveal`, `orbit`, `heroFull`, `hexCluster`, `splitStack`, `offerStage`, `logoCTA`. Cue each cut on a VO word time.
   - Shots: `nativeW/H`, `srcFps`, `rate` (playback speed), `startSec`, `zoomFrom/To`, `anchorX/Y`. Keep zoom × cover-scale ≤ 1 (4K: zoom ≤ 2, 1080: zoom 1).
   - Plates: `plateStatic` for photos (normalized `[x, y, w, h]`), `plateTrack` for video (add a CSRT track JSON to `src/plates/`). `blurStatic` for faces.
   - Prices: `offerStage.cards` — `at` = when the label is spoken, `countAt` = when the number is spoken.
4. Register it in `src/Root.tsx` (add it to the array).
5. Mix audio: `python3 scripts/mix.py <reel>` (ducked music + SFX, -14 LUFS, true peak -1.5 dB).
6. Preview: `npx remotion studio`. Stills: `npx remotion still src/index.ts <ID> out.png --frame=N --gl=swangle`.
7. Render:
   ```
   npx remotion render src/index.ts <ID> out/<name>_1080x1920.mp4 --gl=swangle --image-format=png --crf=11 \
     --x264-preset=slow --color-space=bt709 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=320k
   ```
   Add `--scale=2` for the 2160x3840 master. `--gl=swangle` is for machines without a GPU; on a machine with a GPU leave it out (config uses `angle`).
8. QA: `ffprobe` (1080x1920, 30fps, h264, yuv420p, bt709), `blackdetect` / `freezedetect`, check plates frame by frame.
