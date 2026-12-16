# BNK Chicken invoice desk — requirements

## Product
A private, mobile-first internal invoice and receipt generator for BNK Chicken staff. The app is intentionally plain HTML, CSS and JavaScript and uses browser-local storage backed by editable CSV datasets.

## Required workflows

- Shared staff login gate (`staff` / `BNK2026!` for this functional prototype).
- Create Invoice or Receipt documents in South African Rand.
- Use VAT-exclusive product prices; VAT is optional and controlled by `company.csv`.
- Select existing clients and products from CSV-backed dropdowns.
- Edit client, product, company, settings and invoice history data in the CSV data centre.
- Import replacement CSV files and export current browser datasets as CSV.
- Save invoice/receipt history locally in the browser.
- Use the supplied BNK Chicken full logo on documents and the icon logo at the document footer.
- Print/save as PDF through the browser print dialog, download a Word-compatible `.doc`, open email, and open WhatsApp sharing.

## Seed defaults

- BNK Chicken, 9 Neil Str, The Reeds, Centurion, 0157.
- Phone `0722121162`; email `reetsang28@gmail.com`.
- No registration number, bank details, payment terms, footer text or VAT number by default.
- Suggested numbering: `BNK-YYYY-0001`.

## Deliberate prototype boundary

The login is browser-side and the persistence is browser-local. It is suitable for an internal prototype on one device/browser, not for secure shared multi-device accounting. A later backend can replace the local storage adapter, password gate and CSV replacement flow without changing the document model.
