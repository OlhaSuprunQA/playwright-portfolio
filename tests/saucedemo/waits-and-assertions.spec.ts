import { test, expect, Page } from '@playwright/test';

// Public demo credentials published on https://www.saucedemo.com
async function login(page: Page) {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');
}

test.describe('Waits, timeouts and assertions on Swag Labs', () => {

    test('logs in and loads the inventory page with auto-waiting only', async ({ page }) => {
        await page.goto('https://www.saucedemo.com');

        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page).toHaveURL(/.*inventory\.html/);
        await expect(page.getByText('Products')).toBeVisible();
    });

    test('waits for the URL change after opening a product', async ({ page }) => {
        await login(page);

        await page.getByText('Sauce Labs Backpack').click();
        await page.waitForURL(/.*inventory-item\.html/);

        await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    });

    test('waits for the cart badge after adding a product', async ({ page }) => {
        await login(page);

        await page
            .locator('.inventory_item')
            .filter({ hasText: 'Sauce Labs Onesie' })
            .getByRole('button', { name: 'Add to cart' })
            .click();

        await page.waitForSelector('.shopping_cart_badge');
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    test('uses custom per-action and per-assertion timeouts', async ({ page }) => {
        await login(page);

        await page
            .locator('.inventory_item')
            .filter({ hasText: 'Sauce Labs Bike Light' })
            .getByRole('button', { name: 'Add to cart' })
            .click({ timeout: 8000 });

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1', { timeout: 4000 });
    });

    test('runs the checkout flow with an extended test timeout', async ({ page }) => {
        test.setTimeout(45000);
        await login(page);

        await page
            .locator('.inventory_item')
            .filter({ hasText: 'Sauce Labs Bolt T-Shirt' })
            .getByRole('button', { name: 'Add to cart' })
            .click();

        await page.locator('.shopping_cart_link').click();
        await page.getByRole('button', { name: 'Checkout' }).click();

        await page.getByPlaceholder('First Name').fill('Test');
        await page.getByPlaceholder('Last Name').fill('User');
        await page.getByPlaceholder('Zip/Postal Code').fill('69000');

        await page.getByRole('button', { name: 'Continue' }).click();
        await page.waitForURL('**/checkout-step-two.html*');
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    });

    test('reads the last product name and verifies it on the detail page', async ({ page }) => {
        await login(page);

        const lastProductTitleLocator = page.locator('.inventory_item_name').last();
        const lastProductName = await lastProductTitleLocator.innerText();

        await lastProductTitleLocator.click();

        await expect(page.locator('.inventory_details_name')).toHaveText(lastProductName);
    });

    test('reads href and class attributes', async ({ page }) => {
        await login(page);

        const cartTestId = await page.locator('.shopping_cart_link').getAttribute('data-test');
        expect(cartTestId).toBe('shopping-cart-link');

        const titleClass = await page.locator('.title').getAttribute('class');
        expect(titleClass).toContain('title');
    });

    test('extracts all prices and finds the cheapest one', async ({ page }) => {
        await login(page);

        const priceTexts = await page.locator('.inventory_item_price').allInnerTexts();
        expect(priceTexts).toHaveLength(6);

        for (const price of priceTexts) {
            expect(price.startsWith('$')).toBe(true);
        }

        const numericPrices = priceTexts.map(price => parseFloat(price.replace('$', '')));
        const cheapestPrice = Math.min(...numericPrices);

        expect(cheapestPrice).toBe(7.99);
    });

    test('checks the inventory page state with soft assertions', async ({ page }) => {
        await login(page);

        await expect.soft(page).toHaveURL(/inventory/);
        await expect.soft(page).toHaveTitle('Swag Labs');
        await expect.soft(page.locator('.title')).toHaveText('Products');
        await expect.soft(page.locator('.inventory_item')).toHaveCount(6);
        await expect.soft(page.locator('.shopping_cart_badge')).toHaveCount(0);
        await expect.soft(page.locator('.product_sort_container')).toBeVisible();
    });

    test('full flow: extract data, wait, assert and poll', async ({ page }) => {
        test.setTimeout(60000);
        await login(page);

        const itemContainer = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Fleece Jacket' });

        const inventoryName = await itemContainer.locator('.inventory_item_name').innerText();
        const inventoryPrice = await itemContainer.locator('.inventory_item_price').innerText();

        await itemContainer.locator('button', { hasText: 'Add to cart' }).click({ timeout: 5000 });

        await page.waitForSelector('.shopping_cart_badge');
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1', { timeout: 3000 });

        await page.locator('.shopping_cart_link').click();
        await page.waitForURL('**/cart.html');

        const cartItem = page.locator('.cart_item');
        const cartName = await cartItem.locator('.inventory_item_name').innerText();
        const cartPrice = await cartItem.locator('.inventory_item_price').innerText();

        expect(cartName).toBe(inventoryName);
        expect(cartPrice).toBe(inventoryPrice);

        await expect(page.locator('.cart_item')).toHaveCount(1);

        await expect.poll(async () => {
            return await page.locator('.shopping_cart_badge').textContent();
        }, {
            message: 'Cart badge should still show 1',
            timeout: 3000,
            intervals: [500]
        }).toBe('1');
    });

});
