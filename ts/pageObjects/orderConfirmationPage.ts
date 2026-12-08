
import { expect, type Page, type Locator } from '@playwright/test';


export class orderConfirmationPage {  
    private readonly page: Page;
    private readonly orderConfirmationMessage: Locator;
    private readonly orderIdLabel: Locator;
    constructor(page: Page) {
        this.page = page;
        this.orderConfirmationMessage = page.locator('.hero-primary');
        this.orderIdLabel = page.locator('label.ng-star-inserted');
    }

    async verifyOrderConfirmation() {
        await expect(this.orderConfirmationMessage).toHaveText('Thankyou for the order.');
    }

    async getOrderId(): Promise<string> {
    const orderIdText = await this.orderIdLabel.textContent();
    if (!orderIdText) {
        throw new Error('The order ID label was empty.');
    }
    return orderIdText.split('|')[1].trim();
    }
}