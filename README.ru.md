# AniLens SR ×2

[English](./README.md) · [Сравнить шесть сцен](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github#compare) · [Chrome Web Store](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?hl=ru&utm_source=github&utm_medium=readme&utm_campaign=anilens_sr_315) · [Инструкция](./guide/setup.ru.md) · [Замеры скорости](https://awdas221.github.io/AniLens/performance.html?lang=ru&source=1080&fps=60)

[![AniLens SR ×2 for Chrome](./docs/assets/og-banner.jpg)](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github#compare)

**Апскейл аниме в Chrome во время просмотра.** Наша модель получает весь декодированный кадр и обрабатывает его на видеокарте. AniLens SR ×2 удваивает ширину и высоту. Из 720p получается до 1440p, из 1080p — до 4K. Плеер подгоняет результат под размер экрана.

**Хочешь посмотреть результат?** Открой [интерактивное сравнение](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github#compare). Оно работает без установки. Для настроек ниже нужна версия расширения **3.1.5 или новее**. [Что изменилось в 3.1.5](./guide/3.1.5.ru.md).

## Что происходит с тонкой линией?

[![Одна и та же ресница до и после AniLens SR на 82%](./guide/img/example-ru.png)](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=lashes&strength=82#compare)

На вход модели поступил весь кадр 1321 × 920. Одинаковые участки вырезаны после обработки. Проведи разделителем по кончику ресницы. В первой сцене можно [поставить слева отдельную эталонную иллюстрацию](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&ref=1#compare). Справа всегда остаётся результат AniLens.

| Что рассмотреть | Сцена | Интенсивность |
| --- | --- | ---: |
| [Ресницы и тонкие пряди](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=lashes&strength=82#compare) | Girls Band Cry | 82% |
| [Лицо в неоновом свете](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=neon&strength=82#compare) | Solo Leveling | 82% |
| [Блики на радужке](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=iris&strength=65#compare) | Girls Band Cry | 65% |
| [Профиль на свету](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=sunset&strength=65#compare) | Haikyu!! | 65% |
| [Светлые волосы в тени](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=silver&strength=100#compare) | Solo Leveling | 100% |
| [Мелкие блики в красном свете](https://awdas221.github.io/AniLens/?lang=ru&utm_source=github&scene=ruby&strength=82#compare) | Solo Leveling | 82% |

## Как попробовать на своём видео

1. Запусти видео, открой AniLens и включи обработку для этого сайта. Можно использовать **Alt+Shift+A**.
2. Выбери **AniLens SR ×2** и профиль **«Качество»**. Для новых сайтов по умолчанию включена наша модель с интенсивностью **65%**. На знакомых сайтах действуют сохранённые настройки.
3. Для размытого видео попробуй **82%**. Отключи «Плавность видео», поставь видео на паузу и открой «Детали». Проведи разделителем по тонкой линии, затем проверь тот же участок в движении.

[Инструкция со скриншотами](./guide/setup.ru.md) · [Зачем я проверяю AniLens SR ×2 на ресницах](https://boosty.to/awdas/posts/4fe3c3a5-8885-4bcd-bde8-e6c5f0586d46)

## Как выбрать профиль

| Что видно | Что попробовать |
| --- | --- |
| Тонкие и чёткие линии | Начни с «Качества» на 65%. Снизь интенсивность, если края кажутся жёсткими. |
| Размытые очертания | Попробуй 82%. Перед переходом на 100% проверь контуры в движении. |
| Мерцание мелких деталей | В разделе «Дополнительно» включи уменьшение мерцания и посмотри на медленную панораму. |
| Видео отстаёт | Выбери «Баланс» или «Скорость». В разделе «Дополнительно» можно разрешить автоматическое снижение качества. |

На тестовой RTX 5060 Ti профиль «Качество» обработал в срок все 31 680 кадров при 24 кадрах/с. На 1080p60 для результата 97,59% в срок понадобилась автоподстройка. [Методика, ограничения и все 48 запусков с фиксированным разрешением](./guide/performance.ru.md).

## Что изменилось в 3.1.5

- Появились собственная модель AniLens SR ×2 и сравнение мелких деталей в одном масштабе.
- Исправлена ошибка, которая могла прерывать загрузку следующего фрагмента видео. Расширение больше не меняет запросы плеера через fetch и XHR. Улучшена работа при перемотке с перенаправлениями и переключении серий.
- Исправлено закрытие выпадающих меню. После закрытия меню освобождают фокус. Поддерживаются управление клавиатурой и режим уменьшенного движения.
- Панель и описание в магазине доступны на русском, английском, французском, немецком, испанском, бразильском португальском, японском и турецком.

## Совместимость и данные

Нужны Chrome 116 или новее и работающий WebGPU. Итог зависит от источника, размеров плеера, устройства и ограничений на разрешение. Защищённые трансляции и часть встроенных плееров недоступны для обработки.

Модели входят в расширение. Кадры обрабатываются локально, настройки хранятся на устройстве. AniLens не отправляет видео разработчику. [Политика конфиденциальности](./PRIVACY.ru.md) · [English](./PRIVACY.md).

В этом репозитории размещены сайт, инструкции и данные замеров. Установить расширение можно в [Chrome Web Store](https://chromewebstore.google.com/detail/anilens/cnfadfkodeodadlnjlbhlokandmhfhnm?hl=ru&utm_source=github&utm_medium=readme&utm_campaign=anilens_sr_315).

## Помощь и поддержка

[Видео прерывается](https://github.com/awdas221/AniLens/issues/new?template=playback.yml) · [Проблема с изображением](https://github.com/awdas221/AniLens/issues/new?template=quality.yml) · [Другие обращения](https://github.com/awdas221/AniLens/issues)

Укажи название сайта, браузер, версию расширения, видеокарту и способ повторить ошибку. Не присылай приватные ссылки и данные аккаунта.

Все функции бесплатны. Можно [поддержать проект разово](https://boosty.to/awdas/donate) или [оформить подписку за 299 ₽ в месяц](https://boosty.to/awdas/about?locale=ru_RU). Собираем на рабочую станцию с RTX 5090 для обучения AniLens SR и проверки тонких линий в движении.
