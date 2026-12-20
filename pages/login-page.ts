import { expect, type Page } from '@playwright/test';

export class LoginPage {
  readonly username;
  readonly password;
  readonly loginButton;

  constructor(private readonly page: Page) {
    this.username = this.page.getByLabel('Username');
    this.password = this.page.getByLabel('Password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
  }

  async open(): Promise<void> {
    await this.page.goto('/opentaps/control/main');
    await expect(this.page).toHaveTitle(/Leaftaps/);
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
