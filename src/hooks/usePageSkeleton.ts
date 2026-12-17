import { createSignal, onCleanup, onMount } from "solid-js";
import { useLocation } from "@solidjs/router";

const preloadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
    if (img.complete) resolve();
  });

/**
 * Manages page-level skeleton visibility using `?skeleton=1` override and
 * initial image preloading with a bounded timeout fallback.
 */
export function usePageSkeleton(imageSrcs: string[], safetyMs = 5000) {
  const location = useLocation();
  const forceSkeleton = () =>
    new URLSearchParams(location.search).get("skeleton") === "1";
  const [imagesReady, setImagesReady] = createSignal(imageSrcs.length === 0);

  onMount(() => {
    if (imageSrcs.length === 0) return;

    let active = true;
    const finish = () => {
      if (active) setImagesReady(true);
    };

    const safetyTimer = setTimeout(finish, safetyMs);
    Promise.all(imageSrcs.map(preloadImage)).then(finish);

    onCleanup(() => {
      active = false;
      clearTimeout(safetyTimer);
    });
  });

  return () => forceSkeleton() || !imagesReady();
}
