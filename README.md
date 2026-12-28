# The Little Internet Museum

A Windows 98-inspired collection of 15 real websites, with search, themed rooms, saved artifacts, draggable exhibit dialogs, and discovery trails.

Live website: [The Little Internet Museum](https://the-little-internet-museum.jazzymyrrh4096.chatgpt.site).

Short sharing link: [tinyurl.com/littlewebmuseum](https://tinyurl.com/littlewebmuseum).

See [publishing details](docs/publishing.md) for the separate static deployment workflow. The original Stitch references remain unchanged. Saved items and notebook drafts are local to each visitor's browser.

Built with Next.js App Router, React, TypeScript, and Tailwind CSS.

Source repository: [shriya5752/little-internet-museum](https://github.com/shriya5752/little-internet-museum) (private). See [GitHub and Vercel setup](docs/vercel-deployment.md) for automatic deployment configuration. The existing live site remains available during migration.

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

After generating and building the publishing copy, run `node --test tests/publication.test.mjs` to check its exported pages and assets.

## Hosting

The public site is hosted through Sites. Its registered project and deployment identifiers are recorded in [docs/publishing.md](docs/publishing.md).

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
