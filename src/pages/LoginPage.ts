import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import * as testdata from "../../test-data/json/testdata.json";
import * as allure from "allure-js-commons";

export class LoginPage extends BasePage {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly usernameText: Locator;
    private readonly passwordText: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginButton = page.getByRole("button", { name: "Login" });
        this.usernameText = page.locator("//p[@class='oxd-text oxd-text--p'][1]");
        this.passwordText = page.locator("//p[@class='oxd-text oxd-text--p'][2]");
    }

    async goto() {
        await this.page.goto(testdata.url);
    }

    async getUsername(): Promise<string> {
        return (await this.usernameText.innerText()).replace("Username : ", "");
    }

    async getPassword(): Promise<string> {
        return (await this.passwordText.innerText()).replace("Password : ", "");
    }

    async enterUsername(username: string) {
        await allure.step("Enetr username", async () => {
            await this.usernameInput.fill(username);
        });
    }

    async enterPassword(password: string) {
        await allure.step("Enter passwork", async () => {
            await this.passwordInput.fill(password);
        });
    }

    async clickLoginButton() {
        allure.step("Click on login button", async () => {
            await this.loginButton.click();
        });
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

}