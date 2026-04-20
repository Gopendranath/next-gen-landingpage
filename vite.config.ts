import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Enable minification for production builds
    minify: "esbuild",
    // Optimize chunk splitting
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'vendor-react': ['react', 'react-dom'],
          'vendor-ui': ['@base-ui/react', 'class-variance-authority', 'clsx', 'tailwind-merge'],
          // Lazy-loaded landing sections
          'landing-sections': [
            '@/components/landing/FeatureSection',
            '@/components/landing/AllPurposeSection',
            '@/components/landing/MoreFeaturesSection',
            '@/components/landing/TestimonialsSection',
            '@/components/landing/IntegrationsSection',
            '@/components/landing/ReviewsSection',
            '@/components/landing/FinalCTASection',
            '@/components/landing/Footer',
          ],
        },
      },
    },
    // Increase chunk size warnings threshold
    chunkSizeWarningLimit: 1000,
    // Enable CSS code splitting
    cssCodeSplit: true,
  },
  // Drop console/debugger in production
  esbuild: {
    drop: ["console", "debugger"],
  },
  // Optimize development performance
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@base-ui/react',
      'class-variance-authority',
      'clsx',
      'tailwind-merge',
    ],
  },
})
