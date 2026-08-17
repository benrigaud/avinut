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