import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SiteBuilder } from '../src/site-builder.js';
import { CONFIG } from '../src/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const seedPath = path.join(ROOT, 'data', 'products-seed.json');
const products = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

const builder = new SiteBuilder(CONFIG.paths.dist);
await builder.buildStaticSite(products);

console.log('✔ CampTech SG rebuild complete.');

// Permanent AURA Sales Manager SEO / OG / RSS / IndexNow / Cross-Links / Seasonal / Ads post-build hook
try {
  const { execFileSync } = await import('child_process');
  const winPostBuild = 'C:\\AI\\SG-Affiliate-Hub\\agents\\sales-manager\\post-build-seo.js';
  const localPostBuild = path.join(__dirname, 'aura-post-build', 'post-build-seo.js');
  const postBuild = fs.existsSync(winPostBuild) ? winPostBuild : localPostBuild;
  if (fs.existsSync(postBuild)) {
    execFileSync(process.execPath, [postBuild, 'camp', ROOT], { stdio: 'inherit' });
  }
} catch (err) {
  console.warn('[Post-Build Hook] Warning:', err.message);
}