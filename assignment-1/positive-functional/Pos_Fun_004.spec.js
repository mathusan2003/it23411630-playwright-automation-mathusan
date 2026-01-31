// Pos_Fun_004: convert Future tense sentence – S – mathusan nalaiku varuvan
// Expected: மதுசன்  நாளைக்கு  வருவான். Covers: Daily language usage, future tense.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'mathusan nalaiku varuvan';
const EXPECTED_TAMIL = 'மதுசன்  நாளைக்கு  வருவான்';

test('Pos_Fun_004 – convert Future tense sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
