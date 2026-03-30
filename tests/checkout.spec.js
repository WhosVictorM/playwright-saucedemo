// tests/checkout.spec.js
// Funcionalidade: Checkout
// Referência Gherkin: features/checkout.feature

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

test.describe('Funcionalidade: Checkout', () => {

  // Hook: fazer login e adicionar produto ao carrinho antes de cada teste
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(VALID_USER, VALID_PASS);
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCartByIndex(0);
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(`${BASE_URL}/cart.html`);
  });

  // Cenário: Finalizar compra com sucesso
  test('Finalizar compra com sucesso', async ({ page }) => {
    // Dado que eu estou autenticado e tenho produtos no carrinho (feito no beforeEach)
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Quando eu clico em Checkout
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(`${BASE_URL}/checkout-step-one.html`);

    // E preencho os dados e clico em Continue
    await checkoutPage.fillShippingInfo('João', 'Silva', '12345-678');
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL(`${BASE_URL}/checkout-step-two.html`);

    // E clico em Finish
    await checkoutPage.clickFinish();

    // Então a mensagem de pedido concluído é exibida
    const isComplete = await checkoutPage.isOrderComplete();
    expect(isComplete).toBe(true);
    const message = await checkoutPage.getCompleteMessage();
    expect(message).toContain('Thank you for your order!');
  });

  // Cenário: Tentar finalizar checkout sem preencher o nome
  test('Tentar finalizar checkout sem preencher dados', async ({ page }) => {
    // Dado que eu estou autenticado e tenho produtos no carrinho (feito no beforeEach)
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Quando eu clico em Checkout e Continue sem preencher dados
    await cartPage.proceedToCheckout();
    await checkoutPage.clickContinue();

    // Então uma mensagem de erro de campo obrigatório é exibida
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  // Cenário: Tentar finalizar checkout sem preencher o sobrenome
  test('Tentar finalizar checkout sem sobrenome', async ({ page }) => {
    // Dado que eu estou autenticado e tenho produtos no carrinho (feito no beforeEach)
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Quando eu clico em Checkout, preencho apenas o nome e clico em Continue
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('João', '', '');
    await checkoutPage.clickContinue();

    // Então uma mensagem de erro de sobrenome obrigatório é exibida
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Last Name is required');
  });

  // Cenário: Verificar resumo do pedido antes de finalizar
  test('Verificar resumo do pedido antes de finalizar', async ({ page }) => {
    // Dado que eu estou autenticado e tenho produtos no carrinho (feito no beforeEach)
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Quando eu preencho os dados e clico em Continue
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('Maria', 'Santos', '54321-000');
    await checkoutPage.clickContinue();

    // Então eu visualizo o resumo com o valor total do pedido
    const isOnStepTwo = await checkoutPage.isOnCheckoutStepTwo();
    expect(isOnStepTwo).toBe(true);
    const total = await checkoutPage.getTotalAmount();
    expect(total).toContain('Total:');
  });

});
