# BNK Chicken invoice desk — architecture

## Runtime

Static HTML served from the Webdev project. No framework, server, database or external runtime dependency is required. `index.html` provides the login gate and application shell, `styles.css` provides the design system, and `app.js` owns state, rendering and export actions.

## Data flow

1. On first load, `app.js` fetches seed CSV files from `data/`.
2. Parsed datasets are saved to `localStorage` under `bnk_chicken_invoice_desk_v1`.
3. On future loads, localStorage is the source of truth so staff edits survive refreshes.
4. The CSV data centre edits the active dataset, imports a replacement CSV, or exports the dataset back to a portable CSV file.
5. The document builder reads clients/products/company/settings from the active state and writes history records into `invoices`.

## Datasets

- `company.csv`: key/value company identity, VAT, banking, terms and footer fields.
- `clients.csv`: client IDs, names, contacts, addresses and notes.
- `products.csv`: product IDs/SKUs, descriptions, VAT eligibility and prices.
- `invoices.csv`: saved document summary plus serialized `itemsJson` line items.
- `settings.csv`: numbering prefix/counter, default document type, currency and price basis.

## Extension seam

The UI calls `loadData`, `persist`, `saveDocument`, `downloadCSV` and `importCSV` as small adapters. A future backend can replace those functions with authenticated API calls while preserving the document view and CSV field model.
