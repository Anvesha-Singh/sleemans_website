# Sleemans Frontend

## Product catalogue from CSV

The product list is loaded from:

- `public/products.csv`

CSV parsing and mapping happen in:

- `src/lib/productCsv.js`

To update products on the website:

1. Replace or edit `public/products.csv` using your latest export.
2. Keep the same header row format.
3. Refresh the app (or restart `npm run dev` if needed).

Notes:

- Rows where `Display item at Checkout? (Yes/No)` is not `Yes` are ignored.
- Category filter buttons are generated from CSV `Category` values.
- Variant rows are supported. If a row has a blank `Item name` and a value in `Variations`, it is treated as a product variant under the previous named item.
