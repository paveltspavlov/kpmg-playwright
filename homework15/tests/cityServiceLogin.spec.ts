import { test, expect } from '@playwright/test';

test.describe('Login', () => {

  test('verify login page loads', {tag: '@smoke' }, async ({ page }) => {

    await page.goto('/login');

    await expect(page.getByRole('heading', { name: 'City Service Login'}));
    
  });


  test('verify login page elements are visible', {tag: '@smoke' }, async ({ page }) => {
    //open login page
    await page.goto('/login');
    //assert if all page elements appear
    await page.getByTestId('cs-login-title');
    await page.getByTestId('cs-login-title');
    await page.getByTestId('cs-login-email');
    await page.getByTestId('cs-login-password');
    await page.getByTestId('cs-login-submit');
    await page.getByTestId('cs-demo-accounts-title');
    await page.getByRole('option', { name: 'Choose an account...' });
    await page.getByTestId('cs-prefill-citizen');
    await page.getByTestId('cs-prefill-clerk');
    await page.getByTestId('cs-prefill-supervisor');
    await page.getByTestId('cs-prefill-field-agent');
    await page.getByTestId('cs-prefill-administrator');
  
  });

  test('verify wrong credentials produce error message', {tag: '@smoke' }, async ({ page }) => {
    //open login page
    await page.goto('/login');
    
    //set test data
    await page.getByPlaceholder('Enter your email').fill('ivalid@abv.bg');
    await page.getByPlaceholder('Enter your password').fill('invalidPassword');
    await page.getByTestId('cs-login-submit').click();

    //assert if error message appears
    await page.getByText('Invalid email or password');
  });
});