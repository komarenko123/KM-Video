#!/usr/bin/env node

/**
 * Скрипт для анализа размера бандла и производительности
 * Запуск: node src/scripts/analyze-bundle.mjs
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const DIST_DIR = 'dist';
const ASSETS_DIR = join(DIST_DIR, 'assets');

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function analyzeBundle() {
  console.log('🔍 Анализ бандла...\n');

  try {
    const files = readdirSync(ASSETS_DIR);
    const jsFiles = files.filter(file => file.endsWith('.js'));
    const cssFiles = files.filter(file => file.endsWith('.css'));

    console.log('📦 JavaScript файлы:');
    console.log('─'.repeat(50));
    
    let totalJsSize = 0;
    const jsAnalysis = jsFiles.map(file => {
      const filePath = join(ASSETS_DIR, file);
      const stats = statSync(filePath);
      const size = stats.size;
      totalJsSize += size;
      
      // Определяем тип чанка по имени файла
      let chunkType = 'Unknown';
      if (file.includes('index')) chunkType = 'Main';
      else if (file.includes('react-vendor')) chunkType = 'React Vendor';
      else if (file.includes('ui-vendor')) chunkType = 'UI Vendor';
      else if (file.includes('calculator')) chunkType = 'Calculator';
      else if (file.includes('contact')) chunkType = 'Contact';
      else if (file.includes('faq')) chunkType = 'FAQ';
      else if (file.includes('seo')) chunkType = 'SEO';
      else if (file.includes('layout')) chunkType = 'Layout';
      else if (file.includes('content')) chunkType = 'Content';
      else if (file.includes('pages')) chunkType = 'Pages';
      else if (file.includes('vendor')) chunkType = 'Vendor';
      
      return { file, size, type: chunkType };
    }).sort((a, b) => b.size - a.size);

    jsAnalysis.forEach(({ file, size, type }) => {
      console.log(`${type.padEnd(15)} | ${formatBytes(size).padStart(10)} | ${file}`);
    });

    console.log('─'.repeat(50));
    console.log(`Total JS: ${formatBytes(totalJsSize)}`);

    console.log('\n🎨 CSS файлы:');
    console.log('─'.repeat(30));
    
    let totalCssSize = 0;
    cssFiles.forEach(file => {
      const filePath = join(ASSETS_DIR, file);
      const stats = statSync(filePath);
      const size = stats.size;
      totalCssSize += size;
      console.log(`${formatBytes(size).padStart(10)} | ${file}`);
    });

    console.log('─'.repeat(30));
    console.log(`Total CSS: ${formatBytes(totalCssSize)}`);

    console.log('\n📊 Общая статистика:');
    console.log('─'.repeat(30));
    console.log(`Общий размер: ${formatBytes(totalJsSize + totalCssSize)}`);
    console.log(`Количество JS чанков: ${jsFiles.length}`);
    console.log(`Количество CSS файлов: ${cssFiles.length}`);

    // Анализ эффективности разделения
    console.log('\n⚡ Анализ эффективности:');
    console.log('─'.repeat(40));
    
    const mainChunk = jsAnalysis.find(chunk => chunk.type === 'Main');
    const vendorChunks = jsAnalysis.filter(chunk => 
      chunk.type.includes('Vendor') || chunk.type === 'Vendor'
    );
    const featureChunks = jsAnalysis.filter(chunk => 
      !chunk.type.includes('Vendor') && chunk.type !== 'Main' && chunk.type !== 'Unknown'
    );

    if (mainChunk) {
      console.log(`Main chunk: ${formatBytes(mainChunk.size)} (${((mainChunk.size / totalJsSize) * 100).toFixed(1)}%)`);
    }

    const vendorSize = vendorChunks.reduce((sum, chunk) => sum + chunk.size, 0);
    console.log(`Vendor chunks: ${formatBytes(vendorSize)} (${((vendorSize / totalJsSize) * 100).toFixed(1)}%)`);

    const featureSize = featureChunks.reduce((sum, chunk) => sum + chunk.size, 0);
    console.log(`Feature chunks: ${formatBytes(featureSize)} (${((featureSize / totalJsSize) * 100).toFixed(1)}%)`);

    // Рекомендации
    console.log('\n💡 Рекомендации:');
    console.log('─'.repeat(20));
    
    if (mainChunk && mainChunk.size > 200000) { // 200KB
      console.log('⚠️  Main chunk слишком большой. Рассмотрите дальнейшее разделение.');
    }
    
    if (vendorSize > totalJsSize * 0.6) {
      console.log('⚠️  Vendor chunks занимают слишком много места. Проверьте зависимости.');
    }
    
    if (jsFiles.length < 5) {
      console.log('💡 Можно добавить больше разделения для лучшего кэширования.');
    }
    
    if (jsFiles.length > 15) {
      console.log('⚠️  Слишком много чанков может замедлить загрузку.');
    }

    console.log('\n✅ Анализ завершен!');

  } catch (error) {
    console.error('❌ Ошибка при анализе бандла:', error.message);
    console.log('Убедитесь, что проект собран: npm run build');
  }
}

// Запуск анализа
analyzeBundle();
