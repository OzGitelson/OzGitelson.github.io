import { copyFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../.vite-render/render.js';

const template = await readFile('dist/index.html', 'utf8');
const pages = [
  { file: 'index.html', path: '/', page: 'home', title: 'Oz Gitelson' },
  { file: 'past-work/index.html', path: '/past-work/', page: 'work', title: 'Past Work | Oz Gitelson' },
  { file: '404.html', page: 'missing', title: 'Page not found | Oz Gitelson' },
];

await mkdir('dist/past-work', { recursive: true });
await cp('assets/images', 'dist/assets/images', { recursive: true });
await copyFile('assets/favicon.png', 'dist/assets/favicon.png');
await copyFile('assets/oz gitelson resume.pdf', 'dist/assets/oz gitelson resume.pdf');
await writeFile('dist/.nojekyll', '');

for (const { file, path, page, title } of pages) {
  const head = path ? `<link rel="canonical" href="https://ozgitelson.com${path}">` : '<meta name="robots" content="noindex">';
  const html = template
    .replace('<title>Oz Gitelson</title>', `<title>${title}</title>\n    ${head}`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(page)}</div>`);
  await writeFile(`dist/${file}`, html);
}
