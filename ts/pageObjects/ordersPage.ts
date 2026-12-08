import { expect, type Page, type Locator } from '@playwright/test';

export class ordersPage {
    private readonly page: Page;
    private readonly ordersButton: Locator;
    private readonly ordersTable: Locator;
    private readonly orderDetails: Locator;
    constructor(page: Page) {
        this.page = page;
        this.ordersButton = page.locator("button[routerlink*='myorders']");
        this.ordersTable = page.locator('tbody');
        this.orderDetails = page.locator('.col-text');
    }


    async viewOrder(orderId: string) {
        const orderRow = this.ordersTable.locator('tr').filter({
            has: this.page.locator('th'),
            hasText: orderId,
        });
        await orderRow.locator('.btn-primary').click();
    }

    async verifyOrderDetails(orderId: string) {
        await expect(this.orderDetails).toContainText(orderId);
    }
}