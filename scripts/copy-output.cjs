const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

async function main() {
  const src = path.resolve(__dirname, '..', '.output', 'public');
  const dest = path.resolve(__dirname, '..', 'dist');
  try {
    await fsp.rm(dest, { recursive: true, force: true });
  } catch (e) {}

  async function copyRecursive(srcPath, destPath) {
    const entries = await fsp.readdir(srcPath, { withFileTypes: true });
    await fsp.mkdir(destPath, { recursive: true });
    for (const entry of entries) {
      const s = path.join(srcPath, entry.name);
      const d = path.join(destPath, entry.name);
      if (entry.isDirectory()) {
        await copyRecursive(s, d);
      } else if (entry.isFile()) {
        await fsp.copyFile(s, d);
      }
    }
  }

  try {
    // prefer native cp if available
    if (fsp.cp) {
      await fsp.cp(src, dest, { recursive: true });
    } else {
      await copyRecursive(src, dest);
    }
    console.log('Copied .output/public -> dist');
  } catch (err) {
    console.error('Failed to copy .output/public to dist:', err);
    process.exit(1);
  }
}

main();
