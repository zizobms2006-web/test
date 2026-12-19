# Arab Shenmo — Introduction video

Source files and the Claude Code brief for the official Arab Shenmo introduction video (landscape 16:9, about 3.5 minutes, female Libyan voiceover).

**Private repository:** it contains photos of children. Do not make it public.

## How to run

```bash
git clone https://github.com/zizobms2006-web/arab-shenmo-video.git
cd arab-shenmo-video
export ELEVENLABS_API_KEY=your_key_here
claude "Read PROMPT.md and build the video exactly as described, starting from section 1. Stop at every STOP checkpoint for my approval."
```

## Before you run it

- Fill in the contact details in `config.json`. Empty fields are left off the end card.
- Optional: put a real recorded voiceover at `assets/voice/voiceover.wav`. It is then used instead of the AI voice.
- Optional: put licensed background music in `assets/music/`.
- Confirm that parents' consent covers the photos in `assets/photos/`.

## Contents

- `PROMPT.md`: the full brief for Claude Code
- `voiceover/script_final_ar.txt`: the approved script, used for on-screen text and captions
- `voiceover/script_tts_ar.txt`: the same script with numbers written as words, used for TTS
- `assets/logo`, `assets/logo-intl`: logos
- `assets/photos`: 18 selected photos (`02` was cropped to remove a third-party watermark)
