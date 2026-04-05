import { test, expect } from '@playwright/test';

test('Проверка API юзера', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // Проверяем статус
    expect(response.status()).toBe(200);
    
    // Получаем JSON
    const title = await response.json();
    
    // Проверяем данные
    expect(title.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
});