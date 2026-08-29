# ShopMart — Complete Version

This package contains the completed Next.js project, including products from the Route E-Commerce API, search and filters, categories, brands, product details, cart, account pages, and checkout.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify the production build

```bash
npm run build
```

## Upload to GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Complete ShopMart ecommerce website"
git branch -M main
git remote add origin https://github.com/n3ma-ma7moud/final-project.git
git push -u origin main --force-with-lease
```

If the repository remote already exists, use:

```bash
git remote set-url origin https://github.com/n3ma-ma7moud/final-project.git
git push -u origin main
```

## Deploy with Vercel

Import the GitHub repository in Vercel. Vercel detects Next.js automatically; no custom build settings are required.
