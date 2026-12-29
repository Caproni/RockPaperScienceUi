import { expect, test } from '@playwright/test';

test.describe('Rock Paper Science', () => {
  test('shows the home page, navigation, and footer', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Rock Paper Science');
    await expect(page.getByRole('heading', { name: /Welcome to Rock Paper Science/ })).toBeVisible();
    await expect(page.locator('.navbar-brand')).toContainText('Rock Paper Science');
    await expect(page.locator('footer.footer')).toContainText('2026');
    await expect(page.locator('main#main-content')).toBeAttached();
  });

  test('lists all published essays on Meta and filters by theme', async ({ page }) => {
    await page.goto('/');
    await page.locator('#navbarNav').getByRole('link', { name: 'Meta', exact: true }).click();
    await expect(page).toHaveURL(/\/meta$/);
    await expect(page.getByText('Number of blogs: 64')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: "Bazalgette's Sewers and the Infrastructure You Never See" })
    ).toBeVisible();

    await page.getByLabel('Filter by theme').selectOption('chemistry');
    await expect(
      page.getByRole('heading', { name: 'Perovskites and the Long Road from Lab Cell to Rooftop' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Minamata: The Chemistry That Travelled Up the Food Chain' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: "Bazalgette's Sewers and the Infrastructure You Never See" })
    ).toHaveCount(0);
  });

  test('opens a blog article from Meta', async ({ page }) => {
    await page.goto('/meta');
    const card = page.locator('article.card', {
      has: page.getByRole('heading', { name: "Bazalgette's Sewers and the Infrastructure You Never See" })
    });
    await card.getByRole('link', { name: "Bazalgette's Sewers and the Infrastructure You Never See" }).click();
    await expect(page).toHaveURL(/\/blog\/bazalgette-sewers$/);
    await expect(
      page.getByRole('heading', { name: "Bazalgette's Sewers and the Infrastructure You Never See" })
    ).toBeVisible();
    await expect(page.getByText(/By the middle of the nineteenth century, London had roughly/)).toBeVisible();
    const hero = page.locator('.article-hero img');
    await expect(hero).toBeVisible();
    expect(await hero.evaluate((img: HTMLImageElement) => img.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.article-hero figcaption')).toContainText('Wikimedia Commons');
  });

  test('shows category-specific articles on each website section', async ({ page }) => {
    await page.goto('/biology');
    await expect(page.getByRole('heading', { name: 'Biology', exact: true })).toBeVisible();
    await expect(page.getByText('Number of articles: 6')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'CRISPR and the Governance of Editable Life' })).toBeVisible();
    await expect(page.getByRole('heading', { name: "Tacoma Narrows: It Wasn't Resonance" })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Read article' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'CRISPR and the Governance of Editable Life' })).toBeVisible();

    await page.goto('/climate');
    await expect(page.getByText('Number of articles: 12')).toBeVisible();
    await expect(
      page.getByRole('heading', {
        name: 'Fourier, Tyndall, Arrhenius, Keeling: The 150-Year Discovery of the Greenhouse Effect'
      })
    ).toBeVisible();

    await page.goto('/computing-and-code');
    await expect(page.getByText('Number of articles: 21')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Therac-25: When the Machine Knew Best' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Docker for Software Development' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Deploying Applications with Kubernetes' })).toBeVisible();
    await expect(page.getByText(/wonderful tools to assist in the deployment/)).toHaveCount(0);
  });

  test('shows the 404 page for unknown routes', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Return to the home page' })).toBeVisible();
  });
});
