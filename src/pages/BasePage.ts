import { Page } from "@playwright/test";
import { MenuComponent } from "../components/MenuComponent";
import { HeaderComponent } from "../components/HeaderComponent";

export abstract class BasePage {
    readonly page: Page;
    readonly menu: MenuComponent;
    readonly header: HeaderComponent;

    constructor(page: Page) {
        this.page = page;
        this.menu = new MenuComponent(page);
        this.header = new HeaderComponent(page);
    }
}