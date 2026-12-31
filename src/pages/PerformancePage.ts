import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import * as allure from "allure-js-commons";

export class PerformancePage extends BasePage {
    private readonly jobTitleDropdown: Locator;
    private readonly dropdownOptions: Locator;

    constructor(page: Page) {
        super(page);
        this.jobTitleDropdown = page.locator(".oxd-input-group").filter({ hasText: "Job Title" }).locator(".oxd-select-text");
        this.dropdownOptions = page.locator("[role='option']");
    }

    async goto() {
        await allure.step("Navigate to Performance page", async () => {
            await this.menu.navigateToPerformacePage();
        });
    }

    async clickJobTitleDropdown() {
        await allure.step("Click on job title dropdown", async () => {
            await this.jobTitleDropdown.click();
        });
    }

    async getDropdownOptions(): Promise<string[]> {
        await this.dropdownOptions.nth(1).waitFor();

        const options = (await this.dropdownOptions.allInnerTexts())
            .map(text => text.trim())
            .filter(text => text !== "-- Select --");

        return options;
    }
}