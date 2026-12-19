# Arab Shenmo — Official introduction video (Claude Code brief)

You are a senior motion designer and video engineer. Everything you need is in this repository. Build the **official introduction video of Arab Shenmo (عرب شينمو)**. It will be shown to school principals and to education authorities in Libya and Egypt. It tells the journey of Arab Shenmo, explains what we offer, presents Arab Shenmo as the official representative and extension of Shenmo Education International, and shows our achievements.

Work step by step. Show progress at each ✅ checkpoint, and wait for my approval wherever it says **STOP**.

---

## 1. Fixed requirements

| Item | Value |
|---|---|
| Format | **Landscape 16:9, 1920×1080**, 30 fps |
| Length | Follows the voiceover (about 3:30–3:50 with intro and outro). Do not cut the script to shorten it. |
| Narration | `voiceover/script_final_ar.txt` **verbatim**. This is the approved final script: do not rewrite, add or remove words. |
| Voice | Female, Libyan, clear, warm and confident |
| Delivery | Institutional and enthusiastic, without exaggeration |
| Music | Calm, motivational, and building gradually during the achievements scene (scene 5) |
| Colours | Gold, red, black and white, following the Shenmo identity. The logo's own navy stays only inside the logo. |
| Closing line on screen | **عرب شينمو – ريادة الفكر وأصالة القيم** |
| Output | `out/arab_shenmo_intro_1080p.mp4` (H.264, CRF 18, AAC 192 kbps, −14 LUFS) |

## 2. Repository contents

```
PROMPT.md                         ← this brief
config.json                       ← voice, contact details and options
voiceover/script_final_ar.txt     ← approved script (display text and captions)
voiceover/script_tts_ar.txt       ← same script with numbers written as words (use this for TTS input)
assets/logo/arab-shenmo-logo-en.jpg   ← Arab Shenmo logo (badge + ARAB)
assets/logo/arab-shenmo-logo-ar.jpg   ← Arab Shenmo Arabic logo (badge + عرب شينمو لتنمية مهارات الأطفال)
assets/logo-intl/shenmo-education-badge.jpg ← Shenmo Education Int. badge (since 1998)
assets/photos/01…18_*.jpg         ← approved photos of Arab Shenmo children and events (descriptive file names)
```

The full photo library is in Google Drive (private): https://drive.google.com/drive/folders/1g8XAhgcvgZ2MI6wQ2hDpL3r6pqlU4-oM. Use only the photos in this repo unless I add more.

Never modify the files in `assets/`. Write all processed files to `build/`.

## 3. Tools to install and use

- **Node 20+ and Remotion** (`npx create-video@latest`, a blank TypeScript template) for the whole edit.
- **@remotion/three** with `three`, `@react-three/fiber` and `@react-three/drei` for the 3D scenes.
- **ffmpeg / ffprobe** to measure audio, mix, set loudness (`loudnorm`) and do the final encode.
- **ElevenLabs API** for the voice (TTS) and, if no music is provided, the background music (Music API). Read the key from the environment variable `ELEVENLABS_API_KEY`. Never print it or write it to a file.
- **Real-ESRGAN** (`realesrgan-ncnn-vulkan`, or the Python `realesrgan` package on CPU) plus **OpenCV** for careful photo enhancement.
- **vtracer** or **potrace** to vectorize the logo for the 3D extrusion.
- **Fonts:** Arabic headings and captions in **Cairo** or **Tajawal** (`@fontsource/cairo` or `@fontsource/tajawal`, OFL), and Latin text in **Montserrat**. Every Arabic text element must be `direction: rtl` with correct shaping.

Check what is installed first, then install only what is missing.

## 4. Logo: rebuild and 3D

1. The logos are small JPGs (500 px). Rebuild the **Arab Shenmo logo** (badge plus «عرب شينمو» / «ARAB») as a clean SVG. Trace it, then correct the shapes and colours so they match the original **exactly**. Do not redesign or "improve" it. Do the same for the Shenmo Education badge.
2. Build a **powerful 3D logo scene**: an extruded badge with a bevel, a gold metallic rim, the beige and navy centre as in the original, soft studio lighting, a rim light, a gold light sweep, bloom, subtle depth of field and particles settling.
3. ✅ Show me a side-by-side render of the original logo and the rebuilt SVG, then the 3D logo still. **STOP** for approval.

## 5. Photo enhancement (keep the original quality, never alter the children)

- Upscale ×2 with Real-ESRGAN (realesr-general model, low denoise) only for photos narrower than 1920 px on their long edge.
- Apply mild white balance, exposure and contrast correction, light sharpening and a gentle colour grade toward the warm gold and red palette.
- **Forbidden:** generative face restoration (GFPGAN, CodeFormer and similar), changing faces, skin, bodies or expressions, adding or removing people or objects, or AI "inpainting" of people.
- Photo `02` was already cropped to remove a third-party watermark. If any other third-party watermark or social handle appears, crop it out; never paint over it.
- ✅ Save `build/photos/_before_after.jpg` (a contact sheet) and show it to me. **STOP** for approval.

## 6. Voiceover

- If `assets/voice/voiceover.wav` exists (a real recording), use it, and skip TTS.
- Otherwise, use ElevenLabs:
  - Find voices through `GET /v1/shared-voices` filtered to Arabic and female, preferring a **Libyan** accent, then other Maghrebi accents. Show me the top 3 with preview URLs. **STOP** so I can choose. Store the choice in `config.json`.
  - Model: `eleven_v3` (fall back to `eleven_multilingual_v2`). Start with stability ≈ 0.5, similarity ≈ 0.8, style ≈ 0.25. The read is warm, confident and institutional, with natural pauses at "..." and between scenes.
  - TTS input: `voiceover/script_tts_ar.txt`. Generate **one file per scene** (7 scenes, split at the 🎬 headings; do not read the headings or the title line), with `/with-timestamps` for caption sync.
  - Pronunciation: «شينمو» = Shen-mo, «كيغالي» = Kigali, «أحمد عثمان حبيب» clearly.
  - Measure each file with ffprobe, and set scene lengths from the real audio plus breathing room. Never stretch or speed up the voice.
  - Do not regenerate a scene more than twice without asking me, because each call spends credits.

## 7. Storyboard (scene timing follows the audio)

| Scene | Visual direction | On-screen text (Arabic, RTL, digits) |
|---|---|---|
| **1 — Opening** | Black void, then golden abacus beads float in from depth and lock together into the **3D Arab Shenmo logo** with a gold light sweep and particles. Slow dolly-in. A map line draws **ليبيا → مصر**. | عرب شينمو · من ليبيا إلى مصر |
| **2 — Introduction** | Close-ups of focused children (photos 08, 11, 18, 10) with slow Ken Burns moves, plus 3D bead trails. Three words pop in sequence. | التركيز · الذاكرة · سرعة التفكير |
| **3 — Who we are** | A 3D globe with gold network lines. The Shenmo Education badge (since 1998) links to the Arab Shenmo logo with a bead chain. Libya and Egypt light up. Photo 15 (group with the Shenmo Education flag). | الممثل الرسمي لشينمو التعليمية العالمية في ليبيا ومصر |
| **4 — What we offer** | A large 3D abacus centre stage with beads moving. Two pillars rise: **المهارات** (focus, memory, calculation speed) and **الشخصية** (confidence, patience, discipline, self-reliance). Photos 09, 13, 12 and 17. | منهج دولي متدرج · المعداد + القدرات العقلية |
| **5 — Journey and achievements** | **Hero sequence.** A 3D timeline of beads on a gold rail, with the camera gliding through the years and the music building. At each milestone, a photo card rises with a 3D medal or trophy. | see the milestones below |
| **6 — Arab Shenmo and schools** | A clean 3-step flow with 3D cards: **حصص تجريبية مجانية → لقاء أولياء الأمور → إطلاق البرنامج بباقات مناسبة**, then "a team with you from the first step". Photos 09, 17, 14. | as listed |
| **7 — Closing** | A fast but smooth montage of the best photos, then the beads gather back into the 3D logo. End card on black, with the gold logo and the slogan **عرب شينمو – ريادة الفكر وأصالة القيم**, «امتداد لشينمو العالمية», and the contact details from `config.json` (omit empty fields). Hold for 4 seconds. | slogan + contact |

**Scene 5 milestones (on screen, exactly these facts):**
- **يوليو 2023:** بداية الرحلة في ليبيا
- **أكتوبر 2023 — كأس أفريقيا، نيجيريا:** المركز الأول في فئتين عمريتين (المستوى الأول والثاني). Photo 16.
- **يوليو 2024 — البطولة الدولية، ماليزيا:** 3 ميداليات دولية: ذهبية + فضيتين، وتكريم من السفارة الليبية في ماليزيا. Photos 01, 02, 07, 03.
- **2024 — جائزة أفضل منظمة** من مؤسسة شينمو العالمية. Show a gold 3D award plate.
- **2025 — كأس أفريقيا، كيغالي (رواندا):** المركز الأول في المستوى الثاني · أحمد عثمان حبيب ضمن أفضل 3 على مستوى أفريقيا. Give it its own beat with a name card. Photo 05.
- **2025:** تأهيل +25 معلمًا ومعلمة · بطولة شينمو بمشاركة 42 طفلًا. Photos 04, 06.
- **2026:** برامج صيفية · أنشطة ومسابقات محلية · التوسع إلى مصر · دفعات جديدة من المدربين. Photo 14.

## 8. Design rules

- Premium, institutional and proud: cinematic, not childish. The recurring motif is **3D abacus beads** in gold and red.
- Backgrounds are deep black with gold light. Use red as the accent and white for the text.
- Typography: large bold Arabic headings and minimal text. Keep every text element inside a 5% safe margin.
- Transitions: bead swarms, gold light sweeps and depth pushes. No stock wipes and no cheap spins.
- **Positive content only.** Use only the facts in the script and in section 7. Do not invent numbers, names, awards, places or quotes. The curriculum is international; never call it Arabic.
- No third-party logos or watermarks, and no copyrighted music.

## 9. Audio

- Music: use `assets/music/*` if present. Otherwise generate an original calm motivational track with the ElevenLabs Music API: soft piano and strings, building with light percussion in scene 5 and resolving at the end. Length = video length.
- Duck the music −16 to −18 dB under the voice. Add swells on the logo reveal and the scene 5 peaks, and subtle bead-click sound effects on the timeline.
- Normalize the final mix to −14 LUFS with true peaks ≤ −1 dBTP.

## 10. Captions

- Burned-in Arabic captions from the TTS timestamps (Cairo or Tajawal, white with soft shadow, bottom centre, RTL, max 2 lines) that use the **display script** (`script_final_ar.txt`, with digits).
- Also export `out/arab_shenmo_ar.srt` and an English translation, `out/arab_shenmo_en.srt`.

## 11. Quality checks

✅ Render one still per scene to `build/stills/` and show me. Check:
- Arabic shaping and RTL are correct, with no broken letters and no reversed numbers.
- The logo is sharp and accurate.
- Faces are untouched, no photo is stretched, and nothing is cropped awkwardly.
- Every milestone fact matches section 7.
- The audio is in sync.

**STOP** for approval, then render the final video.

## 12. Deliverables

```
out/arab_shenmo_intro_1080p.mp4
out/arab_shenmo_ar.srt
out/arab_shenmo_en.srt
out/voiceover.wav
out/music.wav
out/thumbnail.jpg      (3D logo + strongest achievement photo)
```

Finish with a short report covering the final duration, the voice used, the photos used per scene, and anything I should review.
