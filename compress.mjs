import sharp from 'sharp';
import { readdir } from 'fs/promises';
import { join } from 'path';

const pub = join(process.cwd(), 'public');
const files = await readdir(pub);

for (const file of files) {
  if (!file.startsWith('thumb-') && !file.startsWith('logo')) continue;
  const ext = file.split('.').pop();
  if (ext !== 'png' && ext !== 'jpg') continue;
  
  const src = join(pub, file);
  const out = join(pub, file.replace(/\.(png|jpg)$/, '.jpg'));
  
  try {
    await sharp(src)
      .resize({ width: 800, withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toFile(out);
    
    const srcStat = await import('fs').then(f => f.statSync(src));
    const outStat = await import('fs').then(f => f.statSync(out));
    
    if (outStat.size < srcStat.size) {
      await import('fs').then(f => f.rmSync(src));
      console.log(`${file} -> ${file.replace(/\.(png|jpg)$/, '.jpg')} (${(srcStat.size/1024).toFixed(0)}KB -> ${(outStat.size/1024).toFixed(0)}KB)`);
    } else {
      await import('fs').then(f => f.rmSync(out));
      console.log(`${file}: kept original (smaller)`);
    }
  } catch (e) {
    console.log(`${file}: error - ${e.message}`);
  }
}

console.log('Done!');
