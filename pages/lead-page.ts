import { type Page } from '@playwright/test';

export interface LeadDetails {
  companyName: string;
  firstName: string;
  lastName: string;
}

export class LeadPage {
  readonly crmLink;
  readonly leadsLink;
  readonly createLeadLink;
  readonly companyName;
  readonly firstName;
  readonly lastName;
  readonly submitButton;

  constructor(private readonly page: Page) {
    this.crmLink = this.page.getByRole('link', { name: 'CRM/SFA', exact: true });
    this.leadsLink = this.page.getByRole('link', { name: 'Leads', exact: true });
    this.createLeadLink = this.page.getByRole('link', { name: 'Create Lead', exact: true });
    this.companyName = this.page.locator('#createLeadForm_companyName');
    this.firstName = this.page.locator('#createLeadForm_firstName');
    this.lastName = this.page.locator('#createLeadForm_lastName');
    this.submitButton = this.page.locator('input[name="submitButton"]');
  }

  async open(): Promise<void> {
    await this.crmLink.click();
    await this.leadsLink.click();
  }

  async openCreateLeadForm(): Promise<void> {
    await this.createLeadLink.click();
  }

  async createLead(details: LeadDetails): Promise<void> {
    await this.companyName.fill(details.companyName);
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.submitButton.click();
  }
}
