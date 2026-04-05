import { test, expect } from '@playwright/test';
import { LoginPage } from './Login.js'; // Важно: добавь .js в конце


test('Full Cycle: API check then UI login', async ({ page, request }) => {
    // 1. Сначала бэкенд
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    
    // 2. Если API вернуло не то, что надо - кидаем ошибку
    if (data.userId !== 1) {
        throw new Error('API данные неверны!');
    }

    // 3. Если всё ок, идем в UI
    await page.goto('https://www.saucedemo.com/');
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    
});