
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Lädt Umgebungsvariablen aus der System-Umgebung (Vercel)
  // Fix: Cast process to any to resolve 'cwd' property not found on type 'Process' in strict TypeScript environments
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Mappt die Umgebungsvariable für den Browser-Code
      'process.env.API_KEY': JSON.stringify(env.API_KEY || (process as any).env.API_KEY)
    },
    build: {
      outDir: 'dist',
    }
  };
});
