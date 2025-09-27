import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import viteCompression from "vite-plugin-compression";

export default defineConfig(({ mode }) => ({
  base: "./",
  server: { host: "::", port: 8080 },
  plugins: [
    react(),
    mode === "development" && componentTagger(),

    // предсжатие в prod: brotli + gzip
    mode === "production" && viteCompression({ algorithm: "brotliCompress" }),
    mode === "production" && viteCompression({ algorithm: "gzip" }),
  ].filter(Boolean),
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: { 
    target: "es2018", 
    cssMinify: "esbuild", 
    sourcemap: false,
    assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif', '**/*.svg', '**/*.webp'],
    rollupOptions: {
      external: (id) => {
        // Исключаем .tsx файлы из сборки как статические ресурсы
        return id.endsWith('.tsx') && !id.includes('node_modules');
      },
      output: {
        manualChunks: (id) => {
          // React и основные библиотеки
          if (id.includes('react') || id.includes('react-dom')) {
            return 'react-vendor';
          }
          
          // Radix UI компоненты
          if (id.includes('@radix-ui')) {
            return 'ui-vendor';
          }
          
          // Роутинг и формы
          if (id.includes('react-router-dom') || id.includes('react-hook-form') || 
              id.includes('@hookform/resolvers') || id.includes('zod')) {
            return 'router-forms';
          }
          
          // Утилиты и иконки
          if (id.includes('clsx') || id.includes('tailwind-merge') || 
              id.includes('class-variance-authority') || id.includes('lucide-react') || 
              id.includes('react-icons')) {
            return 'utils';
          }
          
          // Аналитика и запросы
          if (id.includes('@tanstack/react-query') || id.includes('react-helmet')) {
            return 'analytics';
          }
          
          // Тяжелые компоненты в отдельные чанки
          if (id.includes('MortgageCalculator')) {
            return 'calculator';
          }
          
          if (id.includes('ContactForm') || id.includes('Contact')) {
            return 'contact';
          }
          
          if (id.includes('FAQ')) {
            return 'faq';
          }
          
          // SEO компоненты
          if (id.includes('seo/')) {
            return 'seo';
          }
          
          // Layout компоненты
          if (id.includes('Header') || id.includes('Footer') || id.includes('Breadcrumbs')) {
            return 'layout';
          }
          
          // Контентные компоненты
          if (id.includes('About') || id.includes('Advantages') || 
              id.includes('Services') || id.includes('Partnership') || 
              id.includes('CompanyInfo')) {
            return 'content';
          }
          
          // Страницы
          if (id.includes('pages/')) {
            return 'pages';
          }
          
          // node_modules в общий vendor чанк
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  },
}));
