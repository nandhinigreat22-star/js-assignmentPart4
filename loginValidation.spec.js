
const { test, expect } = require('@playwright/test');

test.describe('Login Validation Tests', () => {

    // TEST 1: Both fields empty
    test('Verify error message when both fields are empty', async ({ page }) => {

        await page.goto('https://freelance-learn-automation.vercel.app/login');

        await page.locator('button[type="submit"]').click();

        await expect(
            page.getByText('Email and Password is required')
        ).toBeVisible();

        console.log('Test 1 Passed: Both fields empty validation');
    });


    // TEST 2: Email only
    test('Verify error message when password is empty', async ({ page }) => {

        await page.goto('https://freelance-learn-automation.vercel.app/login');

        await page.locator('input[type="email"]').fill('sibi@gmail.com');

        await page.locator('button[type="submit"]').click();

        await expect(
            page.getByText('Password is required')
        ).toBeVisible();

        console.log('Test 2 Passed: Password required validation');
    });


    // TEST 3: Password only
    test('Verify error message when email is empty', async ({ page }) => {

        await page.goto('https://freelance-learn-automation.vercel.app/login');

        await page.locator('input[type="password"]').fill('sibi@gmail.com');

        await page.locator('button[type="submit"]').click();

        await expect(
            page.getByText('Email is required')
        ).toBeVisible();

        console.log('Test 3 Passed: Email required validation');
    });


    // TEST 4: Invalid credentials
    test('Verify login is not successful with invalid credentials', async ({ page }) => {

        await page.goto('https://freelance-learn-automation.vercel.app/login');

        await page.locator('input[type="email"]')
            .fill('invaliduser123@gmail.com');

        await page.locator('input[type="password"]')
            .fill('wrongpassword123');

        await page.locator('button[type="submit"]').click();

        await expect(page).toHaveURL(/\/login$/);

        await expect(
            page.locator('input[type="email"]')
        ).toBeVisible();

        await expect(
            page.locator('input[type="password"]')
        ).toBeVisible();

        console.log('Test 4 Passed: Invalid credentials did not allow login');
    });

});
