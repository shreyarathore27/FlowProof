import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep built assets relative so the app works both at a domain root and
  // under a project subpath (for example, GitHub Pages /FlowProof/).
  base: './',
  server: { port: 5173 },
});
