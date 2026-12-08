// Делает скриншот HTML-отчёта Playwright, чтобы показать результат прогона тестов в README.
const path = require('path');
const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const report = 'file://' + path.resolve('playwright-report/index.html');
  await page.goto(report);
  await page.waitForSelector('.test-file-test', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'docs/tests-passed.png', fullPage: true });
  await browser.close();
})();
