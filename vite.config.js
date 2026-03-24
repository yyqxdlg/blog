import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || ''
const isUserSite = repository.endsWith('.github.io')

const base = './'

export default defineConfig({
  base,
  plugins: [vue()],
  build: {
    outDir: 'docs',
  },
})
