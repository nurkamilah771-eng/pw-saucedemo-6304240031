import { test, expect, PASSWORD } from './fixtures.js';

// Data-driven: skenario yang sama dijalankan untuk dua user.
// Login lewat loginPage (bukan fixture loggedIn) karena user-nya berganti.
const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test.describe(`Skenario belanja: ${user}`, () => {
    test(`${user}: urutkan harga dari termurah`, async ({
      loginPage, inventoryPage,
    }) => {
      // Bug diketahui: pilihan urutan tidak diterapkan untuk problem_user
      test.fail(user === 'problem_user', 'BUG: urutan harga tidak berubah untuk problem_user');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test(`${user}: checkout sampai halaman Overview`, async ({
      page, loginPage, inventoryPage, cartPage, checkoutPage,
    }) => {
      // Bug diketahui: input Last Name masuk ke kolom First Name untuk problem_user
      test.fail(user === 'problem_user', 'BUG: Last Name masuk ke First Name, checkout tidak lanjut');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });
      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  });
}