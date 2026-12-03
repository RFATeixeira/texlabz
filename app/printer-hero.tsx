"use client";

import { useEffect, useRef } from "react";

export default function PrinterHero() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function sendPointer(x: number, y: number) {
      frame.current?.contentWindow?.postMessage({ type: "tex-printer-pointer", x, y }, window.location.origin);
    }

    function followPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      sendPointer(2 * event.clientX / window.innerWidth - 1, 2 * event.clientY / window.innerHeight - 1);
    }

    function resetPointer() {
      sendPointer(0, 0);
    }

    window.addEventListener("pointermove", followPointer, { passive: true });
    window.addEventListener("blur", resetPointer);
    document.documentElement.addEventListener("pointerleave", resetPointer);
    reducedMotion.addEventListener("change", resetPointer);
    return () => {
      window.removeEventListener("pointermove", followPointer);
      window.removeEventListener("blur", resetPointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      reducedMotion.removeEventListener("change", resetPointer);
    };
  }, []);

  return (
    <iframe
      ref={frame}
      className="hero-visual printer-frame"
      src="/impressora-3d.html?modo=home&v=4"
      title="Impressora 3D imprimindo o logo TEX"
      tabIndex={-1}
    />
  );
}
