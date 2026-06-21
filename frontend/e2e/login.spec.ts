import { test, expect } from '@playwright/test';

test('login to dashboard and navigate to users', async ({ page }) => {
  // go to login page
  await page.goto('/login');

  // fill credentials
  await page.fill('input[name="email"]', 'admin');
  await page.fill('input[name="password"]', 'admin123');

  // submit form
  await page.click('button:has-text("Login")');

  // expect to be on dashboard
  await expect(page.locator('text=Users')).toBeVisible();

  // navigate to users list
  await page.click('a:has-text("Users")');

  // expect user row visible
  await expect(page.locator('text=Alice Johnson')).toBeVisible();
});
