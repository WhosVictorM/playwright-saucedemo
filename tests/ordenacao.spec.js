// tests/ordenacao.spec.js
// Funcionalidade: Ordenação de Produtos
// Referência Gherkin: features/ordenacao.feature

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

test.describe('Funcionalidade: Ordenação de Produtos', () => {

  // Hook: fazer login antes de cada teste
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(VALID_USER, VALID_PASS);
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  });

  // Cenário: Ordenar produtos de A a Z
  test('Ordenar produtos de A a Z', async ({ page }) => {
    // Dado que eu estou autenticado e na página de produtos (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu seleciono a ordenação "Nome (A a Z)"
    await inventoryPage.sortBy('az');

    // Então os produtos são exibidos em ordem alfabética crescente
    const names = await inventoryPage.getAllProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  // Cenário: Ordenar produtos de Z a A
  test('Ordenar produtos de Z a A', async ({ page }) => {
    // Dado que eu estou autenticado e na página de produtos (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu seleciono a ordenação "Nome (Z a A)"
    await inventoryPage.sortBy('za');

    // Então os produtos são exibidos em ordem alfabética decrescente
    const names = await inventoryPage.getAllProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  // Cenário: Ordenar produtos por menor preço
  test('Ordenar produtos por menor preço', async ({ page }) => {
    // Dado que eu estou autenticado e na página de produtos (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu seleciono a ordenação "Preço (menor para maior)"
    await inventoryPage.sortBy('lohi');

    // Então os produtos são exibidos do mais barato para o mais caro
    const prices = await inventoryPage.getAllProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  // Cenário: Ordenar produtos por maior preço
  test('Ordenar produtos por maior preço', async ({ page }) => {
    // Dado que eu estou autenticado e na página de produtos (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu seleciono a ordenação "Preço (maior para menor)"
    await inventoryPage.sortBy('hilo');

    // Então os produtos são exibidos do mais caro para o mais barato
    const prices = await inventoryPage.getAllProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

});
