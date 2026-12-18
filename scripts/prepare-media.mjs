import sharp from 'sharp';
// Preserve original dimensions/crop and source JPEG; web delivery derivative only.
await sharp('public/images/hero.jpg').webp({quality:90,effort:6}).toFile('public/images/hero.webp');

await sharp('public/images/hero.jpg').resize({width:900}).webp({quality:90,effort:6}).toFile('public/images/hero-900.webp');
