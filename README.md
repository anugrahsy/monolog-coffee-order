# Monolog Coffee Order App

A mobile-first web application for Monolog Coffee, built with Next.js and Tailwind CSS.

## Features

- **Mobile First Design**: Optimized for mobile experience.
- **Product Catalog**: Categorized menu with search functionality.
- **Promo System**:
  - Automatic product discounts.
  - Promo code support (e.g., `MONOLOG10`, `HEMAT20`).
- **Cart Management**:
  - Add/remove items.
  - Minimum order requirement (Rp 50.000).
- **Checkout**:
  - Order summary.
  - Delivery details (Address, Maps Link).
  - QRIS Payment information.
  - Direct WhatsApp ordering with formatted message.

## Getting Started

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Run the development server**:

    ```bash
    npm run dev
    ```

3.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Managing Data

The product menu is stored in `src/data/products.json`. You can edit this file to update prices, add new items, or change categories.

### Promo Codes

Promo codes are currently hardcoded in `src/context/CartContext.tsx`. You can add more codes in the `availablePromos` array.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Font**: Outfit (Google Fonts)
