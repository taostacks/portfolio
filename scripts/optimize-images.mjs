
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputDir = 'src/assets/images';
const outputDir = 'public/optimized-images';

fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(inputDir);

for (const file of files) {
  if (!/\.(jpg|jpeg|png|webp)$/i.test(file)) {
    continue;
  }

  const inputPath = path.join(inputDir, file);
  const outputName = path.parse(file).name + '.webp';
  const outputPath = path.join(outputDir, outputName);

  await sharp(inputPath)
    .rotate()
    .webp({ quality: 80 })
    .toFile(outputPath);

  console.log(`Optimized: ${file} -> ${outputName}`);
}

console.log('Image optimization completed!');
