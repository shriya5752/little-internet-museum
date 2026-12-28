# GitHub and Vercel deployment

Repository: https://github.com/shriya5752/little-internet-museum (private).

The repository contains the working Next.js project. Vercel should build the project root directly, using `npm ci` and `npm run build`, with Node.js 22. No API keys or production environment variables are required for the current museum features. Keep the default Next.js output settings; do not point Vercel at the separate `publishing/` checkout or `out/`.

The `main` branch is the intended production branch. Once Git integration is connected, pushing `main` triggers a production deployment. Other branches and pull requests can receive preview deployments. Saving a file locally does not publish it.

`.github/workflows/verify.yml` checks catalog tests, lint and the production build for pushes to `main` and pull requests. These checks do not themselves grant Vercel access or configure automatic deployment; Vercel must be connected to this repository separately.

The existing Sites deployment and https://tinyurl.com/littlewebmuseum remain live during migration. The TinyURL still points to the Sites address; it does not automatically switch to a Vercel address. Record the verified production Vercel URL here once migration is complete.

The original Stitch references are preserved in GitHub. `.vercelignore` excludes them and the generated publishing checkout from CLI deployments. Existing image credits and source notes remain available in the repository; images and fonts used by the museum remain under `public/`.

Saved artifacts and drafts are browser-local and belong to their website origin. Existing visitors' saved items at the Sites hostname do not automatically move to the new Vercel hostname.
