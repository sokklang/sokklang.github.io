// Prints the site's one-page print layout to resume-<lang>.pdf for each language,
// using a locally installed Edge or Chrome. Run after `vite build` (npm run deploy does this).
// Writes to dist/ (for publishing) and src/public/ (so `npm run dev` can serve them too;
// without that, the dev server answers /resume-*.pdf with index.html).
// Override the browser with CHROME_PATH=/path/to/browser.
import { execFile } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve } from "node:path";
import { promisify } from "node:util";

// Async on purpose: a sync call would block the event loop and the local server below.
const run = promisify(execFile);

const LANGUAGES = ["en", "km", "zh"];
const dist = resolve(import.meta.dirname, "..", "dist");
const publicDir = resolve(import.meta.dirname, "..", "src", "public");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/microsoft-edge"
].filter(Boolean);

const browser = candidates.find((path) => existsSync(path));
if (!browser) {
  console.error("No Edge or Chrome found; set CHROME_PATH. Resume PDFs were not generated.");
  process.exit(1);
}
if (!existsSync(join(dist, "index.html"))) {
  console.error("dist/index.html not found - run `npm run build` first.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".txt": "text/plain",
  ".xml": "application/xml"
};

// Minimal static server for dist/.
const server = createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  let file = normalize(join(dist, urlPath));
  if (!file.startsWith(dist)) {
    response.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  response.end(readFileSync(file));
});

await new Promise((done) => server.listen(0, "127.0.0.1", done));
const { port } = server.address();
const profile = mkdtempSync(join(tmpdir(), "resume-pdf-"));

try {
  for (const language of LANGUAGES) {
    const output = join(dist, `resume-${language}.pdf`);
    rmSync(output, { force: true });
    await run(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=4000",
        `--print-to-pdf=${output}`,
        `http://127.0.0.1:${port}/?lang=${language}`
      ],
      { timeout: 60000, windowsHide: true }
    );

    if (!existsSync(output)) throw new Error(`Browser did not write ${output}`);
    const pages = Number(/\/Count (\d+)/.exec(readFileSync(output, "latin1"))?.[1] ?? 0);
    console.log(`resume-${language}.pdf: ${pages} page${pages === 1 ? "" : "s"}`);
    if (pages > 1) console.warn(`  Warning: resume-${language}.pdf is longer than one page.`);
    copyFileSync(output, join(publicDir, `resume-${language}.pdf`));
  }
} finally {
  server.close();
  rmSync(profile, { recursive: true, force: true });
}
