(function () {
  'use strict';

  /* ---------------- i18n (RU / EN) ---------------- */
  var I18N = {
    ru: {
      title: 'Конвертер валют — расширение для браузера',
      metaDescription: 'Быстрый конвертер валют с актуальными курсами: 74 валюты, конвертация выделенного текста на любых страницах, 14 языков интерфейса. Бесплатно, без регистрации.',
      appName: 'Конвертер валют',
      navFeatures: 'Возможности',
      navHow: 'Как работает',
      navCurrencies: 'Валюты',
      navFaq: 'Вопросы',
      navSupport: 'Поддержка',
      navCta: 'Добавить в Chrome',
      themeToggle: 'Переключить тему',
      skipToContent: 'Перейти к содержимому',
      heroBadge: '74 валюты · 14 языков · без регистрации',
      heroTitle1: 'Конвертер валют —',
      heroTitle2: 'прямо в браузере',
      heroLead: 'Быстрый конвертер с актуальными курсами. Мгновенно узнавайте эквивалент в долларах, евро и других валютах — в popup расширения или прямо на любой открытой странице.',
      ctaStore: 'Добавить в Chrome Web Store',
      ctaFeatures: 'Как это работает',
      heroNote: 'Бесплатно · Без аккаунта · Chrome, Edge, Brave и другие браузеры на Chromium, а также Firefox',
      demoFrom: 'Исходная валюта (демо)',
      demoTo: 'Целевая валюта (демо)',
      demoSwap: 'Поменять валюты местами',
      demoAmountLabel: 'Сумма',
      demoAmountPlaceholder: 'Введите сумму',
      demoRatesLoading: 'Загрузка курсов…',
      demoRatesLivePrefix: 'Курсы ExchangeRate-API, обновлено:',
      demoRatesFallback: 'Демо-курсы для примера интерфейса (нет сети)',
      demoBadge: 'Живое демо',
      pageDemoBefore: 'Этот товар стоит',
      pageDemoHighlighted: '1 000 $',
      pageDemoAfter: ', а скидка — 15%. Выделите сумму на странице — расширение покажет результат.',
      pageDemoCaption: 'Так выглядит подсказка при выделении суммы на любой странице',
      statCurrenciesLabel: 'валюты со всего мира',
      statLanguagesValue: '14',
      statLanguagesLabel: 'языков интерфейса',
      statCacheValue: '1 час',
      statCacheLabel: 'кэш курсов, работает офлайн',
      statPermissionValue: '1',
      statPermissionLabel: 'разрешение — только storage',
      featuresTitle: 'Всё для быстрых конвертаций',
      featuresLead: 'Ничего лишнего: открыли popup, ввели сумму — получили результат. Или выделили цену на сайте — и перевод появился прямо над выделением.',
      f1Title: 'Конвертация на страницах',
      f1Text: 'Выделите сумму с валютой на любом сайте — над выделением появится результат в вашей целевой валюте. Понимает разные форматы записи:',
      f2Title: '74 валюты',
      f2Text: 'Основные мировые валюты, Европа, СНГ, Азия, Ближний Восток и Африка, Америка. Выбор пары запоминается на сессию браузера и используется также для конвертации на страницах.',
      f3Title: 'Актуальные курсы и офлайн-кэш',
      f3Text: 'Курсы подгружаются с ExchangeRate-API и кэшируются на час. После первой загрузки конвертер продолжит работать офлайн на сохранённых курсах, а обновление делается одной кнопкой.',
      f4Title: 'Пара по умолчанию — по гео',
      f4Text: 'При первом открытии после запуска браузера целевая валюта определяется по стране (сначала по таймзоне, затем по локали): Россия → RUB, Китай → CNY, США → USD, Германия → EUR. Исходная при этом — USD (если целевая сама USD, то EUR).',
      f5Title: 'Гибкие настройки',
      f5Text: 'Светлая и тёмная тема, формат чисел (пресеты, десятичный разделитель и разделитель тысяч синхронизируются друг с другом), язык интерфейса и переключатель «Конвертировать на страницах».',
      f6Title: 'Приватность и лёгкость',
      f6Text: 'Расширению нужно только разрешение storage: ни аккаунтов, ни сбора истории посещений. Чистый JavaScript без фреймворков и тяжёлых библиотек.',
      howTitle: 'Три шага — и готово',
      howLead: 'Установка занимает меньше минуты, а дальше конвертер всегда под рукой.',
      s1Title: 'Установите расширение',
      s1Text: 'Добавьте «Конвертер валют» из Chrome Web Store в Chrome, Edge, Brave или другой браузер на Chromium.',
      s2Title: 'Выберите целевую валюту',
      s2Text: 'Или оставьте определение по геолокации: расширение само подставит валюту вашей страны. Выбор запомнится до перезапуска браузера.',
      s3Title: 'Введите сумму или выделите текст',
      s3Text: 'В popup введите сумму — результат появится мгновенно. На страницах достаточно выделить сумму с валютой, и подсказка покажет эквивалент.',
      currenciesTitle: 'Поддерживаемые валюты',
      currenciesLead: '74 валюты сгруппированы в интерфейсе расширения по регионам. Ниже — полный список кодов с флагами.',
      groupMajor: 'Основные валюты',
      groupEurope: 'Европа',
      groupCis: 'Россия и СНГ',
      groupAsia: 'Азия',
      groupMena: 'Ближний Восток и Африка',
      groupAmericas: 'Америка',
      currenciesNote: 'RUB также продублирован в группе «Основные валюты» в интерфейсе расширения, поэтому в выпадающем списке 75 строк при 74 уникальных валютах.',
      faqTitle: 'Частые вопросы',
      faqLead: 'Если не нашли ответ, загляните в раздел «Поддержка» ниже.',
      q1: 'Как определяется валюта по умолчанию?',
      a1: 'По региону вашей системы: сначала по таймзоне, затем по языковой локали (например, ru-RU → RUB). После первого выбора в сессии браузера пара запоминается и не сбрасывается при закрытии popup, а после перезапуска браузера снова определяется по гео.',
      q2: 'Как работает конвертация на страницах?',
      a2: 'Включите опцию «Конвертировать на страницах» в настройках, затем выделите текст с суммой и валютой — например, 1 000 USD, $50, 82 793,7 ₽ или €1.234,56. Над выделением появится плашка с результатом в вашей целевой валюте. Если выделенная сумма уже в целевой валюте, подсказка не показывается.',
      q3: 'Как часто обновляются курсы? Работает ли расширение офлайн?',
      a3: 'Курсы запрашиваются у ExchangeRate-API и кэшируются на один час. В офлайне расширение использует последний сохранённый кэш, поэтому конвертация продолжит работать. Вручную обновить курсы можно кнопкой обновления в popup.',
      q4: 'Как изменить формат чисел (разделители)?',
      a4: 'Откройте настройки расширения (кнопка шестерёнки рядом с кнопкой обновления). Выберите готовый пресет формата или настройте десятичный разделитель и разделитель тысяч по отдельности — они синхронизируются, а результат сразу виден в предпросмотре.',
      q5: 'В каких браузерах работает расширение?',
      a5: 'В Chrome, Edge, Brave и других браузерах на Chromium — установка из Chrome Web Store. В Firefox расширение можно загрузить как временное дополнение через about:debugging (файл manifest.json в папке расширения).',
      q6: 'Как сообщить об ошибке или предложить улучшение?',
      a6Html: 'В самом расширении есть кнопка «Предложить улучшение». Также можно написать через <a href="#support">раздел поддержки</a> на этой странице или оставить отзыв в Chrome Web Store.',
      supportTitle: 'Поддержка и обратная связь',
      supportText: 'Нашли ошибку курса, неудобный формат или хотите новую валюту? Расскажите об этом — обратная связь помогает развивать расширение.',
      supportStore: 'Страница расширения в Chrome Web Store',
      supportReview: 'Оставить отзыв',
      supportGithub: 'Сообщить о проблеме (GitHub)',
      supportFineprint: 'Курсы носят справочный характер и не являются финансовой рекомендацией. Перед сделками проверяйте курс у вашего банка или брокера.',
      footerMade: 'Сделано с ♥',
      footerDisclaimer: 'Курсы — справочная информация, не финансовая рекомендация.'
    },
    en: {
      title: 'Currency Converter — browser extension',
      metaDescription: 'Fast currency converter with current rates: 74 currencies, convert highlighted amounts on any page, 14 interface languages. Free, no sign-up.',
      appName: 'Convenient Currency Converter',
      navFeatures: 'Features',
      navHow: 'How it works',
      navCurrencies: 'Currencies',
      navFaq: 'FAQ',
      navSupport: 'Support',
      navCta: 'Add to Chrome',
      themeToggle: 'Toggle theme',
      skipToContent: 'Skip to content',
      heroBadge: '74 currencies · 14 languages · no sign-up',
      heroTitle1: 'Currency converter —',
      heroTitle2: 'right in your browser',
      heroLead: 'A fast converter with current exchange rates. Instantly see equivalents in dollars, euros and other currencies — in the extension popup or right on any open page.',
      ctaStore: 'Add to Chrome Web Store',
      ctaFeatures: 'See how it works',
      heroNote: 'Free · No account · Chrome, Edge, Brave and other Chromium browsers',
      demoFrom: 'Source currency (demo)',
      demoTo: 'Target currency (demo)',
      demoSwap: 'Swap currencies',
      demoAmountLabel: 'Amount',
      demoAmountPlaceholder: 'Enter amount',
      demoRatesLoading: 'Loading rates…',
      demoRatesLivePrefix: 'Rates by ExchangeRate-API, updated:',
      demoRatesFallback: 'Demo rates for interface preview (offline)',
      demoBadge: 'Live demo',
      pageDemoBefore: 'This item costs',
      pageDemoHighlighted: '$1,000',
      pageDemoAfter: ' before the discount. Select an amount on a page and the extension shows the result.',
      pageDemoCaption: 'This is what the tooltip looks like when you select an amount on any page',
      statCurrenciesLabel: 'currencies worldwide',
      statLanguagesValue: '14',
      statLanguagesLabel: 'interface languages',
      statCacheValue: '1 hour',
      statCacheLabel: 'rates cache, works offline',
      statPermissionValue: '1',
      statPermissionLabel: 'permission — storage only',
      featuresTitle: 'Everything for quick conversions',
      featuresLead: 'Nothing extra: open the popup, type an amount, get the result. Or select a price on a website and the equivalent appears right above your selection.',
      f1Title: 'Convert on pages',
      f1Text: 'Select an amount with a currency on any website — the result in your target currency appears above the selection. Many notations are understood:',
      f2Title: '74 currencies',
      f2Text: 'Major world currencies, Europe, CIS, Asia, Middle East & Africa, and the Americas. Your pair is remembered for the browser session and also used for conversion on pages.',
      f3Title: 'Current rates and offline cache',
      f3Text: 'Rates are fetched from ExchangeRate-API and cached for an hour. After the first load the converter keeps working offline on cached rates, and refresh is one click away.',
      f4Title: 'Smart default pair by geo',
      f4Text: 'On first open after browser start, the target currency comes from your region (timezone first, then locale): Russia → RUB, China → CNY, USA → USD, Germany → EUR. The source is USD (or EUR if the target is USD itself).',
      f5Title: 'Flexible settings',
      f5Text: 'Light and dark themes, number formats (presets plus decimal and thousand separators that stay in sync), interface language, and a “Convert on pages” toggle.',
      f6Title: 'Private and lightweight',
      f6Text: 'The extension only needs the storage permission: no accounts, no browsing-history collection. Pure JavaScript with no frameworks or heavy libraries.',
      howTitle: 'Three steps — done',
      howLead: 'Installation takes less than a minute, and then the converter is always at hand.',
      s1Title: 'Install the extension',
      s1Text: 'Add “Convenient Currency Converter” from the Chrome Web Store to Chrome, Edge, Brave or another Chromium-based browser.',
      s2Title: 'Pick your target currency',
      s2Text: 'Or let geo-detection do it: the extension fills in your country’s currency automatically. The choice is remembered until the browser restarts.',
      s3Title: 'Type an amount or select text',
      s3Text: 'In the popup, type an amount and the result appears instantly. On pages, just select an amount with a currency and the tooltip shows the equivalent.',
      currenciesTitle: 'Supported currencies',
      currenciesLead: '74 currencies grouped by region in the extension interface. The full list of codes with flags is below.',
      groupMajor: 'Major currencies',
      groupEurope: 'Europe',
      groupCis: 'CIS & Russia',
      groupAsia: 'Asia',
      groupMena: 'Middle East & Africa',
      groupAmericas: 'Americas',
      currenciesNote: 'RUB is also duplicated in the “Major currencies” group in the extension UI, so the dropdown has 75 rows for 74 unique currencies.',
      faqTitle: 'Frequently asked questions',
      faqLead: 'Can’t find an answer? Head to the Support section below.',
      q1: 'How is the default currency determined?',
      a1: 'From your system region: timezone first, then language locale (e.g. en-US → USD, ru-RU → RUB). After the first choice in a browser session the pair is remembered and closing the popup does not reset it; after a browser restart it is detected by geo again.',
      q2: 'How does conversion on pages work?',
      a2: 'Turn on “Convert on pages” in settings, then select text with an amount and currency — for example 1,000 USD, $50, €1.234,56 or 82,793.7 RUB. A pill above the selection shows the result in your target currency. If the selected amount is already in the target currency, no tooltip is shown.',
      q3: 'How often are rates updated? Does it work offline?',
      a3: 'Rates are fetched from ExchangeRate-API and cached for one hour. Offline, the extension uses the last saved cache, so conversion keeps working. You can refresh rates manually with the refresh button in the popup.',
      q4: 'How do I change the number format (separators)?',
      a4: 'Open extension settings (gear button next to the refresh button). Pick a ready-made format preset or set the decimal and thousand separators separately — they stay in sync and the preview updates immediately.',
      q5: 'Which browsers are supported?',
      a5: 'Chrome, Edge, Brave and other Chromium-based browsers — install from the Chrome Web Store. In Firefox you can load it as a temporary add-on via about:debugging (the manifest.json file in the extension folder).',
      q6: 'How do I report a bug or suggest an improvement?',
      a6Html: 'The extension itself has a “Suggest improvement” button. You can also use the <a href="#support">support section</a> on this page or leave a review in the Chrome Web Store.',
      supportTitle: 'Support and feedback',
      supportText: 'Spotted a wrong rate, an awkward format, or want a new currency? Let us know — feedback helps the extension grow.',
      supportStore: 'Extension page in the Chrome Web Store',
      supportReview: 'Leave a review',
      supportGithub: 'Report an issue (GitHub)',
      supportFineprint: 'Rates are provided for reference only and are not financial advice. Verify the rate with your bank or broker before any transaction.',
      footerMade: 'Made with ♥',
      footerDisclaimer: 'Rates are reference information, not financial advice.'
    }
  };

  var LANG_KEY = 'ccnv-landing-lang';
  var THEME_KEY = 'ccnv-landing-theme';
  var currentLang = 'ru';

  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ru' || saved === 'en') return saved;
    } catch (e) { /* private mode */ }
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('ru') === 0 ? 'ru' : 'en';
  }
  function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key; }
  function locale() { return currentLang === 'ru' ? 'ru-RU' : 'en-US'; }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'ru' ? 'ru' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.title = t('title');
    var meta = document.getElementById('meta-description');
    if (meta) meta.setAttribute('content', t('metaDescription'));
    updateRatesStatus();
    recalcDemo();
    updatePagePill();
  }

  /* ---------------- Theme ---------------- */
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------------- External links from config.js ---------------- */
  var config = window.SITE_CONFIG || {};
  document.querySelectorAll('[data-link]').forEach(function (el) {
    var url = config[el.getAttribute('data-link')];
    if (url) el.setAttribute('href', url);
  });
  if (config.siteUrl) {
    var canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', config.siteUrl);
    document.head.appendChild(canonical);
    var ogUrl = document.getElementById('og-url');
    if (ogUrl) ogUrl.setAttribute('content', config.siteUrl);
    var ogImg = document.getElementById('og-image');
    if (ogImg) ogImg.setAttribute('content', config.siteUrl.replace(/\/$/, '') + '/assets/logo.png');
  }

  /* ---------------- Demo converter ---------------- */
  var DEMO_CURRENCIES = [
    ['USD', '🇺🇸'], ['EUR', '🇪🇺'], ['GBP', '🇬🇧'], ['JPY', '🇯🇵'], ['CHF', '🇨🇭'],
    ['CNY', '🇨🇳'], ['RUB', '🇷🇺'], ['KZT', '🇰🇿'], ['BYN', '🇧🇾'], ['UAH', '🇺🇦'],
    ['TRY', '🇹🇷'], ['AED', '🇦🇪'], ['INR', '🇮🇳'], ['KRW', '🇰🇷'], ['BRL', '🇧🇷'], ['PLN', '🇵🇱']
  ];
  /* Запасные (иллюстративные) курсы относительно USD — используются, если API недоступен */
  var FALLBACK_RATES = {
    USD: 1, EUR: 0.92, GBP: 0.79, JPY: 157, CHF: 0.88, CNY: 7.24, RUB: 89.5,
    KZT: 472, BYN: 3.24, UAH: 41.6, TRY: 38.5, AED: 3.6725, INR: 83.9, KRW: 1380, BRL: 5.12, PLN: 3.98
  };
  var ZERO_DECIMAL = { JPY: true, KRW: true };

  var demoFrom = document.getElementById('demo-from');
  var demoTo = document.getElementById('demo-to');
  var demoAmount = document.getElementById('demo-amount');
  var demoResult = document.getElementById('demo-result');
  var demoUpdated = document.getElementById('demo-updated');
  var ratesState = { source: 'loading', date: null };
  var rates = Object.assign({}, FALLBACK_RATES);

  function fillSelect(select, selected) {
    DEMO_CURRENCIES.forEach(function (pair) {
      var opt = document.createElement('option');
      opt.value = pair[0];
      opt.textContent = pair[1] + ' ' + pair[0];
      if (pair[0] === selected) opt.selected = true;
      select.appendChild(opt);
    });
  }
  if (demoFrom && demoTo) {
    fillSelect(demoFrom, 'USD');
    fillSelect(demoTo, 'RUB');
  }

  function parseAmount(raw) {
    var s = String(raw == null ? '' : raw).replace(/[\s\u00A0\u202F\u2009']/g, '');
    if (!/\d/.test(s)) return NaN;
    var lastDot = s.lastIndexOf('.');
    var lastComma = s.lastIndexOf(',');
    if (lastDot >= 0 && lastComma >= 0) {
      var decimalChar = lastDot > lastComma ? '.' : ',';
      var thousandChar = decimalChar === '.' ? ',' : '.';
      s = s.split(thousandChar).join('').replace(decimalChar, '.');
    } else if (lastComma >= 0) {
      s = s.replace(/,/g, '.');
    }
    s = s.replace(/[^0-9.]/g, '');
    return parseFloat(s);
  }

  function fmtNumber(value, code) {
    var fractions = ZERO_DECIMAL[code] ? 0 : 2;
    try {
      return new Intl.NumberFormat(locale(), {
        minimumFractionDigits: fractions,
        maximumFractionDigits: fractions
      }).format(value);
    } catch (e) {
      return value.toFixed(fractions);
    }
  }

  function updateRatesStatus() {
    if (!demoUpdated) return;
    if (ratesState.source === 'live' && ratesState.date) {
      var when;
      try {
        when = new Intl.DateTimeFormat(locale(), { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ratesState.date);
      } catch (e) { when = ratesState.date.toLocaleString(); }
      demoUpdated.textContent = t('demoRatesLivePrefix') + ' ' + when;
    } else if (ratesState.source === 'fallback') {
      demoUpdated.textContent = t('demoRatesFallback');
    } else {
      demoUpdated.textContent = t('demoRatesLoading');
    }
  }

  function recalcDemo() {
    if (!demoFrom || !demoTo || !demoAmount || !demoResult) return;
    var from = demoFrom.value;
    var to = demoTo.value;
    var amount = parseAmount(demoAmount.value);
    var resultEl = demoResult;
    resultEl.textContent = '';
    if (!isFinite(amount) || amount < 0) {
      var placeholder = document.createElement('span');
      placeholder.textContent = t('demoAmountPlaceholder');
      placeholder.style.color = 'var(--faint)';
      placeholder.style.fontWeight = '400';
      resultEl.appendChild(placeholder);
      return;
    }
    var fromRate = rates[from];
    var toRate = rates[to];
    if (!fromRate || !toRate) return;
    var converted = amount * (toRate / fromRate);
    var fromSpan = document.createElement('span');
    fromSpan.textContent = fmtNumber(amount, from) + ' ' + from;
    var eqSpan = document.createElement('span');
    eqSpan.className = 'equals';
    eqSpan.textContent = '→';
    var toSpan = document.createElement('span');
    toSpan.className = 'converted';
    toSpan.textContent = fmtNumber(converted, to) + ' ' + to;
    resultEl.append(fromSpan, eqSpan, toSpan);
  }

  function updatePagePill() {
    var fromEl = document.getElementById('page-pill-from');
    var toEl = document.getElementById('page-pill-to');
    if (!fromEl || !toEl || !rates.USD || !rates.RUB) return;
    fromEl.textContent = fmtNumber(1000, 'USD') + ' USD';
    toEl.textContent = fmtNumber(1000 * rates.RUB, 'RUB') + ' RUB';
  }

  function loadRates() {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 5000) : null;
    var opts = controller ? { signal: controller.signal, cache: 'no-cache' } : undefined;
    fetch('https://api.exchangerate-api.com/v4/latest/USD', opts)
      .then(function (resp) {
        if (!resp.ok) throw new Error('bad response');
        return resp.json();
      })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        if (!data || !data.rates) throw new Error('bad payload');
        DEMO_CURRENCIES.forEach(function (pair) {
          if (isFinite(data.rates[pair[0]])) rates[pair[0]] = data.rates[pair[0]];
        });
        ratesState = {
          source: 'live',
          date: data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000) : new Date()
        };
        updateRatesStatus();
        recalcDemo();
        updatePagePill();
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        ratesState = { source: 'fallback', date: null };
        updateRatesStatus();
        recalcDemo();
        updatePagePill();
      });
  }

  if (demoAmount) {
    demoAmount.addEventListener('input', recalcDemo);
    demoFrom.addEventListener('change', recalcDemo);
    demoTo.addEventListener('change', recalcDemo);
    var swapBtn = document.getElementById('demo-swap');
    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        var tmp = demoFrom.value;
        demoFrom.value = demoTo.value;
        demoTo.value = tmp;
        recalcDemo();
      });
    }
  }

  /* ---------------- Language toggle ---------------- */
  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang-btn'));
    });
  });

  /* ---------------- Footer year ---------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- Init ---------------- */
  applyLang(detectLang());
  loadRates();
})();
