import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (/\/react-dom\/|\/react-router-dom\/|\/react\/|\/scheduler\//.test(id)) return 'react';
          if (id.includes('/recharts/')) return 'charts';
          if (id.includes('/xlsx/')) return 'spreadsheet';
          if (id.includes('/html2canvas/')) return 'html2canvas';
          if (id.includes('/canvg/')) return 'canvg';
          if (id.includes('/dompurify/')) return 'dompurify';
          if (id.includes('/jspdf/')) return 'jspdf';
          if (id.includes('/lucide-react/')) return 'icons';
          if (id.includes('/papaparse/')) return 'csv';
        },
      },
    },
  },
});
