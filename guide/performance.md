[AniLens](../README.md) / GPU measurements · [По-русски](./performance.ru.md)

# When does the GPU keep up?

**[Open the interactive chart to compare settings](https://awdas221.github.io/AniLens/performance.html?lang=en&source=1080&fps=60)**

On our RTX 5060 Ti, **Quality at 82%** finished all 31,680 scheduled frames within budget at 24 fps in the fixed-resolution runs below. At 1080p60 the same preset missed the time budget on every frame it finished. Turning on adaptive quality brought the share of on-time frames to **97.59%**.

For 24 fps video, try Quality first. For high frame rates, try Balanced or turn on **Advanced → Lower SR quality if playback falls behind**. [Find these controls](./setup.md).

## Results

| Source | Mode | Ready / expected | Late | On time | p95 range, ms |
| --- | --- | ---: | ---: | ---: | ---: |
| 720p24 | Quality | 8,640 / 8,640 | 0 | 100% | 14.8–14.9 |
| 720p24 | Quality + stabilization | 8,640 / 8,640 | 0 | 100% | 15.1–15.4 |
| 720p60 | Quality | 6,720 / 6,720 | 694 | 89.67% | 16.4–19.9 |
| 720p60 | Adaptive | 6,702 / 6,720 | 69 | 98.71% | 5.2–11.8 |
| 1080p24 | Quality | 7,200 / 7,200 | 0 | 100% | 28.4–28.7 |
| 1080p24 | Quality + stabilization | 7,200 / 7,200 | 0 | 100% | 29.8–30.5 |
| 1080p60 | Quality | 3,928 / 5,760 | 3,928 | 0% | 50.3–52.0 |
| 1080p60 | Adaptive | 5,711 / 5,760 | 90 | 97.59% | 6.5–8.4 |

**Ready** counts source positions that produced a result. **Late** counts results that took longer than one source frame. **On time** is (ready − late) ÷ expected. For 1080p60 with adaptive quality, 5,711 positions produced output, 90 were late and 49 were missing. That leaves 5,621 on time out of 5,760.

**p95** is the processing time at the 95th percentile in one run. The table shows the lowest and highest p95 across four player sizes. These are separate runs, so the range is not a pooled percentile.

## What changed when adaptive quality was enabled?

At 1080p60, the engine submitted 87 frames at Quality and 5,624 at Balanced. At 720p60, the split was 313 and 6,389. Neither run needed the Performance tier. The switch trades some per-frame processing for more consistent timing.

## Test conditions

- Local Chromium with hardware WebGPU on one RTX 5060 Ti. The benchmark build was 3.1.4. Release 3.1.5 uses the same SR code and weights. Your player, display, driver and GPU load can change the results.
- Source dimensions were 1280 × 720 or 1920 × 1080. Player heights were 450, 540, 720 and 1440 pixels for 720p, and 540, 720, 1080 and 2160 for 1080p.
- The 60 fps stress test changed the timestamps of the encoded frames while keeping their content and order. It measures throughput under a tighter deadline. It does not evaluate motion interpolation.
- Timing runs from the start of extension processing to notification that the GPU queue has finished. The budget is 1000 ÷ fps, or about 41.67 ms at 24 fps and 16.67 ms at 60 fps. Network delays, display latency and the time it takes for a physical pixel to light up are outside this measurement.

## Check the numbers

[Open the 48 fixed-resolution sessions as CSV](../docs/assets/bench/anilens-sr-314.csv) · [Download raw CSV](https://awdas221.github.io/AniLens/assets/bench/anilens-sr-314.csv)

Group by `source_height`, `fps` and `mode`. Add up the frame counts before dividing. Each group has four window sizes. The file contains 32 processed runs and 16 playback controls.

| CSV field | Meaning |
| --- | --- |
| `native`, `q82`, `q82t`, `auto` in the mode column | Extension off, Quality 82%, Quality 82% with stabilization, and Quality 82% with adaptive tiers |
| `expected`, `ready`, `miss`, `late` | Scheduled frames, frames with output, no output, and late results. For processed runs, ready + miss = expected. |
| `p95_ms`, `p99_ms` | Per-run processing time percentiles in milliseconds. Blank fields in control rows indicate no SR measurement. |
| `absent`, `browser_drops` | Missing page callbacks and the change in the browser's dropped-frame counter. These can overlap. |
| `quality`, `balanced`, `performance` | Submissions to each processing tier |

A fast result can still look wrong. Check [the same detail at three strengths](https://awdas221.github.io/AniLens/?lang=en&scene=neon&utm_source=github#compare) and then play a moving scene on your own hardware.
