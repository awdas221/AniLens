(() => {
  'use strict';
  const copy = {
    "en": {
      "siteTitle": "AniLens SR ×2 · Real-time AI anime upscaling for Chrome",
      "skip": "Skip to comparison",
      "nav": "Main menu",
      "demo": "Compare",
      "about": "How it works",
      "speed": "Performance",
      "faq": "FAQ",
      "chrome": "Add to Chrome",
      "brand": "ANILENS SR ×2",
      "claim1": "See anime in",
      "claim2": "sharper detail.",
      "lead": "Our AI upscaler refines fine lines, hair and facial details while you watch. AniLens runs on your GPU, right inside the video player.",
      "free": "Free for Chrome",
      "local": "Local processing",
      "data": "Video stays on your device",
      "cta": "Add to Chrome",
      "setup": "Get started",
      "release": "AniLens SR ×2 is available in 3.1.5. If you already use AniLens, open the popup and select “Try AniLens SR ×2”.",
      "bar": "Compare the original with AniLens SR",
      "before": "Original",
      "after": "AniLens SR ×2",
      "zoom": "Fit crop",
      "detail": "Zoom in",
      "loading": "Loading the frame…",
      "retry": "Reload image",
      "failed": "Image unavailable",
      "scene": "Select a scene",
      "power": "Strength",
      "drag": "Drag to compare",
      "readout": "of the original visible",
      "setupKicker": "In your player",
      "how": "Find the right amount of detail.",
      "howText": "Each site keeps its own settings. For older profiles, use “Try AniLens SR ×2” to switch from your current mode.",
      "step1": "Enable AniLens for the site",
      "ex1": "Start a video and open the extension. Select AniLens SR ×2 and the Quality preset.",
      "step2": "Start at 65%",
      "ex2": "Raise it to 82% on soft video. For sharp sources, lower the strength if fine lines start looking too heavy.",
      "step3": "Pause and compare",
      "ex3": "Turn off frame smoothing and open Details. Drag across a line or an eye to compare the same pixels. Hold the preview button for the whole frame.",
      "key": "Toggle on this site",
      "panel": "AniLens controls with the Quality preset and 82% strength",
      "proof": "Full-resolution input",
      "scaleTitle": "Every decoded pixel goes in.",
      "scaleBody": "The model starts with the visible decoded frame, even in a small player. It doubles the width and height before fitting the result to your screen. The source stream is never re-encoded for the model.",
      "source": "Input",
      "output": "SR output",
      "quality": "Quality at 24 fps",
      "speedText": "On one RTX 5060 Ti desktop, all tested 24 fps frames finished within budget. For 60 fps, try Balanced or turn on automatic quality reduction in Advanced.",
      "benchmark": "See how we measured",
      "benchNote": "We tested the same SR model locally at 82% strength in Chromium using the 3.1.4 test build. Version 3.1.5 uses the same SR code and weights. In fixed-resolution 24 fps runs, Quality processed 17,280 of 17,280 frame positions at 720p and 14,400 of 14,400 at 1080p, with and without stabilization. On 1080p60, fixed Quality processed 68.19% of positions. Automatic adjustment processed 99.15%, with 97.59% of all expected frames on time. Your GPU, browser, player and video affect the result.",
      "more": "Also available",
      "also": "Try Anime4K, SPAN or Real-ESRGAN for different sources. Frame Blend and RIFE are separate options for smoother motion.",
      "qa": "Questions about AniLens",
      "q1": "Does AniLens send the video anywhere?",
      "a1": "Processing runs locally. The extension includes the model weights and does not upload frames, audio or diagnostics. Your browser still contacts the site and its video servers.",
      "q2": "What does the comparison show?",
      "a2": "We processed each full frame with AniLens SR ×2 in Quality mode in version 3.1.5. We then cropped the same area from the input and output and saved both losslessly. Drag the divider to compare at the same scale. In the first scene, Reference replaces the left side with a separate illustration. The right side always shows the extension’s output. Results may vary in motion.",
      "q3": "Which videos work?",
      "a3": "Use Chrome 116 or later with WebGPU and a regular SDR video. Protected streams, restricted frames and some players prevent access. A 720p input produces up to 1440p with SR ×2. A 1080p source can reach 4K.",
      "q4": "What if a video stops loading?",
      "a4": "Version 3.1.5 fixes a case where AniLens could interrupt the next video segment. It leaves the player’s fetch and XHR requests unchanged. If playback stops, switch off AniLens for that site and reload. Please report the site, browser version, mode and whether the problem follows a seek. Leave out private video links and tokens.",
      "bug": "Report an issue",
      "q5": "Can I support development?",
      "a5": "We’re working toward a breakthrough in real-time video upscaling, with anime as our main focus. We want old episodes and heavily compressed streams to look sharp on a big screen, preserve the original artwork and play smoothly on everyday PCs.",
      "tip": "Give once",
      "privacy": "Privacy policy",
      "help": "Help",
      "rights": "Frame excerpts from Girls Band Cry, Solo Leveling and Haikyu!! belong to their respective owners.",
      "lang": "Switch language",
      "method": "About the comparison",
      "lashes": "Girls Band Cry · Lashes",
      "neon": "Solo Leveling · Neon",
      "iris": "Girls Band Cry · Iris",
      "sunset": "Haikyu!! · Profile",
      "silver": "Solo Leveling · Hair",
      "ruby": "Solo Leveling · Eyes",
      "reference": "Reference",
      "refBar": "Compare the reference with AniLens SR",
      "refHelp": "Replace the original on the left with a separate reference illustration",
      "refReadout": "of the reference visible",
      "refNote": "The left side shows a reference illustration. The right side shows AniLens SR output.",
      "setupHelp": "Illustrated setup guide",
      "measureLink": "Compare 24 and 60 fps",
      "playbackReport": "Report a playback problem",
      "updateTitle": "What's new in 3.1.5",
      "supportMonthly": "Support monthly on Boosty",
      "whyTrain": "We’re raising funds for an RTX 5090 workstation to train larger models and apply what we learn to the compact AniLens SR model that runs in Chrome. All features stay free."
    },
    "ru": {
      "siteTitle": "AniLens SR ×2 · Нейросеть для апскейла аниме в Chrome",
      "skip": "Перейти к сравнению",
      "nav": "Навигация",
      "demo": "Сравнение",
      "about": "Как включить",
      "speed": "Скорость",
      "faq": "Вопросы",
      "chrome": "Установить",
      "brand": "ANILENS SR ×2",
      "claim1": "Больше деталей",
      "claim2": "в каждом кадре.",
      "lead": "Наша нейросеть делает чётче контуры, пряди волос и черты лица. Обработка идёт на видеокарте прямо во время просмотра.",
      "free": "Бесплатно",
      "local": "Локально",
      "data": "Видео остаётся на устройстве",
      "cta": "Добавить в Chrome",
      "setup": "Как включить",
      "release": "AniLens SR ×2 доступен в версии 3.1.5. Если у вас сохранился прежний режим, нажмите «Попробовать AniLens SR ×2».",
      "bar": "Сравнение оригинала с AniLens SR",
      "before": "Оригинал",
      "after": "AniLens SR ×2",
      "zoom": "Весь фрагмент",
      "detail": "Крупнее",
      "loading": "Загружаем кадр…",
      "retry": "Повторить",
      "failed": "Кадр недоступен",
      "scene": "Выбрать сцену",
      "power": "Сила",
      "drag": "Двигайте границу",
      "readout": "оригинала видно",
      "setupKicker": "В вашем плеере",
      "how": "Подберите чёткость для видео.",
      "howText": "Расширение запоминает выбор для каждого сайта. Если у вас сохранён другой режим, нажмите «Попробовать AniLens SR ×2».",
      "step1": "Включите AniLens на сайте",
      "ex1": "Запустите видео и откройте расширение. Выберите AniLens SR ×2 и профиль «Качество».",
      "step2": "Начните с 65%",
      "ex2": "На размытом видео попробуйте 82%. Если тонкие линии стали слишком толстыми, снизьте интенсивность.",
      "step3": "Поставьте на паузу и сравните",
      "ex3": "Отключите плавность видео и откройте «Детали». Проведите границей по линии или глазу. Чтобы увидеть весь исходный кадр, зажмите кнопку сравнения.",
      "key": "Включить или выключить на сайте",
      "panel": "Панель AniLens с профилем «Качество» и интенсивностью 82%",
      "proof": "Исходное разрешение",
      "scaleTitle": "На входе весь кадр.",
      "scaleBody": "Модель получает каждый видимый пиксель после декодирования, даже когда плеер маленький. Она удваивает ширину и высоту кадра, а затем подгоняет результат под экран. Повторного сжатия видео перед обработкой нет.",
      "source": "На входе",
      "output": "После SR",
      "quality": "Качество при 24 кадрах/с",
      "speedText": "На нашем ПК с RTX 5060 Ti все тестовые кадры при 24 кадрах/с уложились в отведённое время. Для 60 кадров/с попробуйте «Баланс» или разрешите автоматически снижать качество в разделе «Дополнительно».",
      "benchmark": "Как мы измеряли",
      "benchNote": "Проверяли в Chromium на тестовой сборке 3.1.4 при силе 82%. В 3.1.5 код и веса AniLens SR остались теми же. В сериях с фиксированным разрешением при 24 кадрах/с «Качество» обработало 17 280 кадров из 17 280 на 720p и 14 400 из 14 400 на 1080p, со стабилизацией и без неё. На 1080p60 с фиксированным «Качеством» обработано 68,19% кадров, с автоматической подстройкой — 99,15%, в срок обработано 97,59% всех ожидаемых кадров. Скорость зависит от видеокарты, браузера, плеера и видео.",
      "more": "Другие режимы",
      "also": "Для разных источников можно выбрать Anime4K, SPAN или Real-ESRGAN. Для плавности движения есть смешивание кадров и RIFE.",
      "qa": "Вопросы об AniLens",
      "q1": "Куда отправляется моё видео?",
      "a1": "Обработка идёт на вашем устройстве. Веса модели входят в расширение. AniLens не загружает на сервер кадры, звук и диагностику. Браузер по-прежнему обращается к сайту и его видеосерверам.",
      "q2": "Что показано в сравнении?",
      "a2": "В каждой сцене AniLens SR ×2 обработала весь кадр в профиле «Качество» в версии 3.1.5. Мы вырезали один и тот же участок до и после обработки и сохранили без потерь. Двигайте ползунок, чтобы сравнить линии при одинаковом масштабе. Кнопка «Эталон» в первой сцене заменяет оригинал слева отдельной иллюстрацией. Справа всегда результат расширения. В движении он может отличаться.",
      "q3": "Какие видео поддерживаются?",
      "a3": "Нужен Chrome 116 или новее с WebGPU и обычное SDR-видео. Защищённые трансляции, некоторые встроенные плееры и ограничения сайта могут помешать обработке. При 720p AniLens SR ×2 выдаёт до 1440p, при 1080p — до 4K.",
      "q4": "Что делать, если видео перестало загружаться?",
      "a4": "В 3.1.5 исправили ошибку, из-за которой могла прерываться загрузка следующего фрагмента видео. Расширение больше не меняет запросы плеера через fetch и XHR. Если видео остановилось, выключите AniLens на этом сайте и обновите страницу. Пришлите нам название сайта, версию браузера, режим и уточните, была ли перемотка. Закрытые ссылки и токены присылать не нужно.",
      "bug": "Сообщить об ошибке",
      "q5": "Можно поддержать разработку?",
      "a5": "Наша цель — прорыв в апскейле видео в реальном времени с упором на аниме. Хотим, чтобы даже старые серии и сильно сжатые видео выглядели чётко на большом экране, сохраняли авторский рисунок и шли плавно на обычном ПК.",
      "tip": "Поддержать разово",
      "privacy": "Конфиденциальность",
      "help": "Помощь",
      "rights": "В сравнении использованы фрагменты Girls Band Cry, Solo Leveling и Haikyu!! Права на изображения принадлежат их владельцам.",
      "lang": "Выбрать язык",
      "method": "Как сделано сравнение",
      "lashes": "Girls Band Cry · Ресницы",
      "neon": "Поднятие уровня в одиночку · Неон",
      "iris": "Girls Band Cry · Радужка",
      "sunset": "Волейбол!! · Профиль",
      "silver": "Поднятие уровня в одиночку · Волосы",
      "ruby": "Поднятие уровня в одиночку · Взгляд",
      "reference": "Эталон",
      "refBar": "Сравнить эталон с AniLens SR",
      "refHelp": "Заменить оригинал слева отдельной иллюстрацией для сравнения",
      "refReadout": "эталона видно",
      "refNote": "Слева художественный эталон. Справа результат AniLens SR.",
      "setupHelp": "Инструкция со скриншотами",
      "measureLink": "Сравнить 24 и 60 кадров/с",
      "playbackReport": "Сообщить о проблеме с видео",
      "updateTitle": "Что нового в 3.1.5",
      "supportMonthly": "Подписка на Boosty · 299 ₽ в месяц",
      "whyTrain": "Собираем на станцию с RTX 5090, чтобы обучать более мощные нейросети и переносить их возможности в компактную модель AniLens SR для Chrome. Все функции расширения остаются бесплатными."
    }
  };
  const scenes = new Map([["lashes",[1321,920],0.45,0.429,1.34],["neon",[1200,675],0.446,0.435,1.45],["iris",[1798,1079],0.438,0.447,1.24],["sunset",[1085,1079],0.546,0.381,1.39],["silver",[1200,675],0.42,0.393,1.56],["ruby",[1200,675],0.53,0.555,1.4]].map(([key, grid, x, y, zoom]) => [key, { grid, x, y, zoom }]));
  const $ = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const view = $('.viewer'), split = $('#divider'), wait = $('.wait');
  const src = $('#original'), out = $('#upscaled');
  const params = new URLSearchParams(location.search);
  let locale = ['ru', 'en'].includes(params.get('lang')) ? params.get('lang') :
    navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  const reference = $('.reference');
  const firstScene = 'lashes';
  let scene = scenes.has(params.get('scene')) ? params.get('scene') : firstScene;
  let level = [65, 82, 100].includes(+params.get('strength')) ? +params.get('strength') : 82;
  let usingReference = false, pendingReference = scene === firstScene && params.get('ref') === '1';
  let full = false, timer = 0, token = 0, failed = false;

  function layout() {
    const {x, y, zoom} = scenes.get(scene);
    const w = view.clientWidth, h = view.clientHeight;
    // Each square excerpt is taken after processing the full decoded frame.
    // The source, SR output and optional reference use one common transform.
    const side = Math.round(full ? Math.min(w, h) : Math.max(w, h) * zoom);
    const origin = (s, focus) => Math.round(full ? (s - side) / 2 :
      Math.max(s - side, Math.min(0, s / 2 - focus * side)));
    const vars = { iw: side, ih: side, ix: origin(w, x), iy: origin(h, y) };
    for (const [k,v] of Object.entries(vars)) view.style.setProperty('--' + k, v + 'px');
    view.dataset.view = full ? 'full' : 'detail';
    $('.view').setAttribute('aria-pressed', String(full));
    $('.view span').textContent = copy[locale][full ? 'detail' : 'zoom'];
    divide();
  }

  function divide() {
    view.style.setProperty('--split', split.value + '%');
    split.setAttribute('aria-valuetext', split.value + '% ' + copy[locale][usingReference ? 'refReadout' : 'readout']);
    const cut = view.clientWidth * Number(split.value) / 100;
    const left = $('.left'), right = $('.right');
    left.classList.toggle('dim', cut < left.offsetWidth + left.offsetLeft + 5);
    right.classList.toggle('dim', cut > right.offsetLeft - 5);
  }

  function status() {
    $('.wait span').textContent = copy[locale][failed ? 'failed' : 'loading'];
    $('.wait button').hidden = !failed;
  }

  function labelScene() {
    const lang = copy[locale];
    $('#scene-title').textContent = lang[scene];
    reference.hidden = scene !== firstScene;
    reference.title = lang.refHelp;
    reference.setAttribute('aria-pressed', String(usingReference));
    $('.reference-note').hidden = !usingReference;
    $('.left span').textContent = lang[usingReference ? 'reference' : 'before'];
    $('.left').classList.toggle('sample', usingReference);
    $('.right b').textContent = level + '%';
    split.setAttribute('aria-label', lang[usingReference ? 'refBar' : 'bar']);
    $('#compare').setAttribute('aria-label', split.getAttribute('aria-label'));
  }

  function translate() {
    const lang = copy[locale];
    document.documentElement.lang = locale;
    document.title = lang.siteTitle;
    const files = [['#setup-help', 'guide/setup'], ['#changes', 'guide/3.1.5'], ['#privacy-link', 'PRIVACY']];
    for (const [selector, path] of files) {
      const link = $(selector);
      if (link) link.href = 'https://github.com/awdas221/AniLens/blob/main/' + path + (locale === 'ru' ? '.ru' : '') + '.md';
    }
    for (const link of all('a[href^="https://boosty.to/awdas/about"]')) {
      link.href = 'https://boosty.to/awdas/about?locale=' + (locale === 'ru' ? 'ru_RU' : 'en_US');
    }
    const timing = $('#timing');
    if (timing) timing.href = 'performance.html?lang=' + locale + '&fps=24';
    for (const el of all('[data-t]')) el.textContent = lang[el.dataset.t];
    for (const el of all('[data-aria]')) el.setAttribute('aria-label', lang[el.dataset.aria]);
    for (const btn of all('[data-lang]')) btn.setAttribute('aria-pressed', String(locale === btn.dataset.lang));
    for (const btn of all('[data-scene]')) {
      const [w, h] = scenes.get(btn.dataset.scene).grid;
      btn.title = lang[btn.dataset.scene] + ' · ' + w + '×' + h + ' → ' + w * 2 + '×' + h * 2;
      btn.setAttribute('aria-label', btn.title);
    }
    const panel = $('#panel');
    panel.alt = lang.panel;
    panel.src = 'assets/sr/popup-' + locale + '.png';
    labelScene();
    status();
    layout();
  }

  function imageFor(slot, file) {
    const existing = slot.querySelector('img');
    if (!failed && existing.getAttribute('src') === file) return existing;
    const img = new Image();
    img.alt = '';
    img.src = file;
    return img;
  }

  async function show(nextScene, nextLevel) {
    const current = ++token;
    const useRef = nextScene === firstScene && pendingReference;
    const prefix = 'assets/sr/focus/' + nextScene;
    const before = imageFor(src, prefix + (useRef ? '-reference.webp' : '-before.webp'));
    const after = imageFor(out, prefix + '-sr' + nextLevel + '.webp');
    view.setAttribute('aria-busy', 'true');
    failed = false;
    status();
    clearTimeout(timer);
    wait.hidden = true;
    timer = setTimeout(() => { wait.hidden = false; }, 180);
    for (const btn of all('[data-scene]')) btn.setAttribute('aria-pressed', String(nextScene === btn.dataset.scene));
    for (const btn of all('[data-level]')) btn.setAttribute('aria-pressed', String(nextLevel === Number(btn.dataset.level)));
    try {
      await Promise.all([before.decode(), after.decode()]);
      if (current !== token) return;
      src.replaceChildren(before);
      out.replaceChildren(after);
      if (usingReference !== useRef && (+split.value < 28 || +split.value > 72)) split.value = '50';
      usingReference = useRef;
      scene = nextScene;
      level = nextLevel;
      labelScene();
      const url = new URL(location.href);
      for (const [k,v] of [['scene', scene === firstScene ? '' : scene],
        ['strength', level === 82 ? '' : level], ['ref', usingReference ? '1' : '']]) {
        if (v) url.searchParams.set(k, v);
        else url.searchParams.delete(k);
      }
      if (url.href !== location.href) history.replaceState(null, '', url.href);
      layout();
      wait.hidden = true;
    } catch {
      if (current !== token) return;
      failed = true;
      wait.hidden = false;
      status();
    } finally {
      if (current === token) {
        clearTimeout(timer);
        view.setAttribute('aria-busy', 'false');
      }
    }
  }

  const requestedScene = () => $('[data-scene][aria-pressed="true"]').dataset.scene;
  const requestedLevel = () => Number($('[data-level][aria-pressed="true"]').dataset.level);
  $('.wait button').addEventListener('click', () => show(requestedScene(), requestedLevel()));
  for (const btn of all('[data-scene]')) btn.addEventListener('click', () => {
    pendingReference = false;
    show(btn.dataset.scene, requestedLevel());
  });
  for (const btn of all('[data-level]')) btn.addEventListener('click', () => show(requestedScene(), Number(btn.dataset.level)));
  for (const btn of all('[data-lang]')) btn.addEventListener('click', () => {
    locale = btn.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang', locale);
    history.replaceState(null, '', url.href);
    translate();
  });
  split.addEventListener('input', divide);
  split.addEventListener('dblclick', () => { split.value = '50'; divide(); });
  $('.view').addEventListener('click', () => {
    full = !full;
    layout();
  });
  reference.addEventListener('click', () => {
    if (requestedScene() !== firstScene) return;
    pendingReference = !pendingReference;
    show(firstScene, requestedLevel());
  });
  new ResizeObserver(layout).observe(view);
  document.fonts.ready.then(divide);
  function openSection() {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  window.addEventListener('hashchange', openSection);
  for (const a of all('a[href="#method"]')) a.addEventListener('click', () => { $('#method').open = true; });
  // Only known campaign names go into the store link. No visitor IDs.
  const channels = new Map([
    ['reddit', 'community'], ['dtf', 'community'], ['habr', 'article'],
    ['youtube', 'video'], ['telegram', 'social'], ['boosty', 'social'], ['github', 'referral']
  ]);
  const incoming = params.get('utm_source');
  const source = channels.has(incoming) ? incoming : 'anilens_site';
  for (const link of all('a[href^="https://chromewebstore.google.com/detail/"]')) {
    const url = new URL(link.href);
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_medium', channels.get(source) || 'referral');
    url.searchParams.set('utm_campaign', 'anilens_sr_315');
    link.href = url.href;
  }
  translate();
  openSection();
  show(scene, level);
})();
