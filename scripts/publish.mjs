// Copies the Vite build (dist/) to the repo root, which GitHub Pages serves
// from the main branch. Run with: npm run deploy
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");

if (!existsSync(join(dist, "index.html"))) {
  console.error("dist/index.html not found - run `npm run build` first.");
  process.exit(1);
}

// Old hashed bundles would otherwise pile up in the repo.
rmSync(join(root, "assets"), { recursive: true, force: true });

for (const entry of readdirSync(dist)) {
  cpSync(join(dist, entry), join(root, entry), { recursive: true });
}

// Tell GitHub Pages not to run Jekyll over the files.
if (!existsSync(join(root, ".nojekyll"))) writeFileSync(join(root, ".nojekyll"), "");

console.log(`Published ${readdirSync(dist).join(", ")} to the repo root.`);
