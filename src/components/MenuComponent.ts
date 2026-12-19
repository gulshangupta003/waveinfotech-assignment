import { Locator, Page } from "@playwright/test";

export class MenuComponent {
    private readonly performanceLink: Locator;

    constructor(page: Page) {
        this.performanceLink = page.getByRole("link", { name: "Performance" });
    }

    async navigateToPerformacePage() {
        await this.performanceLink.click();
    }
}