# Reel 10: The timer challenge

Build one finished vertical reel for **Arab Shenmo (عرب شينمو)**, a mental-arithmetic (abacus) programme for children aged 6–14. Viewers are parents on Facebook and TikTok.

**Goal:** High-retention focus challenge. It looks like a race, then the message turns: understanding and focus come first, speed comes with practice.

**Output:** 1080x1920, 30 fps, H.264, 30–36 s including the end card. **English voiceover. Arabic text on screen.**

Work through the steps in order. At each **STOP**, show me the result and wait for my reply.

## 1. Setup

You are in the repository, on branch `arab-shenmo-reels`. Work inside `arab-shenmo-reels/reel10_en/`, with `build/` and `out/`. Do not touch other folders or push to `main`.

Use Remotion (React, TypeScript), `@remotion/three` for the 3D parts, and ffmpeg. Earlier Remotion projects on branch `claude/mubarmij-promo-video` may be read for reference, but do not change them. Install fonts from npm: `@fontsource/baloo-bhaijaan-2`, `@fontsource/cairo`, `@fontsource/montserrat`.

All media is already in the repository. The logo is `arab-shenmo-reels/brand/logo_ar.png`. These files are in `arab-shenmo-reels/materials/`:

| File | What it shows |
|---|---|
| `timer_class.mp4` | 480x848 portrait, 31 s. Red stopwatch starting at 00:00, then a class solving on abacuses |
| `boy_focus.mp4` | 848x480 landscape, 24 s. Boy calculating with finger movements, smiles at the end |
| `girl_blue_desk_b.jpg` | Portrait photo, 2160 px wide. Girl with yellow headband, abacus on worksheet |
| `boy_timer.mp4` | 848x480 landscape, 10 s. Boy calculating while a teacher holds the stopwatch |
| `class_broll.mp4` | 848x480 landscape, 45 s. Edited class footage: teacher helping, abacus, writing. Small watermark top-right |

If a file is missing, stop and tell me. Do not replace it with stock or AI-generated children. Never edit the originals.

The clip timecodes below are accurate to about half a second. Run scene detection and adjust in and out points so that no shot contains a cut or a flash frame. The clips have no audio.

## 2. Voiceover

- ElevenLabs, voice **Yasmine**, `voice_id: L10lEremDiJfPicq5CPh`. She is the only voice in the reel.
- Read the key from `ELEVENLABS_API_KEY`. Never print it, write it to a file or commit it. If there is no key but an ElevenLabs connector is available, use the connector. If neither works, stop and tell me.
- Model `eleven_v3` with language `en`; if it is unavailable for this voice, use `eleven_multilingual_v2`. Start at stability 0.5, similarity 0.8, style 0.3, speed 1.0.
- Delivery: energetic on the first line, then calm and friendly; never shouting, never pressuring.
- "Shenmo" is said "SHEN-moh". "Abacus" is said "AB-uh-kus".
- Yasmine is an Egyptian Arabic voice, so a light accent in English is expected. Unclear words are not.

| Line | English voiceover (use exactly) | Arabic subtitle |
|---|---|---|
| V1 | Ready? Start the timer! | جاهزين؟ شغّلوا التايمر! |
| V2 | But this challenge isn't about rushing your child. | بس التحدّي ده مش سباق بنضغط بيه على الطفل |
| V3 | It's about reading the question, focusing on each step, and answering calmly. | ده تدريب إنه ياخد باله من السؤال، ويركّز في الخطوة، ويجاوب بهدوء |
| V4 | Every child starts at their own pace, and that's okay. | كل طفل بيبدأ بسرعته، وده عادي جدًا |
| V5 | With steady practice, clear steps, and tools like the abacus, kids can grow more confident with numbers. | ومع التدريب المستمر، وخطوات واضحة، وأدوات زي الأباكس، الطفل بيتعامل مع الأرقام بثقة أكبر |
| V6 | At Arab Shenmo, we don't start with speed. We start with understanding and focus. | في عرب شينمو، السرعة مش البداية.. البداية إنه يفهم ويركّز |
| V7 | Message us on WhatsApp and book a free trial class. | كلّمونا على واتساب واحجزوا حصة تجريبية مجانية |

First generate **V1 and V2 only**, play them back or give me the files. **STOP** for my approval of the voice. Then generate the rest, one file per line, with timestamps. Do not regenerate a line more than twice without asking, because each take uses credits.

Set each beat's length from the real audio. Never stretch the voice to fit a shot.

## 3. Storyboard

| Beat | Voice | Picture | Arabic headline |
|---|---|---|---|
| 1 | V1 | `timer_class.mp4` 0.0–3.0: the real stopwatch starts. Punch-in on the first frame, one "beep", text slams in. The stopwatch must be visible from frame 1. | تحدّي تركيز |
| 2 | V2 | `boy_focus.mp4` 4.0–7.0. The ticking slows and softens under "isn't about rushing". | مش سباق ضغط |
| 3 | V3 | **reading the question**: `girl_blue_desk_b.jpg`, push-in on the worksheet with a yellow highlighter stroke. **focusing on each step**: `timer_class.mp4` 17.0–19.4. **answering calmly**: `class_broll.mp4` 37.3–38.6. | السؤال ← الخطوة ← الإجابة |
| 4 | V4 | `boy_timer.mp4` 0.5–4.0: boy calculating while the teacher holds the stopwatch. Overlay: three simple bead progress bars filling at different speeds, all friendly colours. | كل طفل وسرعته |
| 5 | V5 | Fast cuts of 0.6–1.0 s on the beat: `timer_class.mp4` 20.0–20.9, 24.0–25.0, 27.0–28.4; `class_broll.mp4` 30.0–30.8. Bead-click SFX on each cut. | خطوة بخطوة |
| 6 | V6 | `boy_focus.mp4` 21.5–23.8: he looks up and smiles. Freeze on the best smile, teal hand-drawn check mark draws on beside him, stars pop. Ticking stops. | الفهم قبل السرعة |
| 7 | V7 | End card (section 6). | جرّب الحصة المجانية |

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

- Music: playful, light percussion with a soft tick-tock groove (about 105 BPM); opens up and warms at beat 6. Use `arab-shenmo-reels/materials/music.mp3` if it exists. Otherwise generate an original instrumental with ElevenLabs Music, or ask me. No copyrighted tracks.
- Duck music 16–18 dB under the voice. Soft pops on headlines and bead clicks on abacus moves.
- Final mix −14 LUFS, true peak at or below −1 dBTP.

## 8. Content rules

- Use the script exactly. Add no claims, numbers, prices, awards or names.
- Never say a country or city name in the voiceover.
- No "genius", no "guaranteed", no comparison with any other abacus brand.
- **Never use the "Khadija Shako" video** from the Drive folder. It contains an expired offer ("100 دينار بدل 200" / "خصم 4 شهور"). The clips listed above replace it.
- Do not show a result time or an "answered in X seconds" claim. The stopwatch is a prop, not proof.

## 9. Review and delivery

1. Render one still per beat into a single contact sheet. Check Arabic shaping, safe margins, faces, crops, logo and phone numbers. **STOP** for my approval.
2. Render the final video, then watch it through as frames at every cut and confirm that voice, headlines and subtitles match.
3. Deliver:
   - `out/ArabShenmo_2026-11_Reel_10_EN.mp4`
   - `out/ArabShenmo_2026-11_Reel_10_EN_cover.jpg` (1080x1920, strongest real frame, headline «تحدّي التايمر»)
   - `out/reel10_en_en.srt` and `out/reel10_en_ar.srt`
   - `out/reel10_en_voice.wav`
4. Commit the project and `out/` to this branch and push it. Keep `node_modules/` and `build/` out of git.
5. Report the final duration, the voice model used, and the list of photos and clips shown, so that I can confirm parents' consent.
