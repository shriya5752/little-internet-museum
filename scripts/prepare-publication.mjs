import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const destination = path.join(root, "publishing", "the-little-internet-museum");
const projectId = "appgprj_6b3104974f388191b77818254edf0464";
const origin = "https://the-little-internet-museum.jazzymyrrh4096.chatgpt.site";
mkdirSync(destination, { recursive: true });

// Explicit allowlist: no Git history, environment files, credentials, or Stitch references.
for (const entry of ["app", "public", "tests", "docs", "package.json", "package-lock.json", "tsconfig.json", "postcss.config.mjs", "eslint.config.mjs", "AGENTS.md", ".gitignore"]) {
  cpSync(path.join(root, entry), path.join(destination, entry), { recursive: true });
}

writeFileSync(path.join(destination, "next.config.ts"), `import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
};
export default nextConfig;
`);
const route = path.join(destination, "app", "exhibits", "[slug]", "page.tsx");
writeFileSync(route, 'export const dynamicParams = false;\n' + readFileSync(route, "utf8"));
mkdirSync(path.join(destination, ".openai"), { recursive: true });
const manifestPath = path.join(destination, ".openai", "hosting.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
if (manifest.project_id && manifest.project_id !== projectId) throw new Error("Publishing checkout belongs to another Site.");
writeFileSync(manifestPath, JSON.stringify({ ...manifest, project_id: projectId, static: { directory: "out" } }, null, 2) + "\n");
writeFileSync(path.join(destination, "app", "robots.ts"), `import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "${origin}/sitemap.xml" };
}
`);
writeFileSync(path.join(destination, "app", "sitemap.ts"), `import type { MetadataRoute } from "next";
import { exhibits } from "./exhibits";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/rooms/", "/archive/", "/curators-notes/", "/rabbit-hole/", ...exhibits.map(({ slug }) => "/exhibits/" + slug + "/")]
    .map((route) => ({ url: "${origin}" + route }));
}
`);
writeFileSync(path.join(destination, "README.md"), `# The Little Internet Museum\n\nPublic static Next.js publishing source. Prepared from the working museum project using scripts/prepare-publication.mjs.\n\nRun npm ci and npm run build to regenerate out/. Browser-local saves and drafts require no server or API keys.\n\nProject: ${projectId}\nOrigin: ${origin}\n`);
console.log(JSON.stringify({ destination, projectId, originalProjectChanged: false }));
