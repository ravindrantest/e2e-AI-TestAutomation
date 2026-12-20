// spec: Playwright_Testing_Skill_Main_and_Reusable_Prompts.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { AccountPage } from '../pages/account-page';
import { LoginPage } from '../pages/login-page';

test.describe('PGA - PWDec_Gen_AI', () => {
  test('Create Account', async ({ page }) => {
    test.setTimeout(60_000);

    const username = process.env.LEAF_USERNAME ?? process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAF_PASSWORD ?? process.env.LEAFTAPS_PASSWORD;

    expect(username, 'LEAFTAPS_USERNAME must be set').toBeTruthy();
    expect(password, 'LEAFTAPS_PASSWORD must be set').toBeTruthy();

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(username!, password!);

    const accountPage = new AccountPage(page);
    await accountPage.open();
    await accountPage.openCreateAccount();

    const accountName = `Playwright Account ${Date.now()}`;
    await accountPage.createAccount({
      accountName,
      industry: 'Aerospace',
      numberEmployees: '25',
      description: 'Created by Playwright account automation',
    });

    await expect(page).toHaveURL(/\/crmsfa\/control\/viewAccount\?partyId=\d+/);
    await expect(page.getByText('Account Details', { exact: true })).toBeVisible();
    await expect(page.getByText(accountName, { exact: false })).toBeVisible();
    await expect(page.getByText('Aerospace', { exact: true })).toBeVisible();
    await expect(page.getByText('25', { exact: true })).toBeVisible();
    await expect(page.getByText('Created by Playwright account automation', { exact: true })).toBeVisible();

    await accountPage.openCreateAccountFromAccounts();
    await accountPage.submitEmptyAccountName();

    await expect(page).toHaveURL(/\/crmsfa\/control\/createAccount$/);
    await expect(page.getByText('The Following Errors Occurred:', { exact: true })).toBeVisible();
    await expect(page.getByText(/required parameter is missing.*accountName/i)).toBeVisible();
  });
});
