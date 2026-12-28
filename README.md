# AniLens SR ×2

[Русская версия](./README.ru.md) · [Compare six scenes](https://awdas221.github.io/AniLens/?lang=en&utm_source=github#compare) · [Chrome Web Store](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?hl=en&utm_source=github&utm_medium=readme&utm_campaign=anilens_sr_315) · [Setup guide](./guide/setup.md) · [GPU benchmarks](https://awdas221.github.io/AniLens/performance.html?lang=en&source=1080&fps=60)

[![AniLens SR ×2 for Chrome](./docs/assets/og-banner.jpg)](https://awdas221.github.io/AniLens/?lang=en&utm_source=github#compare)

**A real-time anime upscaler for Chrome.** AniLens processes the full decoded frame on your GPU as you watch. Our model doubles each dimension, so 720p can become 1440p and 1080p can reach 4K. The player fits the result to your screen.

**New to AniLens?** Try the [interactive comparison](https://awdas221.github.io/AniLens/?lang=en&utm_source=github#compare) first. It works without installing anything. For the controls below, look for version **3.1.5 or later** in Chrome. [See what changed in 3.1.5](./guide/3.1.5.md).

## What happens to a thin line?

[![Same eyelash before and after AniLens SR at 82%](./guide/img/example-en.png)](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=lashes&strength=82#compare)

The model received the entire 1321 × 920 frame. The two panels show the same area cropped after processing. Drag the divider through the tip of the eyelash. In the first scene you can also [compare against a separate illustration](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&ref=1#compare). AniLens output stays on the right.

| Look closely at | Scene | Strength |
| --- | --- | ---: |
| [Eyelashes and fine hair](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=lashes&strength=82#compare) | Girls Band Cry | 82% |
| [Face in neon light](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=neon&strength=82#compare) | Solo Leveling | 82% |
| [Reflections in the iris](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=iris&strength=65#compare) | Girls Band Cry | 65% |
| [Profile against warm light](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=sunset&strength=65#compare) | Haikyu!! | 65% |
| [Light hair against shadow](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=silver&strength=100#compare) | Solo Leveling | 100% |
| [Small highlights in red light](https://awdas221.github.io/AniLens/?lang=en&utm_source=github&scene=ruby&strength=82#compare) | Solo Leveling | 82% |

## Try it on your video

1. Play a video, open AniLens and enable it for that site. You can also use **Alt+Shift+A**.
2. Select **AniLens SR ×2** and **Quality**. New sites start with our model at **65%**. Sites you have already configured keep their previous settings.
3. For a softer picture, try **82%**. Turn frame smoothing off, pause playback and open **Details**. Check a thin line with the divider, then play the shot to see how it moves.

[Follow the illustrated setup guide](./guide/setup.md) · [Why I check eyelashes when testing an upscaler](https://boosty.to/awdas/posts/4fe3c3a5-8885-4bcd-bde8-e6c5f0586d46)

## Which preset should I use?

| What you see | First change to try |
| --- | --- |
| Clean, thin outlines | Keep Quality at 65%. Lower the strength if edges look harsh. |
| A soft picture | Try 82%. Check moving lines before going up to 100%. |
| Fine details shimmer | In Advanced, enable flicker reduction and check a slow pan. |
| Playback falls behind | Try Balanced or Performance, or allow automatic quality reduction in Advanced. |

On one RTX 5060 Ti, Quality processed all 31,680 test frames on time at 24 fps. At 1080p60 we needed adaptive quality to bring the on-time share to 97.59%. [See the method, limitations and all 48 fixed-resolution runs](./guide/performance.md).

## What's new in 3.1.5

- AniLens SR ×2 adds an on-device neural upscaler and a close-up comparison tool.
- Fixed a streaming issue that could prevent the next segment from loading. Direct media retries leave player fetch and XHR requests alone. Seeking through redirects and switching episodes on the same player have also been improved.
- Dropdowns close in the correct direction and give up focus when dismissed. Keyboard navigation and reduced motion are supported.
- The popup and listing are available in English, Russian, French, German, Spanish, Brazilian Portuguese, Japanese and Turkish.

## Compatibility and privacy

Chrome 116 or later and a working WebGPU adapter are required. The source, player size, hardware and output limits affect what you see. DRM-protected streams and some embedded players are unavailable.

The extension bundles its models, processes frames locally and keeps preferences on your device. It does not send your video to the developer. [Read the privacy policy](./PRIVACY.md).

This repository hosts the website, documentation and timing data. Install the extension from the [Chrome Web Store](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?utm_source=github&utm_medium=readme&utm_campaign=anilens_sr_315).

## Report a problem

[Report playback problems](https://github.com/awdas221/AniLens/issues/new?template=playback.yml) · [Report a visual artifact](https://github.com/awdas221/AniLens/issues/new?template=quality.yml) · [Other issues](https://github.com/awdas221/AniLens/issues)

Please leave out private playback links and account information. Include the site name, browser, extension version, GPU and steps to reproduce the issue.

## Support

**We’re working toward a breakthrough in real-time video upscaling, with anime as our main focus.** We want old episodes and heavily compressed streams to look sharp on a big screen, preserve the original artwork and play smoothly on everyday PCs.

We’re raising funds for an RTX 5090 workstation to train larger models and apply what we learn to the compact AniLens SR model that runs in Chrome.

All AniLens features are free. [Give once](https://boosty.to/awdas/donate) or [support AniLens monthly on Boosty](https://boosty.to/awdas/about?locale=en_US).
