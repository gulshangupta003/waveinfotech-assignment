import { test as base } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { PerformancePage } from "../pages/PerformancePage";

type PageFixtures = {
    loginPage: LoginPage;
    performancePage: PerformancePage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    performancePage: async ({ page }, use) => {
        await use(new PerformancePage(page));
    }
});

export { expect } from "@playwright/test";