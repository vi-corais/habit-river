// Gera o que os buscadores leem, a partir dos textos de index.html (objeto X):
// o cabeçalho e o texto sem JavaScript de index.html, as páginas en/ e es/ e o sitemap.xml.
// Rode "node build.mjs" depois de qualquer mudança em index.html. Não edite en/ e es/ à mão.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const SITE = 'https://vi-corais.github.io/habit-river/';
const FUND = 'https://www.catarse.com.br/habit-river';
const LANGS = { pt: ['', 'pt-BR', 'pt_BR', 'Português'], en: ['en/', 'en', 'en_US', 'English'], es: ['es/', 'es', 'es_ES', 'Español'] };
const at = (file) => new URL(file, import.meta.url);

const source = readFileSync(at('index.html'), 'utf8');
const X = runInNewContext('(' + source.match(/^const X = (\{[\s\S]*?^\});/m)[1] + ')');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const swap = (html, name, body) => {
  const mark = new RegExp(`<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`);
  if (!mark.test(html)) throw new Error(`Falta a marca ${name} em index.html`);
  return html.replace(mark, () => `<!-- ${name} -->\n${body}\n<!-- /${name} -->`);
};
const alternates = (tag) => [...Object.entries(LANGS).map(([id, [dir]]) => [id, dir]), ['x-default', 'en/']].map(([id, dir]) => tag(id, SITE + dir)).join('\n');

const head = (id) => {
  const x = X[id], [dir, , locale] = LANGS[id], url = SITE + dir, image = `${SITE}previa-link${id === 'pt' ? '' : '-' + id}.png`;
  const app = {
    '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'Habit River', url, description: x.seo.desc, image,
    applicationCategory: 'LifestyleApplication', operatingSystem: 'Android 10+', inLanguage: Object.values(LANGS).map((l) => l[1]),
    author: { '@type': 'Person', name: 'Vic Corais', url: 'https://github.com/vi-corais' },
  };
  return `<title>${esc(x.seo.title)}</title>
<meta name="description" content="${esc(x.seo.desc)}">
<link rel="canonical" href="${url}">
${alternates((lang, href) => `<link rel="alternate" hreflang="${lang}" href="${href}">`)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Habit River">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(x.seo.share)}">
<meta property="og:description" content="${esc(x.seo.shareDesc)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(x.seo.alt)}">
<meta property="og:locale" content="${locale}">
${Object.keys(LANGS).filter((l) => l !== id).map((l) => `<meta property="og:locale:alternate" content="${LANGS[l][2]}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(app).replace(/</g, '\\u003c')}</script>`;
};

// O mesmo texto da página, para quem lê sem JavaScript.
const text = (id) => {
  const x = X[id], h = (n, s) => `<h${n}>${esc(s)}</h${n}>`, p = (...s) => `<p>${s.map(esc).join(' ')}</p>`, ul = (rows) => `<ul>${rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
  const links = Object.entries(LANGS).filter(([l]) => l !== id).map(([, [dir, lang, , name]]) => `<a href="${SITE}${dir}" hreflang="${lang}" lang="${lang}">${name}</a>`).join(' · ');
  return ['<noscript><style>x-dc{display:none!important}main{max-width:720px;margin:0 auto;padding:32px 24px;font:18px/1.55 system-ui,sans-serif;color:#262E2D}</style><main>',
    h(1, x.h1), p(x.lead), p(x.needs),
    h(2, x.appsH), p(x.appsP), ul(x.tools),
    h(2, x.tryH), p(x.tryP),
    h(2, x.logH), h(3, x.l1h), p(x.l1p), h(3, x.l2h), p(x.l2p), h(3, x.l3h), p(x.l3p),
    h(2, x.planH), p(x.build), p(x.quit),
    h(2, x.bellH), p(x.bellP), p(x.ownSound),
    h(2, x.histH), p(x.histP), ul(x.marks.map((m) => m.join(' '))), h(3, x.bakH), p(x.bakP),
    h(2, x.taskH), p(x.taskP), h(3, x.subH), p(x.subP), h(3, x.dueH), p(x.dueP),
    h(2, x.endH), p(x.endP), `<p><a href="${FUND}">${esc(x.fund)}</a></p>`,
    `<p><a href="./privacidade/">${esc(x.privacy)}</a> · ${links}</p>`, '</main></noscript>'].join('\n');
};

const root = swap(swap(source, 'seo', head('pt')), 'texto', text('pt'));
writeFileSync(at('index.html'), root);
for (const id of ['en', 'es']) {
  const html = swap(swap(root, 'seo', head(id)), 'texto', text(id))
    .replace('<html lang="pt-BR">', `<html lang="${LANGS[id][1]}">\n<!-- Gerado por build.mjs a partir de index.html. Não edite aqui. -->`)
    .replace(/(src|href)="\.\//g, '$1="../')
    // O runtime procura as peças ao lado da página; aqui elas ficam uma pasta acima.
    .replace('<script src="../_runtime/react.js">', `<script>window.__resources = { './Phone.dc.html': '../Phone.dc.html' };</script>\n<script src="../_runtime/react.js">`);
  mkdirSync(at(id + '/'), { recursive: true });
  writeFileSync(at(id + '/index.html'), html);
}
writeFileSync(at('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(LANGS).map(([dir]) => `<url><loc>${SITE}${dir}</loc>\n${alternates((lang, href) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)}\n</url>`).join('\n')}
<url><loc>${SITE}privacidade/</loc></url>
</urlset>
`);
