import { test, expect, Page } from '@playwright/test';


async function loginWithCitizen(page:Page):Promise<void>{
        //login
    await page.goto('/login');
    await page.getByTestId('cs-prefill-citizen').click();
    await page.getByTestId('cs-login-submit').click();
}

test.describe('New request tests', () => {


test('New request creation', async ({ page }) => {

    await loginWithCitizen(page);
    //open new request page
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
});