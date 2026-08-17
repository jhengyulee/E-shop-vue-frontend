import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path' // 引入 path 模組


// https://vite.dev/config/


export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // 將 @ 對應至 src 資料夾
      '@': path.resolve(__dirname, './src')
    }
  }
})


