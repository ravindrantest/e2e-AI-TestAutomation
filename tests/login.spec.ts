import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('authorized user can log in to LeafTaps', async ({ page }) => {
  const username = process.env.LEAF_USERNAME ?? process.env.LEAFTAPS_USERNAME;
  const password = process.env.LEAF_PASSWORD ?? process.env.LEAFTAPS_PASSWORD;

  expect(username, 'LEAF_USERNAME or LEAFTAPS_USERNAME must be set in .env or the environment').toBeTruthy();
  expect(password, 'LEAF_PASSWORD or LEAFTAPS_PASSWORD must be set in .env or the environment').toBeTruthy();

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(username!, password!);

  await expect(page.getByRole('heading', { name: /Welcome Demo Sales Manager/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  await expect(page.getByText('CRM/SFA', { exact: true })).toBeVisible();
});
