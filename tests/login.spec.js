// Importa as funções do Playwright
const { test, expect } = require('@playwright/test');

// Define o nome do teste
test('Login com sucesso', async ({ page }) => {
  
  // Abre o navegador nessa URL
  await page.goto('https://www.saucedemo.com');
  
  // Encontra o campo com id "user-name" e digita o valor
  await page.fill('#user-name', 'standard_user');
  
  // Encontra o campo com id "password" e digita o valor
  await page.fill('#password', 'secret_sauce');
  
  // Encontra o botão com id "login-button" e clica
  await page.click('#login-button');
  
  // Verifica se a URL mudou para a página de produtos
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('Login com senha incorreta', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', '123456');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});

test('Login com usuário bloqueado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'locked_out_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});