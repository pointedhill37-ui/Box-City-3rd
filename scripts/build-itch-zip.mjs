import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = '/tmp/dist-itch';
const TMP_ZIP = '/tmp/box-city-itch-html5.zip';
const DOWNLOADS_DIR = path.join(ROOT, 'itch-downloads');
const CHUNK_BYTES = 8 * 1024 * 1024; // 8 MB per chunk (safely under Cloud Run 32 MB proxy limit)

fs.rmSync(OUT_DIR, { recursive: true, force: true });

console.log('Building Vite bundle with relative ./ base for itch.io...');
execFileSync(
  path.join(ROOT, 'node_modules/.bin/vite'),
  ['build', '--base=./', `--outDir=${OUT_DIR}`],
  { cwd: ROOT, stdio: 'inherit' }
);

// Never bundle the downloads folder recursively inside the ZIP itself
fs.rmSync(path.join(OUT_DIR, 'downloads'), { recursive: true, force: true });

const textFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(html|js|css|webmanifest)$/i.test(entry.name)) {
      textFiles.push(full);
    }
  }
}
walk(OUT_DIR);

const rootPrefixes = [
  'assets/',
  'src/assets/',
  'box-city-qr',
  'favicon',
  'apple-touch-icon',
  'pwa-',
  'manifest.webmanifest',
  'guide.html',
  'about.html',
  'privacy.html',
  'og-logo.png',
  'og-share-card.jpg',
  'app-logo.png',
];

const escapedPrefixes = rootPrefixes
  .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');
const quotedRe = new RegExp(`(['"\`\\(])/(?=${escapedPrefixes})`, 'g');

let allBundleText = '';
for (const file of textFiles) {
  let content = fs.readFileSync(file, 'utf8');
  if (path.basename(file) === 'index.html') {
    content = content.replace(
      /<script[\s\S]*?pagead2\.googlesyndication\.com[\s\S]*?<\/script>/gi,
      ''
    );
    content = content.replace(/<meta[^>]*google-adsense-account[^>]*>/gi, '');
  }
  if (/\.js$/i.test(file)) {
    content = content.replace(
      /navigator\.serviceWorker\.register\(['"`]\/sw\.js['"`](?:\s*,\s*\{[^}]*\})?\)/g,
      'Promise.reject()'
    );
  }
  content = content.replace(quotedRe, '$1./');
  fs.writeFileSync(file, content, 'utf8');
  allBundleText += '\n' + content;
}

// Prune unreferenced chat screenshots from dist-itch/assets/aistudio/
const aistudioDir = path.join(OUT_DIR, 'assets/aistudio');
let keptAistudio = 0;
let removedAistudio = 0;
if (fs.existsSync(aistudioDir)) {
  for (const name of fs.readdirSync(aistudioDir)) {
    if (allBundleText.includes(name)) {
      keptAistudio++;
    } else {
      fs.rmSync(path.join(aistudioDir, name), { force: true });
      removedAistudio++;
    }
  }
}

// Remove web-host-only or unreferenced large files not needed inside the itch.io ZIP
for (const extra of [
  'sw.js',
  'ads.txt',
  'robots.txt',
  'google219a1328175f4bf3.html',
  'box-city-cover-share.jpg',
  'gamejolt-header.jpg',
  'gamejolt-cover-1280x720.jpg',
  'og-logo.png',
  'app-logo.png',
  'gypsy-king-ko-combo-4frame-sheet.png',
  'gypsy-king-ko-combo-4frame-sheet.pdf',
  'box-city-sprite-checklist.pdf',
  'box-city-weakness-guide.pdf',
]) {
  fs.rmSync(path.join(OUT_DIR, extra), { force: true });
}
fs.rmSync(path.join(OUT_DIR, 'src/assets/gamejolt'), { recursive: true, force: true });

const leftoverRootAssets = allBundleText.match(/['"`\(]\/assets\//g) || [];
const leftoverSw = allBundleText.match(/register\(['"`]\/sw\.js['"`]/g) || [];
console.log(
  JSON.stringify({
    keptAistudio,
    removedUnusedScreenshots: removedAistudio,
    leftoverRootAssetRefs: leftoverRootAssets.length,
    leftoverSwRegs: leftoverSw.length,
  })
);

fs.rmSync(TMP_ZIP, { force: true });

execFileSync(
  'python3',
  [
    '-c',
    `
import os, zipfile, sys
out_dir, zip_path = sys.argv[1], sys.argv[2]
count = 0
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for root, dirs, files in os.walk(out_dir):
        for f in sorted(files):
            full = os.path.join(root, f)
            rel = os.path.relpath(full, out_dir)
            zf.write(full, rel)
            count += 1
size_mb = os.path.getsize(zip_path) / (1024 * 1024)
print(f"Built {zip_path}: {count} files, {size_mb:.2f} MB")
`,
    OUT_DIR,
    TMP_ZIP,
  ],
  { stdio: 'inherit' }
);

// Split into <= 8 MB chunks so browser download works cleanly behind Cloud Run's 32 MB proxy limit
fs.rmSync(DOWNLOADS_DIR, { recursive: true, force: true });
fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });

const buildStamp = Date.now();
const zipBuf = fs.readFileSync(TMP_ZIP);
const parts = [];
for (let offset = 0, idx = 0; offset < zipBuf.length; offset += CHUNK_BYTES, idx++) {
  const slice = zipBuf.subarray(offset, Math.min(offset + CHUNK_BYTES, zipBuf.length));
  const partName = `box-city-itch.part${idx}.bin`;
  fs.writeFileSync(path.join(DOWNLOADS_DIR, partName), slice);
  parts.push({ url: `/itch-downloads/${partName}?v=${buildStamp}`, bytes: slice.length });
}

const manifest = {
  filename: 'box-city-itch-html5.zip',
  builtAt: new Date(buildStamp).toISOString(),
  totalBytes: zipBuf.length,
  parts,
};
fs.writeFileSync(
  path.join(DOWNLOADS_DIR, 'itch-manifest.json'),
  JSON.stringify(manifest, null, 2)
);
console.log(
  `Split into ${parts.length} chunks (${(zipBuf.length / (1024 * 1024)).toFixed(2)} MB total) in itch-downloads/`
);
