import { test, expect } from '@playwright/test';
import { LoginPage } from './Login.js'; // Важно: добавь .js в конце

test('basic test with POM', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
});