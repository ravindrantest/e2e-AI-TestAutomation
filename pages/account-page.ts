import { type Locator, type Page } from '@playwright/test';

export interface AccountDetails {
  accountName: string;
  industry: string;
  numberEmployees: string;
  description: string;
}

export class AccountPage {
  private readonly crmLink: Locator;
  private readonly accountsLink: Locator;
  private readonly createAccountLink: Locator;
  private readonly accountName: Locator;
  private readonly industry: Locator;
  private readonly numberEmployees: Locator;
  private readonly description: Locator;
  private readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.crmLink = page.getByRole('link', { name: 'CRM/SFA', exact: true });
    this.accountsLink = page.getByRole('link', { name: 'Accounts', exact: true });
    this.createAccountLink = page.getByRole('link', { name: 'Create Account', exact: true });
    this.accountName = page.locator('#accountName');
    this.industry = page.locator('select[name="industryEnumId"]');
    this.numberEmployees = page.locator('#numberEmployees');
    this.description = page.locator('textarea[name="description"]');
    this.submitButton = page.locator('input[type="submit"][value="Create Account"]');
  }

  async open(): Promise<void> {
    await this.page.getByRole('heading', { name: 'Welcome Demo Sales Manager' }).waitFor();
    await this.crmLink.click();
  }

  async openCreateAccount(): Promise<void> {
    await this.accountsLink.click();
    await this.createAccountLink.click();
  }

  async openCreateAccountFromAccounts(): Promise<void> {
    await this.accountsLink.click();
    await this.createAccountLink.click();
  }

  async createAccount(details: AccountDetails): Promise<void> {
    await this.accountName.fill(details.accountName);
    await this.industry.selectOption({ label: details.industry });
    await this.numberEmployees.fill(details.numberEmployees);
    await this.description.fill(details.description);
    await this.submitButton.click();
  }

  async submitEmptyAccountName(): Promise<void> {
    await this.accountName.fill('');
    await this.submitButton.click();
  }
}
