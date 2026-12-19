# Reel 13: Progress comes with practice

Build one finished vertical reel for **Arab Shenmo (عرب شينمو)**, a mental-arithmetic (abacus) programme for children aged 6–14. Viewers are parents on Facebook and TikTok.

**Goal:** Closing reel of the month. A warm, emotional story: a child goes from a question on paper, to the abacus, to confidence. Message: progress comes from practice, not from a quick promise.

**Output:** 1080x1920, 30 fps, H.264, 34–40 s including the end card. **English voiceover. Arabic text on screen.**

Work through the steps in order. At each **STOP**, show me the result and wait for my reply.

## 1. Setup

You are in the repository, on branch `arab-shenmo-reels`. Work inside `arab-shenmo-reels/reel13_en/`, with `build/` and `out/`. Do not touch other folders or push to `main`.

Use Remotion (React, TypeScript), `@remotion/three` for the 3D parts, and ffmpeg. Earlier Remotion projects on branch `claude/mubarmij-promo-video` may be read for reference, but do not change them. Install fonts from npm: `@fontsource/baloo-bhaijaan-2`, `@fontsource/cairo`, `@fontsource/montserrat`.

All media is already in the repository. The logo is `arab-shenmo-reels/brand/logo_ar.png`. These files are in `arab-shenmo-reels/materials/`:

| File | What it shows |
|---|---|
| `boy_writing.jpg` | 960x1280 photo. Boy writing an answer beside his abacus |
| `class_broll.mp4` | 848x480 landscape, 45 s. Edited class footage: teacher helping, abacus, writing. Small watermark top-right |
| `girl_red_desk.jpg` | Portrait photo, 2160 px wide. Girl, abacus and number worksheet on a red desk |
| `timer_class.mp4` | 480x848 portrait, 31 s. Red stopwatch starting at 00:00, then a class solving on abacuses |
| `boy_stickers.jpg` | 960x1280 photo. Smiling boy holding his sticker reward book |
| `group_award.jpg` | 1080x871 photo. Group with teacher, large abacus and award certificate |

If a file is missing, stop and tell me. Do not replace it with stock or AI-generated children. Never edit the originals.

The clip timecodes below are accurate to about half a second. Run scene detection and adjust in and out points so that no shot contains a cut or a flash frame. The clips have no audio.

## 2. Voiceover

- ElevenLabs, voice **Yasmine**, `voice_id: L10lEremDiJfPicq5CPh`. She is the only voice in the reel.
- Read the key from `ELEVENLABS_API_KEY`. Never print it, write it to a file or commit it. If there is no key but an ElevenLabs connector is available, use the connector. If neither works, stop and tell me.
- Model `eleven_v3` with language `en`; if it is unavailable for this voice, use `eleven_multilingual_v2`. Start at stability 0.5, similarity 0.8, style 0.3, speed 1.0.
- Delivery: warm, reassuring, storytelling; small smile in the voice; a short pause after "tries again".
- "Shenmo" is said "SHEN-moh". "Abacus" is said "AB-uh-kus".
- Yasmine is an Egyptian Arabic voice, so a light accent in English is expected. Unclear words are not.

| Line | English voiceover (use exactly) | Arabic subtitle |
|---|---|---|
| V1 | Progress doesn't happen in one shot. | التطوّر مش بيحصل في لقطة واحدة |
| V2 | It happens when a child tries, gets it wrong, fixes it, and tries again. | بيحصل لما الطفل يحاول، ويغلط، ويصحّح، ويرجع يجرّب تاني |
| V3 | With the abacus, a number is more than ink on paper. It's something they can see, move, and focus on. | مع الأباكس، الرقم مش بس مكتوب على ورقة.. ده حاجة بيشوفها ويحرّكها ويركّز فيها |
| V4 | At Arab Shenmo, children learn one step at a time, in a class that cheers them on. | في عرب شينمو، الطفل بيتعلّم خطوة خطوة، في جو بيشجّعه |
| V5 | Every child starts from a different point. What matters is getting the journey right. | كل طفل بيبدأ من نقطة.. والمهم إن الرحلة تبقى صح |
| V6 | Want to see it for yourself? Message us on WhatsApp and book a free trial class. | حابين تشوفوا التجربة؟ كلّمونا على واتساب واحجزوا حصة تجريبية مجانية |

First generate **V1 and V2 only**, play them back or give me the files. **STOP** for my approval of the voice. Then generate the rest, one file per line, with timestamps. Do not regenerate a line more than twice without asking, because each take uses credits.

Set each beat's length from the real audio. Never stretch the voice to fit a shot.

## 3. Storyboard

| Beat | Voice | Picture | Arabic headline |
|---|---|---|---|
| 1 | V1 | Three camera "snapshots" from `class_broll.mp4`: 14.2–15.2, 31.3–32.6, 40.2–41.5. For each: clip plays about 0.5 s, freeze, white flash, polaroid frame pops in, next. On "one shot" the polaroids scatter. | التطوّر بالتدريب |
| 2 | V2 | Four quick cuts, one per verb. **tries**: `boy_writing.jpg` push-in on the pen. **gets it wrong**: `class_broll.mp4` 37.3–38.6, with a hand-drawn pink scribble sticker. **fixes it**: `class_broll.mp4` 34.3–35.7, teacher pointing. **tries again**: `class_broll.mp4` 43.2–44.6, with a teal circular arrow sticker. | يحاول ← يغلط ← يصحّح ← يجرّب تاني |
| 3 | V3 | **Signature shot.** `girl_red_desk.jpg`, push-in on the worksheet. Printed-style digits lift off the paper in 3D, turn into glossy orange beads and slide onto the rods of a 3D abacus. Digits and beads are overlay layers; do not edit the photo itself. Then cut to the real abacus: `timer_class.mp4` 17.0–19.4. | يشوف + يحرّك + يركّز |
| 4 | V4 | `class_broll.mp4` 20.0–21.2 (teacher leaning in), then `boy_stickers.jpg` with star stickers popping around him. | خطوة ورا خطوة |
| 5 | V5 | A dotted path made of abacus beads draws itself across a cream background. Small round photo stickers sit along it (`boy_writing.jpg`, `boy_stickers.jpg`). It ends on `group_award.jpg` in a rounded card with soft confetti. | المهم إن الرحلة تبقى صح |
| 6 | V6 | End card (section 6). | احجز حصة تجريبية مجانية |

Headlines appear on the matching spoken word, not before it. Change the picture at least every 2.5 seconds before the end card. No slow intro and no logo at the start.

## 4. Look

- Playful, warm and colourful, made for children's education. Not corporate: no heavy navy bands, no formal fades.
- Background cream `#FFF6E5`. Accents: orange `#F58220`, yellow `#FFC83D`, teal `#1F9E8F`, sky `#4FB3E8`, pink `#F06C8B`. Dark text and outlines `#352C4D`.
- Headlines: **Baloo Bhaijaan 2 ExtraBold**, each key word in its own accent colour, with a dark outline and a paint-brush stroke behind the main word. Subtitles: **Cairo** Bold. Latin text and the website: **Montserrat** Bold.
- Motion: pop, bounce and wiggle with spring easing. Star, heart and arrow stickers, at most 3 on screen at once.
- **Landscape clips are only 848x480.** Never stretch them to full screen. Put them in a rounded white-bordered card about 980 px wide, cropped to 4:3, on the cream background. Crop out any watermark.
- Portrait clips at 480x848 may run full screen with Lanczos scaling and light sharpening. If one looks soft, use a 900 px wide card.
- Photos: slow push-in or parallax only. **Never alter, retouch, restore or generate a child's face or body.**

## 5. Arabic text

- Right-to-left, correctly joined letters, no clipped dots. Check every headline in a still.
- Headline in the upper third, starting below y = 220. Subtitle at about y = 1400, maximum 2 lines, dark rounded backing for contrast. Keep all text inside x = 80–940 and above y = 1520, clear of the app buttons.
- Never cover a child's face or the abacus beads with text.

## 6. End card (hold 4 seconds)

Cream background with small coloured rings and a soft bounce-in:

1. Logo `logo_ar.png` (transparent). The source is small, so show it at most 420 px wide. Do not redraw or recolour it.
2. The final beat's headline.
3. «كلّمونا على واتساب»
4. Two dark pills with a WhatsApp icon, digits left-to-right: `+218915551207` and `+201041634203`
5. `arabshenmo.com/schools`

## 7. Sound

- Music: warm, hopeful, light piano, ukulele and soft claps; gentle lift at beat 5. Use `arab-shenmo-reels/materials/music.mp3` if it exists. Otherwise generate an original instrumental with ElevenLabs Music, or ask me. No copyrighted tracks.
- Duck music 16–18 dB under the voice. Soft pops on headlines and bead clicks on abacus moves.
- Final mix −14 LUFS, true peak at or below −1 dBTP.

## 8. Content rules

- Use the script exactly. Add no claims, numbers, prices, awards or names.
- Never say a country or city name in the voiceover.
- No "genius", no "guaranteed", no comparison with any other abacus brand.
- Do not read out or enlarge the award certificate, and do not claim any ranking.

## 9. Review and delivery

1. Render one still per beat into a single contact sheet. Check Arabic shaping, safe margins, faces, crops, logo and phone numbers. **STOP** for my approval.
2. Render the final video, then watch it through as frames at every cut and confirm that voice, headlines and subtitles match.
3. Deliver:
   - `out/ArabShenmo_2026-11_Reel_13_EN.mp4`
   - `out/ArabShenmo_2026-11_Reel_13_EN_cover.jpg` (1080x1920, strongest real frame, headline «التطوّر بالتدريب»)
   - `out/reel13_en_en.srt` and `out/reel13_en_ar.srt`
   - `out/reel13_en_voice.wav`
4. Commit the project and `out/` to this branch and push it. Keep `node_modules/` and `build/` out of git.
5. Report the final duration, the voice model used, and the list of photos and clips shown, so that I can confirm parents' consent.
