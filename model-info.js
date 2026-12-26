// Reviewed model-by-model against https://openrouter.ai/api/v1/models and the linked sources.
// true = confirmed open weights; null = not confirmed (not a claim of closed weights).
// Missing catalog links are not proof of closed weights. Review source and checked_on together.
// Keep exact model IDs: do not infer weight availability from a provider or family name.
window.CODEGOLF_MODEL_INFO = {
  "qwen/qwen4-35b-a3b": {
    "checked_on": "2026-12-04",
    "open_weight": true,
    "source_url": "https://huggingface.co/Qwen/Qwen4-35B-A3B"
  },
  "anthropic/claude-fable-5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-fable-5"
  },
  "anthropic/claude-fable-5.1": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-fable-5.1"
  },
  "anthropic/claude-haiku-5.5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-haiku-5.5"
  },
  "anthropic/claude-opus-4.8": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-opus-4.8"
  },
  "anthropic/claude-opus-5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-opus-5"
  },
  "anthropic/claude-opus-5.5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-opus-5.5"
  },
  "anthropic/claude-opus-5.6": {
    "checked_on": "2026-12-21",
    "open_weight": null,
    "source_url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
  },
  "anthropic/claude-sonnet-4.6": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-sonnet-4.6"
  },
  "anthropic/claude-sonnet-5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-sonnet-5"
  },
  "anthropic/claude-sonnet-5.5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/anthropic/claude-sonnet-5.5"
  },
  "anthropic/claude-sonnet-5.6": {
    "checked_on": "2026-12-21",
    "open_weight": null,
    "source_url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
  },
  "bytedance-seed/seed-2.0-code": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/bytedance-seed/seed-2.0-code"
  },
  "deepseek/deepseek-v4-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash"
  },
  "deepseek/deepseek-v4-flash-0731": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731"
  },
  "deepseek/deepseek-v4-pro": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro"
  },
  "deepseek/deepseek-v4-pro-0813": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813"
  },
  "deepseek/deepseek-v4.1-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash"
  },
  "deepseek/deepseek-v4.1-flash-1017": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017"
  },
  "deepseek/deepseek-v4.1-flash-1214": {
    "checked_on": "2026-12-14",
    "open_weight": true,
    "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/tree/main"
  },
  "google/gemini-3-flash-preview": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3-flash-preview"
  },
  "google/gemini-3.1-flash-lite": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.1-flash-lite"
  },
  "google/gemini-3.1-pro-preview": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.1-pro-preview"
  },
  "google/gemini-3.5-flash": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.5-flash"
  },
  "google/gemini-3.5-flash-lite": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.5-flash-lite"
  },
  "google/gemini-3.6-flash": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.6-flash"
  },
  "google/gemini-3.7-flash": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.7-flash"
  },
  "google/gemini-3.8-flash": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-3.8-flash"
  },
  "google/gemini-helium": {
    "checked_on": "2026-12-19",
    "open_weight": null,
    "source_url": "https://deepmind.google/models/model-cards/gemini-helium/"
  },
  "google/gemini-4-argon": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/google/gemini-4-argon"
  },
  "ibm-granite/granite-4.2-8b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/ibm-granite/granite-4.2-8b"
  },
  "inception/mercury-2.5-preview": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/inception/mercury-2.5-preview"
  },
  "meta/muse-glimmer-1.5": {
    "checked_on": "2026-12-19",
    "open_weight": true,
    "source_url": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  },
  "meta/muse-glimmer-30b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/meta-models/Muse-Glimmer-30B"
  },
  "meta/muse-wonder": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/meta/muse-wonder"
  },
  "minimax/minimax-m3": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/MiniMaxAI/Minimax-M3"
  },
  "minimax/minimax-m3.1-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash"
  },
  "minimax/minimax-m4": {
    "checked_on": "2026-12-03",
    "open_weight": null,
    "source_url": "https://github.com/MiniMax-AI/MiniMax-M4"
  },
  "mistralai/mistral-5-flash": {
    "checked_on": "2026-12-19",
    "open_weight": true,
    "source_url": "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  },
  "mistralai/mistral-5-nano": {
    "checked_on": "2026-12-19",
    "open_weight": true,
    "source_url": "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/tree/main"
  },
  "mistralai/mistral-large-4-0": {
    "checked_on": "2026-11-21",
    "open_weight": true,
    "source_url": "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B"
  },
  "mistralai/mistral-medium-3-5": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/mistralai/Mistral-Medium-3.5-128B"
  },
  "moonshotai/kimi-k2.6": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/moonshotai/Kimi-K2.6"
  },
  "moonshotai/kimi-k3": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/moonshotai/Kimi-K3"
  },
  "moonshotai/kimi-k3.1-pro": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://openrouter.ai/moonshotai/kimi-k3.1-pro"
  },
  "moonshotai/kimi-k3.2-flash": {
    "checked_on": "2026-12-25",
    "open_weight": null,
    "source_url": "https://www.kimi.com/en/blog/kimi-k3-2-flash"
  },
  "nvidia/nemotron-3-ultra-550b-a55b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16"
  },
  "nvidia/nemotron-3.5-super-vl": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL"
  },
  "openai/gpt-5.3-codex": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.3-codex"
  },
  "openai/gpt-5.4-mini": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.4-mini"
  },
  "openai/gpt-5.5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.5"
  },
  "openai/gpt-5.6-luna": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.6-luna"
  },
  "openai/gpt-5.6-sol": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.6-sol"
  },
  "openai/gpt-5.6-terra": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-5.6-terra"
  },
  "openai/gpt-6-astra": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6-astra"
  },
  "openai/gpt-6-astra-pro": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6-astra-pro"
  },
  "openai/gpt-6-luna": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6-luna"
  },
  "openai/gpt-6-sol": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6-sol"
  },
  "openai/gpt-6.1-sol": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6.1-sol"
  },
  "openai/gpt-6.1-terra": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6.1-terra"
  },
  "openai/gpt-6.1-terra-pro": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openai/gpt-6.1-terra-pro"
  },
  "openai/gpt-6.3-astra": {
    "checked_on": "2026-12-14",
    "open_weight": null,
    "source_url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
  },
  "openai/gpt-oss-120b:free": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/openai/gpt-oss-120b"
  },
  "openrouter/owl-alpha": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/openrouter/owl-alpha"
  },
  "particle-ai/particle-1": {
    "checked_on": "2026-10-30",
    "open_weight": null,
    "source_url": "https://openrouter.ai/particle-ai/particle-1"
  },
  "prime-intellect/intellect-4": {
    "checked_on": "2026-12-20",
    "open_weight": true,
    "source_url": "https://huggingface.co/PrimeIntellect/INTELLECT-4"
  },
  "poolside/laguna-xs-2.1": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/poolside/Laguna-XS-2.1"
  },
  "qwen/qwen3.7-flash": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/qwen/qwen3.7-flash"
  },
  "qwen/qwen3.7-max": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/qwen/qwen3.7-max"
  },
  "qwen/qwen3.8-2.4t-a95b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B"
  },
  "qwen/qwen3.8-27b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/Qwen/Qwen3.8-27B"
  },
  "qwen/qwen3.8-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/Qwen/Qwen3.8-Flash-Next"
  },
  "qwen/qwen3.8-max": {
    "checked_on": "2026-11-21",
    "note": "Qwen3.8-2.4T-A95B weights are published, but its model card describes Qwen3.8-Max as a hosted version with additional vision and non-thinking capabilities. Exact hosted checkpoint availability is not confirmed.",
    "open_weight": null,
    "source_url": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B"
  },
  "radixark/daisyrose-27b": {
    "checked_on": "2026-11-21",
    "open_weight": true,
    "source_url": "https://huggingface.co/RadixArk/DaisyRose-27B"
  },
  "reflection/beam-1.0-501b-a23b": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/reflection/Beam-1.0-501B-A23B"
  },
  "stealth/crouton-alpha": {
    "checked_on": "2026-11-04",
    "open_weight": null,
    "source_url": "https://openrouter.ai/stealth/crouton-alpha"
  },
  "tencent/hy3-preview": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/tencent/Hy3-preview"
  },
  "tencent/hy4": {
    "checked_on": "2026-11-21",
    "open_weight": true,
    "source_url": "https://huggingface.co/tencent/Hy4"
  },
  "tencent/hy4-flash": {
    "checked_on": "2026-11-21",
    "open_weight": true,
    "source_url": "https://huggingface.co/tencent/Hy4-flash"
  },
  "tencent/hy4.1-flash": {
    "checked_on": "2026-12-24",
    "open_weight": true,
    "source_url": "https://huggingface.co/tencent/Hy4.1-flash/tree/main"
  },
  "tencent/hy4-preview": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/tencent/Hy4-preview"
  },
  "thinkingmachines/inkling": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/thinkingmachines/Inkling"
  },
  "thinkingmachines/inkling-2-mini": {
    "checked_on": "2026-11-21",
    "open_weight": true,
    "source_url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini"
  },
  "unbiased/pareto": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/unbiased/pareto"
  },
  "upstage/solar-pro4": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/upstage/solar-pro4"
  },
  "x-ai/grok-4.3": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/x-ai/grok-4.3"
  },
  "x-ai/grok-4.5": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/x-ai/grok-4.5"
  },
  "x-ai/grok-4.6": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/x-ai/grok-4.6"
  },
  "x-ai/grok-4.7": {
    "checked_on": "2026-10-27",
    "open_weight": null,
    "source_url": "https://openrouter.ai/x-ai/grok-4.7"
  },
  "xiaomi/mimo-v2.5": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.5"
  },
  "xiaomi/mimo-v2.6-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL"
  },
  "xiaomi/mimo-v2.6-pro": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL"
  },
  "xingchen-agi/xing4.0-29b-a4b:free": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/XingChen-AGI/Xing4.0-29B-A4B"
  },
  "z-ai/glm-5.1": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/zai-org/GLM-5.1"
  },
  "z-ai/glm-5.2": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/zai-org/GLM-5.2"
  },
  "z-ai/glm-5.3": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/zai-org/GLM-5.3"
  },
  "z-ai/glm-5.3-flash": {
    "checked_on": "2026-10-27",
    "open_weight": true,
    "source_url": "https://huggingface.co/zai-org/GLM-5.3-Flash"
  },
  "z-ai/glm-5.4": {
    "checked_on": "2026-12-03",
    "open_weight": null,
    "source_url": "https://z.ai/blog/glm-5.4?lang=en"
  }
};
