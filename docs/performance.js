(() => {
  'use strict';
  const copy = {
    "en": {
      "title": "AniLens SR ×2 · GPU benchmarks",
      "nav": "Compare scenes",
      "lang": "Language",
      "device": "Measured on an NVIDIA GeForce RTX 5060 Ti",
      "heading": "Can the GPU keep up?",
      "lead": "Choose a format to compare processing time with the interval between frames. The figures come from tests on one GPU.",
      "source": "Source",
      "rate": "Frame rate",
      "view": "Player height",
      "all": "All four sizes",
      "frame": "Frame budget",
      "ms": "ms",
      "quality": "Quality",
      "stable": "Quality + stabilization",
      "auto": "Adaptive quality",
      "a": "On time",
      "b": "Late",
      "c": "Missing",
      "lab": "of all frames on time",
      "pct": "Processing time p95",
      "hint": "Where to start",
      "note24": "At 24 fps, Quality finished every frame on time in these runs. If fine lines shimmer, try stabilization on a slow pan.",
      "note60": "At 60 fps, try Balanced or turn on automatic quality reduction. The adaptive mode can switch tiers while the video is playing.",
      "method": "How to read the chart",
      "p1": "On time means the GPU finished within one frame interval. Late results took longer, and missing frames had no finished result. The browser counts dropped frames separately.",
      "p2": "The p95 value is the 95th percentile of processing time in one run. With all sizes selected, the range spans four separate runs.",
      "p3": "We used Chromium with WebGPU, AniLens 3.1.4 and strength 82%. Version 3.1.5 uses the same SR code and weights. The 60 fps test changed frame timestamps to stress the GPU. These measurements exclude network and display latency.",
      "links": "Explore the data",
      "csv": "Download 48 sessions",
      "notes": "Test method",
      "setup": "Setup guide",
      "bad": "The benchmark table could not be loaded. Open the test method or download the CSV below.",
      "frames": "frames",
      "tier": "Adaptive submissions",
      "balanced": "Balanced",
      "speed": "Performance",
      "state": "Share this view",
      "copied": "Link copied",
      "fail": "Copy the address shown in your browser",
      "metric": "Frame timing comparison"
    },
    "ru": {
      "title": "AniLens SR ×2 · Замеры скорости на видеокарте",
      "nav": "Сравнить сцены",
      "lang": "Язык",
      "device": "Измерено на NVIDIA GeForce RTX 5060 Ti",
      "heading": "Успевает ли видеокарта?",
      "lead": "Выбери формат видео и сравни время обработки с интервалом между кадрами. Это результаты испытаний на одной видеокарте.",
      "source": "Исходник",
      "rate": "Частота кадров",
      "view": "Высота плеера",
      "all": "Все четыре размера",
      "frame": "Время на кадр",
      "ms": "мс",
      "quality": "Качество",
      "stable": "Качество + стабилизация",
      "auto": "Автоподстройка",
      "a": "В срок",
      "b": "Опоздали",
      "c": "Без результата",
      "lab": "всех кадров в срок",
      "pct": "Время обработки p95",
      "hint": "С чего начать",
      "note24": "При 24 кадрах/с «Качество» обработало в срок каждый кадр. Если тонкие линии дрожат, попробуй стабилизацию на медленной панораме.",
      "note60": "При 60 кадрах/с попробуй «Баланс» или разреши автоматическое снижение качества. Автоподстройка может менять профиль во время просмотра.",
      "method": "Как читать график",
      "p1": "Кадр уложился в срок, если видеокарта закончила обработку за один межкадровый интервал. Опоздавшие кадры заняли больше времени. Для остальных кадров готового результата нет. Пропуски самого плеера считаются отдельно.",
      "p2": "Значение p95 — 95-й процентиль времени обработки за один запуск. Если выбраны все размеры плеера, показан диапазон p95 по четырём отдельным запускам.",
      "p3": "Проверяли в Chromium с WebGPU на AniLens 3.1.4 при интенсивности 82%. В 3.1.5 код и веса SR те же. Для нагрузочного теста на 60 кадрах/с изменили временные метки. Задержки сети и вывода на экран в замеры не входят.",
      "links": "Подробнее",
      "csv": "Скачать 48 запусков",
      "notes": "Методика",
      "setup": "Инструкция",
      "bad": "Не удалось загрузить таблицу. Ниже можно открыть методику или скачать CSV.",
      "frames": "кадров",
      "tier": "Кадры по профилям при автоподстройке",
      "balanced": "Баланс",
      "speed": "Скорость",
      "state": "Поделиться",
      "copied": "Ссылка скопирована",
      "fail": "Скопируй адрес из строки браузера",
      "metric": "Сравнение времени обработки кадров"
    }
  };
  const get = selector => document.querySelector(selector);
  const params = new URLSearchParams(location.search);
  const form = get('#filters');
  const heights = {720: [450, 540, 720, 1440], 1080: [540, 720, 1080, 2160]};
  let language = Object.hasOwn(copy, params.get('lang')) ? params.get('lang') :
    navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  form.elements.source.value = params.get('source') === '720' ? '720' : '1080';
  form.elements.rate.value = params.get('fps') === '24' ? '24' : '60';
  let rows = [];
  let timer = 0;
  const sum = (list, key) => list.reduce((n, item) => n + item[key], 0);
  const fmt = (n, digits = 0) => n.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US',
    {minimumFractionDigits: digits, maximumFractionDigits: digits});
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  function updateSizes(previous) {
    const options = heights[form.elements.source.value];
    const select = form.elements.height;
    select.replaceChildren(new Option(copy[language].all, 'all'),
      ...options.map(h => new Option(h + ' px', String(h))));
    select.value = options.includes(Number(previous)) ? previous : 'all';
  }

  function translate() {
    const t = copy[language];
    document.documentElement.lang = language;
    document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(n => n.textContent = t[n.dataset.t]);
    document.querySelectorAll('[data-lang]').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === language)));
    get('.lang').setAttribute('aria-label', t.lang);
    get('#chart').setAttribute('aria-label', t.metric);
    get('.brand').href = './?lang=' + language;
    get('#demo').href = './?lang=' + language + '#compare';
    const base = 'https://github.com/awdas221/AniLens/blob/main/guide/';
    const suffix = language === 'ru' ? '.ru.md' : '.md';
    get('#method').href = base + 'performance' + suffix;
    get('#guide').href = base + 'setup' + suffix;
    form.elements.height.options[0].textContent = t.all;
    for (const n of form.elements.rate) {
      n.nextElementSibling.textContent = n.value + (language === 'ru' ? ' к/с' : ' fps');
    }
  }

  function resultGroup(mode, data) {
    const t = copy[language];
    const n = sum(data, 'expected');
    const onTime = sum(data, 'ready') - sum(data, 'late');
    const counts = [onTime, sum(data, 'late'), sum(data, 'miss')];
    const labels = ['a', 'b', 'c'];
    const times = data.map(row => row.p95_ms);
    const lo = Math.min(...times), hi = Math.max(...times);
    const range = fmt(lo, 1) + (lo === hi ? '' : '–' + fmt(hi, 1));
    const section = node('article');
    section.dataset.mode = mode;
    const top = node('div', 'readout');
    const title = node('div', 'name');
    title.append(node('h3', '', t[{q82:'quality', q82t:'stable', auto:'auto'}[mode]]),
      node('small', '', t.pct + ' · ' + range + ' ' + t.ms));
    const score = node('div', 'share');
    score.append(node('strong', '', fmt(100 * onTime / n, (onTime === 0 || onTime === n) ? 0 : 2) + '%'),
      node('span', '', t.lab));
    top.append(title, score);
    const bar = node('div', 'bar');
    bar.setAttribute('aria-hidden', 'true');
    const figures = node('div', 'measures');
    counts.forEach((value,i) => {
      const area = node('span', labels[i]);
      area.style.width = 100 * value / n + '%';
      bar.append(area);
      const entry = node('span', labels[i], t[labels[i]] + ' ');
      entry.append(node('b', '', fmt(value)));
      figures.append(entry);
    });
    section.append(top, bar, figures);
    return section;
  }

  function render() {
    const t = copy[language];
    const height = form.elements.height.value;
    const fps = Number(form.elements.rate.value);
    const source = Number(form.elements.source.value);
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    url.searchParams.set('source', source);
    url.searchParams.set('fps', fps);
    if (height === 'all') url.searchParams.delete('height');
    else url.searchParams.set('height', height);
    if (url.href !== location.href) history.replaceState(null, '', url.href);
    get('#feedback').textContent = '';
    get('#budget').textContent = fmt(1000 / fps, 2) + ' ' + t.ms;
    get('#tip').textContent = fps === 24 ? t.note24 : t.note60;
    if (!rows.length) return;
    const filtered = rows.filter(r => r.source_height === source && r.fps === fps &&
      (height === 'all' || r.window_height === Number(height)));
    const modes = fps === 24 ? ['q82', 'q82t'] : ['q82', 'auto'];
    get('#results').replaceChildren(...modes.map(mode =>
      resultGroup(mode, filtered.filter(r => r.mode === mode))));
    const tier = get('#tiers');
    tier.hidden = fps === 24;
    if (!tier.hidden) {
      const adaptive = filtered.filter(r => r.mode === 'auto');
      tier.textContent = t.tier + ' · ' + [['quality', 'quality'], ['balanced', 'balanced'], ['speed', 'performance']]
        .map(([label, key]) => t[label] + ' ' + fmt(sum(adaptive, key))).join('  /  ');
    }
  }

  function parseTable(csv) {
    const [head,...lines] = csv.trim().split(/\r?\n/);
    const keys = head.split(',');
    const ids = new Set();
    if (lines.length !== 48) throw Error('Unexpected session count');
    return lines.map(line => {
      const values = line.split(',');
      const row = Object.fromEntries(keys.map((k,i) => [k, k === 'mode' ? values[i] : Number(values[i])]));
      const {source_height: src, window_height: size, mode, fps, expected, ready, miss, late, seconds} = row;
      const key = [src, size, mode, fps].join('/');
      if (!heights[src]?.includes(size) || ![24,60].includes(fps) ||
          !['native', 'q82', fps === 24 ? 'q82t' : 'auto'].includes(mode) ||
          ids.has(key) || !expected || expected !== seconds * fps ||
          (mode !== 'native' && (ready + miss !== expected || late > ready || !(row.p95_ms > 0)))) {
        throw Error('Invalid session');
      }
      ids.add(key);
      return row;
    });
  }

  form.addEventListener('change', event => {
    if (event.target.name === 'source') updateSizes('all');
    render();
  });
  form.addEventListener('submit', event => event.preventDefault());
  document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => {
    language = btn.dataset.lang;
    translate();
    render();
  }));
  get('#share').addEventListener('click', async () => {
    const feedback = get('#feedback');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(location.href);
      feedback.textContent = copy[language].copied;
    } catch {
      feedback.textContent = copy[language].fail;
    }
    timer = setTimeout(() => { feedback.textContent = ''; }, 3200);
  });
  updateSizes(params.get('height'));
  translate();
  render();
  fetch('assets/bench/anilens-sr-314.csv').then(response => {
    if (!response.ok) throw Error('Session file unavailable');
    return response.text();
  }).then(csv => {
    rows = parseTable(csv);
    render();
  }).catch(() => { get('#bad').hidden = false; });
})();
