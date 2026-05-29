# Lazy Loading Demo with React + Vite

A small React application built with Vite that demonstrates route-based lazy loading using `React.lazy`, `Suspense`, and `react-router`.

## What this project shows

- Route-based code splitting with `React.lazy`
- A shared `<Navbar />` and lazy-loaded page components
- `Suspense` fallback while route bundles load
- React Router v7 route configuration with `Component={...}` syntax

## Project structure

- `src/App.jsx` — main app component with `BrowserRouter`, `Navbar`, and lazy-loaded routes
- `src/main.jsx` — app entry point
- `src/components/Navbar.jsx` — navigation links for routes
- `src/pages/Home.jsx` — home page component
- `src/pages/About.jsx` — about page component
- `src/pages/Products.jsx` — products page component
- `src/pages/Contact.jsx` — contact page component
- `src/pages/Settings.jsx` — settings page component

## Lazy loading implementation

In `src/App.jsx`:

- Each page component is imported with `lazy(() => import('./pages/Name'))`
- The route tree is wrapped in `<Suspense fallback={<div>Loading...</div>}>`
- When a user navigates to a new route, only that page bundle is loaded on demand

Example:

```js
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))

<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route index Component={Home} />
    <Route path="/about" Component={About} />
  </Routes>
</Suspense>
```

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build for production

```bash
npm run build
npm run preview
```

## Dependencies

- `react`
- `react-dom`
- `react-router`
- `vite`
- `@vitejs/plugin-react`

## Notes

- Use the `Loading...` fallback to show a loading indicator while lazy-loaded pages are fetched.
- This pattern improves initial load time by splitting the app into route-specific chunks.
- You can extend the project by adding more pages, nested routes, or custom loading components.
