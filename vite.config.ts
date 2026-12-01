import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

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
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/pdf-lib') ||
              id.includes('node_modules/@pdf-lib') ||
              id.includes('node_modules/pako')
            ) {
              return 'vendor-pdf-lib';
            }
            if (
              id.includes('node_modules/jspdf') ||
              id.includes('node_modules/fflate') ||
              id.includes('node_modules/fast-png') ||
              id.includes('node_modules/iobuffer')
            ) {
              return 'vendor-jspdf';
            }
            if (id.includes('node_modules/jszip') || id.includes('node_modules/lie') || id.includes('node_modules/immediate') || id.includes('node_modules/readable-stream')) {
              return 'vendor-jszip';
            }
            if (id.includes('node_modules/jsbarcode')) {
              return 'vendor-jsbarcode';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
