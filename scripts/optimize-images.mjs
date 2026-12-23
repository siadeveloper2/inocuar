import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const directory = 'public/images';
const files = await readdir(directory);

for (const file of files) {
  if (!file.endsWith('.webp') || /-(640|960)\.webp$/.test(file)) continue;
  for (const width of [640, 960]) {
    const destination = file.replace(/\.webp$/, `-${width}.webp`);
    await sharp(join(directory, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 77 })
      .toFile(join(directory, destination));
  }
}
