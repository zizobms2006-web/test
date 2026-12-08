---
name: free-llm-apis
description: Pick a free LLM API (Gemini, Groq, OpenRouter, NVIDIA NIM, Cohere, Cloudflare Workers AI, etc.) with its base URL, rate limits and key link. Use when the user wants a free/cheap model, a free API key, an OpenAI-compatible endpoint, to switch between models/providers, or an LLM key for a tool such as Strix (STRIX_LLM / LLM_API_KEY) or claude-mem (OpenRouter/Gemini provider).
---

# Free LLM APIs

Source: [mnfst/awesome-free-llm-apis](https://github.com/mnfst/awesome-free-llm-apis) (CC0), snapshot in
`references/awesome-free-llm-apis.md`. Free tiers change often: if the user is about to rely on one, check the
live list (`curl -sS https://raw.githubusercontent.com/mnfst/awesome-free-llm-apis/main/README.md`) before answering.

## How to use

1. Read `references/awesome-free-llm-apis.md` and pick providers that fit the need (model quality, rate limit,
   context window, region, OpenAI-SDK compatibility).
2. Give the user: provider, model id, base URL, the link where they get the key, and the limits.
3. Never ask the user to paste a key in chat. Tell them to set it as an env var in their own terminal
   (or as a cloud-environment secret).

## Wiring examples

OpenAI-compatible SDK:
```python
from openai import OpenAI
client = OpenAI(base_url="<provider base url>", api_key=os.environ["PROVIDER_API_KEY"])
```

Strix (uses LiteLLM model names):
```bash
export STRIX_LLM="openrouter/<model>"   # or gemini/<model>, groq/<model>
export LLM_API_KEY="..."
```
