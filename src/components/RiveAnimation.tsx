"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Alignment, Fit, Layout, useRive } from "@rive-app/react-webgl2";

type RiveAnimationProps = {
  src: string;
  stateMachine?: string;
  className?: string;
  label: string;
  fallback?: ReactNode;
  autoplay?: boolean;
};

/**
 * Lazy-by-visibility Rive surface.
 * The asset is loaded only when the component enters the viewport. If the user
 * requests reduced motion or the runtime/asset fails, the accessible fallback
 * remains available instead of leaving an empty canvas.
 */
export default function RiveAnimation({
  src,
  stateMachine,
  className,
  label,
  fallback = null,
  autoplay = true,
}: RiveAnimationProps) {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState(false);
  const { RiveComponent } = useRive(
    {
      src: visible && !reducedMotion ? src : "",
      stateMachines: stateMachine,
      autoplay: autoplay && !reducedMotion,
      layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
      onLoadError: () => setFailed(true),
    },
    { shouldResizeCanvasToContainer: true },
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = document.querySelector<HTMLElement>(`[data-rive-src="${CSS.escape(src)}"]`);
    if (!node || reducedMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [src, reducedMotion]);

  if (reducedMotion || failed) return <>{fallback}</>;

  return (
    <div className={className} data-rive-src={src} role="img" aria-label={label}>
      {visible ? <RiveComponent aria-hidden="true" /> : fallback}
    </div>
  );
}
