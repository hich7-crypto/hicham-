import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// NOTE: GEMINI_API_KEY used to be injected into the client bundle here via
// `define: { 'process.env.GEMINI_API_KEY': ... }`. That was removed: Vite's
// `define` does a plain text-replace at build time, so the key would ship
// inside the public JS files — anyone can read it from the browser's dev
// tools. If this site needs to call the Gemini API in the future, do it from
// a backend/serverless endpoint that holds the key server-side, and call
// that endpoint from the client instead.
export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify — file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
