import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should display the homepage title', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toContainText('Coop Rouen Bio');
  });

  test('should show system status', async ({ page }) => {
    await page.goto('/');

    // Wait for the API call to complete
    await page.waitForTimeout(2000);

    // Check if frontend status is shown
    await expect(page.getByText('Frontend (Nuxt)')).toBeVisible();
    await expect(page.getByText('Backend (NestJS)')).toBeVisible();
  });
});
