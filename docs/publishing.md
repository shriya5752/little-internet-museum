# Public museum deployment

Published on 27 December 2026 using the connected Sites host.

- Public URL: https://the-little-internet-museum.jazzymyrrh4096.chatgpt.site
- Free sharing link: https://tinyurl.com/littlewebmuseum — created with the owner's approval and verified in the browser to redirect to the public URL. This is a redirect, not a replacement hosting domain; update its destination if the hosted address changes.
- Audience: public; anyone with the URL can visit.
- Site ID: `appgprj_6b3104974f388191b77818254edf0464`
- First saved version: `appgprj_6b3104974f388191b77818254edf0464~appgver_19407247de7481919a507db1746461b2`
- First source commit: `afbee199c1376590be3f5556a297d7b93a0a95c3`
- Successful deployment: `appgdep_6b31061904408191b69754768b821d85`

## Working project and publishing copy

The existing Next.js project remains the source for editing. Its development/server configuration and `stitch-reference/` are unchanged by publication. The generated, separate publishing checkout is `publishing/the-little-internet-museum/`, excluded from the main repository by `.gitignore`.

`node scripts/prepare-publication.mjs` refreshes that copy from an explicit allowlist. It never copies environment files, credentials, the original Git history, or Stitch references. The publishing configuration exports static HTML with trailing-slash routes, local images without a server image optimizer, all 15 generated exhibit routes, a sitemap, and robots metadata. Browser interactions remain React components; saved items and drafts remain browser-local.

For future updates, edit the main project, prepare the copy, run its catalog tests and static build, and run `node --test tests/publication.test.mjs` from the main project. Use the Sites source helper and native version/deployment tools to push and publish to the **same Site ID**. Obtain fresh source credentials through the connector and pass them only through the helper's hidden stdin. Do not put credentials in scripts, Git remotes, environment examples, or documentation. Reuse an existing deployment while it is pending.

Local changes and ordinary Git commits do not automatically update the published website. A new saved version must be deployed. No domain purchase, database, analytics service, paid subscription, or account system was added.

## Verification

- 12 catalog tests passed in the publishing copy.
- Static production build and its TypeScript checks passed; all 15 exhibit pages generated.
- 3 publication tests passed, checking main routes, 404, exhibit URLs, actual preview files, and public sitemap/robots metadata.
- Source helper verified and pushed the source commit and packaged its matching deployment archive.
- Hosting service returned `succeeded` and the public URL.
- Opened the live public homepage in the browser and verified the museum title, 15 exhibits, original links, images, navigation, and rendered controls in its accessibility state.

Favorites on localhost do not transfer automatically to the public origin. Visitors' saved collections stay in their own browser; notebook drafts are not submissions to a backend.
