# Otomasi Pengujian Saucedemo dengan Playwright

![Playwright Tests](https://github.com/nurkamilah771-eng/pw-saucedemo-6304240031/actions/workflows/playwright.yml/badge.svg)

Proyek ini berisi test end-to-end (E2E) untuk aplikasi web [Swag Labs](https://www.saucedemo.com)
menggunakan Playwright, dengan pola Page Object Model dan integrasi GitHub Actions.

## Cara menjalankan test di lokal

1. Pasang dependensi:

   ```bash
   npm ci
   ```

2. Pasang browser Playwright:

   ```bash
   npx playwright install
   ```

3. Jalankan seluruh test:

   ```bash
   npx playwright test
   ```

4. Jalankan satu file atau satu browser saja:

   ```bash
   npx playwright test tests/login.spec.js
   npx playwright test --project=firefox
   ```

5. Buka laporan HTML:

   ```bash
   npx playwright show-report
   ```

## Struktur folder

```
pw-saucedemo/
├── .github/workflows/playwright.yml   # workflow CI (matrix chromium, firefox, webkit)
├── pages/                             # Page Object
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── fixtures.js                    # custom fixture
│   ├── login.spec.js                  # login data-driven
│   ├── checkout.spec.js
│   ├── keranjang-dan-urutan.spec.js   # Tugas 1
│   └── problem-user.spec.js           # Tugas 2
├── playwright.config.js
└── package.json
```

## CI/CD

Workflow GitHub Actions berjalan pada setiap push ke `main` dan setiap pull request.
Test dijalankan di tiga browser (Chromium, Firefox, WebKit) memakai `strategy.matrix`.
Password dibaca dari GitHub Secret `SAUCE_PASSWORD`, dan laporan HTML disimpan sebagai artefak.

## Bug yang diketahui (problem_user)

Test untuk `problem_user` ditandai `test.fail()` karena aplikasi memang memiliki bug:

- Dropdown pengurutan tidak berfungsi.
- Teks pada kolom Last Name masuk ke kolom First Name di form checkout.
- Semua produk menampilkan gambar yang sama.