// tests/carrinho.spec.js
// Funcionalidade: Carrinho de Compras
// Referência Gherkin: features/carrinho.feature

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

test.describe('Funcionalidade: Carrinho de Compras', () => {

  // Hook: fazer login antes de cada teste
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(VALID_USER, VALID_PASS);
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  });

  // Cenário: Adicionar um produto ao carrinho
  test('Adicionar um produto ao carrinho', async ({ page }) => {
    // Dado que eu estou autenticado no sistema (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu adiciono o primeiro produto ao carrinho
    await inventoryPage.addProductToCartByIndex(0);

    // Então o contador do carrinho exibe "1"
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(1);
  });

  // Cenário: Adicionar múltiplos produtos ao carrinho
  test('Adicionar múltiplos produtos ao carrinho', async ({ page }) => {
    // Dado que eu estou autenticado no sistema (feito no beforeEach)
    const inventoryPage = new InventoryPage(page);

    // Quando eu adiciono dois produtos ao carrinho
    await inventoryPage.addProductToCartByIndex(0);
    await inventoryPage.addProductToCartByIndex(1);

    // Então o contador do carrinho exibe "2"
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(2);
  });

  // Cenário: Remover produto do carrinho
  test('Remover produto do carrinho', async ({ page }) => {
    // Dado que eu estou autenticado e adicionei um produto ao carrinho
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCartByIndex(0);
    expect(await inventoryPage.getCartCount()).toBe(1);

    // Quando eu acesso o carrinho e removo o produto
    await inventoryPage.goToCart();
    const cartPage = new CartPage(page);
    await expect(page).toHaveURL(`${BASE_URL}/cart.html`);
    await cartPage.removeItemByIndex(0);

    // Então o carrinho fica vazio
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(0);
  });

  // Cenário: Continuar comprando a partir do carrinho
  test('Continuar comprando a partir do carrinho', async ({ page }) => {
    // Dado que eu estou autenticado e adicionei um produto ao carrinho
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCartByIndex(0);

    // Quando eu acesso o carrinho e clico em "Continue Shopping"
    await inventoryPage.goToCart();
    const cartPage = new CartPage(page);
    await cartPage.continueShopping();

    // Então eu sou redirecionado para a página de produtos
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  });

});
