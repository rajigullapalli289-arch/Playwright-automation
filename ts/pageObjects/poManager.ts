import type { Page } from '@playwright/test';
import { LoginPage } from './loginPage';
import { dashboardPage } from './dashboardPage';
import { navigateButtons } from './navigateButtons';
import { myCartPage } from './myCartPage';
import { paymentsPage } from './paymentsPage';
import { orderConfirmationPage } from './orderConfirmationPage';
import { ordersPage } from './ordersPage';
import { automationPracticePage } from './automationPracticePage';


export class poManager {
    // private readonly page: Page;
    private readonly loginPage: LoginPage;
    private readonly dashboardPage: dashboardPage;
    private readonly navigateButtons: navigateButtons;
    private readonly myCartPage: myCartPage;
    private readonly paymentsPage: paymentsPage;
    private readonly orderConfirmationPage: orderConfirmationPage;
    private readonly ordersPage: ordersPage;
    private readonly automationPracticePage: automationPracticePage;

    constructor(page: Page) {
        // this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new dashboardPage(page);
        this.navigateButtons = new navigateButtons(page);
        this.myCartPage = new myCartPage(page);
        this.paymentsPage = new paymentsPage(page);
        this.orderConfirmationPage = new orderConfirmationPage(page);
        this.ordersPage = new ordersPage(page);
        this.automationPracticePage = new automationPracticePage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getNavigateButtons() {
        return this.navigateButtons;
    }

    getOrdersPage() {
        return this.ordersPage;
    }   

    getAutomationPracticePage() {
        return this.automationPracticePage;
    }

    getOrderConfirmationPage() {
        return this.orderConfirmationPage;
    }

    getMyCartPage() {
        return this.myCartPage;
    }

    getPaymentsPage() {
        return this.paymentsPage;
    }

    getOrderId() {
        return this.orderConfirmationPage.getOrderId();
    }


}