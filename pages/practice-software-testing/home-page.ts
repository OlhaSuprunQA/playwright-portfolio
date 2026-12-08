import { Locator, Page } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    private readonly productItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productItem = page.locator('[data-test="product-name"]');
    }

    async open() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }

    async goToProduct(title: string) {
        await this.productItem.getByText(title).click();
    }
}
