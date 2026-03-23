/**
 * Image optimizer — converts large PNGs to WebP with resize
 * Run: node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import { readdirSync, statSync, unlinkSync } from 'fs';
import { join, extname } from 'path';

const PUBLIC = join(import.meta.dirname, '..', 'public');
const WEBP_QUALITY = 78;

// Max widths by category
function getMaxWidth(file) {
  const f = file.toLowerCase();
  if (f.includes('young malaysian') || f.includes('happy malay') || f.includes('multiracial') || f.includes('malaysian chinese') || f.includes('diverse') || f.includes('happy young')) return 1200;
  if (f.includes('yunni')) return 500;
  if (f.includes('reseller') || f.includes('brand-of')) return 400;
  if (f.includes('ketupat') || f.includes('lantern') || f.includes('smiley') || f.includes('curved-arrow')) return 200;
  if (f.includes('router') || f.includes('technician') || f.includes('customer') || f.includes('close-up')) return 600;
  if (f.includes('banner') || f.includes('promo')) return 800;
  return 800;
}

const files = readdirSync(PUBLIC).filter(f => extname(f).toLowerCase() === '.png');
let totalBefore = 0, totalAfter = 0;

for (const file of files) {
  const filePath = join(PUBLIC, file);
  const sizeBefore = statSync(filePath).size;

  if (sizeBefore < 20000) {
    console.log(`  SKIP ${file} (${(sizeBefore/1024).toFixed(0)}KB)`);
    continue;
  }

  const maxWidth = getMaxWidth(file);
  const webpPath = filePath.replace(/\.png$/i, '.webp');

  try {
    await sharp(filePath)
      .resize(maxWidth, null, { withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toFile(webpPath);

    const sizeAfter = statSync(webpPath).size;
    totalBefore += sizeBefore;
    totalAfter += sizeAfter;
    const savings = ((1 - sizeAfter / sizeBefore) * 100).toFixed(0);
    console.log(`  OK ${file} → .webp | ${(sizeBefore/1024).toFixed(0)}KB → ${(sizeAfter/1024).toFixed(0)}KB (${savings}% smaller) [max ${maxWidth}px]`);

    // Delete original
    unlinkSync(filePath);
  } catch (err) {
    console.error(`  FAIL ${file}: ${err.message}`);
  }
}

console.log(`\nDone! ${(totalBefore/1024/1024).toFixed(1)}MB → ${(totalAfter/1024/1024).toFixed(1)}MB total`);
