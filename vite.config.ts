import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // 词条正文（266 条中文内容）会打进主 chunk；演示已按分类拆包。
    // 真正的大头是文字数据，gzip 后 ~285KB，这里放宽告警而不是拆路由。
    chunkSizeWarningLimit: 1200,
  },
})
