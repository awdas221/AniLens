[AniLens](../README.md) / Using AniLens SR ×2 · [По-русски](./setup.ru.md)

# Pick a setting in one scene

Find a shot where a character turns their head. A thin eyelash, two neighbouring strands of hair and a soft background make a good test. Start with **Quality** at **65%**. Increase the strength only if that particular shot still looks soft.

[Try the same scene in your browser](https://awdas221.github.io/AniLens/?lang=en&utm_source=github#compare) · [Get AniLens for Chrome](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?utm_source=github&utm_medium=guide&utm_campaign=anilens_sr_315)

## 1. Check what the player is sending

Open an ordinary SDR video in Chrome, then open AniLens. Turn on **Enable on this site**. Look at **Video signal**. The first size is the decoded input. The second is the processing output. The browser fits that result inside the player, so a small window can hide fine changes.

Select **AniLens SR ×2** under **Enhancement**. If the site has a saved profile, you can use **Try AniLens SR ×2** to switch. For this comparison, set **Frame smoothing** to **Off**. These controls are in version 3.1.5 and later. Check your installed version at `chrome://extensions`.

<img src="./img/toolbar-en.png" alt="AniLens on a playing video with Quality, strength 82% and smoothing off" width="320"> <img src="./img/details-en.png" alt="Details view with a divider over the eyelash and a movable selection on the full frame" width="320">

## 2. Compare the same pixels

1. Use **Hold to preview original** to see the whole source frame while the button is pressed.
2. Pause, open **Details**, then click a spot on the small overview. Drag the divider or use the arrow keys. The left side shows the source enlarged to the same size as the result on the right.
3. Pick one visual cue. Does the lash taper? Is there still a gap between the strands? Does a faint highlight stay faint?
4. Close Details, adjust **Strength**, then compare again. Resume playback and watch a few seconds. A line can look sharp on pause and shimmer in motion.

| Starting point | When to try it | What to watch |
| --- | --- | --- |
| [65%](https://awdas221.github.io/AniLens/?lang=en&scene=iris&strength=65&utm_source=github#compare) | Clean, defined line work | Preserve the thin line around the iris. Lower the strength if it gets heavy. |
| [82%](https://awdas221.github.io/AniLens/?lang=en&scene=lashes&strength=82&utm_source=github#compare) | Soft edges after scaling or compression | Check the tip of the eyelash and the gap beside the nearest strand. |
| [100%](https://awdas221.github.io/AniLens/?lang=en&scene=silver&strength=100&utm_source=github#compare) | A soft source that still needs more definition | Watch the moving hair. Back off if thin lines merge, develop halos or flicker. |

The slider changes the model’s behaviour. At 65% it uses the general luminance weights. At 100% it uses weights fine-tuned for softer sources. Between those points, AniLens interpolates the weights before inference and runs one luminance network per frame.

## 3. Tune motion and GPU load

<img src="./img/preset-en.png" alt="Performance, Balanced and Quality in the preset menu" width="320"> <img src="./img/advanced-en.png" alt="Advanced controls for adaptive quality, flicker reduction, video selection and output limits" width="320">

| Symptom | First change |
| --- | --- |
| Lines shimmer on a static face | In **Advanced**, enable **Reduce flicker in stationary details**. Check a slow pan and a fast cut. Turn it off if you see trails. |
| Video plays smoothly with AniLens off but falls behind when enabled | Select **Balanced**, then **Performance** if needed. Or enable **Lower SR quality if playback falls behind** in **Advanced**. |
| The wrong video changes | In **Advanced**, select the correct **Video to process**. This can happen when a page also plays a trailer. |
| The picture hardly changes | Compare in **Details** at the same scale. Check the source size, player size and **Max output height**. A small display may hide the difference. |

[See the timing measurements](./performance.md) for 720p and 1080p on one GPU. Your frame rate, graphics driver, video player and other running applications matter.

## If playback stops

Turn off AniLens for that site, reload and repeat the same seek or episode switch. Then try again with AniLens enabled. Check whether audio continues and whether the player is waiting for data. Some embedded players and protected streams cannot be processed.

[Report playback problems](https://github.com/awdas221/AniLens/issues/new?template=playback.yml) · [Report a visual artifact](https://github.com/awdas221/AniLens/issues/new?template=quality.yml)

GitHub issues are public. A site domain, approximate timestamp, browser version, GPU and settings are enough to start. Leave out account details, cookies, private video links and signed stream URLs.
