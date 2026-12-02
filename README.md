# VERDANTIA — Premium Agricultural & Crop Protection E-Commerce

An editorial, luxury agricultural technology e-commerce platform built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** — tailored for **Pesticides, Agrochemicals, Fertilizers, Hybrid Seeds, and Precision Agricultural Equipment** across Bangladesh.

### 🌐 Live Website
**[Visit VERDANTIA Live →](https://rakibhjoy.github.io/VERDANTIA-Premium-Agricultural-Crop-Protection-E-Commerce/)**

---

## ✨ Key Features

- **Editorial Design System**: Agricultural palette (`#123D2B` Deep Forest Green, `#16794A` Emerald, `#65B84A` Fresh Green, `#F7F5EC` Warm Ivory, `#EDE9D9` Natural Cream, `#E6B94F` Golden Yellow) paired with **Cormorant Garamond**, **Plus Jakarta Sans**, and **JetBrains Mono**.
- **Cinematic Animations**: Curtain preloader, masked editorial text reveals, scroll-linked parallax photography, magnetic buttons, animated stat counters, smooth mega menu, and full `prefers-reduced-motion` accessibility support.
- **10 Agricultural Divisions**: Insecticides, Fungicides, Herbicides, Fertilizers, Organic Fertilizers, Plant Growth Regulators, Seeds, Crop Protection, Agricultural Equipment, and Gardening Products.
- **Agronomy-First Product Details**: Active ingredients, DAE Bangladesh registration numbers, calibrated dosages, crop compatibility, pre-harvest intervals (PHI), and mandatory pesticide safety stewardship notices.
- **Complete Shopping Flow**:
  - Live category, brand, price, and search filtering + autocomplete search overlay
  - Quick View modal, Wishlist, and slide-over Cart Drawer with free-delivery progress
  - Promo code support (`VERDANT10` for 10% off)
  - Multi-step Checkout supporting Bangladesh payments: **Cash on Delivery (COD)**, **bKash**, **Nagad**, and **Card Payment**
  - Customer Login/Registration, Account Dashboard, Order History, and live **Order Tracking** (sample ID: `VRD-2026-8412`)

---

## 🛠 Tech Stack

- **Frontend**: React 18, React Router v6 (`HashRouter` for GitHub Pages compatibility)
- **Styling**: Tailwind CSS 3
- **Motion**: Framer Motion 10
- **Icons**: Lucide React
- **Build Tool**: Vite 4

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🌐 Deploy to GitHub Pages

This project is pre-configured for **GitHub Pages** using relative asset paths (`base: './'`), `HashRouter`, and an automated GitHub Actions workflow in `.github/workflows/deploy.yml`.

### 1. Create a Repository on GitHub
Create a new public repository on GitHub (for example, `verdantia-agro`).

### 2. Connect Remote & Push `main`
```bash
git remote add origin https://github.com/rakibhjoy/VERDANTIA-Premium-Agricultural-Crop-Protection-E-Commerce.git
git push -u origin main
```

### 3. Enable GitHub Pages
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The **Deploy VERDANTIA to GitHub Pages** workflow will automatically build and publish your site to:
   `https://rakibhjoy.github.io/VERDANTIA-Premium-Agricultural-Crop-Protection-E-Commerce/`

---

## 📁 Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/images/                 # 12 bespoke 4K agricultural & studio images
├── src/
│   ├── components/                # Navbar, Footer, ProductCard, CartDrawer, QuickViewModal, MotionPrimitives
│   ├── context/StoreContext.jsx   # Cart, Wishlist, Auth, Orders & Toast state
│   ├── data/catalog.js            # Products, Categories, Brands, Crop Programs & Testimonials
│   └── pages/                     # Home, Shop, Categories, ProductDetail, CropSolutions, Brands,
│                                  # About, Contact, Cart, Checkout, Auth, Account, Wishlist, OrderTracking
└── vite.config.js
```

