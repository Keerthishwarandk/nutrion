import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],

  // 👇 This is REQUIRED for GitHub Pages
  base: "/nutrion/",

  optimizeDeps: {
    include: ["@tensorflow/tfjs-tflite"],
    esbuildOptions: {
      target: "es2020"
    }
  }
});
