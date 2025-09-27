import { useCallback, useEffect } from 'react';

/**
 * Хук для предзагрузки компонентов и ресурсов
 * Используется для улучшения производительности за счет предварительной загрузки
 * критически важных компонентов
 */

interface PreloadOptions {
  delay?: number; // Задержка перед предзагрузкой (мс)
  priority?: 'high' | 'low'; // Приоритет загрузки
}

export function usePreload() {
  const preloadComponent = useCallback(async (
    importFn: () => Promise<any>,
    options: PreloadOptions = {}
  ) => {
    const { delay = 0, priority = 'low' } = options;
    
    if (delay > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    try {
      await importFn();
    } catch (error) {
      console.warn('Failed to preload component:', error);
    }
  }, []);

  const preloadImage = useCallback((src: string) => {
    const img = new Image();
    img.src = src;
  }, []);

  const preloadRoute = useCallback((routePath: string) => {
    // Предзагружаем компонент страницы при наведении на ссылку
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = routePath;
    document.head.appendChild(link);
  }, []);

  return {
    preloadComponent,
    preloadImage,
    preloadRoute,
  };
}

/**
 * Хук для предзагрузки критических компонентов при загрузке страницы
 */
export function useCriticalPreload() {
  const { preloadComponent } = usePreload();

  useEffect(() => {
    // Предзагружаем критические компоненты после загрузки основного контента
    const preloadCritical = async () => {
      // Небольшая задержка, чтобы не блокировать первоначальную загрузку
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Предзагружаем компоненты, которые скорее всего понадобятся пользователю
      const criticalComponents = [
        () => import('../components/ContactForm'),
        () => import('../components/Contact'),
        () => import('../components/FAQ'),
      ];

      // Загружаем компоненты последовательно, чтобы не перегружать браузер
      for (const component of criticalComponents) {
        await preloadComponent(component, { priority: 'high' });
        // Небольшая пауза между загрузками
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    };

    preloadCritical();
  }, [preloadComponent]);
}

/**
 * Хук для предзагрузки компонентов при взаимодействии пользователя
 */
export function useInteractionPreload() {
  const { preloadComponent } = usePreload();

  const preloadOnHover = useCallback((importFn: () => Promise<any>) => {
    return preloadComponent(importFn, { delay: 200, priority: 'low' });
  }, [preloadComponent]);

  const preloadOnFocus = useCallback((importFn: () => Promise<any>) => {
    return preloadComponent(importFn, { delay: 100, priority: 'high' });
  }, [preloadComponent]);

  return {
    preloadOnHover,
    preloadOnFocus,
  };
}
