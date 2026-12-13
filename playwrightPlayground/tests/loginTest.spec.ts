import { test, expect } from '@playwright/test';


test('has login form components', async ({ page }) => {
  
  const email:string = 'john@example.com'

  await page.getByTestId('cd-login-email').fill(email);

  await expect(page).toHaveTitle('City service portal');
});

test('user can log in as citizen role', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel('Email').fill('john@example.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByTestId('cs-login-submit' ).click();

  await expect(page).toHaveURL('/dashboard');
});
