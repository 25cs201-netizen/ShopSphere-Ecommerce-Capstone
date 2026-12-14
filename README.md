# ShopSphere — Product Catalog Capstone

A responsive e-commerce-style product catalog built with HTML, CSS and vanilla JavaScript ES modules.

## Features
- Modular project structure (`products.js`, `router.js`, `app.js`)
- Client-side routing with the History API
- Product catalog with search, category filtering and price sorting
- Product detail pages
- Shopping cart with quantity controls and `localStorage` persistence
- Responsive layout, accessible labels, lazy-loaded product images
- Deployment configuration for Netlify and Vercel

## Run locally
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if you do not have it.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Browse Home, Products, a product detail page and Cart.

> This is a frontend demo. Checkout is simulated; it does not process real payments or store customer data.

## Deploy
### Netlify
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select this repository.
4. Build command: leave blank. Publish directory: `.`.
5. Deploy.

### Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset: **Other**.
3. Build command: leave blank. Output directory: `.`.
4. Deploy.

The included `netlify.toml` and `vercel.json` route unknown paths to `index.html` so client-side routes work after refresh.

## Project structure
```text
ShopSphere-Capstone/
├── index.html
├── style.css
├── README.md
├── netlify.toml
├── vercel.json
└── js/
    ├── app.js
    ├── products.js
    └── router.js
```

## Customization
Edit the product list in `js/products.js` to add or update products. Prices are displayed in Indian rupees.
