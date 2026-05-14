import {test, expect,Page,Locator} from '@playwright/test';

export class LoginPage{

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly dashboardtext: Locator;

    constructor(page: Page){
        this.page = page;
        this.usernameInput = page.locator("input[name='username']");
        this.passwordInput = page.locator("input[name='password']");
        this.loginButton = page.locator("button[type='submit']");
        this.dashboardtext = page.locator("//h6[text()='Dashboard']");
    }

    async launchURL(url: string){
        await this.page.goto(url);
    }
    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginSuccess(){
        await expect(this.dashboardtext).toBeVisible();
    }
}