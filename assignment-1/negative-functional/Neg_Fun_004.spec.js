// Neg_Fun_004: Random character sequence input – S – asdfghjklddffss
// Expected: No tamil conversion with validation message. Covers: Typographical error, robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

test('Neg_Fun_004 – Random character sequence input', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, 'asdfghjklddffss');
  const output = await getOutputText(page);
  const hasTamil = /[\u0B80-\u0BFF]/.test(output);
  expect(hasTamil).toBe(false);
});
