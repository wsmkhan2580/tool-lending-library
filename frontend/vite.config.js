import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Allow JSX syntax inside .js files (index.js, App.js) so the project
// can follow the required folder structure without renaming entry files.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
});
