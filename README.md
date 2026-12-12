# AniLens 3.0 — Local WebGPU Anime & Video Upscaler

AniLens is a Chromium extension that upscales anime and browser video in real time on your own GPU using WebGPU.

- **Interactive Before / After Demo (real anime frames):** https://awdas221.github.io/AniLens/
- **Chrome Web Store:** https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm
- **Privacy Policy:** [PRIVACY.md](./PRIVACY.md)

![AniLens 3.0](./docs/assets/og-banner.jpg)

## What is inside v3.0

- **Local ONNX WebGPU AI** (recommended for dedicated GPUs):
  - `SPAN Modern Anime 2x` (`2x_ModernSpanimationV1`, MIT) — ~71 ms median on desktop NVIDIA WebGPU, motion-gated RGB blending so fast pans don't ghost.
  - `Real-ESRGAN Compact 4x` (`realesr-animevideov3`, BSD-3) — heavy restoration for low-bitrate 360p/480p video.
- **Fast WGSL Spatial Shaders (< 2 ms, runs fine on integrated graphics):**
  - `AMD FSR 1.0 (EASU + RCAS)` tuned with a noise floor for compressed H.264 streams (works well on live-action and 3D too).
  - `ArtFidelity` (Soft CNN 2x + 1px RCAS) for clean 1080p sources without over-sharpening.
- **Full Anime4K & Neural Suite:** 6 Anime4K presets (`A`, `B`, `C`, `AA`, `BB`, `CA`), `Neural x2`, `CNN Restore x2`, `GAN x3`, and `Cinema GAN x4`.
- **Frame Interpolation:** `RIFE v4` and lightweight `Frame Blend` up to 60 FPS with optional audio delay.
- **Player & CORS Handling:** Detects HTML5, Shadow DOM, and nested iframe players. Uses tab-scoped `declarativeNetRequestWithHostAccess` rules for cross-origin CDN redirects without reloading the whole page.
- **Local & Private:** All models, shaders, and WASM are bundled inside the extension. No cloud uploads, no analytics, and DRM streams are never bypassed.

## Benchmarks (Playwright Chrome, NVIDIA WebGPU, 720p anime fixture)

| Mode | Median GPU Time | Sobel Sharpness Gain |
| --- | --- | --- |
| SPAN Modern Anime 2x (ONNX AI) | 71 ms (11.2 AI FPS) | 1.765x |
| Anime4K HQ Sharp (BB) | 1.1–1.8 ms | 1.595x |
| Cinema GAN Restore x4 | 1.1–1.8 ms | 1.580x |
| Anime4K Quality (C, default) | 1.1–1.8 ms | 1.482x |
| Real-ESRGAN Compact 4x (ONNX AI) | 245–294 ms | 1.299x |
| ArtFidelity (Soft CNN 2x + RCAS) | 1.1–1.8 ms | 1.158x |
| AMD FSR 1.0 (EASU + RCAS) | 1.1–1.8 ms | 1.119x |
