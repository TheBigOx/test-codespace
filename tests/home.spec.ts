import { expect, test } from '@playwright/test';

test.describe('Agent Mantis marketing site', () => {
  test('@smoke homepage loads with core hero content', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/agentmantis\.com\/?/);
    await expect(page).toHaveTitle(/Agent Mantis/i);
    await expect(
      page.getByRole('heading', { name: /Scale QA Across Your Entire Team/i })
    ).toBeVisible();
    await expect(
      page.getByText(/Build, run, and monitor comprehensive test workflows/i)
    ).toBeVisible();
  });

  test('top navigation shows key links', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /^Agent Mantis$/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /^Blog$/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /^Contact$/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Sign In/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Get Started/i }).first()).toBeVisible();
  });

  test('features section highlights core value propositions', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Break Your QA Bottleneck/i })
    ).toBeVisible();
    await expect(page.getByText(/Automated Testing/i)).toBeVisible();
    await expect(page.getByText(/Seamless Integration/i)).toBeVisible();
    await expect(page.getByText(/Detailed Analytics/i)).toBeVisible();
    await expect(page.getByText(/Cloud-Based/i)).toBeVisible();
  });

  test('audit form is visible with the main required fields', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Get a Free Regression Audit of Your Critical Flows/i })
    ).toBeVisible();

    await expect(page.getByText(/Company Name \*/i)).toBeVisible();
    await expect(page.getByText(/Your Name \*/i)).toBeVisible();
    await expect(page.getByText(/^Email \*$/i)).toBeVisible();
    await expect(page.getByText(/Website URL \*/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Run My Audit/i })).toBeVisible();
  });
});
