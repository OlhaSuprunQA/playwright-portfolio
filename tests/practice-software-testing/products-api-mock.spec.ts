import { test, expect } from '@playwright/test';
import { products } from './test-data/products';

test.describe('Products list with a mocked /products API response', () => {

    test.beforeEach(async ({ page }) => {
        await page.route('**/products*', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(products)
            });
        });

        await page.goto('https://practicesoftwaretesting.com/#/products');
    });

    test('shows mocked product names and prices', async ({ page }) => {
        const productNames = page.locator('[data-test="product-name"]');
        const productPrices = page.locator('[data-test="product-price"]');

        await expect(productNames).toHaveCount(2);
        await expect(productNames.nth(0)).toHaveText('Test Hammer Pro');
        await expect(productNames.nth(1)).toHaveText('Test Wrench Set');

        await expect(productPrices.nth(0)).toHaveText('$19.99');
        await expect(productPrices.nth(1)).toHaveText('$34.50');
    });

});
