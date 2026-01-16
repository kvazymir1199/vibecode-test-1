This is a well-structured Technical Specification (TS) for a front-end task with a backend element (Cloudflare Worker). Here is the analysis and the step-by-step plan.

Часть 1: Анализ ТЗ (Разбор задачи)
Что важно понять перед стартом:

Архитектура:
Frontend: Одностраничный HTML-виджет. Весь CSS и JS внутри. Никаких сборщиков (webpack/vite).
Backend (Proxy): Cloudflare Worker. Он выступает посредником, чтобы скрыть API ключи FAL и организовать очередь (polling).
Логика генерации:
Если картинка не загружена -> fal-ai/nano-banana (Text-to-Image).
Если картинка загружена -> fal-ai/nano-banana/edit (Image-to-Image).
Боли и подвохи:
HEIC/HEIF: Браузеры не любят этот формат (iPhone). Нужно конвертировать на клиенте перед отправкой.
Polling в Worker: Обычные Cloudflare Workers имеют лимит по времени выполнения CPU (обычно 10-30ms на бесплатном тарифе, до 10 секунд на некоторых планах). Генерация лого может занять больше времени. Но в ТЗ сказано делать polling в прокси. Будем следовать ТЗ, но стоит помнить о тайм-аутах.
Стили: Нужно сверстать красивую сетку (grid) с выбором стилей.
Микроконверсии: Нужно реализовать "замануху" — галочку "Убрать фон" или "Скачать HD", которая ведет к попапу регистрации.
Часть 2: Пошаговый план выполнения
Ниже детальный план, разбитый на этапы.

Этап 1: Подготовка и Изучение инструментов
Цель: Понять, как работать с внешними API и библиотеками.

Изучение FAL API:
Прочитай документацию по моделям fal-ai/nano-banana и fal-ai/nano-banana/edit.
Разбери, какие поля нужны в body запроса (prompt, image_url, strength и т.д.).
Где искать: FAL.ai Docs (раздел Models, поиск по banana).
Cloudflare Worker (Базовая настройка):
Создай Worker в панели Cloudflare.
Напиши Hello World, чтобы понять, как деплоить код.
Подготовка HTML структуры:
Создай файл logo-generator.html.
Подключи шрифт Geist (через Google Fonts или CDN, если доступен, или замени на системный, как в ТЗ указано -apple-system).
Этап 2: Реализация Backend (Proxy.js)
Цель: Написать серверную часть, которая принимает запрос с фронта, ходит в FAL и отдает результат.

Обработка запроса (Request Handler):
Настрой CORS (разреши заголовки Access-Control-Allow-Origin: *, так как виджет может быть на любом домене).
Получай JSON с фронта (prompt, image_url, style).
Интеграция с FAL (Submit):
Отправляй запрос на submit в FAL API. Получай request_id и status_url.
Реализация Polling (Опрос статуса):
Напиши цикл while или рекурсивную функцию внутри Worker.
Каждые 3 секунды (как в ТЗ) делай запрос на status_url.
Проверяй статус. Если COMPLETED, забирай response_url (ссылки на картинки).
Если FAILED или тайм-аут — возвращай ошибку.
Возврат результата (Response):
Верни фронтенду JSON с массивом ссылок на картинки.
Этап 3: Frontend - Дизайн и Вёрстка (HTML/CSS)
Цель: Сделать красивый интерфейс, соответствующий переменным в ТЗ.

Базовые стили:
Вставь CSS переменные из ТЗ (--primary, --text-primary и т.д.).
Настрой сброс стилей (reset).
Секция ввода (Input Area):
Поле textarea или input для ввода промпта ("Опишите ваш логотип...").
Загрузчик файла (input type="file") с драг-н-дроп зоной.
Секция выбора стиля (Style Grid):
Сверстай grid с карточками стилей (Minimalist, 3D, Retro и т.д.).
Активный стиль должен подсвечиваться цветом --primary-light с бордером --primary.
Секция результатов (Gallery):
Заготовь контейнер для вывода картинок.
Сделай компонент "Skeleton loader" или спиннер для состояния загрузки.
Этап 4: Frontend - Логика файлов и конвертация (JS)
Цель: Обработать файл пользователя перед отправкой.

Загрузка файла:
Слушай событие change на инпуте файла.
Валидация:
Проверь размер файла (>20MB — ошибка).
Проверь формат (jpg, png, heic).
Конвертация HEIC:
Используй библиотеку heic2any (подключи через CDN <script src="...">).
Алгоритм: Если файл .heic -> прогони через heic2any -> получи Blob -> создай File из Blob (формат .png).
Ресайз (Resize):
Используй HTML5 Canvas.
Загрузи картинку в Image объект.
Если ширина или высота > 2048px, нарисуй на Canvas с новыми размерами.
Экспортируй из Canvas в Blob/DataURL.
Отправка на Storage (Overchat API):
Важно: В ТЗ не описан endpoint API Overchat, но сказано "Файл загружается на наш сервер... Сервер возвращает URL".
Так как у тебя нет доступа к этому API прямо сейчас, напиши функцию-заглушку uploadFileToServer(file), которая имитирует Promise и возвращает тестовый URL (например, с picsum), но оставь комментарии, где вставить реальный fetch.
Этап 5: Frontend - Логика генерации и UX (JS)
Цель: Связать всё воедино и реализовать флоу конверсии.

Сборка запроса:
При клике "Сгенерировать": собери объект { prompt, image_url (если есть), style }.
Вызов Proxy:
Сделай fetch к твоему Cloudflare Worker.
Покажи лоадер. Заблокируй кнопку.
Отображение результатов:
Получи массив ссылок. Сгенерируй HTML для карточек лого.
Добавь кнопку "Скачать" на каждую карточку.
Микроконверсии (Popups и Upsell):
Добавь чекбокс "Прозрачный фон" (disabled или активный).
При попытке скачать или клике на чекбокс — показывай <div id="popup"> с текстом "Открой все функции" и кнопкой регистрации.
Реализуй скачивание в "низком разрешении" (можно просто скачать то, что есть, но попап показывать перед этим).
LocalStorage:
При успешной генерации сохраняй localStorage.setItem('overchat_session', JSON.stringify({files: [...], prompt: ...})).
Этап 6: Финальная сборка и тестирование
Цель: Проверить критерии приемки.

Мобильная адаптация:
Открой DevTools (Ctrl+Shift+M) и проверь режим 320px. Убедись, что Grid со стилями перестраивается в 2-3 колонки.
Обработка ошибок:
Попробуй сгенерировать без интернета. Выведи алерт "Ошибка сети".
Попробуй загрузить тяжелый файл (>20MB).
Очистка кода:
Убери все console.log. Оставь только console.error в критических местах.
Доставка:
Проверь, что logo-generator.html работает автономно (открылся двойным кликом).
Проверь, что proxy.js вставлен в редактор Cloudflare.
Полезные ссылки и варианты поиска (Queries)
Для поиска информации используй следующие запросы (в Google или ChatGPT):

1. Работа с FAL API:

Query: fal.ai nano-banana API documentation endpoint
Query: fal ai queue status polling example javascript
Link: FAL.ai Client JS (можно подсмотреть логику, но писать нужно свой fetch через прокси).
2. Конвертация HEIC в браузере:

Query: heic2any javascript cdn example convert to png
Library: https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js
3. Ресайз картинок на Canvas:

Query: javascript resize image file using canvas before upload
Query: js canvas resize image keeping aspect ratio
4. Cloudflare Worker (Прокси):

Query: Cloudflare Worker fetch example proxy request
Query: Cloudflare Worker CORS headers allow all
5. Стили и UI (если нужно вдохновение):

Query: css grid style selector UI component
Query: modern file upload drag and drop css only
6. Текстура/Шрифт:

Geist Font (Vercel font): можно взять через CDN или заменить на Inter как похожий вариант.
Query: Geist font google fonts alternative (так как Geist не всегда есть в Google Fonts, можно искать Inter или SF Pro Display).
Советы по реализации (Чек-лист):
CSS: Используй Flexbox для выравнивания центров и Grid для списка стилей.
JS: Используй async/await для cleaner code, особенно в части polling'а (если вдруг решишь делать часть polling на фронте, хотя ТЗ просит в прокси) и загрузки файлов.
Обработка ошибок: Оберни всю логику генерации в try...catch. Если catch — показывай красивое уведомление (toast), а не alert.
Стилизация скроллбара: Для галереи результатов сделай красивый скроллбар, чтобы не портить картинку.
Этот план покрывает все пункты ТЗ. Удачи с выполнением!
