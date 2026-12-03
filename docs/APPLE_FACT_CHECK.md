# Fact check: inputs/apple.md

Checked 2026-12-01.

**How strong each source is:**
- **[opened]**: the page was read through a fetch tool, which returned quotes from it.
- **[search]**: seen only in a search-result summary. Open the link before relying on it on air.
- **[not checked]**: no source was looked up.

## Must fix before publishing

| Lines | Claim | Verdict | What the evidence says |
|---|---|---|---|
| 7, 9 | Rivals only added faster buses and bigger batteries | **Wrong** | AMD describes CPU and GPU sharing one memory pool on Ryzen AI Max [search: [AMD](https://rocm.blogs.amd.com/artificial-intelligence/ryzen-uma-llm/README.html)]. Intel put memory on the Lunar Lake package [search: [Intel](https://cdrdv2-public.intel.com/824443/2024_Intel_Tech%20Tour%20TW_Lunar%20Lake%20Architecture%20Session%20Highlights-3.pdf)]; this does not by itself show how it is shared. NVIDIA's RTX Spark laptops list up to 128 GB of unified memory [search: [NVIDIA](https://www.nvidia.com/en-us/products/rtx-spark/)]. |
| 5, 15 | Weights are copied over PCIe on every token | **Wrong as written** | A model that fits in graphics memory stays there. If it is split, some layers run from system memory and data crosses the bus during inference [search, community sources: [llama.cpp discussion](https://github.com/ggml-org/llama.cpp/discussions/12126), [layer offload guide](https://dev.to/pat9000/llamacpp-ngpulayers-explained-1-0-vram-guide-2ded)]. Separate pools apply to discrete GPUs, not to every "traditional computer". |
| 3 | No rival matches Apple's battery life or local AI speed | **Not supported** | Battery results vary by model and test. One Tom's Guide test has a Dell XPS 14 outlasting the 14-inch MacBook Pro M5 [search: [Tom's Guide](https://www.tomsguide.com/computing/laptops/move-over-macbook-the-new-dell-xps-14-is-now-the-longest-lasting-laptop-weve-ever-tested)]; other tests favor Apple. Third-party benchmarks show a laptop RTX 5090 ahead of M5 Max on some models that fit its memory (weak evidence: settings differ). |
| 19 | The OS routes tasks to the Neural Engine and escalates heavy ones to the cloud | **Wrong for third-party developers** | In the Foundation Models framework the developer chooses the model. Cloud access has eligibility rules (apps under 2M downloads, by application) and daily per-user limits [opened: [WWDC26 session 319](https://developer.apple.com/videos/play/wwdc2026/319/)]. Nothing checked shows lightweight tasks always run on the Neural Engine. Routing inside Apple's own features was not checked. |
| 19, 37 | Private Cloud Compute runs on Apple Silicon servers | **Out of date** | Since June 2026 it also extends to Google Cloud with NVIDIA GPUs and Intel CPUs. Apple said protections there would ramp up during a preview period; current status was not confirmed [opened: [Apple Security, June 2026](https://security.apple.com/blog/expanding-pcc)]. |
| 21 | No disk storage; researchers can verify data disappears within a millisecond | **Overstated** | Apple's 2024 design says no user data is kept after the response, there is no remote shell, and sepOS and iBoot ship in plaintext. It has a data volume whose keys are discarded on reboot, so "no persistent disk storage" is imprecise. Researchers can inspect published software and devices check what a server is running. Nothing supports verifying millisecond deletion [opened: [Apple Security, 2024](https://security.apple.com/blog/private-cloud-compute/)]. |
| 33 | Apple captures every layer and pays no outside AI provider | **Not supported** | Apple's next-generation foundation models are based on Google's Gemini models and cloud technology [opened: [joint statement](https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/)]. The statement gives no payment terms. Apple also relies on outside suppliers for parts. |

## Smaller fixes

| Lines | Claim | Verdict | Notes |
|---|---|---|---|
| 1 | Rivals can buy the exact same silicon, screens and models | Overstated [not checked] | Others can use 3 nm manufacturing, but that is not the same silicon. |
| 3, 37 | One decision made fifteen years ago | Misleading | Apple's own chips go back to about 2010 [not checked]. M1 brought unified memory to the Mac in November 2020 [search: [Apple](https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/)]. |
| 11 | Every block reads the same address with zero-copy pointers | Overstated | Apple says the parts of the chip can use the same data without copying between separate pools [search: same M1 release]. That is not a promise that software never copies. |
| 13 | M5 generation: accelerator in each GPU core, two fused dies, 153 to 614 GB/s | Mostly right | Confirmed: accelerators per GPU core, 153 GB/s (M5), 614 GB/s (M5 Max) [opened: [M5](https://www.apple.com/newsroom/2025/10/apple-unleashes-m5-the-next-big-leap-in-ai-performance-for-apple-silicon/), [M5 Pro/Max](https://www.apple.com/newsroom/2026/03/apple-debuts-m5-pro-and-m5-max-to-supercharge-the-most-demanding-pro-workflows/)]. The two-die design is stated for **M5 Pro and M5 Max**, not base M5. M5 Ultra reaches 1.2 TB/s, so don't call 614 the generation's top [search: [Mac Studio coverage](https://macrumors.com/2026/08/25/apple-announces-new-mac-studio-with-m5-ultra-chip/)]. |
| 11 | 16-core Neural Engine | Right for M5, M5 Pro, M5 Max [opened] | Don't apply it to all Apple Silicon. |
| 15 | LLMs are strictly limited by memory read speed | Overstated [not checked] | Bandwidth strongly affects word-by-word generation; reading a long prompt also depends heavily on compute. |
| 35 | Over two billion active devices | Number is fine, implication isn't | Apple reported over 2.5 billion in January 2026 [search: [Apple](https://www.apple.com/newsroom/2026/01/apple-reports-first-quarter-results/)]. Not all run Apple Intelligence. No source for "billions of daily inferences". |
| 25 | Memory is fixed at purchase | [not checked] | Capacity limits for M5 Pro (64 GB) and M5 Max (128 GB) are confirmed [opened]. |
| 27, 29 | Training and sandboxing limits | [not checked] | |
| 17, 37 | Competitors cannot copy Apple | Opinion | Present it as your argument. |

## What this means for the story

"Apple deleted the bridge and rivals did not" does not hold. A defensible thesis: **shared memory is no longer unique to Apple; Apple's argument is how closely it combines chips, memory and software.**
