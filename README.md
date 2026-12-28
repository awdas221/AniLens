# AniLens SR ×2

**Our AI upscaler for anime in Chrome.** AniLens processes the full decoded frame on your GPU as you watch. The model doubles each dimension, so 720p can become 1440p and 1080p can reach 4K. Try the same scene at three strengths and check the fine lines for yourself.

[Compare four scenes](https://awdas221.github.io/AniLens/?lang=en#compare) · [Chrome Web Store](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?utm_source=github&utm_medium=readme&utm_campaign=anilens_sr_315) · [По-русски](https://awdas221.github.io/AniLens/?lang=ru#compare)

[![AniLens SR ×2 upscaling demo](./docs/assets/og-banner.jpg)](https://awdas221.github.io/AniLens/#compare)

## Try it on your video

1. Play a video, open AniLens and enable it for that site. You can also use **Alt+Shift+A**.
2. Select **AniLens SR ×2** and **Quality**. Sites you have already configured keep their previous settings. New profiles start with our model at **65%**.
3. Hold the original preview button. For a closer look, pause playback, leave frame smoothing off and open **Details**. Pick an area and move the divider across a strand of hair or an eyelash.

| What you see | What to try |
| --- | --- |
| Clean, thin outlines | Start at 65%. Lower the strength if edges look harsh. |
| A soft picture | Try 82%. Check moving lines before going up to 100%. |
| Fine details shimmer | In Advanced, enable flicker reduction and check a slow pan. |
| Playback falls behind | Try Balanced or Performance, or allow automatic quality reduction in Advanced. |

## What's new in 3.1.5

- AniLens SR ×2 adds an on-device neural upscaler and a close-up comparison tool.
- Fixed a streaming issue that could prevent the next segment from loading. Direct media retries now leave player fetch and XHR requests alone. Seeking through redirects and switching episodes on the same player have also been improved.
- Dropdowns close in the correct direction and give up focus when dismissed. Keyboard navigation and reduced motion are supported.
- The popup and listing are available in English, Russian, French, German, Spanish, Brazilian Portuguese, Japanese and Turkish.

Check your installed version on the Chrome extensions page. AniLens SR requires 3.1.5 or later.

## Compatibility and privacy

Chrome 116 or later and a working WebGPU adapter are required. The source, player size, hardware and output limits affect what you see. DRM-protected streams and some embedded players are unavailable. [Read the performance notes](https://awdas221.github.io/AniLens/#benchmarks).

The extension bundles its models. It processes frames locally and keeps preferences on your device. It does not send your video to the developer. [Read the privacy policy](./PRIVACY.md).

## Help and support

[Report a problem](https://github.com/awdas221/AniLens/issues) with the site name, browser, extension version, GPU and steps to reproduce it. Please leave out private playback links and account information.

All features are free. [An optional one-time tip on Boosty](https://boosty.to/awdas/donate) helps fund model training and testing on more players.
