const { test, expect } = require('@playwright/test');

test('Student Registration page should open', async ({ page }) => {
  await page.goto('http://localhost:3000/index.html'
);

    await expect(
        page.getByRole('heading', { name: 'Student Registration Form' })
    ).toBeVisible();
});
test('Age should calculate automatically from DOB', async ({ page }) => {
    await page.goto('http://127.0.0.1:3000/index.html');

    await page.locator('#dob').fill('2006-11-06');

    await expect(page.locator('#age')).toHaveValue('20');
});