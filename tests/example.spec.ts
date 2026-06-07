import { test, expect } from '@playwright/test';
import { findPackageJSON } from 'node:module';
import { measureMemory } from 'node:vm';
import { markAsUntransferable, postMessageToThread } from 'node:worker_threads';
import { brotliCompress } from 'node:zlib';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

