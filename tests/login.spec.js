// tests/login.spec.js
// Funcionalidade: Login
// Referência Gherkin: features/login.feature

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

test.describe('Funcionalidade: Login', () => {

  // Cenário: Login com sucesso
  test('Login com sucesso', async ({ page }) => {
    // Dado que eu estou na página de login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // Quando eu digito o usuário e senha válidos e aperto Login
    await loginPage.login(VALID_USER, VALID_PASS);

    // Então a página de inventário de produtos é exibida
    const inventoryPage = new InventoryPage(page);
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
    await expect(inventoryPage.productTitle).toHaveText('Products');
  });

  // Cenário: Login com usuário inválido
  test('Login com usuário inválido', async ({ page }) => {
    // Dado que eu estou na página de login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // Quando eu digito usuário inválido e senha e aperto Login
    await loginPage.login('usuario_invalido', VALID_PASS);

    // Então uma mensagem de erro de credenciais inválidas é exibida
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match any user in this service');
  });

  // Cenário: Login com senha inválida
  test('Login com senha inválida', async ({ page }) => {
    // Dado que eu estou na página de login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // Quando eu digito usuário válido e senha errada e aperto Login
    await loginPage.login(VALID_USER, 'senha_errada');

    // Então uma mensagem de erro de credenciais inválidas é exibida
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match any user in this service');
  });

  // Cenário: Login com usuário bloqueado
  test('Login com usuário bloqueado', async ({ page }) => {
    // Dado que eu estou na página de login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // Quando eu digito o usuário bloqueado e aperto Login
    await loginPage.login('locked_out_user', VALID_PASS);

    // Então uma mensagem de erro de usuário bloqueado é exibida
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  // Cenário: Login com campos vazios
  test('Login com campos vazios', async ({ page }) => {
    // Dado que eu estou na página de login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    // Quando eu aperto Login sem preencher os campos
    await loginPage.loginButton.click();

    // Então uma mensagem de erro de campo obrigatório é exibida
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

});
