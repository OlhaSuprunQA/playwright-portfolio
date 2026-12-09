import { test, expect } from '@playwright/test';

// Public demo credentials published on https://www.saucedemo.com
const BASE_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Locator strategies on Swag Labs', () => {

    test('logs in with placeholder and role locators', async ({ page }) => {
        await page.goto(BASE_URL);

        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('finds the inventory page title with getByText', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page.getByText('Products', { exact: true })).toBeVisible();
    });

    test('counts all products on the inventory page', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const products = page.locator('.inventory_item');
        await expect(products).toHaveCount(6);
    });

    test('adds a product to the cart by name with filter()', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const cartBadge = page.locator('.shopping_cart_badge');
        await expect(cartBadge).toHaveText('1');
    });

    test('verifies the price of a specific product', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const bikeLightCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });
        const priceBlock = bikeLightCard.locator('.inventory_item_price');
        await expect(priceBlock).toHaveText('$9.99');
    });

    test('sorts products by price low to high', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await page.locator('.product_sort_container').selectOption('lohi');
        const firstProductTitle = page.locator('.inventory_item_name').first();
        await expect(firstProductTitle).toHaveText('Sauce Labs Onesie');
    });

    test('shows an empty cart using a scoped locator', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();
        await page.locator('.shopping_cart_container').click();

        const cartList = page.locator('.cart_list');
        const cartItems = cartList.locator('.cart_item');
        await expect(cartItems).toHaveCount(0);
    });

    test('adds two products, removes one and keeps the other', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const tShirtCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' });
        await tShirtCard.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();

        await page.locator('.shopping_cart_container').click();

        const backpackCartRow = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCartRow.locator('#remove-sauce-labs-backpack').click();

        const remainingItems = page.locator('.cart_item');
        await expect(remainingItems).toHaveCount(1);

        const remainingItemName = remainingItems.locator('.inventory_item_name');
        await expect(remainingItemName).toHaveText('Sauce Labs Bolt T-Shirt');
    });

    test('finds the product card that contains a Remove button with has()', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const cardWithRemoveButton = page.locator('.inventory_item').filter({
            has: page.getByRole('button', { name: 'Remove' })
        });

        const productTitle = cardWithRemoveButton.locator('.inventory_item_name');
        await expect(productTitle).toHaveText('Sauce Labs Backpack');
    });

    test('completes the full checkout flow', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const jacketCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Fleece Jacket' });
        await jacketCard.locator('#add-to-cart-sauce-labs-fleece-jacket').click();

        await page.locator('.shopping_cart_container').click();
        await page.getByRole('button', { name: 'Checkout' }).click();

        await page.getByPlaceholder('First Name').fill('Test');
        await page.getByPlaceholder('Last Name').fill('Test');
        await page.getByPlaceholder('Zip/Postal Code').fill('69000');

        await page.getByRole('button', { name: 'Continue' }).click();
        const subtotalLabel = page.locator('.summary_subtotal_label');
        await expect(subtotalLabel).toHaveText(/49\.99/);

        await page.getByRole('button', { name: 'Finish' }).click();

        const thankYouHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
        await expect(thankYouHeader).toBeVisible();
    });

});
import { test, expect } from '@playwright/test';

// Public demo credentials published on https://www.saucedemo.com
const BASE_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Locator strategies on Swag Labs', () => {

    test('logs in with placeholder and role locators', async ({ page }) => {
        await page.goto(BASE_URL);

        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('finds the inventory page title with getByText', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page.getByText('Products', { exact: true })).toBeVisible();
    });

    test('counts all products on the inventory page', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const products = page.locator('.inventory_item');
        const count = await products.count();
        expect(count).toBe(6);
    });

    test('adds a product to the cart by name with filter()', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const cartBadge = page.locator('.shopping_cart_badge');
        await expect(cartBadge).toHaveText('1');
    });

    test('verifies the price of a specific product', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const bikeLightCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });
        const priceBlock = bikeLightCard.locator('.inventory_item_price');
        await expect(priceBlock).toHaveText('$9.99');
    });

    test('sorts products by price low to high', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        await page.locator('.product_sort_container').selectOption('lohi');
        const firstProductTitle = page.locator('.inventory_item_name').first();
        await expect(firstProductTitle).toHaveText('Sauce Labs Onesie');
    });

    test('shows an empty cart using a scoped locator', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();
        await page.locator('.shopping_cart_container').click();

        const cartList = page.locator('.cart_list');
        const cartItems = cartList.locator('.cart_item');
        await expect(cartItems).toHaveCount(0);
    });

    test('adds two products, removes one and keeps the other', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const tShirtCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' });
        await tShirtCard.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();

        await page.locator('.shopping_cart_container').click();

        const backpackCartRow = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCartRow.locator('#remove-sauce-labs-backpack').click();

        const remainingItems = page.locator('.cart_item');
        await expect(remainingItems).toHaveCount(1);

        const remainingItemName = remainingItems.locator('.inventory_item_name');
        await expect(remainingItemName).toHaveText('Sauce Labs Bolt T-Shirt');
    });

    test('finds the product card that contains a Remove button with has()', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const backpackCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
        await backpackCard.locator('#add-to-cart-sauce-labs-backpack').click();

        const cardWithRemoveButton = page.locator('.inventory_item').filter({
            has: page.getByRole('button', { name: 'Remove' })
        });

        const productTitle = cardWithRemoveButton.locator('.inventory_item_name');
        await expect(productTitle).toHaveText('Sauce Labs Backpack');
    });

    test('completes the full checkout flow', async ({ page }) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('Username').fill(USERNAME);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();

        const jacketCard = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Fleece Jacket' });
        await jacketCard.locator('#add-to-cart-sauce-labs-fleece-jacket').click();

        await page.locator('.shopping_cart_container').click();
        await page.getByRole('button', { name: 'Checkout' }).click();

        await page.getByPlaceholder('First Name').fill('Test');
        await page.getByPlaceholder('Last Name').fill('Test');
        await page.getByPlaceholder('Zip/Postal Code').fill('69000');

        await page.getByRole('button', { name: 'Continue' }).click();
        const subtotalLabel = page.locator('.summary_subtotal_label');
        await expect(subtotalLabel).toHaveText(/49\.99/);

        await page.getByRole('button', { name: 'Finish' }).click();

        const thankYouHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
        await expect(thankYouHeader).toBeVisible();
    });

});
