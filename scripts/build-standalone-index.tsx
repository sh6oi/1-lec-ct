import fs from 'fs';
import os from 'os';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { buildSync } from 'esbuild';
import { build as viteBuild } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import App from '../src/App';

async function run() {
  const rootDir = process.cwd();
  const tmpOutDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ct-tailwind-css-'));

  try {
    // 1. Compile fresh Tailwind v4 CSS cleanly via Vite programmatic build
    await viteBuild({
      root: rootDir,
      configFile: false,
      logLevel: 'silent',
      plugins: [react(), tailwindcss()],
      build: {
        outDir: tmpOutDir,
        emptyOutDir: true,
        rollupOptions: {
          input: path.join(rootDir, 'src', 'main.tsx'),
        },
      },
    });

    const assetsDir = path.join(tmpOutDir, 'assets');
    const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith('.css'));
    if (!cssFile) {
      throw new Error('Failed to generate compiled Tailwind CSS file.');
    }

    const cssContent = fs
      .readFileSync(path.join(assetsDir, cssFile), 'utf8')
      .replace(/<\/style/gi, '<\\/style');

    // 2. Pre-render the complete initial UI directly into <div id="root">
    const preRenderedMarkup = renderToString(React.createElement(App));

    // 3. Bundle standalone hydration IIFE via esbuild
    const result = buildSync({
      entryPoints: [path.join(rootDir, 'src', 'standalone-entry.tsx')],
      bundle: true,
      minify: true,
      legalComments: 'none',
      format: 'iife',
      jsx: 'automatic',
      target: ['es2020'],
      write: false,
      define: {
        'process.env.NODE_ENV': '"production"',
      },
    });

    const jsContent = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

    // 4. Write 100% self-contained index.html and docs/index.html
    const html = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
    <meta http-equiv="Pragma" content="no-cache" />
    <meta http-equiv="Expires" content="0" />
    <title>أطلس أسئلة التصوير المقطعي — المحاضرة السابعة (CT-Scan Lec. 7)</title>
    <meta
      name="description"
      content="استخراج وتجميع جميع أسئلة الامتحانات المرتبطة بالمحاضرة السابعة للتصوير المقطعي المحوسب (CT-Scan) مع الإجابات الصحيحة والنصوص المرجعية من المحاضرة وتصديرها بصيغة PDF بالعرض."
    />
    <meta property="og:title" content="أطلس أسئلة التصوير المقطعي — المحاضرة السابعة (CT-Scan Lec. 7)" />
    <meta
      property="og:description"
      content="استخراج وتجميع جميع أسئلة الامتحانات المرتبطة بالمحاضرة السابعة للتصوير المقطعي المحوسب (CT-Scan) مع الإجابات الصحيحة والنصوص المرجعية من المحاضرة وتصديرها بصيغة PDF بالعرض."
    />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>${cssContent}</style>
  </head>
  <body class="bg-[#F8FAFC] dark:bg-[#070D19] text-[#0F172A] dark:text-slate-50 antialiased selection:bg-sky-100 selection:text-slate-900">
    <div id="root">${preRenderedMarkup}</div>
    <script>${jsContent}</script>
  </body>
</html>
`;

    fs.writeFileSync(path.join(rootDir, 'index.html'), html, 'utf8');

    const docsDir = path.join(rootDir, 'docs');
    fs.mkdirSync(docsDir, { recursive: true });
    fs.writeFileSync(path.join(docsDir, 'index.html'), html, 'utf8');
    fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');

    console.log(
      `Built self-contained index.html (${Math.round(html.length / 1024)} KB | CSS: ${Math.round(cssContent.length / 1024)} KB | SSR: ${Math.round(preRenderedMarkup.length / 1024)} KB)`
    );
  } finally {
    fs.rmSync(tmpOutDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
