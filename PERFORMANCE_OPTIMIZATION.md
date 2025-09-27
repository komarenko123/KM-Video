# Оптимизация производительности Vite + React

## Реализованные оптимизации

### 1. Ленивая загрузка компонентов (Lazy Loading)

#### Основные компоненты
- Все тяжелые компоненты загружаются лениво с помощью `React.lazy()`
- Используется умный `LazyWrapper` с кастомными fallback компонентами
- Специализированные скелетоны для разных типов контента

#### Файлы:
- `src/components/LazyWrapper.tsx` - основной wrapper для ленивой загрузки
- `src/pages/Index.tsx` - обновлен для использования LazyWrapper
- `src/App.tsx` - добавлена ленивая загрузка для NotFound страницы

### 2. Оптимизация Vite конфигурации

#### Разделение чанков (Code Splitting)
```typescript
// vite.config.ts
manualChunks: (id) => {
  // React и основные библиотеки
  if (id.includes('react') || id.includes('react-dom')) {
    return 'react-vendor';
  }
  
  // Radix UI компоненты
  if (id.includes('@radix-ui')) {
    return 'ui-vendor';
  }
  
  // Тяжелые компоненты в отдельные чанки
  if (id.includes('MortgageCalculator')) {
    return 'calculator';
  }
  
  // ... и так далее
}
```

#### Преимущества:
- Более эффективное кэширование
- Параллельная загрузка чанков
- Уменьшение размера основного бандла

### 3. Мемоизация компонентов

#### MortgageCalculator оптимизации:
- Все UI компоненты обернуты в `React.memo()`
- Использование `useCallback()` для обработчиков событий
- Мемоизация тяжелых вычислений с `useMemo()`

#### Файлы:
- `src/components/MortgageCalculator.tsx` - полностью оптимизирован

### 4. Предзагрузка критических ресурсов

#### Хук usePreload:
```typescript
// Предзагрузка критических компонентов
useCriticalPreload();

// Предзагрузка при взаимодействии
const { preloadOnHover, preloadOnFocus } = useInteractionPreload();
```

#### Файлы:
- `src/hooks/usePreload.ts` - хуки для предзагрузки

### 5. Оптимизация изображений

#### LazyImage компонент:
- Загрузка изображений только при попадании в viewport
- Поддержка placeholder'ов
- Приоритетная загрузка для критических изображений

#### Файлы:
- `src/components/LazyImage.tsx` - ленивая загрузка изображений

### 6. Виртуализация списков

#### VirtualizedList компонент:
- Рендерит только видимые элементы
- Настраиваемый overscan для плавности
- Поддержка динамической высоты элементов

#### Файлы:
- `src/components/VirtualizedList.tsx` - виртуализация длинных списков

### 7. Хуки производительности

#### usePerformance:
- Мониторинг времени рендера
- Дебаунсинг и троттлинг
- Оптимизированный скролл
- Ленивая инициализация

#### Файлы:
- `src/hooks/usePerformance.ts` - хуки для оптимизации

## Результаты оптимизации

### До оптимизации:
- Большой основной бандл
- Все компоненты загружаются сразу
- Простые fallback'и
- Нет предзагрузки

### После оптимизации:
- ✅ Разделение на логические чанки
- ✅ Ленивая загрузка всех тяжелых компонентов
- ✅ Умные скелетоны с анимацией
- ✅ Предзагрузка критических ресурсов
- ✅ Мемоизация компонентов
- ✅ Оптимизация изображений
- ✅ Виртуализация списков
- ✅ Мониторинг производительности

## Использование

### 1. Добавление нового ленивого компонента:
```typescript
import LazyWrapper, { FallbackComponents } from '../components/LazyWrapper';

const MyComponent = lazy(() => import('./MyComponent'));

// В JSX:
<LazyWrapper fallback={<FallbackComponents.Section title="Заголовок" />}>
  <MyComponent />
</LazyWrapper>
```

### 2. Предзагрузка компонента:
```typescript
import { usePreload } from '../hooks/usePreload';

const { preloadComponent } = usePreload();

// Предзагрузка при наведении
const handleMouseEnter = () => {
  preloadComponent(() => import('./HeavyComponent'));
};
```

### 3. Оптимизация изображений:
```typescript
import LazyImage from '../components/LazyImage';

<LazyImage
  src="/path/to/image.jpg"
  alt="Описание"
  priority={true} // Для критических изображений
  placeholder="/path/to/placeholder.jpg"
/>
```

### 4. Виртуализация списка:
```typescript
import VirtualizedList from '../components/VirtualizedList';

<VirtualizedList
  items={largeArray}
  itemHeight={50}
  containerHeight={400}
  renderItem={(item, index) => <div key={index}>{item.name}</div>}
/>
```

## Мониторинг производительности

### В development режиме:
- Автоматические предупреждения о медленном рендере
- Логи предзагрузки компонентов
- Метрики времени загрузки

### В production:
- Используйте React DevTools Profiler
- Lighthouse для аудита производительности
- Web Vitals для мониторинга

## Дополнительные рекомендации

1. **Регулярно проверяйте размер бандла:**
   ```bash
   npm run build
   # Анализируйте размеры чанков в dist/assets/
   ```

2. **Используйте React DevTools Profiler** для выявления узких мест

3. **Мониторьте Core Web Vitals** в production

4. **Тестируйте на медленных соединениях** для реалистичной оценки

5. **Используйте Service Worker** для кэширования статических ресурсов
