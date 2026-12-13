//• Automate steps 1 and 2 of the New Request wizard with role-based locators only
//• Add a test that filters My Requests by status and checks every visible row has that status
//• List every locator you could not write with getByRole/getByLabel/getByText and the reason
//• Pull request; your reviewer checks there is no CSS or XPath without a written reason
//• Stretch: propose a list of data-testid attributes the portal developers should add, with priority

import { test, expect, Credentials } from '@playwright/test';


let loginUser = [
  {user: process.env.CITIZEN_EMAIL, passW: process.env.CITIZEN_PASSWORD},
  {user: process.env.CLERC_EMAIL, passW: process.env.CLERC_PASSWORD},
  {user: process.env.SUPERVISOR_EMAIL, passW: process.env.SUPERVISOR_PASSWORD},
  {user: process.env.FIELD_AGENT_EMAIL, passW: process.env.FIELD_AGENT_PASSWORD},
  {user: process.env.ADMINISTRATOR_EMAIL, passW: process.env.ADMINISTRATOR_PASSWORD}
];


test.describe('Different Roles Login', () => {

  for (const u of loginUser){
    test(`verify you can login with ${u.user}`, async ({ page }) => {
    await page.goto('/login');
      
    //set different user credentials for the test
    await page.getByPlaceholder('Enter your email').fill(u.user ?? '');
    await page.getByPlaceholder('Enter your password').fill(u.passW ?? '');
    await page.getByTestId('cs-login-submit').click();
    await page.getByLabel('City Services Portal');

    // open new request page
    // THE TEST FAILS ON THIS STEP FOR ALL USERS THAT ARE NOT CITIZENS
    await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
    
    //input test data
    await page.getByRole('textbox', { name: 'Request Title' }).fill('Test request title');
    await page.getByRole('textbox', { name: 'Description' }).fill('Description for a test of new request creation. This is a new request.');
    await page.getByTestId('cs-new-request-category').click();
    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
    await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-10');
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByRole('checkbox', { name: 'Is this an emergency Is this' }).check();
    
    //proceed to step 2
    await page.getByTestId('cs-new-request-wizard-next').click();
    
    //verify the wizard has proceeded to step 2
    await expect(page.getByRole('textbox', { name: 'Street Address' })).toBeVisible();
   
      });
    };
});