import { test, expect } from '@playwright/test';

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

test('get started link with text', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByText('Get started').click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('get started link with locator', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  const getStartedLink = page.getByRole('link', { name: 'Get started' });
  await getStartedLink.click();

  // Expects page to have a heading with the name of Installation.
  const installationHeading = page.getByRole('heading', { name: 'Installation' });
  await expect(installationHeading).toBeVisible();
});

test('get started link with locator and text', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  const getStartedLink = page.getByText('Get started');
  await getStartedLink.click();

  // Expects page to have a heading with the name of Installation.
  const installationHeading = page.getByRole('heading', { name: 'Installation' });
  await expect(installationHeading).toBeVisible();
});


test('Google Navigation', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.getByRole('link', { name: 'About' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Take a look' }).click();
  const page1 = await page1Promise;
  await page.getByRole('link', { name: 'Products', exact: true }).click();
  await page.getByRole('link', { name: 'Company Info' }).click();
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'News' }).click();
  const page2 = await page2Promise;
});

