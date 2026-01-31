// Neg_Fun_007: Joined words without spaces cause incorrect conversion – S – naankovilkupoidduirukaan
// Expected: Correct tamil sentence with proper word separation. Covers: Word combination, robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

test('Neg_Fun_007 – Joined words without spaces', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, 'naankovilkupoidduirukaan');
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});
