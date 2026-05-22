import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '../public');

// Image formats to convert
const imagesToConvert = [
  'hero-bg.png',
  'enterprise-overview.png',
  'founder.png',
  'logo.png',
  'og-image.jpg',
  'favicon.png',
];

async function optimizeImages() {
  console.log('🖼️  Starting image optimization...');
  
  for (const filename of imagesToConvert) {
    const inputPath = path.join(publicDir, filename);
    
    if (!fs.existsSync(inputPath)) {
      console.warn(`⚠️  File not found: ${filename}`);
      continue;
    }
    
    const baseName = path.parse(filename).name;
    
    // Convert to WebP
    try {
      const webpPath = path.join(publicDir, `${baseName}.webp`);
      await sharp(inputPath)
        .webp({ quality: 75, alphaQuality: 75 })
        .toFile(webpPath);
      
      const webpSize = fs.statSync(webpPath).size;
      const originalSize = fs.statSync(inputPath).size;
      const savings = (100 - (webpSize / originalSize) * 100).toFixed(1);
      console.log(`✓ WebP: ${baseName}.webp (${(webpSize / 1024).toFixed(1)} KiB, ${savings}% smaller)`);
    } catch (err) {
      console.error(`✗ WebP conversion failed for ${filename}:`, err.message);
    }
    
    // Convert to AVIF
    try {
      const avifPath = path.join(publicDir, `${baseName}.avif`);
      await sharp(inputPath)
        .avif({ quality: 65, effort: 6 })
        .toFile(avifPath);
      
      const avifSize = fs.statSync(avifPath).size;
      const originalSize = fs.statSync(inputPath).size;
      const savings = (100 - (avifSize / originalSize) * 100).toFixed(1);
      console.log(`✓ AVIF: ${baseName}.avif (${(avifSize / 1024).toFixed(1)} KiB, ${savings}% smaller)`);
    } catch (err) {
      console.error(`✗ AVIF conversion failed for ${filename}:`, err.message);
    }
  }
  
  console.log('✨ Image optimization complete!');
}

optimizeImages().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
