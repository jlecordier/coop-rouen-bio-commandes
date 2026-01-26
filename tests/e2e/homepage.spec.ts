import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
    test('should display the homepage title', async ({ page }) => {
        await page.goto('/');

        await expect(page.locator('h1')).toContainText('Coop Rouen Bio');
    });

    test('should show system status', async ({ page }) => {
        await page.goto('/');

        // Wait for the API status to be displayed
        await expect(page.getByText('Backend (NestJS)')).toBeVisible();
        await expect(page.getByText('Frontend (Nuxt)')).toBeVisible();

        // Wait for API connection status (either connected or disconnected)
        await expect(page.locator('text=/Connecté|Déconnecté/').first()).toBeVisible({
            timeout: 10000,
        });
    });
});
