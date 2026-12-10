const {test, expect} = require('@playwright/test');

test('Browser Context Playwright test',async ({browser})=>
{
    test.setTimeout(120_000);
    //const userName= page.locator('#username');
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    await expect(page).toHaveURL(/\/angularpractice\/shop\/?$/);
    await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();

    await page.locator('a.nav-link.btn.btn-primary').click();
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
    await expect(page.getByText('iphone X', { exact: true })).toBeVisible();

    const products = ['iphone X', 'Samsung Note 8', 'Nokia Edge', 'Blackberry'];
    for (const product of products) {
        const productCard = page.locator('.card').filter({
            has: page.getByText(product, { exact: true }),
        });
        await expect(productCard).toHaveCount(1);
        await productCard.getByRole('button', { name: 'Add' }).click();
    }

    await page.locator('a.nav-link.btn.btn-primary').click();
    for (const product of products) {
        await expect(page.getByRole('row', { name: new RegExp(product, 'i') })).toBeVisible();
    }

    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.locator('#country').pressSequentially('India');
    await expect(page.locator('#country')).toHaveValue('India');
    await page.locator('label[for="checkbox2"]').click();
    await expect(page.locator('#checkbox2')).toBeChecked();
    await page.getByRole('button', { name: 'Purchase' }).click();

    const successAlert = page.locator('.alert-success');
    await expect(successAlert).toBeVisible();
    await expect(successAlert).toContainText(
        'Thank you! Your order will be delivered in next few weeks'
    );

    await page.goto('https://rahulshettyacademy.com/angularpractice/shop');
    await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
    const categories = ['Category 1', 'Category 2', 'Category 3'];
    for (const [index, category] of categories.entries()) {
        if (index > 0) {
            await page.getByRole('link', { name: 'Shop', exact: true }).click();
            await expect(page).toHaveURL(/\/angularpractice\/shop\/?$/);
        }

        await page.getByRole('link', { name: category, exact: true }).click();
        await expect(page).toHaveURL(/\/angularpractice\/#?$/);
        await expect(page.getByRole('heading', { name: 'Protractor Tutorial' })).toBeVisible();
        await expect(page.locator('form')).toBeVisible();

        const submitButton = page.getByRole('button', { name: 'Submit' });
        await submitButton.scrollIntoViewIfNeeded();
        await expect(submitButton).toBeInViewport();
    }

    const form = page.locator('form');
    await form.locator('input[name="name"]').fill('Neha');
    await form.locator('input[name="email"]').fill('student@example.com');
    await form.locator('#exampleInputPassword1').fill('TestPass123!');
    await form.locator('#exampleCheck1').check();
    await form.locator('#exampleFormControlSelect1').selectOption({ label: 'Female' });
    await form.locator('#inlineRadio1').check();
    await form.locator('input[name="bday"]').fill('1995-01-15');

    await form.getByRole('button', { name: 'Submit' }).click();

    const formSuccessAlert = page.locator('.alert-success');
    await expect(formSuccessAlert).toBeVisible();
    await expect(formSuccessAlert).toContainText('The Form has been submitted successfully');
});
