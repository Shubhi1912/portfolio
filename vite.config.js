import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {resolve} from 'node:path'
export default defineConfig({plugins:[react()],base:'./',build:{rollupOptions:{input:Object.fromEntries(['index','about','works','contact'].map(n=>[n,resolve(process.cwd(),n+'.html')]))}}})
