import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { InventoryPage } from './pages/InventoryPage.js';

const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

test.describe('Saucedemo - POM tests', () => {
  test('TC1 - Iniciar sesión con credenciales válidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER, VALID_PASSWORD);

    await inventoryPage.expectLoaded();
  });

  test('TC2 - Cerrar sesión', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER, VALID_PASSWORD);
    await inventoryPage.expectLoaded();

    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('TC3 - Añadir producto al carrito', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER, VALID_PASSWORD);
    await inventoryPage.expectLoaded();

    await inventoryPage.addFirstProductToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
