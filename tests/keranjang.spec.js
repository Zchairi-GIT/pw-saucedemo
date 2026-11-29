// Tugas 1: hapus produk dari keranjang dan pengurutan
import { test, expect } from './fixtures.js';

test.describe('Keranjang & pengurutan', () => {
  test('hapus produk mengurangi badge keranjang sampai hilang', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('urutkan nama dari Z ke A', async ({ loggedIn, inventoryPage }) => {
    // Tunggu daftar produk tampil dulu, baru dibaca
    await expect(inventoryPage.itemNames).toHaveCount(6);
    const semula = await inventoryPage.itemNames.allTextContents();
    const diharapkan = [...semula].sort().reverse();

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.itemNames).toHaveText(diharapkan);
  });

  test('urutkan harga dari tertinggi ke terendah', async ({ loggedIn, inventoryPage }) => {
    await expect(inventoryPage.itemPrices).toHaveCount(6);
    const semula = await inventoryPage.itemPrices.allTextContents(); // ["$29.99", ...]
    const diharapkan = [...semula].sort(
      (a, b) => parseFloat(b.replace('$', '')) - parseFloat(a.replace('$', ''))
    );

    await expect(inventoryPage.itemPrices).toHaveCount(6);
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.itemPrices).toHaveText(diharapkan);
  });
});