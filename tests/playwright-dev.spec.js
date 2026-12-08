// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Сайт playwright.dev', () => {
  test('1. На главной странице есть нужные тексты', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Playwright/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Playwright enables reliable web automation');
    await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
  });

  test('2. Работа с формой поиска', async ({ page }) => {
    await page.goto('/');

    // открываем поиск и вводим запрос
    await page.getByRole('button', { name: /search/i }).click();
    const searchInput = page.getByPlaceholder(/search docs/i);
    await expect(searchInput).toBeVisible();
    await searchInput.fill('locators');

    // в выпадающих результатах появляется нужная статья
    const results = page.locator('.DocSearch-Hits');
    await expect(results.first()).toBeVisible();
    await expect(results.first()).toContainText(/Locators/i);

    // выбираем первый результат с клавиатуры
    await searchInput.press('Enter');
    await expect(page).toHaveURL(/locators/);
  });

  test('3. Переход на другую страницу сайта', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Get started' }).click();

    await expect(page).toHaveURL(/\/docs\/intro/);
    await expect(page.getByRole('heading', { name: 'Installation', level: 1 })).toBeVisible();
  });
});
