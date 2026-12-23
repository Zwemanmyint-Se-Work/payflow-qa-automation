
import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly address: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly zipCode: Locator;
    readonly phone: Locator;
    readonly ssn: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstName = page.locator('input[id="customer.firstName"]');
        this.lastName = page.locator('input[id="customer.lastName"]');
        this.address = page.locator('input[id="customer.address.street"]');
        this.city = page.locator('input[id="customer.address.city"]');
        this.state = page.locator('input[id="customer.address.state"]');
        this.zipCode = page.locator('input[id="customer.address.zipCode"]');
        this.phone = page.locator('input[id="customer.phoneNumber"]');
        this.ssn = page.locator('input[id="customer.ssn"]');
        this.username = page.locator('input[id="customer.username"]');
        this.password = page.locator('input[id="customer.password"]');
        this.confirmPassword = page.locator('input[id="repeatedPassword"]');
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }

    async open() {
        await this.page.goto(
            'https://parabank.parasoft.com/parabank/register.htm'
        );
    }

    async submitRegistration() {
        await this.registerButton.click();
    }

    async fillRegistrationForm(data: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phone: string;
        ssn: string;
        username: string;
        password: string;
        confirmPassword: string;
    }) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.address.fill(data.address);
        await this.city.fill(data.city);
        await this.state.fill(data.state);
        await this.zipCode.fill(data.zipCode);
        await this.phone.fill(data.phone);
        await this.ssn.fill(data.ssn);
        await this.username.fill(data.username);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.confirmPassword);
    }
}
