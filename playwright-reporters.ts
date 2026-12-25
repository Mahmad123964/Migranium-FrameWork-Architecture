import type { ReporterDescription } from '@playwright/test';

const reporters: ReporterDescription[] = [
  ['list'], // Console output
  ['allure-playwright', { resultsDir: 'allure-results' }], // Allure results -> allure-results/
  ['html', { outputFolder: 'playwright-report', open: 'never' }], // Playwright HTML report
];

export default reporters;
