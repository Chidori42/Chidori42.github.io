# Abdellatif El Fagrouch — Interactive CV Portfolio

Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS. It is deployed to GitHub Pages at [abdellatif-alpha.vercel.app/](https://abdellatif-alpha.vercel.app/).

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

## Production build

```sh
bun run build
```

## Contact form

The contact form submits through FormSubmit to the address in `src/data/cvData.ts`. FormSubmit requires email confirmation the first time the form is used; confirm that message before expecting submissions to arrive.
