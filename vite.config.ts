import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Strips the raw static-host fallback loader when Vite produces a built dist/index.html
      {
        name: 'strip-static-fallback-on-build',
        apply: 'build',
        transformIndexHtml(html: string): string {
          return html
            .replace(/ onerror="[^"]*"/g, '')
            .replace(/<!-- STATIC_FALLBACK_START -->[\s\S]*?<!-- STATIC_FALLBACK_END -->/g, '');
        },
      },
      // Copies src/assets into dist/ and syncs pre-built static bundles into site/ and docs/
      // so GitHub Pages works immediately from main/(root), main/docs, or GitHub Actions.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Sync clean production JS/CSS to /site (for main/(root) static fallback) and /docs
          const builtAssetsDir = path.resolve(distDir, 'assets');
          if (!fs.existsSync(builtAssetsDir)) {
            return;
          }

          const assetFiles = fs.readdirSync(builtAssetsDir);
          const jsFile = assetFiles.find((f) => f.endsWith('.js'));
          const cssFile = assetFiles.find((f) => f.endsWith('.css'));

          if (jsFile && cssFile) {
            const siteDir = path.resolve(__dirname, 'site');
            fs.mkdirSync(siteDir, {recursive: true});
            fs.copyFileSync(path.join(builtAssetsDir, jsFile), path.join(siteDir, 'app.js'));
            fs.copyFileSync(path.join(builtAssetsDir, cssFile), path.join(siteDir, 'app.css'));

            const docsDir = path.resolve(__dirname, 'docs');
            const docsAssetsDir = path.resolve(docsDir, 'assets');
            fs.rmSync(docsDir, {recursive: true, force: true});
            fs.mkdirSync(docsAssetsDir, {recursive: true});
            fs.copyFileSync(path.join(distDir, 'index.html'), path.join(docsDir, 'index.html'));
            fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');
            fs.copyFileSync(path.join(builtAssetsDir, jsFile), path.join(docsAssetsDir, jsFile));
            fs.copyFileSync(path.join(builtAssetsDir, cssFile), path.join(docsAssetsDir, cssFile));
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
