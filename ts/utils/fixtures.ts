import { test as base } from '@playwright/test';
import { customtest as test } from '../utils/testDataFixture';
import type { Page } from '@playwright/test';
import { ApiUtils } from './apiUtils';
import type { LoginPayload, OrderPayload } from './apiUtils';
import { creds } from './env';

const loginPayload: LoginPayload = {
  get userEmail() {
    return creds.email;
  },
  get userPassword() {
    return creds.clientPassword;
  },
};

const orderPayload: OrderPayload = {
  orders: [{ country: 'India', productOrderedId: '6960eae1c941646b7a8b3ed3' }],
};

type Fixtures = {
  authenticatedPage: Page;
  createOrder: { token: string; orderId: string };
};

export const customtest = test.extend<Fixtures>({
  authenticatedPage: async ({ page }, use) => {
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill(creds.email);
    await page.locator('#userPassword').fill(creds.clientPassword);
    await page.locator('#login').click();
    await page.waitForURL(/dashboard/);
    await use(page);
  },

  createOrder: async ({ request }, use) => {
    const apiUtil = new ApiUtils(request, loginPayload);
    const response = await apiUtil.createOrder(orderPayload);
    await use(response);
  },
});

export { expect } from '@playwright/test';