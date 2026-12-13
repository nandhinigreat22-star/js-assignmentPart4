
const { test, expect } = require('@playwright/test');

test('SauceDemo Login and Logout', async ({ page }) => {

    // STEP 1: Open SauceDemo Website
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveURL('https://www.saucedemo.com/');

    console.log('SauceDemo login page opened');

    // STEP 2: Enter Login Credentials
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // STEP 3: Click Login
    await page.locator('[data-test="login-button"]').click();

    // STEP 4: Verify Successful Login
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();

    console.log('Login successful');
    console.log('Inventory page verified');

    // STEP 5: Open Menu
    await page.locator('#react-burger-menu-btn').click();

    await expect(page.locator('#logout_sidebar_link')).toBeVisible();

    console.log('Menu opened successfully');

    // STEP 6: Click Logout
    await page.locator('#logout_sidebar_link').click();

    // STEP 7: Verify Logout
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    console.log('Logout successful');
    console.log('Login form verified');

    console.log('TASK 2 COMPLETED SUCCESSFULLY');

});
