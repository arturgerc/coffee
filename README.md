# Brew Society

Brew Society is a premium coffee and lifestyle landing page built with Next.js, TypeScript, Tailwind CSS, and the App Router.

The brand concept blends specialty coffee, minimal coffee accessories, and streetwear-inspired merch into a modern, visually rich storefront experience.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Local SVG product illustrations
- Client-side shop filtering

## Features

- Premium responsive home page with a strong hero section
- Polished design-system feel with consistent containers, spacing, cards, shadows, and buttons
- CSS-built lifestyle mockups, subtle floating animations, and button shine micro-interactions
- Featured product cards with hover motion
- Lifestyle story, coffee ritual section, animated brand marquee, and final CTA
- `/shop` route with category filters for All, Coffee, Apparel, and Accessories
- Reusable `Button`, `SectionLabel`, and `ProductVisual` components

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
npm run build
```

## Project Structure

```text
app/
  page.tsx
  shop/page.tsx
components/
  Button.tsx
  CoffeeRitualSection.tsx
  FeaturedProducts.tsx
  FinalCTA.tsx
  Footer.tsx
  Hero.tsx
  LifestyleSection.tsx
  Marquee.tsx
  Navbar.tsx
  ProductCard.tsx
  ProductVisual.tsx
  SectionHeading.tsx
  SectionLabel.tsx
  ShopGrid.tsx
data/
  products.ts
lib/
  cn.ts
public/images/
  Local SVG product artwork
```
