# GitHub and Vercel deployment

Repository: https://github.com/shriya5752/little-internet-museum (private).

Production website: https://little-internet-museum.vercel.app . GitHub reports the Vercel deployment of source commit `fa636ce6b9779487748fafc2fcff0af4cc0c0609` as successful.

The repository contains the working Next.js project. Vercel builds the project root directly, using `npm ci` and `npm run build`, with Node.js 22. No API keys or production environment variables are required for the current museum features. Keep the default Next.js output settings; do not point Vercel at the separate `publishing/` checkout or `out/`.

The `main` branch is the production branch. Git integration is connected, so pushing `main` triggers a production deployment. Other branches and pull requests can receive preview deployments. Saving a file locally does not publish it.

`.github/workflows/verify.yml` checks catalog tests, lint and the production build for pushes to `main` and pull requests. Vercel also reports its own deployment status on GitHub.

Use the production Vercel URL for sharing. The previously created TinyURL points to the earlier Sites deployment and does not automatically follow the hosting migration. The earlier deployment history is retained in `docs/publishing.md`.

The original Stitch references are preserved in GitHub. `.vercelignore` excludes them and the generated publishing checkout from CLI deployments. Existing image credits and source notes remain available in the repository; images and fonts used by the museum remain under `public/`.

Saved artifacts and drafts are browser-local and belong to their website origin. Existing visitors' saved items at the Sites hostname do not automatically move to the new Vercel hostname.
