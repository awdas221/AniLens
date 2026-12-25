(() => {
  const SCENES = {
    violet: {
      before: 'assets/violet-span2x-before.webp',
      after: 'assets/violet-span2x-after.webp',
      origin: '50% 42%',
      labelBefore: { en: 'ORIGINAL 540p', ru: 'ОРИГИНАЛ 540p' },
      labelAfter: { en: 'ANILENS 3.0 • SPAN 2× AI', ru: 'ANILENS 3.0 • SPAN 2× AI' },
      caption: {
        en: 'Violet Evergarden · 960×540 → 1920×1080 with SPAN Modern Anime 2×. Move the slider across the hair and hat to compare the outlines.',
        ru: 'Violet Evergarden · 960×540 → 1920×1080 с помощью SPAN Modern Anime 2×. Проведите ползунком по волосам и полям шляпы, чтобы сравнить контуры.'
      }
    },
    fate: {
      before: 'assets/fate-anime4k-before.webp',
      after: 'assets/fate-anime4k-after.webp',
      origin: '54% 16%',
      labelBefore: { en: 'ORIGINAL 1080p', ru: 'ОРИГИНАЛ 1080p' },
      labelAfter: { en: 'ANILENS 3.0 • 4K ANIME4K', ru: 'ANILENS 3.0 • 4K ANIME4K' },
      caption: {
        en: 'Fate/stay night [UBW] (1080p source → 4K Anime4K WebGPU output at < 2 ms per frame). Restores thin ink outlines and fine eye highlights without plastic over-sharpening.',
        ru: 'Fate/stay night [UBW] (исходник 1080p → 4K Anime4K на WebGPU быстрее 2 мс на кадр). Восстанавливает тонкие чёрные контуры и блики без пластикового перешарпа.'
      }
    },
    yourname: {
      before: 'assets/yourname-span2x-before.webp',
      after: 'assets/yourname-span2x-after.webp',
      origin: '50% 45%',
      labelBefore: { en: 'ORIGINAL 540p', ru: 'ОРИГИНАЛ 540p' },
      labelAfter: { en: 'ANILENS 3.0 • SPAN 2× AI', ru: 'ANILENS 3.0 • SPAN 2× AI' },
      caption: {
        en: 'Your Name / Kimi no Na wa (540p → 1080p real SPAN Modern Anime 2× WebGPU output). Removes streaming blur and mosquito noise while preserving painterly sky gradients.',
        ru: 'Твоё имя / Kimi no Na wa (540p → 1080p реальный вывод SPAN Modern Anime 2× на WebGPU). Убирает мыло и артефакты битрейта, сохраняя мягкие градиенты неба.'
      }
    },
    higu: {
      before: 'assets/higu-gan4x-before.webp',
      after: 'assets/higu-gan4x-after.webp',
      origin: '52% 42%',
      labelBefore: { en: 'ORIGINAL 360p', ru: 'ОРИГИНАЛ 360p' },
      labelAfter: { en: 'ANILENS 3.0 • 4K GAN', ru: 'ANILENS 3.0 • 4K GAN' },
      caption: {
        en: 'Higurashi (heavy 360p SD source → 4K Cinema GAN Restore). Reconstructs clean anime lineart from severe low-bitrate SD compression.',
        ru: 'Higurashi (тяжёлый исходник 360p SD → 4K Cinema GAN Restore). Восстанавливает чёткий лайн-арт даже из сильно сжатого SD-видео.'
      }
    }
  };

  const I18N = {
    en: {
      navCompare: 'Compare', navEngines: 'Engines', navBenchmarks: 'Benchmarks', navVersus: 'vs Competitors', navPrivacy: 'Privacy', navFaq: 'FAQ',
      ctaInstallShort: 'Add to Chrome', heroEyebrow: 'WebGPU Native • Zero Cloud • 100% Free & Local',
      heroTitle: 'Real-Time <span class="grad-text">4K AI Upscaling</span> for Anime in Your Browser',
      heroSub: 'Turn blurry 360p–720p anime streams into sharp 4K video at up to 60 FPS — powered by SPAN 2× ONNX AI, AMD FSR 1.0, Anime4K, GAN 4×, and RIFE v4 running exclusively on your GPU.',
      ctaInstallHero: 'Add to Chrome — Free', ctaDemo: 'Try Live Comparison ↓',
      compareNextTitle: 'Try it on a video in Chrome',
      compareNextHint: 'Play a video on a supported site, open AniLens and turn on “Enable on this site”. Press and hold the preview button to see the original.',
      getHelp: 'Support',
      trustModes: 'GPU & AI modes', trustShader: 'spatial shaders', trustCloud: 'cloud uploads / trackers', trustBrowsers: 'Chrome 116+ • Edge • Brave • Yandex • Opera',
      compareKicker: 'REAL ANIME FRAMES — ZERO AI PLACEHOLDER ART', compareTitle: 'Drag to See the Real Difference',
      compareDesc: 'Compare native compressed streams against real AniLens 3.0 WebGPU outputs. Switch scenes or enable 2× Detail Zoom to inspect ink lines and compression cleanup pixel-by-pixel.',
      toolZoom: '2× Detail Zoom', toolSweep: 'Auto-Sweep', sliderHint: 'Drag • Touch • ← / →',
      enginesKicker: '4-TIER WEBGPU ARCHITECTURE', enginesTitle: 'One Extension. Every Modern Upscaling Engine.',
      enginesDesc: 'Pick ultra-fast spatial shaders for laptops and integrated graphics, classic Anime4K & GAN restoration for daily watching, or native WebGPU ONNX neural networks for maximum clarity.',
      engAiTitle: 'SPAN 2× & Real-ESRGAN Compact 4×',
      engAiDesc: 'NTIRE 2024 SPAN Modern Anime 2× (MIT) and Real-ESRGAN Compact 4× (BSD-3) execute natively on WebGPU inside a dedicated worker with full-RGB motion-gated fusion so fast pans never ghost.',
      engAiLi1: 'SPAN Modern Anime 2× — 71 ms median (11.2 AI FPS)', engAiLi2: 'Real-ESRGAN Compact 4× — heavy 360p/480p recovery', engAiLi3: 'Zero external CDN downloads — models bundled locally',
      engSpatialTitle: 'AMD FSR 1.0 & ArtFidelity',
      engSpatialDesc: 'WGSL implementations tuned for compressed video streams. Clean directional edge reconstruction and contrast-adaptive sharpening with zero H.264 banding worms or double-edge ringing.',
      engSpatialLi1: 'AMD FSR 1.0 (EASU + RCAS) — anime, 3D & live-action', engSpatialLi2: 'ArtFidelity (Soft CNN 2× + RCAS) — Blu-ray & 1080p', engSpatialLi3: '1.1–1.8 ms GPU cost — smooth even on integrated GPUs',
      engA4kTitle: 'Complete Anime4K & Neural Suite',
      engA4kDesc: 'Every classic Anime4K mode (Fast A, Balanced B, Quality C, HQ Soft AA, HQ Sharp BB, Compression Repair CA) plus Neural ×2, CNN Restore ×2, GAN ×3, and Cinema GAN ×4.',
      engA4kLi1: 'Adjustable Strength slider (0–100%) with live preview', engA4kLi2: 'Output caps up to native 4K (2160p) + HiDPI scaling', engA4kLi3: 'Per-site saved profiles & Hold-to-Compare button',
      engMotionTitle: 'RIFE v4 60 FPS & Auto CORS Unlock',
      engMotionDesc: 'Interpolate 24 FPS anime up to 60 FPS with RIFE v4 AI or lightweight Frame Blend. Works across HTML5, Shadow DOM, and nested iframe players with session-scoped automatic CORS unlock.',
      engMotionLi1: 'Zero layout shift when toggling or entering fullscreen', engMotionLi2: 'Handles 302 CDN redirects without reloading the tab', engMotionLi3: 'Optional audio sync delay for frame-interpolated streams',
      benchKicker: 'MEASURED IN REAL CHROME WEBGPU', benchTitle: 'Real Numbers, Not Marketing Claims',
      benchDesc: 'Benchmarked in headless Playwright Chrome on real NVIDIA WebGPU hardware using a standardized 720p anime fixture (Sobel edge sharpness gain & median frame time).',
      benchSharpTitle: 'Sobel Edge Sharpness Gain (Higher = Crisper Lineart)',
      statWinKicker: 'V3.0 WEBGPU OPTIMIZATION', statWinTitle: 'Faster ONNX AI Inference on WebGPU',
      statWinCopy: 'By patching symbolic output tensor dimensions in our ONNX graphs and adding GPU pre-resize + buffer reuse, SPAN 2× dropped from 8,600 ms (silent WASM fallback) to <strong>71 ms median</strong> natively on WebGPU.',
      miniSpatial: 'FSR 1.0 / ArtFidelity / Anime4K GPU time', miniSize: 'Total zipped extension (all AI models bundled)', miniTests: 'Automated Jest + Playwright E2E checks',
      vsKicker: 'FEATURE MATRIX', vsTitle: 'How AniLens 3.0 Stacks Up', vsDesc: 'Built on modern WebGPU instead of legacy WebGL wrappers.',
      colFeature: 'Capability', rowOnnx: 'Native WebGPU ONNX AI (SPAN 2× / Real-ESRGAN 4×)', rowFsr: 'AMD FSR 1.0 (EASU + RCAS) & ArtFidelity Shaders',
      rowA4k: 'Complete Anime4K + Neural/GAN 4× WebGPU Suite', rowRife: 'RIFE v4 60 FPS AI Frame Interpolation',
      rowCors: 'Automatic Session-Scoped CORS Unlock (Iframe / CDN)', rowPrivacy: '100% Local GPU — Zero Cloud, Zero Telemetry, Free',
      valModes: '✓ 12 modes', valAuto: '✓ Auto', valFree: '✓ Free',
      uiTag: 'DESIGNED FOR DAILY WATCHING', uiTitle: 'Clean Popup, Live Telemetry & Instant Hold-to-Compare',
      uiDesc: 'Switch presets in one click, hold the comparison button to inspect the untouched source instantaneously, toggle with <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>, and keep separate saved profiles for every streaming site.',
      privTag: '100% LOCAL & PRIVATE BY DESIGN', privTitle: 'Your Video Never Leaves Your Graphics Card',
      privDesc: 'Every WGSL shader, ONNX AI model, and WASM runtime is packaged locally inside the extension. Zero external APIs, zero analytics, zero browsing-history tracking, and strict respect for DRM.',
      privLink: 'Read Full Privacy Policy →', faqTitle: 'Common Questions',
      faq1Q: 'Which browsers and GPUs are supported?',
      faq1A: 'AniLens 3.0 works on Google Chrome 116+ and any Chromium browser with WebGPU enabled (Microsoft Edge, Brave, Opera, Vivaldi, Yandex Browser). AMD FSR 1.0 and Anime4K Fast/Balanced run smoothly on integrated GPUs; a dedicated GPU is recommended for SPAN 2× AI, Real-ESRGAN 4×, and RIFE 60 FPS.',
      faq2Q: 'Why does AniLens work on sites where other upscalers show a CORS error?',
      faq2A: 'Many anime sites host video files on separate cross-origin CDNs behind 302 redirects, which taints WebGPU canvas access. AniLens uses session-scoped declarativeNetRequest rules tied strictly to the active tab and requested media host to unlock GPU pixel reads safely without reloading the page.',
      faq3Q: 'Does AniLens work on Netflix or DRM-protected streams?',
      faq3A: 'No. AniLens never attempts to bypass DRM. Hardware-protected DRM video streams are safely detected and left untouched. It works on standard HTML5, Shadow DOM, and iframe video players.',
      faq4Q: 'Which upscaling mode should I choose?',
      faq4A: 'Start with <strong>Anime4K Quality</strong> (default, &lt; 2 ms GPU) for balanced crispness on any GPU. Switch to <strong>SPAN Modern Anime 2× (AI)</strong> for maximum lineart sharpness on blurry 480p–720p streams with a dedicated GPU, or <strong>AMD FSR 1.0</strong> / <strong>ArtFidelity</strong> for clean 1080p Blu-ray rips and non-anime video.',
      faq5Q: 'Is AniLens really free and private?',
      faq5A: 'Yes. There are no subscriptions, no accounts, no cloud servers, and zero telemetry. Every byte of video processing happens locally on your machine\'s GPU.',
      finalTitle: 'Ready to Watch Anime in Real 4K?', finalSub: 'Install AniLens 3.0 in one click from the Chrome Web Store. Free forever, 100% local on WebGPU.',
      ctaGithub: 'View on GitHub', footerPrivacy: 'Privacy Policy'
    },
    ru: {
      navCompare: 'Сравнение', navEngines: 'Движки', navBenchmarks: 'Бенчмарки', navVersus: 'vs Конкуренты', navPrivacy: 'Приватность', navFaq: 'FAQ',
      ctaInstallShort: 'Установить', heroEyebrow: 'Нативный WebGPU • Без облака • 100% Бесплатно',
      heroTitle: 'AI-апскейл аниме до <span class="grad-text">4K в реальном времени</span> прямо в браузере',
      heroSub: 'Превращает размытые потоки 360p–720p в чёткое 4K-видео до 60 FPS — нейросети SPAN 2× ONNX AI, AMD FSR 1.0, Anime4K, GAN 4× и RIFE v4 работают исключительно на вашей видеокарте.',
      ctaInstallHero: 'Установить в Chrome — Бесплатно', ctaDemo: 'Сравнить До / После ↓',
      compareNextTitle: 'Попробуйте на своём видео в Chrome',
      compareNextHint: 'Запустите видео на совместимом сайте, откройте AniLens и включите «Enable on this site». Для сравнения зажмите «Hold to preview original».',
      getHelp: 'Поддержка',
      trustModes: 'режимов GPU и AI', trustShader: 'шейдеры на кадр', trustCloud: 'облака и трекеров', trustBrowsers: 'Chrome 116+ • Яндекс • Edge • Brave • Opera',
      compareKicker: 'РЕАЛЬНЫЕ КАДРЫ АНИМЕ — НОЛЬ ИИ-КАРТИНОК', compareTitle: 'Потяните ползунок и оцените разницу',
      compareDesc: 'Сравните исходный сжатый стрим с реальным выводом AniLens 3.0 на WebGPU. Переключайте сцены и включайте 2× Зум, чтобы рассмотреть контуры и удаление артефактов сжатия.',
      toolZoom: '2× Детальный зум', toolSweep: 'Авто-проход', sliderHint: 'Тяните • Тач • ← / →',
      enginesKicker: '4-УРОВНЕВАЯ АРХИТЕКТУРА WEBGPU', enginesTitle: 'Одно расширение. Все современные алгоритмы апскейла.',
      enginesDesc: 'Лёгкие пространственные шейдеры для ноутбуков и встроенной графики, полный набор Anime4K и GAN на каждый день или нативные ONNX-нейросети на WebGPU для максимальной чёткости.',
      engAiTitle: 'SPAN 2× и Real-ESRGAN Compact 4×',
      engAiDesc: 'Нейросети SPAN Modern Anime 2× (MIT) и Real-ESRGAN Compact 4× (BSD-3) работают нативно на WebGPU в отдельном воркере с полноцветным RGB-слиянием по движению — без шлейфов и двоения.',
      engAiLi1: 'SPAN Modern Anime 2× — 71 мс медиана (11.2 AI FPS)', engAiLi2: 'Real-ESRGAN Compact 4× — восстановление тяжёлого 360p/480p', engAiLi3: 'Все модели вшиты локально — ноль загрузок с CDN',
      engSpatialTitle: 'AMD FSR 1.0 и ArtFidelity',
      engSpatialDesc: 'Современные WGSL-шейдеры, настроенные под видеопотоки. Направленное восстановление граней и адаптивная резкость без артефактов H.264 и двойных ореолов.',
      engSpatialLi1: 'AMD FSR 1.0 (EASU + RCAS) — аниме, 3D и обычное видео', engSpatialLi2: 'ArtFidelity (Soft CNN 2× + RCAS) — для чистого 1080p / Blu-ray', engSpatialLi3: '1.1–1.8 мс на GPU — плавно работает даже на встройке',
      engA4kTitle: 'Полный набор Anime4K и Neural GAN',
      engA4kDesc: 'Все 6 классических режимов Anime4K (Fast A, Balanced B, Quality C, HQ Soft AA, HQ Sharp BB, Compression Repair CA), а также Neural ×2, CNN Restore ×2, GAN ×3 и Cinema GAN ×4.',
      engA4kLi1: 'Регулировка силы обработки (0–100%) в реальном времени', engA4kLi2: 'Ограничение высоты вывода до 4K (2160p) + HiDPI', engA4kLi3: 'Отдельные профили для каждого сайта и кнопка сравнения',
      engMotionTitle: 'RIFE v4 60 FPS и авто-разблокировка CORS',
      engMotionDesc: 'Интерполяция 24 FPS аниме до 60 FPS с RIFE v4 AI или лёгким Frame Blend. Работает в HTML5, Shadow DOM и iframe-плеерах с автоматической сессионной разблокировкой CORS.',
      engMotionLi1: 'Ноль скачков верстки при включении и в полном экране', engMotionLi2: 'Обрабатывает 302-редиректы CDN без перезагрузки вкладки', engMotionLi3: 'Настраиваемая синхронизация звука для 60 FPS',
      benchKicker: 'ЗАМЕРЫ В РЕАЛЬНОМ CHROME WEBGPU', benchTitle: 'Реальные цифры вместо маркетинга',
      benchDesc: 'Замерено в автоматическом стенде Playwright Chrome на реальной видеокарте NVIDIA WebGPU (прирост резкости контуров Sobel и медианное время кадра на 720p-аниме).',
      benchSharpTitle: 'Прирост резкости контуров Sobel (выше = чётче лайн-арт)',
      statWinKicker: 'ОПТИМИЗАЦИЯ WEBGPU В V3.0', statWinTitle: 'Ускорение ONNX AI-инференса на WebGPU',
      statWinCopy: 'Патч символьных размерностей выхода ONNX-графов, GPU pre-resize и переиспользование буферов ускорили SPAN 2× с 8 600 мс (скрытый откат на WASM) до <strong>71 мс медианы</strong> нативно на WebGPU.',
      miniSpatial: 'Время FSR 1.0 / ArtFidelity / Anime4K на GPU', miniSize: 'Размер архива расширения (со всеми AI-моделями)', miniTests: 'Автотестов Jest + Playwright E2E',
      vsKicker: 'СРАВНЕНИЕ ВОЗМОЖНОСТЕЙ', vsTitle: 'Чем AniLens 3.0 обходит аналоги', vsDesc: 'Работает на современном WebGPU вместо устаревших WebGL-обёрток.',
      colFeature: 'Функция', rowOnnx: 'Нативный WebGPU ONNX AI (SPAN 2× / Real-ESRGAN 4×)', rowFsr: 'Шейдеры AMD FSR 1.0 (EASU + RCAS) и ArtFidelity',
      rowA4k: 'Полный набор Anime4K + Neural/GAN 4× на WebGPU', rowRife: 'Нейросетевая интерполяция RIFE v4 до 60 FPS',
      rowCors: 'Автоматическая разблокировка CORS (iframe / CDN)', rowPrivacy: '100% локально на GPU — без облака, трекинга и подписок',
      valModes: '✓ 12 режимов', valAuto: '✓ Авто', valFree: '✓ Бесплатно',
      uiTag: 'УДОБНО НА КАЖДЫЙ ДЕНЬ', uiTitle: 'Чистый интерфейс, живая телеметрия и мгновенное сравнение',
      uiDesc: 'Переключайте режимы в один клик, зажимайте кнопку сравнения с оригиналом, включайте обработку клавишами <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> — настройки сохраняются отдельно для каждого сайта.',
      privTag: '100% ЛОКАЛЬНО И ПРИВАТНО', privTitle: 'Видео никогда не покидает вашу видеокарту',
      privDesc: 'Все WGSL-шейдеры, ONNX-модели и WASM упакованы внутри самого расширения. Ноль внешних API, ноль аналитики, ноль сбора истории просмотров и полное уважение к DRM.',
      privLink: 'Читать политику конфиденциальности →', faqTitle: 'Частые вопросы',
      faq1Q: 'Какие браузеры и видеокарты поддерживаются?',
      faq1A: 'AniLens 3.0 работает в Google Chrome 116+ и любом Chromium-браузере с WebGPU (Яндекс Браузер, Microsoft Edge, Brave, Opera, Vivaldi). AMD FSR 1.0 и Anime4K Fast/Balanced плавно идут даже на встройке; для SPAN 2× AI, Real-ESRGAN 4× и RIFE 60 FPS рекомендуется дискретная видеокарта.',
      faq2Q: 'Почему AniLens работает на сайтах, где другие расширения выдают ошибку CORS?',
      faq2A: 'Многие аниме-сайты отдают видео с отдельных CDN через 302-редиректы, из-за чего браузер блокирует чтение кадров в WebGPU. AniLens использует сессионные правила declarativeNetRequest строго для активной вкладки и конкретного медиа-хоста — без перезагрузки страницы.',
      faq3Q: 'Работает ли расширение на Netflix или DRM-потоках?',
      faq3A: 'Нет. AniLens принципиально не обходит DRM. Потоки с аппаратной DRM-защитой корректно определяются и не изменяются. Расширение работает на обычных HTML5, Shadow DOM и iframe-плеерах.',
      faq4Q: 'Какой режим лучше выбрать?',
      faq4A: 'Начните с <strong>Anime4K Quality</strong> (по умолчанию, &lt; 2 мс на GPU) — хороший баланс для любой карты. На дискретной видеокарте попробуйте <strong>SPAN Modern Anime 2× (AI)</strong> для 480p–720p, а для чистого 1080p или обычного видео — <strong>AMD FSR 1.0</strong> или <strong>ArtFidelity</strong>.',
      faq5Q: 'Это действительно бесплатно и без скрытого сбора данных?',
      faq5A: 'Да. Никаких подписок, аккаунтов, облачных серверов и телеметрии. Каждый кадр обрабатывается исключительно локально на вашей видеокарте.',
      finalTitle: 'Готовы смотреть аниме в 4K?', finalSub: 'Установите AniLens 3.0 в один клик из Chrome Web Store. Бесплатно навсегда, 100% локально на WebGPU.',
      ctaGithub: 'Открыть на GitHub', footerPrivacy: 'Политика конфиденциальности'
    }
  };

  let currentLang = 'en';
  let currentScene = 'violet';
  let splitPct = 50;
  let isDragging = false;
  let sweepRaf = 0;
  let sweepStart = 0;

  const stage = document.getElementById('ba-stage');
  const beforeClip = document.getElementById('ba-before-clip');
  const divider = document.getElementById('ba-divider');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const labelBefore = document.getElementById('ba-label-before');
  const labelAfter = document.getElementById('ba-label-after');
  const captionEl = document.getElementById('scene-caption');
  const zoomBtn = document.getElementById('zoom-toggle');
  const sweepBtn = document.getElementById('sweep-toggle');

  function setSplit(pct) {
    splitPct = Math.max(0, Math.min(100, pct));
    beforeClip.style.clipPath = `inset(0 ${100 - splitPct}% 0 0)`;
    divider.style.left = `${splitPct}%`;
    stage.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  }
  function stopSweep() {
    if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = 0; }
    sweepBtn.classList.remove('is-active');
    sweepBtn.setAttribute('aria-pressed', 'false');
  }
  function startSweep() {
    stopSweep();
    sweepBtn.classList.add('is-active');
    sweepBtn.setAttribute('aria-pressed', 'true');
    sweepStart = performance.now();
    const tick = (now) => {
      const t = (now - sweepStart) / 1000;
      setSplit(50 + Math.sin(t * 1.15) * 40);
      sweepRaf = requestAnimationFrame(tick);
    };
    sweepRaf = requestAnimationFrame(tick);
  }
  function applyScene(sceneId) {
    const s = SCENES[sceneId];
    if (!s) return;
    currentScene = sceneId;
    beforeImg.src = s.before;
    afterImg.src = s.after;
    stage.style.setProperty('--zoom-origin', s.origin);
    labelBefore.textContent = s.labelBefore[currentLang];
    labelAfter.textContent = s.labelAfter[currentLang];
    captionEl.textContent = s.caption[currentLang];
    document.querySelectorAll('.scene-tab').forEach((btn) => {
      const active = btn.dataset.scene === sceneId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }
  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    currentLang = lang in I18N ? lang : 'en';
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-t]').forEach((el) => {
      const key = el.getAttribute('data-t');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-t-html]').forEach((el) => {
      const key = el.getAttribute('data-t-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    ['statWinCopy', 'uiDesc', 'faq4A'].forEach((key) => {
      const el = document.querySelector(`[data-t="${key}"]`);
      if (el && dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
    });
    applyScene(currentScene);
  }
  function updateFromPointer(clientX) {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    setSplit(((clientX - rect.left) / rect.width) * 100);
  }
  stage.addEventListener('pointerdown', (e) => { stopSweep(); isDragging = true; stage.setPointerCapture(e.pointerId); updateFromPointer(e.clientX); });
  stage.addEventListener('pointermove', (e) => { if (isDragging) updateFromPointer(e.clientX); });
  stage.addEventListener('pointerup', (e) => { if (!isDragging) return; isDragging = false; try { stage.releasePointerCapture(e.pointerId); } catch (_) {} });
  stage.addEventListener('pointercancel', () => { isDragging = false; });
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stopSweep(); setSplit(splitPct - 4); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stopSweep(); setSplit(splitPct + 4); }
  });
  document.querySelectorAll('.scene-tab').forEach((btn) => btn.addEventListener('click', () => applyScene(btn.dataset.scene)));
  zoomBtn.addEventListener('click', () => {
    const zoomed = !stage.classList.contains('is-zoomed');
    stage.classList.toggle('is-zoomed', zoomed);
    zoomBtn.classList.toggle('is-active', zoomed);
    zoomBtn.setAttribute('aria-pressed', String(zoomed));
  });
  sweepBtn.addEventListener('click', () => { if (sweepRaf) stopSweep(); else startSweep(); });
  document.querySelectorAll('.lang-btn').forEach((btn) => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
  const params = new URLSearchParams(window.location.search);
  // Forward only known campaign labels. No visitor IDs, storage or analytics SDK.
  const channels = new Map([
    ['reddit', 'community'], ['dtf', 'community'], ['habr', 'article'],
    ['youtube', 'video'], ['telegram', 'social'], ['github', 'referral']
  ]);
  const incoming = params.get('utm_source');
  const source = channels.has(incoming) ? incoming : 'anilens_site';
  document.querySelectorAll('a[href^="https://chromewebstore.google.com/detail/"]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_medium', channels.get(source) || 'referral');
    url.searchParams.set('utm_campaign', 'anilens_compare_v1');
    link.href = url.href;
  });
  const urlLang = params.get('lang');
  const autoLang = urlLang === 'ru' || urlLang === 'en' ? urlLang : (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
  setSplit(50);
  applyLang(autoLang);
})();
