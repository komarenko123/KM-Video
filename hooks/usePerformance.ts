import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * Хук для отслеживания производительности компонентов
 */
export function usePerformanceMonitor(componentName: string) {
  const renderStartTime = useRef<number>(0);
  const renderCount = useRef<number>(0);

  useEffect(() => {
    renderStartTime.current = performance.now();
    renderCount.current += 1;

    return () => {
      const renderTime = performance.now() - renderStartTime.current;
      if (renderTime > 16) { // Больше 16ms (60fps)
        console.warn(`Slow render in ${componentName}: ${renderTime.toFixed(2)}ms`);
      }
    };
  });

  return {
    renderCount: renderCount.current,
  };
}

/**
 * Хук для дебаунсинга значений
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Хук для троттлинга функций
 */
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef<number>(0);

  return useCallback(
    ((...args: any[]) => {
      if (Date.now() - lastRun.current >= delay) {
        callback(...args);
        lastRun.current = Date.now();
      }
    }) as T,
    [callback, delay]
  );
}

/**
 * Хук для оптимизации скролла
 */
export function useOptimizedScroll(
  callback: (scrollTop: number) => void,
  delay: number = 16
) {
  const ticking = useRef<boolean>(false);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        callback(window.scrollY);
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, [callback]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
}

/**
 * Хук для измерения размера элементов
 */
export function useElementSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    resizeObserver.observe(ref.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return { ref, size };
}

/**
 * Хук для ленивой инициализации тяжелых вычислений
 */
export function useLazyInit<T>(initFn: () => T, deps: any[] = []): T | null {
  const [value, setValue] = useState<T | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      // Используем requestIdleCallback для выполнения в свободное время
      const init = () => {
        const result = initFn();
        setValue(result);
        setIsInitialized(true);
      };

      if ('requestIdleCallback' in window) {
        requestIdleCallback(init);
      } else {
        setTimeout(init, 0);
      }
    }
  }, [initFn, isInitialized, ...deps]);

  return value;
}
