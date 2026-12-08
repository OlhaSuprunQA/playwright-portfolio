import { Locator, Page } from '@playwright/test';

export class ProductPage {

    readonly page: Page;
    private readonly addToCartButton: Locator;
    private readonly headerCartItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.headerCartItem = page.locator('[data-test="nav-cart"]');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async openCartFromHeader() {
        await this.headerCartItem.click();
    }
}
