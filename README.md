# Avinut

A React + Vite storefront for Avinut, a bird nutrition brand. Includes a
homepage and a product page, built as static page components with no backend
— all product/content data lives inline in the components.

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) for dev server & bundling
- [React Router](https://reactrouter.com/) for client-side routing
- Plain CSS per component (no CSS framework) with a small set of shared
  design tokens (colors, fonts) in `src/index.css`
- [Oxlint](https://oxc.rs/) for linting

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Project structure

```
src/
  assets/fonts/         Grityle variable-weight font family (Thin – Black)
  components/           Shared layout components
    Header.jsx/css         Site header, nav, mobile menu
    Footer.jsx/css         Newsletter signup, site links, social icons
    Breadcrumbs.jsx/css    Breadcrumb trail (used on the product page)
    OfferBar.jsx/css       Top promo bar ("Free Shipping...")
    Button.jsx/css         Shared button (variants: blue, black, green, outline)
    sections/            Page sections composed into pages/
      Hero.jsx/css            Homepage hero
      CategoryCards.jsx/css   "Shop by Category" cards
      Testimonials.jsx/css    Customer review carousel
      BestSellers.jsx/css     Product carousel
      ProductDetails.jsx/css  Product page main content (gallery, price, options)
  hooks/
    useInView.js          IntersectionObserver hook used to trigger
                          scroll-reveal fade-in animations once per element
  pages/
    Home.jsx              Hero + CategoryCards + Testimonials + BestSellers
    Product.jsx            Breadcrumbs + ProductDetails + Testimonials + BestSellers
  App.jsx                 Routes: "/" -> Home, "/product" -> Product
  index.css               Font-face declarations, color/font CSS variables,
                          global element resets
public/
  images/                 Logo, product photos, hero image, icons
  icons.svg               Sprite sheet for a few misc icons (unused in app UI)
```

## Conventions

- **Layout width**: header, hero, and most sections share a `1100px` centered
  container (`.header__container`, `.hero__container`,
  `.categories__container`, etc.) so content lines up across the page.
- **Icons**: most icons are plain SVG files in `public/images/icons/`,
  recolored per-use with `mask-image` + `background-color` rather than
  baking a color into the SVG file.
- **Scroll reveal**: sections use the `useInView` hook to add an
  `is-visible` class once they scroll into the viewport; the actual
  fade/translate animation is a CSS transition gated on that class.
- **Colors/fonts**: defined once as CSS custom properties in `src/index.css`
  (`--color-*`, `--font-heading`, `--font-body`) — components reference
  those rather than hardcoding values.
