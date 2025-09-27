// src/hooks/useScrollLockAt.ts
import { useEffect } from "react";

/**
 * Фиксирует «потолок» прокрутки на элементе с targetId.
 * При первом заходе (если нет #hash) мгновенно скроллит к нему.
 */
export function useScrollLockAt(targetId: string, offset = 80) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const getLockTop = () =>
      Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);

    let lockTop = getLockTop();
    let touchStartY = 0;

    // Мгновенный скролл к якорю (не мешаем, если пришли с #hash)
    if (!window.location.hash) {
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo({ top: lockTop });
      html.style.scrollBehavior = prev || "";
    }

    const onResize = () => {
      lockTop = getLockTop();
      if (window.scrollY < lockTop) {
        window.scrollTo({ top: lockTop });
      }
    };

    const onScroll = () => {
      if (window.scrollY < lockTop) {
        window.scrollTo({ top: lockTop });
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Колесом «вверх» у потолка — не даём проскроллить
      if (e.deltaY < 0 && window.scrollY <= lockTop + 1) {
        e.preventDefault();
        window.scrollTo({ top: lockTop });
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      const dy = (e.touches[0]?.clientY ?? 0) - touchStartY; // >0 — свайп вниз (проскроллить вверх)
      if (dy > 0 && window.scrollY <= lockTop + 1) {
        e.preventDefault();
        window.scrollTo({ top: lockTop });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const upKeys = new Set(["ArrowUp", "Home", "PageUp"]);
      const shiftSpaceUp = e.key === " " && e.shiftKey;
      if ((upKeys.has(e.key) || shiftSpaceUp) && window.scrollY <= lockTop + 1) {
        e.preventDefault();
        window.scrollTo({ top: lockTop });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel as EventListener);
      window.removeEventListener("touchstart", onTouchStart as EventListener);
      window.removeEventListener("touchmove", onTouchMove as EventListener);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [targetId, offset]);
}
