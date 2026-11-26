"use client";

import Image from "next/image";
import { useState } from "react";
import type { PostSlide } from "./posts";
import { Icon } from "./ui";

export default function MediaCarousel({ slides }: { slides: PostSlide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const position = Math.min(index, total - 1);
  const slide = slides[position];

  function move(delta: number) {
    setIndex((current) => (Math.min(current, total - 1) + delta + total) % total);
  }

  return <>
    {slide.type === "video" ?
      <video key={slide.src} className="post-video" src={slide.src} poster={slide.poster} controls playsInline preload="none" aria-label={`Vídeo ${position + 1} de ${total} da publicação`} /> :
      <Image src={slide.src} alt={total > 1 ? `Imagem ${position + 1} de ${total} da publicação` : "Imagem da publicação"} fill unoptimized />}
    {total > 1 && <div className="carousel-controls" role="group" aria-label="Navegação do carrossel">
      <button type="button" aria-label="Mídia anterior" onClick={() => move(-1)}><Icon name="arrow" /></button>
      <span className="carousel-announcement" aria-live="polite">Mídia {position + 1} de {total}</span>
      <button type="button" aria-label="Próxima mídia" onClick={() => move(1)}><Icon name="arrow" /></button>
    </div>}
  </>;
}
