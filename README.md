# Кт 1. Автотесты на Playwright

Репозиторий с автотестами на [Playwright](https://playwright.dev) для существующего веб-сервиса — официального сайта **playwright.dev**.

## Что проверяют тесты

Файл: [`tests/playwright-dev.spec.js`](tests/playwright-dev.spec.js)

| № | Тест | Что проверяется |
|---|------|-----------------|
| 1 | На главной странице есть нужные тексты | заголовок страницы, текст главного заголовка, наличие кнопки «Get started» |
| 2 | Работа с формой поиска | открытие поиска, ввод запроса `locators` в поле, появление результатов, выбор результата клавишей Enter |
| 3 | Переход на другую страницу сайта | клик по ссылке «Get started», проверка нового URL `/docs/intro` и заголовка «Installation» |

## Запуск

```bash
npm install
npx playwright install chromium
npx playwright test
```

Посмотреть HTML-отчёт:

```bash
npx playwright show-report
```

Тесты также автоматически запускаются в GitHub Actions при каждом push (`.github/workflows/playwright.yml`).

## Результат: тесты прошли

![Тесты прошли](docs/tests-passed.png)
# playwright-tests-kt1
