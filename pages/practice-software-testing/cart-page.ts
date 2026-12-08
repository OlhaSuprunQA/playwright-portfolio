import { Locator, Page } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    public readonly productTitle: Locator;
    public readonly totalPrice: Locator;
    private readonly quantityInput: Locator;
    private readonly removeButton: Locator;
    private readonly priceHeader: Locator;
    private readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTitle = page.locator('[data-test="product-title"]');
        this.totalPrice = page.locator('[data-test="cart-total"]');
        this.quantityInput = page.locator('[data-test="product-quantity"]');
        this.removeButton = page.locator('.btn-danger');
        this.priceHeader = page.getByText('Price');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    async setQuantity(quantity: string) {
        await this.quantityInput.fill(quantity);
    }

    async removeProduct() {
        await this.removeButton.click();
    }

    async clickPriceHeader() {
        await this.priceHeader.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}
