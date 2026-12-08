import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/practice-software-testing/home-page';
import { ProductPage } from '../../pages/practice-software-testing/product-page';
import { CartPage } from '../../pages/practice-software-testing/cart-page';

test.describe('Cart (Page Object Model)', () => {

    test('removes a product from the cart', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await homePage.goToProduct('Bolt Cutters');

        const productPage = new ProductPage(page);
        await productPage.addToCart();
        await productPage.openCartFromHeader();

        const cartPage = new CartPage(page);
        await expect(cartPage.productTitle).toContainText('Bolt');

        await cartPage.setQuantity('3');
        await cartPage.removeProduct();

        await expect(cartPage.productTitle).not.toBeVisible();
    });

    test('recalculates the total price for quantity 3', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await homePage.goToProduct('Bolt Cutters');

        const productPage = new ProductPage(page);
        await productPage.addToCart();
        await productPage.openCartFromHeader();

        const cartPage = new CartPage(page);
        await cartPage.setQuantity('3');
        await cartPage.clickPriceHeader();

        await expect(cartPage.totalPrice).toHaveText('$145.23');
    });

    test('returns to the shop from the cart', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await homePage.goToProduct('Bolt Cutters');

        const productPage = new ProductPage(page);
        await productPage.addToCart();
        await productPage.openCartFromHeader();

        const cartPage = new CartPage(page);
        await expect(cartPage.productTitle).toContainText('Bolt');
        await cartPage.continueShopping();

        await expect(page).toHaveURL('https://practicesoftwaretesting.com/');
    });

});
