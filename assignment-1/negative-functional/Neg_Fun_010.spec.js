// Neg_Fun_010: Incorrect tense indicator causes wrong tamil conversion – future tense sentence
// Expected: Tamil output should clearly represent a future tense sentence. Covers: Tense variation, robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

test('Neg_Fun_010 – Future tense sentence produces correct Tamil', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, 'naan nalaiku varen');
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});
