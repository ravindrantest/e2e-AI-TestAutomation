import { expect, test } from '@playwright/test';
import { LeadPage } from '../pages/lead-page';
import { LoginPage } from '../pages/login-page';

test('authorized user can create a lead', async ({ page }) => {
  const username = process.env.LEAF_USERNAME ?? process.env.LEAFTAPS_USERNAME;
  const password = process.env.LEAF_PASSWORD ?? process.env.LEAFTAPS_PASSWORD;

  expect(username, 'LEAF_USERNAME or LEAFTAPS_USERNAME must be set in .env or the environment').toBeTruthy();
  expect(password, 'LEAF_PASSWORD or LEAFTAPS_PASSWORD must be set in .env or the environment').toBeTruthy();

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(username!, password!);

  const leadPage = new LeadPage(page);
  await leadPage.open();
  await leadPage.openCreateLeadForm();

  const uniqueId = Date.now();
  const lead = {
    companyName: `Playwright Company ${uniqueId}`,
    firstName: `Playwright${uniqueId}`,
    lastName: `Lead${uniqueId}`,
  };

  await leadPage.createLead(lead);

  await expect(page).toHaveURL(/\/crmsfa\/control\/viewLead\?partyId=/);
  await expect(page.getByText('View Lead', { exact: true })).toBeVisible();
  await expect(page.getByText(lead.companyName, { exact: false })).toBeVisible();
  await expect(page.getByText(lead.firstName, { exact: false })).toBeVisible();
  await expect(page.getByText(lead.lastName, { exact: false })).toBeVisible();
});
