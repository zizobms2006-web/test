# أدوات Claude Code المثبّتة في المشروع

| # | الأداة | بتعمل إيه | مكانها |
|---|---|---|---|
| 1 | **Awesome Free LLM APIs** | قائمة APIs مجانية للموديلات (Gemini, Groq, OpenRouter…) للتنقل بين الموديلات | skill: `free-llm-apis` |
| 2 | **Strix** | فحص ثغرات / pentest بوكلاء AI | 9 skills من `usestrix/strix` + CLI `strix` |
| 3 | **claude-mem** | ذاكرة دائمة بين الجلسات | plugin: `claude-mem@thedotmack` |
| 4 | **Agent Reach** | يخلّي Claude يقرأ X, Reddit, YouTube, GitHub… | CLI `agent-reach` + skill بيتثبت مع `setup` |
| 5 | **Claude Code Setup** | يحلل المشروع ويقترح hooks/skills/MCP | plugin: `claude-code-setup@claude-plugins-official` |

## أول مرة (أو في جلسة جديدة)

```bash
bash scripts/setup-tools.sh   # يثبت agent-reach و strix
```

الـ plugins (claude-mem و claude-code-setup) متعرّفة في `.claude/settings.json`، Claude Code بيعرض تثبيتها لما تفتح المشروع.
أو يدويًا:
```
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
/plugin install claude-code-setup@claude-plugins-official
```

## الاستخدام — قول لـ Claude بس

- "اقترحلي automations للمشروع ده" → Claude Code Setup
- "اعمل pentest على ./app" أو "دوّر على ثغرات في الكود" → Strix
- "اقرا البوست ده من Reddit / هات subtitles الفيديو ده" → Agent Reach
- "عايز API مجاني لموديل سريع" → Free LLM APIs
- claude-mem شغال لوحده في الخلفية.

## ملاحظات مهمة

- **Strix** محتاج Docker شغال + مفتاح LLM:
  `export STRIX_LLM="openrouter/<model>"` و `export LLM_API_KEY="..."` (ممكن تاخد مفتاح مجاني من قائمة Free LLM APIs).
  بديل من غير Docker: `strix cloud` (مدفوع). افحص بس حاجات إنت مالكها أو عندك إذن تفحصها.
- **claude-mem**: الذاكرة بتتحفظ في `~/.claude-mem` على الجهاز، فالأفضل تثبّته على جهازك: `npx claude-mem install`.
  في جلسات الـ cloud الذاكرة بتضيع لما الـ container يتقفل.
- **Agent Reach**: متثبتش باكدج `agent-reach` من PyPI — ده مش نفس المشروع. ومتلصقش مفاتيح في الشات؛
  استخدم `agent-reach configure groq-key` في الترمينال بتاعك. يفضّل حساب ثانوي للمنصات اللي محتاجة login.
