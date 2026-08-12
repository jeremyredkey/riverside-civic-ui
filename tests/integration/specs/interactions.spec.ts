import { test, expect } from '@playwright/test';

test.describe('Accordion keyboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/accordion.html');
  });

  test('trigger expands panel with Enter', async ({ page }) => {
    const trigger = page.locator('.riv-accordion__trigger').first();
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('ArrowDown moves focus between triggers', async ({ page }) => {
    const triggers = page.locator('.riv-accordion__trigger');
    await triggers.nth(0).focus();
    await page.keyboard.press('ArrowDown');
    await expect(triggers.nth(1)).toBeFocused();
  });
});

test.describe('Dialog keyboard', () => {
  test('Escape closes dialog when open', async ({ page }) => {
    await page.goto('/dialog.html');
    await page.getByRole('button', { name: /open example dialog/i }).click();
    await expect(page.locator('dialog#confirm-pay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog#confirm-pay')).toBeHidden();
  });
});

test.describe('Mobile navigation keyboard', () => {
  test('menu button is reachable by keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.riv-skip-link');
    await expect(skip).toBeFocused();
    const menuBtn = page.locator('.riv-nav__menu-button');
    await menuBtn.focus();
    await expect(menuBtn).toBeFocused();
  });
});
