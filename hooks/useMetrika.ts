import { useEffect } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    ym?: (counterId: number, action: string, ...args: unknown[]) => void;
  }
}

export function useMetrika(counterId = 103946783) {
  const location = useLocation();

  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.ym === "function") {
      // Отправляем hit на текущий URL
      window.ym(counterId, "hit", window.location.href, {
        title: document.title,
        referer: document.referrer
      });
    }
  }, [location, counterId]);
}
