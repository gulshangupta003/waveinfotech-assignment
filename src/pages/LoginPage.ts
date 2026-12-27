import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import * as testdata from "../../test-data/json/testdata.json";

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

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}