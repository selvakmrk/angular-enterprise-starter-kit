import { test, expect } from '@playwright/test';

// Basic dashboard smoke test (logs in first)
test('dashboard loads after login and shows dashboard link', async ({ page }) => {
  await page.goto('/login');

  // login
  await page.fill('input[name="email"]', 'admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button:has-text("Login")');

  // ensure dashboard is visible
  await expect(page.locator('text=Dashboard')).toBeVisible();
  // header/title present
  await expect(page.locator('text=Enterprise Starter')).toBeVisible();
});
