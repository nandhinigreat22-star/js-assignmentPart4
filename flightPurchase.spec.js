
const { test, expect } = require('@playwright/test');

test('Complete Flight Purchase on BlazeDemo', async ({ page }) => {

    // STEP 1: Open BlazeDemo
    await page.goto('https://blazedemo.com/');

    await page.locator('select[name="fromPort"]').selectOption('Boston');
    await page.locator('select[name="toPort"]').selectOption('New York');

    await expect(page.locator('select[name="fromPort"]')).toHaveValue('Boston');
    await expect(page.locator('select[name="toPort"]')).toHaveValue('New York');

    await page.getByRole('button', { name: 'Find Flights' }).click();

    console.log('Flight search completed successfully');

    // STEP 2: Select Lufthansa Flight
    const flightRow = page.locator('table tbody tr')
        .filter({ hasText: 'Lufthansa' });

    await expect(flightRow).toHaveCount(1);

    await flightRow.getByRole('button', {
        name: 'Choose This Flight'
    }).click();

    console.log('Lufthansa flight selected');

    // STEP 3: Verify Purchase Page
    await expect(page).toHaveURL(/purchase/);
    await expect(page).toHaveTitle(/purchase/i);

    console.log('Purchase page opened successfully');

    // STEP 4: Verify Flight Details
    const pageText = page.locator('body');

    const expectedDetails = [
        'Airline: United',
        'Flight Number: UA954',
        'Price: 400',
        'Arbitrary Fees and Taxes: 514.76',
        'Total Cost: 914.76'
    ];

    for (const detail of expectedDetails) {
        await expect(pageText).toContainText(detail);
        console.log('Verified:', detail);
    }

    // STEP 5: Enter Passenger Details
    await page.locator('input[name="inputName"]').fill('Playwright JS');
    await page.locator('input[name="address"]').fill('Bangalore');
    await page.locator('input[name="city"]').fill('Bangalore');
    await page.locator('input[name="state"]').fill('Karnataka');

    // STEP 6: Enter Payment Details
    await page.locator('select[name="cardType"]')
        .selectOption({ label: 'American Express' });

    await page.locator('input[name="creditCardNumber"]')
        .fill('556622337788');

    await page.locator('input[name="creditCardYear"]')
        .fill('2025');

    await page.locator('input[name="nameOnCard"]')
        .fill('Playwright By Microsoft');

    console.log('Passenger and payment details entered');

    // STEP 7: Verify Remember Me Checkbox
    const rememberMe = page.locator('#rememberMe');

    await rememberMe.check();
    await expect(rememberMe).toBeChecked();

    console.log('Remember Me checkbox verified');

    // STEP 8: Purchase Flight
    await page.getByRole('button', {
        name: 'Purchase Flight'
    }).click();

    await expect(page).toHaveURL(/confirmation/);

    console.log('Flight purchase completed successfully');

    // STEP 9: Verify Confirmation Page
    await expect(page.getByRole('heading')).toContainText(
        'Thank you for your purchase today!'
    );

    // STEP 10: Extract Actual Order ID
    const orderIdCell = page.locator('table tbody tr')
        .first()
        .locator('td')
        .nth(1);

    await expect(orderIdCell).not.toBeEmpty();

    const orderId = (await orderIdCell.innerText()).trim();

    expect(orderId).not.toBe('');
    expect(orderId).not.toBe('Id');

    console.log('Generated Order ID:', orderId);

    console.log('TASK 1 COMPLETED SUCCESSFULLY');

});

