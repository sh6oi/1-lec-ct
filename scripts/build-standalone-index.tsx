import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { buildSync } from 'esbuild';
import App from '../src/App';

const rootDir = process.cwd();
const existingIndexPath = path.join(rootDir, 'index.html');
const existingHtml = fs.readFileSync(existingIndexPath, 'utf8');
const styleMatch = existingHtml.match(/<style>([\s\S]*?)<\/style>/);

if (!styleMatch) {
  throw new Error('Compiled CSS <style> block not found in index.html');
}

const cssContent = styleMatch[1].replace(/<\/style/gi, '<\\/style');

// Pre-render the complete initial UI directly into <div id="root"> so the page
// displays full content immediately at 0ms even before JS executes.
const preRenderedMarkup = renderToString(React.createElement(App));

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
  <body class="bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-sky-100 selection:text-slate-900">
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
  `Generated pre-rendered standalone index.html (${Math.round(html.length / 1024)} KB, SSR markup: ${Math.round(preRenderedMarkup.length / 1024)} KB)`
);
