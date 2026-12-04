import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const webRoot = resolve(import.meta.dirname, '..');
const distDir = resolve(webRoot, 'dist');
const ssrDir = resolve(webRoot, '.ssr-tmp');

function escapeHtmlAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaContent(html, attrName, attrValue, content) {
  const escaped = escapeHtmlAttr(content);
  const pattern = new RegExp(
    `(<meta\\b[^>]*${attrName}=["']${attrValue}["'][^>]*\\bcontent=["'])([\\s\\S]*?)(["'][^>]*>)`,
    'i',
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escaped}$3`);
  }
  return html.replace(
    '</head>',
    `    <meta ${attrName}="${attrValue}" content="${escaped}" />\n  </head>`,
  );
}

function replaceCanonicalHref(html, href) {
  const escaped = escapeHtmlAttr(href);
  const pattern = /(<link\b[^>]*rel=["']canonical["'][^>]*\bhref=["'])([\s\S]*?)(["'][^>]*>)/i;
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escaped}$3`);
  }
  return html.replace('</head>', `    <link rel="canonical" href="${escaped}" />\n  </head>`);
}

function applyRouteMeta(templateHtml, meta, siteUrl) {
  const canonicalUrl = `${siteUrl}${meta.canonicalPath}`;
  let out = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`,
  );
  out = replaceCanonicalHref(out, canonicalUrl);
  out = replaceMetaContent(out, 'name', 'description', meta.description);
  out = replaceMetaContent(out, 'name', 'robots', meta.robots);
  out = replaceMetaContent(out, 'property', 'og:title', meta.ogTitle);
  out = replaceMetaContent(out, 'property', 'og:description', meta.ogDescription);
  out = replaceMetaContent(out, 'property', 'og:url', canonicalUrl);
  return out;
}

async function prerender() {
  const templateHtml = await readFile(resolve(distDir, 'index.html'), 'utf8');
  const marker = '<div id="root"></div>';
  if (!templateHtml.includes(marker)) {
    throw new Error(`Expected ${marker} in dist/index.html`);
  }

  try {
    await build({
      root: webRoot,
      logLevel: 'silent',
      build: {
        ssr: resolve(webRoot, 'src/entry-ssr.tsx'),
        outDir: ssrDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            format: 'es',
            entryFileNames: 'entry-ssr.mjs',
          },
        },
      },
    });

    const ssrEntryUrl = pathToFileURL(resolve(ssrDir, 'entry-ssr.mjs')).href;
    const { PRERENDER_ROUTES, SITE_URL, getRouteSeo, render } = await import(ssrEntryUrl);

    for (const route of PRERENDER_ROUTES) {
      const renderedMarkup = render(route);
      const routeMeta = getRouteSeo(route);
      const htmlWithMeta = applyRouteMeta(templateHtml, routeMeta, SITE_URL);
      const finalHtml = htmlWithMeta.replace(marker, `<div id="root">${renderedMarkup}</div>`);

      const outFile =
        route === '/'
          ? resolve(distDir, 'index.html')
          : resolve(distDir, `${route.slice(1)}.html`);

      await writeFile(outFile, finalHtml, 'utf8');
      console.log(`Prerendered: ${route} -> ${outFile}`);
    }
  } finally {
    await rm(ssrDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Web prerender failed:', err);
  process.exit(1);
});
