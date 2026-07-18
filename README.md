# Brewhaus — Coffee Shop Landing Page

A modern, premium coffee shop landing page built with React, Vite, and Tailwind CSS.

## Stack
- React 18 (functional components + hooks only)
- Vite
- Tailwind CSS
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/    Reusable, presentational React components
  data/          Static content (menu, testimonials, features, etc.)
  App.jsx        Assembles all sections
  index.css      Tailwind directives + base styles
  main.jsx       React entry point
```

## Notes
- Color palette, spacing, and section order follow the original design brief exactly.
- All images are placeholder photos from Unsplash — swap the URLs in `src/data/*.js` with your own photography before shipping.
- The category filter on the Menu section and the mobile nav are the two pieces of local React state in the app; everything else is derived from the data files.
