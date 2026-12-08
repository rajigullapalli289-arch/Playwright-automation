import { expect, type Page, type Locator } from '@playwright/test';

export class myCartPage {
    private readonly page: Page;
    private readonly checkoutButton: Locator;
    private readonly cartItems: Locator;
    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator("button:has-text('Checkout')");
        this.cartItems = page.locator('div li');
    }

    async verifyProductInCart(productName: string) {
        await this.cartItems.first().waitFor();
        await expect(this.page.locator('h3').filter({ hasText: productName })).toBeVisible();
    }

    async clickCheckoutButton() {
        await this.checkoutButton.click();
    }

    async purchaseItem(productName: string) {
        await this.verifyProductInCart(productName);
        await this.clickCheckoutButton();
    }
}