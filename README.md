# Overchat AI Logo Generator

Проект генерации логотипов на базе AI (Frontend + Cloudflare Worker Proxy).

## Структура проекта

*   `logo-generator.html`: Основной файл фронтенда. Встраиваемый виджет.
*   `proxy.js`: Серверная часть (Cloudflare Worker) для безопасного общения с FAL AI API.
*   `wrangler.toml`: Конфигурация для деплоя воркера.

## Требования

*   Node.js (для командной строки)
*   Аккаунт Cloudflare (Workers)
*   Аккаунт FAL AI (для генерации изображений)

## Установка и Запуск

### 1. Настройка Backend (Proxy)

1.  Установите Wrangler (CLI для Cloudflare):
    ```bash
    npm install -g wrangler
    ```

2.  Авторизуйтесь в Cloudflare:
    ```bash
    wrangler login
    ```

3.  Создайте секрет `FAL_KEY` (ваш API ключ от fal.ai):
    ```bash
    wrangler secret put FAL_KEY
    # Введите ключ, когда попросит (например: 0c3df0f8-8091-xxxx...)
    ```
    *Ключ можно взять в [FAL AI Dashboard](https://fal.ai/dashboard/keys).*

4.  Задеплойте воркер:
    ```bash
    wrangler deploy
    ```

5.  **Важно:** После деплоя вы получите URL воркера (например `https://vibecode-proxy.username.workers.dev`). Скопируйте его.

### 2. Настройка Frontend

1.  Откройте файл `logo-generator.html`.
2.  Найдите строку (примерно 1243):
    ```javascript
    const PROXY_URL = 'https://ваш-воркер.workers.dev/';
    ```
3.  Замените URL на тот, который вы получили на этапе деплоя воркера.

### 3. Запуск Проекта

Просто откройте `logo-generator.html` в браузере.
Для корректной работы загрузки файлов и CORS рекомендуется запускать через локальный сервер (например, Live Server в VS Code или `http-server`):

```bash
npx http-server .
```

Откройте `http://localhost:8080/logo-generator.html`.

## Переменные Окружения (.env)

Файл `.env` используется для локальной разработки и хранения ключей. **Не делитесь им и не загружайте в публичные репозитории.**

*   `FAL_KEY`: Ключ API FAL AI.
*   `PROXY_URL`: Ссылка на ваш рабочий прокси (для справки).

## Важные замечания

*   **Лимиты:** В `logo-generator.html` установлен лимит на загрузку файлов 10MB.
*   **Безопасность:** Ключ `FAL_KEY` хранится только в `Secrets` Cloudflare Worker и недоступен на клиенте.
*   **Формат:** Генерация настроена на PNG.

## Разработка

Для локальной разработки воркера:
```bash
wrangler dev --remote
```
(Позволяет тестировать воркер локально, но используя реальные секреты с Cloudflare, если настроено, или используйте `.dev.vars` локально).
