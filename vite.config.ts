import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: env.GITHUB_PAGES === 'true' ? '/prime-pool-service/' : '/',
    plugins: [react()],
  }
})
