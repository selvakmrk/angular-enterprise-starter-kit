import { test, expect } from '@playwright/test';

// Users flow: login then navigate to users list
test('login and open users list', async ({ page }) => {
  await page.goto('/login');

  // login
  await page.fill('input[name="email"]', 'admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button:has-text("Login")');

  // go to users
  await page.click('a:has-text("Users")');

  // expect the users list to contain an example user
  await expect(page.locator('text=Users')).toBeVisible();
  await expect(page.locator('text=Alice Johnson')).toBeVisible();
});
