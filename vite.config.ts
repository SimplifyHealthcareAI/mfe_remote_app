import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { federation } from '@module-federation/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const baseUrl = env.NEXT_PUBLIC_STORAGE_BASE_URL;
  const appID = env.NEXT_PUBLIC_APP_ID;
  const clientHint = env.NEXT_PUBLIC_CLIENT_HINT;
  const appVersion = env.NEXT_PUBLIC_APP_VERSION;
  const baseStorageUrl = `${baseUrl}/${clientHint}/${appID}/${appVersion}/Deployed/dist`;

  return {
    base: baseStorageUrl,
    plugins: [react(),
    federation({
      name: 'simplifyx-remote-app',
      filename: 'remoteEntry.js',
      exposes: {
        './app': '@/main.tsx',
      },

    }),
    ],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      target: 'esnext',
    },
  }


});
