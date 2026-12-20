// After `vite build`: give each page its own static HTML file so GitHub Pages serves
// /groceries/ and /finance/ directly (with their own title, description and canonical URL
// for search engines and link previews), and add a 404.html for unknown addresses.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "..", "dist");
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const SITE = "https://valu-app.com";

const pages = [
  {
    route: "groceries",
    title: "Valu Groceries — Private shopping lists in your Google Drive",
    description:
      "Valu Groceries makes the shopping list effortless and shows what you buy over time. Free, private, and kept in a Google Sheet in your own Drive.",
    ogTitle: "Valu Groceries — A clearer picture of what you buy",
  },
  {
    route: "finance",
    title: "Valu Finance — A clearer picture of where you stand",
    description:
      "Valu Finance brings accounts, income, expenses and balances into one calm view. Free, private, and kept in a Google Sheet in your own Drive.",
    ogTitle: "Valu Finance — A clearer picture of where you stand",
  },
  {
    route: "privacy",
    title: "Privacy policy — Valu",
    description: "How Valu Groceries and Valu Finance handle your information: your data stays in your own Google Drive, and Valu keeps no database of it.",
    ogTitle: "Valu privacy policy",
  },
  {
    route: "terms",
    title: "Terms of use — Valu",
    description: "The terms for using the Valu website and the free Valu Groceries and Valu Finance apps.",
    ogTitle: "Valu terms of use",
  },
];

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`postbuild: could not find ${label} in index.html`);
  return html.replace(pattern, replacement);
}

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const page of pages) {
  const url = `${SITE}/${page.route}/`;
  let html = base;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`, "<title>");
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`, "description");
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, "canonical");
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, "og:url");
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escape(page.ogTitle)}$2`, "og:title");
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escape(page.description)}$2`, "og:description");
  fs.mkdirSync(path.join(dist, page.route), { recursive: true });
  fs.writeFileSync(path.join(dist, page.route, "index.html"), html);
}

// 404 page: same app (it shows the "page not found" view), kept out of search results.
let notFound = base;
notFound = replaceOnce(notFound, /<title>[^<]*<\/title>/, "<title>Page not found — Valu</title>", "<title>");
notFound = replaceOnce(notFound, /\s*<link rel="canonical" href="[^"]*" \/>/, "", "canonical");
notFound = notFound.replace("</title>", '</title>\n    <meta name="robots" content="noindex" />');
fs.writeFileSync(path.join(dist, "404.html"), notFound);

console.log(`postbuild: wrote ${pages.map((p) => p.route + "/index.html").join(", ")}, 404.html`);
