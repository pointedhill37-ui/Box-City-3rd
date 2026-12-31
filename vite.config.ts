import {execFile} from 'child_process';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

let itchBuildPromise: Promise<void> | null = null;
function ensureItchDownloadArtifacts(rootDir: string): Promise<void> {
  const manifestPath = path.resolve(rootDir, 'itch-downloads/itch-manifest.json');
  if (fs.existsSync(manifestPath)) {
    return Promise.resolve();
  }
  if (!itchBuildPromise) {
    const scriptPath = path.resolve(rootDir, 'scripts/build-itch-zip.mjs');
    itchBuildPromise = new Promise<void>((resolve, reject) => {
      execFile(
        process.execPath,
        [scriptPath],
        {cwd: rootDir, maxBuffer: 20 * 1024 * 1024},
        (err) => {
          itchBuildPromise = null;
          if (err) reject(err);
          else resolve();
        }
      );
    });
  }
  return itchBuildPromise;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'serve-itch-download-chunks',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (!urlPath.startsWith('/itch-downloads/')) {
              next();
              return;
            }
            const fileName = path.basename(urlPath);
            if (!/^(?:itch-manifest\.json|box-city-itch\.part\d+\.bin)$/.test(fileName)) {
              next();
              return;
            }
            try {
              await ensureItchDownloadArtifacts(__dirname);
              const filePath = path.resolve(__dirname, 'itch-downloads', fileName);
              if (!fs.existsSync(filePath)) {
                res.statusCode = 404;
                res.end('Download chunk not found');
                return;
              }
              const stat = fs.statSync(filePath);
              res.statusCode = 200;
              res.setHeader(
                'Content-Type',
                fileName.endsWith('.json')
                  ? 'application/json; charset=utf-8'
                  : 'application/octet-stream'
              );
              res.setHeader('Content-Length', String(stat.size));
              res.setHeader('Cache-Control', 'no-store');
              fs.createReadStream(filePath).pipe(res);
            } catch (err) {
              console.error('Failed to prepare itch.io ZIP:', err);
              res.statusCode = 500;
              res.end('Failed to build itch.io package');
            }
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
