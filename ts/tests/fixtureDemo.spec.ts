import { expect } from '@playwright/test';
import { customtest } from '../utils/fixtures.js';

customtest('@smoke Fixtures Demo', async ({ authenticatedPage, createOrder }) => {
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator('tbody').waitFor();

    await (expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible());
});