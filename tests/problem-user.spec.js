import { test, expect, PASSWORD } from './fixtures.js';

// Skenario yang sama dijalankan untuk dua user (data-driven).
// Login lewat loginPage (bukan fixture loggedIn) karena user berganti-ganti.
const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test(`urutkan harga lalu checkout sampai Overview: ${user}`, async ({
    loginPage, inventoryPage, cartPage, checkoutPage, page,
  }) => {
    // Bug problem_user: urutan harga tidak berubah saat memilih "Price (low to high)".
    // Test ini DIHARAPKAN gagal untuk problem_user, jadi ditandai test.fail().
    test.fail(
      user === 'problem_user',
      'Bug diketahui: sort harga tidak berfungsi pada problem_user'
    );

    await loginPage.goto();
    await loginPage.login(user, PASSWORD);

    // Urutkan harga termurah
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    expect(harga).toEqual([...harga].sort((a, b) => a - b));

    // Belanja dan isi form checkout sampai halaman Overview
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation({
      firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
    });

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(inventoryPage.title).toHaveText('Checkout: Overview');
  });
}