import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class HeaderComponent {
    private readonly userDropdown: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.userDropdown = page.locator(".oxd-userdropdown-tab");
        this.logoutLink = page.getByRole("menuitem", { name: "Logout" });
    }

    async logout() {
        await allure.step("Logout", async () => {
            await this.userDropdown.click();
            await this.logoutLink.click();
        });
    }
}