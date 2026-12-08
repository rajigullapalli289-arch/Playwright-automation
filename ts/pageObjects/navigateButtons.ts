
import type { Page, Locator } from '@playwright/test';

export class navigateButtons {
    private readonly page: Page;
    private readonly cartButton: Locator;
    private readonly ordersButton: Locator;
    private readonly ordersTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartButton = page.locator("[routerlink*='cart']");
        this.ordersButton = page.locator("button[routerlink*='myorders']");
        this.ordersTable = page.locator('tbody');
    }

    async gotoUrl(){
        await this.page.goto('https://rahulshettyacademy.com/client');
    }
       async clickCartButton() {
        await this.cartButton.click();
    }

       async openOrders() {
        await this.ordersButton.click();
        await this.ordersTable.waitFor();
    }
}