import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const [output, origin] = process.argv.slice(2);
const urls = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (entry.name === 'index.html') {
      const html = await readFile(path, 'utf8');
      if (/<meta[^>]+http-equiv=["']refresh/i.test(html)) continue;
      const folder = relative(output, directory).split(sep).filter(Boolean).map(encodeURIComponent).join('/');
      urls.push(origin + '/' + (folder ? folder + '/' : ''));
    }
  }
}
await collect(output);
if (!urls.includes(origin + '/')) throw Error('Missing homepage: ' + origin);
const rows = urls.sort().map((url) => '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>');
await writeFile(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rows.join('\n') + '\n</urlset>\n');
await writeFile(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
