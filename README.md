# Abdellatif El Fagrouch — Portfolio

The site is a single-page React portfolio with English, French, and Arabic content. It uses the `GraphicPortfolio` experience as the only portfolio interface, with RTL layout for Arabic.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Google Analytics is optional. Set `VITE_GA_MEASUREMENT_ID` in `.env` or your deployment environment to enable it.

The GitHub Pages workflow builds and deploys the static site from `dist/`.
