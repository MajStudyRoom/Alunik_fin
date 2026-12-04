import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Browsers refuse to load external ES modules from a `file://` page because
 * module requests are subject to CORS, so double-clicking the built
 * `dist/index.html` shows an empty page. Inline the compiled JS and CSS into
 * the HTML at the end of the build: the same file then works both from a web
 * server and straight from the filesystem, while images/fonts stay alongside.
 */
function inlineEntryAssets(): Plugin {
  return {
    name: 'inline-entry-assets',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve(rootDir, 'dist');
      const htmlPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(htmlPath)) return;

      let html = fs.readFileSync(htmlPath, 'utf8');

      html = html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g, (tag) => {
        const href = tag.match(/\bhref="([^"]+)"/)?.[1];
        if (!href || !href.startsWith('./')) return tag;
        const cssPath = path.resolve(outDir, href.slice(2));
        if (!fs.existsSync(cssPath)) return tag;

        const css = fs
          .readFileSync(cssPath, 'utf8')
          // CSS lived in dist/assets, but is now inlined into dist/index.html.
          .replace(/url\((['"]?)\.\.\//g, 'url($1./')
          .replace(/url\((['"]?)\//g, 'url($1./');

        return `<style>${css}</style>`;
      });

      html = html.replace(
        /<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*><\/script>/g,
        (tag, src: string) => {
          if (!src.startsWith('./')) return tag;
          const jsPath = path.resolve(outDir, src.slice(2));
          if (!fs.existsSync(jsPath)) return tag;

          const js = fs
            .readFileSync(jsPath, 'utf8')
            .replace(/<\/script/gi, '<\\/script');

          // Inline modules are not fetched, so no CORS check is performed.
          return `<script type="module">${js}</script>`;
        },
      );

      fs.writeFileSync(htmlPath, html, 'utf8');
    },
  };
}

export default defineConfig(() => {
  return {
    // Relative base keeps the static build working from a sub-folder or
    // straight from the exported index.html.
    base: './',
    plugins: [react(), tailwindcss(), inlineEntryAssets()],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
  };
});
