/**
 * prerender.mjs — Run after `vite build` to pre-render all routes to static HTML.
 *
 * Usage (from package.json):
 *   "build": "vite build && vite build --ssr src/entry-server.tsx && node prerender.mjs"
 *
 * This script:
 * 1. Reads the base index.html from dist/client/
 * 2. Uses the SSR build to render each route to HTML via renderToString
 * 3. Injects the rendered HTML + Helmet-managed <head> tags into the template
 * 4. Writes out dist/client/{route}/index.html for each route
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const clientDist = path.join(__dirname, "dist/client");
const ssrDist = path.join(__dirname, "dist/server");
const templatePath = path.join(clientDist, "index.html");

// Get all blog post routes dynamically from src/blogs/
const blogRoutes = fs.readdirSync(path.join(__dirname, "src/blogs"))
  .filter((file) => file.endsWith(".md"))
  .map((file) => `/blog/${file.replace(".md", "")}`);

// All routes to pre-render
const ROUTES = [
  "/",
  "/services",
  "/about",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  ...blogRoutes,
];

async function prerender() {
  const template = fs.readFileSync(templatePath, "utf-8");

  // Import the server-side render function from the SSR build
  // Use pathToFileURL for Windows compatibility (F:\ paths need file:// URL scheme)
  const ssrEntryUrl = pathToFileURL(path.join(ssrDist, "entry-server.js")).href;
  const { render } = await import(ssrEntryUrl);

  for (const route of ROUTES) {
    console.log(`Pre-rendering: ${route}`);

    try {
      const { html: appHtml, helmetContext } = await render(route);
      const helmet = helmetContext?.helmet;

      // Build the head tags injected by react-helmet-async
      const headTags = helmet
        ? [
            helmet.title?.toString() ?? "",
            helmet.meta?.toString() ?? "",
            helmet.link?.toString() ?? "",
          ].join("\n    ")
        : "";

      // Replace the placeholder in index.html with the rendered content
      let pageHtml = template
        .replace("<!--app-head-->", headTags)
        .replace("<!--app-html-->", appHtml);

      // Remove the generic <title>SwiftKlean...</title> from template head
      // since react-helmet-async injects the correct per-page one above
      pageHtml = pageHtml.replace(
        /<title>SwiftKlean[^<]*<\/title>/,
        ""
      );

      // Write to the correct file path
      // For root "/", write to dist/client/index.html (overwrite the template)
      // For other routes, create a subdirectory
      const routeDir =
        route === "/"
          ? clientDist
          : path.join(clientDist, ...route.slice(1).split("/")); // strip leading /, split nested paths

      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, "index.html"), pageHtml);

      console.log(`  ✓ Written to dist/client${route}/index.html`);
    } catch (err) {
      console.error(`  ✗ Failed to render ${route}:`, err.message);
      console.error(err.stack?.split('\n').slice(0,5).join('\n'));
    }
  }

  console.log("\n✅ Pre-rendering complete!");
}

prerender().catch(console.error);
