import { customtest, expect } from '../utils/fixtures';

customtest('typeScript Fixtures Demo', async ({ authenticatedPage, createOrder }) => {
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator('tbody').waitFor();

await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

});

