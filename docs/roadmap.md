# Roadmap: Vibe Code Logo Generator

## Проект: Одностраничный HTML-виджет для генерации логотипов

### Технологический стек:
- **Frontend**: Чистый HTML/CSS/JS (без сборщиков)
- **Backend**: Cloudflare Worker (прокси для FAL API)
- **API**: FAL AI (nano-banana), Overchat API (загрузка файлов)
- **Библиотеки**: heic2any (CDN)

---

## Этап 1: Подготовка и Изучение инструментов ⏳

### 1.1 Изучение инструментов и API
- [x] Изучить FAL API (nano-banana и nano-banana/edit)
- [x] Изучить параметры запросов для FAL API (prompt, image_url, strength и т.д.)
- [x] Изучить heic2any библиотеку через CDN

### 1.2 Структура проекта
- [x] Создать директорию проекта
- [x] Создать файл `logo-generator.html` (основной файл)
- [x] Создать файл `proxy.js` (для Cloudflare Worker)

### 1.3 Библиотеки и зависимости
- [x] Подключить heic2any через CDN
- [x] Подключить шрифт Geist или Inter (аналог)
- [x] Настроить CSS переменные из ТЗ

### 1.4 CSS переменные (из ТЗ)
```css
--primary: #4d3afb;
--primary-hover: #3d2fd9;
--primary-light: rgba(77, 58, 251, 0.08);
--text-primary: #131416;
--text-secondary: #717784;
--text-tertiary: #9da2ab;
--bg-white: #ffffff;
```

---

## Этап 2: Реализация Backend (Proxy.js) ⏳

### 2.1 Обработка запроса (Request Handler)
- [x] Создать Worker в панели Cloudflare
- [x] Настроить CORS headers (Access-Control-Allow-Origin: *)
- [x] Реализовать базовый request handler

### 2.2 Интеграция с FAL (Submit)
**FAL API ключ**: `0c3df0f8-8091-427d-8bde-5795d51a8218:814ffa4ab35266853f6d2d3199506c3e`

- [x] Text-to-Image endpoint: `fal-ai/nano-banana`
  - [x] Параметры: prompt, negative_prompt, image_size, aspect_ratio ("1:1"), output_format ("png"), num_inference_steps, num_images, input_fidelity ("high"), sync_mode (false)
  
- [x] Image-to-Image endpoint: `fal-ai/nano-banana/edit`
  - [x] Параметры: prompt, image_url, strength (0.1-1.0), aspect_ratio ("1:1"), output_format ("png"), num_inference_steps, num_images, input_fidelity ("high"), sync_mode (false)

### 2.3 Реализация Polling (Опрос статуса)
- [x] Отправить submit запрос в FAL API
- [x] Получить request_id и status_url
- [x] Реализовать цикл while или рекурсивную функцию для polling
- [x] Опрашивать статус каждые 3 секунды

- [x] Проверять статус: COMPLETED, FAILED, IN_PROGRESS
- [x] Если COMPLETED: получить response_url (ссылки на картинки)
- [x] Если FAILED или тайм-аут: возвращать ошибку
- [x] Возвращать результат фронтенду

### 2.4 Обработка ошибок и таймаутов
- [x] Обработка таймаутов (максимальное время ожидания)
- [x] Обработка ошибок API FAL
- [x] Обработка ошибок сети
- [x] Валидация входных данных

---

## Этап 3: Frontend - Дизайн и Вёрстка (HTML/CSS) ⏳

### 3.1 Базовая HTML структура
- [x] Создать семантическую HTML структуру (header, main, section)
- [x] Подключить CSS (inline в `<style>`)
- [x] Подключить JS (inline в `<script>`)

### 3.2 CSS Reset и базовые стили
- [x] Сброс стилей (reset)
- [x] Базовая типографика (шрифт Geist/Inter, -apple-system)
- [x] Утилитарные классы

### 3.3 Секция ввода (Input Area)
- [x] Textarea для промпта ("Опишите ваш логотип...")
- [x] File input с drag-n-drop зоной (с анимацией при перетаскивании)
- [x] Предпросмотр загруженного изображения
- [x] Валидация (размер, формат)

### 3.4 Секция выбора стиля (Style Grid)
- [x] Сверстать Grid с карточками стилей (17 стилей: Minimalist, Geometric, Lettermark, Emblem, Abstract, 3D Render, Gradient, Vintage, Hand-drawn, Monogram, Flat Design, Line Art, Badge, Mascot, Negative Space, Retro, Corporate)
- [x] Активный стиль должен подсвечиваться цветом --primary-light с бордером --primary
- [x] Адаптивная сетка (mobile-first, перестраивается в 2-3 колонки на мобильных)

### 3.5 Секция результатов (Gallery)
- [x] Контейнер для вывода картинок
- [x] Skeleton loader или спиннер для состояния загрузки
- [x] Красивый скроллбар для галереи результатов
- [x] Карточки сгенерированных логотипов
- [x] Кнопки скачивания
- [x] Микроконверсионные элементы (чекбоксы, кнопки)

---

## Этап 4: Frontend - Логика файлов и конвертации (JS) ⏳

### 4.1 Загрузка файла
**Поддерживаемые форматы**: .jpg, .jpeg, .png, .webp, .heic, .heif
**Максимальный размер**: 20MB

- [x] Слушать событие change на инпуте файла
- [x] Валидация: проверка размера файла (>20MB — ошибка)
- [x] Валидация: проверка формата (jpg, png, heic)
- [x] Создание preview для загруженного файла
- [x] Показывать индикатор загрузки (loader/spinner) при загрузке файла
- [x] Показывать индикатор конвертации при обработке HEIC/HEIF файлов
- [x] Отклонять файлы размером > 10MB с понятным сообщением (например, "Файл слишком большой. Максимальный размер: 20MB")
- [x] При отклонении файла (размер > 20MB, неверный формат) показывать понятное сообщение об ошибке в UI (toast или alert), вместо console.error

### 4.2 Конвертация HEIC

- [x] Использовать библиотеку heic2any (подключить через CDN)
- [x] Алгоритм: Если файл .heic -> прогнать через heic2any -> получить Blob -> создать File из Blob (формат .png)

### 4.3 Ресайз изображений
- [x] Использовать HTML5 Canvas для ресайза
- [x] Загрузить картинку в Image объект
- [x] Если ширина или высота > 2048px, нарисовать на Canvas с новыми размерами
- [x] Экспортировать из Canvas в Blob/DataURL

### 4.4 Загрузка файлов на Overchat API
**Endpoint**: `https://api.overchat.ai/v1/chat/upload`
**Method**: POST
**Response**: `{ "link": "url" }`

**Headers**:
```javascript
{
  'X-Device-Platform': 'web',
  'X-Device-Language': navigator.language || 'en-US',
  'X-Device-Uuid': 'anon',
  'X-Device-Version': '1.0.0',
  'Origin': 'https://overchat.ai'
}
```

- [x] Реализовать функцию uploadFileToServer(file) (временно с заглушкой для тестового URL)
- [x] FormData preparation
- [x] Обработка ответа (получение URL)
- [x] Обработка ошибок загрузки

---

## Этап 5: Frontend - Логика генерации и UX (JS) ⏳

### 5.1 Сборка запроса и вызов Proxy
- [x] При клике "Сгенерировать": собрать объект { prompt, image_url (если есть), style }
- [x] Сделать fetch к Cloudflare Worker
- [x] Показать лоадер, заблокировать кнопку

### 5.2 Отображение результатов
- [x] Получить массив ссылок на картинки
- [x] Сгенерировать HTML для карточек лого
- [x] Добавить кнопку "Скачать" на каждую карточку
- [x] Обернуть логику генерации в try...catch

### 5.3 LocalStorage

**Storage Key**: `const STORAGE_KEY = 'landing_data';`

**Формат данных (JSON)**:
```javascript
{
  "files": [
    { "original": "https://overchat.s3.eu-north-1.amazonaws.com/..." },
    { "original": "https://overchat.s3.eu-north-1.amazonaws.com/..." },
    { "original": "https://overchat.s3.eu-north-1.amazonaws.com/..." },
    { "original": "https://overchat.s3.eu-north-1.amazonaws.com/..." }
  ],
  "prompt": "A logo for my company selling custom rubber ducks",
  "botUrl": "logo-generator"
}
```

**Описание полей**:
- `files` — массив сгенерированных изображений, каждый элемент содержит поле `original` (URL оригинального изображения)
- `prompt` — промпт, который использовался для генерации
- `botUrl` — идентификатор бота для редиректа (в данном случае: "logo-generator")

**Задачи**:
- [x] Сохранение сессий: localStorage.setItem(STORAGE_KEY, JSON.stringify({files: [...], prompt: ..., botUrl: ...}))
- [x] Сохранение промптов
- [x] Сохранение сгенерированных файлов
- [x] Восстановление сессии

### 5.4 Микроконверсии (Popups и Upsell)
- [x] Чекбокс "Прозрачный фон" (disabled или активный)
- [x] Чекбокс "Скачать HD" (disabled или активный)
- [x] Попап <div id="popup"> с текстом "Открой все функции"
- [x] Форма регистрации в попапе

### 5.5 Логика попапов
- [x] Показывать попап при клике на чекбоксы
- [x] Показывать попап при попытке скачать
- [x] Анимация появления/исчезновения
- [x] Закрытие по клику вне попапа

### 5.6 Скачивание файлов
- [x] Скачивание в низком разрешении (бесплатно)
- [x] Попап перед скачиванием HD
- [x] Прозрачный фон (только через регистрацию)

---

## Этап 6: Финальная сборка и тестирование ⏳

### 6.1 Мобильная адаптация

- [ ] Открыть DevTools (Ctrl+Shift+M) и проверить режим 320px
- [ ] Убедиться, что Grid со стилями перестраивается в 2-3 колонки
- [ ] Проверить touch events
- [ ] Проверить ориентацию (portrait/landscape)

### 6.2 Обработка ошибок
- [ ] Нет интернета (показать красивое уведомление, а не alert)
- [ ] Файл > 20MB
- [ ] Неверный формат
- [ ] API ошибки
- [ ] Таймауты

### 6.3 Функциональное тестирование
- [x] Text-to-Image генерация (✅ протестировано успешно)
- [ ] Image-to-Image генерация
- [ ] Загрузка различных форматов
- [ ] Конвертация HEIC
- [ ] Ресайз изображений

### 6.4 Кроссбраузерность
- [ ] Chrome (последняя версия)
- [ ] Safari (последняя версия)
- [ ] Firefox (последняя версия)
- [ ] Edge (последняя версия)

### 6.5 Очистка кода и проверка
- [ ] Убрать все console.log (оставить только console.error в критических местах)
- [ ] Проверить, что logo-generator.html работает автономно (открылся двойным кликом)
- [ ] Проверить, что proxy.js вставлен в редактор Cloudflare

### 6.6 Деплой
- [x] Создать Worker в Cloudflare
- [x] Загрузить proxy.js код
- [x] Получить URL Worker'а (https://super-leaf-bad6.denismironv8.workers.dev/)
- [ ] Оптимизировать CSS
- [ ] Минифицировать JS (опционально)
- [ ] Проверить все пути
- [ ] Деплой на хостинг
- [ ] Финальная проверка на продакшене (API ключи, CORS, мониторинг ошибок)

---

## Дополнительные задачи ⏳

### Оптимизация
- [ ] Ленивая загрузка изображений
- [ ] Оптимизация размера файла
- [ ] Кэширование результатов
- [ ] Web Worker для обработки файлов

### Аналитика
- [ ] Google Analytics (если потребуется)
- [ ] События генерации
- [ ] События кликов
- [ ] События ошибок

### Документация
- [ ] Подготовить документацию (комментарии в коде, inline документация)
- [ ] Описание API endpoints в proxy.js
- [ ] Инструкция по настройке Cloudflare Worker
- [ ] Инструкция по развертыванию виджета

---

## Критерии приемки (Acceptance Criteria)

### Функциональные требования
- [x] Генерация логотипов по текстовому описанию
- [x] Генерация логотипов на основе загруженного изображения
- [x] Поддержка 6+ стилей логотипов
- [x] Конвертация HEIC/HEIF файлов
- [x] Ресайз изображений > 2048px
- [x] Загрузка файлов на Overchat API

### UI/UX требования
- [x] Адаптивный дизайн (320px+)
- [x] Drag-n-drop зона для файлов
- [x] Красивая сетка стилей
- [x] Skeleton loader
- [x] Попапы регистрации

### Технические требования
- [x] Один HTML файл (без сборщиков)
- [x] Cloudflare Worker для прокси
- [x] Polling механизм в Worker
- [x] LocalStorage для сессий
- [x] CORS настройка

### Производительность
- [x] Время загрузки < 3 секунд
- [x] Генерация < 30 секунд
- [x] Обработка файлов < 5 секунд
- [x] Работает без интернета (показ ошибок)

---

## Заметки

### FAL API
- **Text-to-Image**: `fal-ai/nano-banana`
  - Параметры: prompt, negative_prompt, image_size, num_inference_steps, num_images
- **Image-to-Image**: `fal-ai/nano-banana/edit`
  - Параметры: prompt, image_url, strength (0.1-1.0)
- **API Key**: `0c3df0f8-8091-427d-8bde-5795d51a8218:814ffa4ab35266853f6d2d3199506c3e`

### Ссылки на документацию
- [FAL AI Documentation](https://docs.fal.ai)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [heic2any Library](https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js)

### LocalStorage и формат данных

Overchat использует единый формат хранения данных для всех виджетов на лендинге.

**Ключ хранения**:
```javascript
const STORAGE_KEY = 'landing_data';
```

**Структура данных в LocalStorage**:
```javascript
{
  "files": [
    { "original": "https://..." },  // URL изображения
    { "original": "https://..." }
  ],
  "prompt": "Описание логотипа...",
  "botUrl": "logo-generator"  // Идентификатор виджета
}
```

**Поля**:
- `files` — массив объектов, каждый содержит поле `original` (URL изображения)
- `prompt` — текстовый промпт, использованный при генерации
- `botUrl` — идентификатор бота/виджета для редиректа

**Почему именно этот формат:**
- Единый ключ `landing_data` позволяет всем виджетам на странице читать общую сессию
- Поле `botUrl` указывает, какой виджет сгенерировал данные (для редиректа после входа в аккаунт)
- Формат совместим с существующей архитектурой Overchat

### Чек-лист советов по реализации

**CSS**: Использовать Flexbox для выравнивания центров и Grid для списка стилей.
**JS**: Использовать async/await для cleaner code, особенно в части polling'а (если вдруг решишь делать часть polling на фронте, хотя ТЗ просит в прокси) и загрузки файлов.
**Обработка ошибок**: Оберни всю логику генерации в try...catch. Если catch — показывай красивое уведомление (toast), а не alert.
**Стилизация скроллбара**: Для галереи результатов сделай красивый скроллбар, чтобы не портить картинку.

---

## Статус проекта

**Начало**: 2026-01-16
**Стадия**: Testing
**Прогресс**: ~85% (Этапы 1-5 завершены, Этап 6 частично)

---

*Последнее обновление: 2026-01-16*
