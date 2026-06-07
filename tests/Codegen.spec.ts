import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  await page.locator('#txtUsername').press('CapsLock');
  await page.locator('#txtUsername').fill('A');
  await page.locator('#txtUsername').press('CapsLock');
  await page.locator('#txtUsername').fill('Admin');
   await expect(page.locator('#txtUsername')).toHaveValue('Admin');
  await page.locator('#txtPassword').fill('qedge123!@#');
   await expect(page.locator('#txtUsername')).toHaveValue('qedge123!@#');
  await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
  await page.getByText('Username').click();
  await page.getByText('Username').click();
  await page.locator('#txtUsername').press('CapsLock');
  await page.locator('#txtUsername').fill('A');
  await page.locator('#txtUsername').press('CapsLock');
  await page.locator('#txtUsername').fill('Admin');
  await page.locator('#txtPassword').press('CapsLock');
  await page.locator('#txtPassword').fill('Q');
  await page.locator('#txtPassword').press('CapsLock');
  await page.locator('#txtPassword').fill('Qedge123!@#');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await expect(page.getByRole('heading')).toContainText('Dashboard');
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.locator('#firstName').fill('masthan');
  await page.locator('#middleName').fill('basha');
  await page.locator('#lastName').fill('m');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('heading', { name: 'masthan basha m' })).toBeVisible();
});

