// Pos_Fun_002: convert present tense sentence – S – naan bathroom laa irukirean
// Expected: நான் பாத்ரூம் லா இருக்கிறேன். Covers: Daily language usage, present tense.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'naan bathroom laa irukirean';
const EXPECTED_TAMIL = 'நான் பாத்ரூம் லா இருக்கிறேன்';

test('Pos_Fun_002 – convert present tense sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
