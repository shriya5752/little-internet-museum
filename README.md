# The Little Internet Museum

A Windows 98-inspired collection of 15 real websites, with search, themed rooms, saved artifacts, draggable exhibit dialogs, and discovery trails.

Live website: [little-internet-museum.vercel.app](https://little-internet-museum.vercel.app).

Deployed on Vercel from this GitHub repository. The original Stitch references are preserved in `stitch-reference/`. Saved items and notebook drafts are local to each visitor's browser.

Built with Next.js App Router, React, TypeScript, and Tailwind CSS.

Source repository: [shriya5752/little-internet-museum](https://github.com/shriya5752/little-internet-museum) (private). See [deployment details](docs/vercel-deployment.md) for the GitHub-to-Vercel workflow.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Museum fonts and website preview images are stored locally in `public/`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Checks

```bash
npm test
npm run lint
npm run build
```

## Hosting

The public site is hosted on Vercel. Push changes to `main` to trigger a new production deployment. After a successful deployment, updates appear at the same live URL. Saving files locally does not publish them.

GitHub Actions runs the catalog tests, lint, and production build for pushes to `main` and pull requests. Vercel builds the original Next.js project from the repository root; the separate `publishing/` copy is not used for Vercel deployments.
