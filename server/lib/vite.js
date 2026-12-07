import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function viteAssets() {
  const isDev = process.env.NODE_ENV !== 'production';
  const devServer = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';

  if (isDev) {
    return `
      <script type="module" src="${devServer}/@vite/client"></script>
      <script type="module" src="${devServer}/src/main.js"></script>
    `;
  }

  const manifestPath = path.join(__dirname, '..', '..', 'dist', '.vite', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    return '';
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  const mainEntry = manifest['src/main.js'] || manifest['main.js'];
  if (!mainEntry) {
    return '';
  }

  let tags = '';
  if (mainEntry.css) {
    mainEntry.css.forEach((cssFile) => {
      tags += `<link rel="stylesheet" href="/${cssFile}">`;
    });
  }
  tags += `<script type="module" src="/${mainEntry.file}"></script>`;
  return tags;
}

export function registerViteHelper(hbs) {
  if (hbs && typeof hbs.registerHelper === 'function') {
    hbs.registerHelper('viteAssets', () => viteAssets());
  }
  return viteAssets;
}