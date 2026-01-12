import { PlaywrightCrawler } from 'crawlee';

export async function scrapeProduct(url: string) {
  const crawler = new PlaywrightCrawler({
    maxConcurrency: 1,
    requestHandler: async ({ page }) => {
      const title = await page.locator('h1').textContent();
      const price = await page.locator('[data-testid="price"]').textContent();

      return { title, price };
    },
  });

  await crawler.run([{ url }]);
}
