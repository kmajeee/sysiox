const fs = require('fs').promises;
const path = require('path');

async function main() {
  const src = path.resolve(__dirname, '..', '.output', 'public');
  const dest = path.resolve(__dirname, '..', 'dist');
  try {
    // remove existing dest if present
    await fs.rm(dest, { recursive: true, force: true });
  } catch (e) {
    // ignore
  }

  try {
    // Node 16+ supports fs.cp; Node 18+ has it stable. Use it when available.
    if (fs.cp) {
      await fs.cp(src, dest, { recursive: true, force: true });
    } else {
      // Fallback: manual copy
      await copyRecursive(src, dest);
    }
    console.log('Copied .output/public -> dist');
  } catch (err) {
    console.error('Failed to copy .output/public to dist:', err);
    process.exit(1);
  }
}

async function copyRecursive(src, dest) {
  const entries = await fs.readdir(src, { withFileTypes: true });
  await fs.mkdir(dest, { recursive: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

main();
