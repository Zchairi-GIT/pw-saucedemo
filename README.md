# pw-saucedemo

![Playwright Tests](https://github.com/<username>/pw-saucedemo-<NIM>/actions/workflows/playwright.yml/badge.svg)

Test E2E aplikasi [Swag Labs](https://www.saucedemo.com) dengan Playwright (JavaScript),
Page Object Model, custom fixture, data-driven test, dan CI GitHub Actions (Chromium, Firefox, WebKit).

## Menjalankan test di lokal

```bash
npm ci
npx playwright install
npx playwright test                      # semua browser
npx playwright test --project=chromium   # satu browser
npx playwright test --ui                 # UI mode
npx playwright show-report               # buka HTML report
```

Password opsional lewat environment variable `SAUCE_PASSWORD` (default `secret_sauce`).

## Struktur folder

```
pages/      Page Object (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/      fixtures.js, login, checkout, keranjang, problem-user, dan test awal
.github/workflows/playwright.yml   Workflow CI (matrix 3 browser)
playwright.config.js               Konfigurasi Playwright
```

## CI

Workflow berjalan pada setiap push ke `main` dan setiap pull request. HTML report
tiap browser tersimpan sebagai artefak `playwright-report-<browser>`.
`SAUCE_PASSWORD` diambil dari GitHub Secret.

## Catatan

`tests/problem-user.spec.js` memakai `test.fail()` untuk `problem_user`
karena bug aplikasinya memang disengaja (lihat laporan bug).
