import { test } from "@playwright/test";
import { creds } from '../utils/env';
import { poManager } from '../pageObjects/poManager';

test('Purchase item within typescript', async ({page})=> 
{
    const email = creds.email
    const password = creds.clientPassword;

    const po = new poManager(page);
    const navigateButtonsInstance = po.getNavigateButtons();
    await navigateButtonsInstance.gotoUrl();
    const login = po.getLoginPage();
    await login.login(email, password);

    const dashboard = po.getDashboardPage();
    await dashboard.waitForPageLoad();
    const productName = 'ADIDAS ORIGINAL';
    await dashboard.addProductToCart(productName);

    await navigateButtonsInstance.clickCartButton();

    const myCart = po.getMyCartPage();

    // Verify the selected item is in the cart, then proceed to checkout.
    await myCart.purchaseItem(productName);

    const payment = po.getPaymentsPage();
    await payment.fillPaymentDetails();
    await payment.verifyEmail(email);
    await payment.submitOrder();

    const orderConfirmation = po.getOrderConfirmationPage();
    await orderConfirmation.verifyOrderConfirmation();
    const orderId = await po.getOrderId();

    const ordersPageInstance = po.getOrdersPage();
    await navigateButtonsInstance.openOrders();
    await ordersPageInstance.viewOrder(orderId);

    await ordersPageInstance.verifyOrderDetails(orderId);
});
function waitForPageLoad() {
    throw new Error("Function not implemented.");
}

