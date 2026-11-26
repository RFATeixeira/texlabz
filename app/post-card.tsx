"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import MediaCarousel from "./media-carousel";
import type { InstagramPost } from "./posts";
import { Icon, SocialLink } from "./ui";

export default function PostCard({ post }: { post: InstagramPost }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const slides = post.slides ?? [];

  function openDetails() {
    dialog.current?.showModal();
    setOpen(true);
  }

  function renderMedia() {
    if (slides.length) return <MediaCarousel slides={slides} index={index} onNavigate={setIndex} />;
    if (post.image) {
      return <Image src={post.image} alt={post.alt} unoptimized={!!post.url} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />;
    }
    return <span className="project-placeholder"><Icon name="instagram" /></span>;
  }

  return <article className="project-card">
    <div className="project-image">
      {renderMedia()}
      {post.category !== "Carrossel" && <span className="project-category">{post.category}</span>}
      <span className="project-instagram"><Icon name="instagram" /></span>
    </div>
    <div className="project-detail">
      <h3><button ref={trigger} type="button" className="project-open" aria-haspopup="dialog" onClick={openDetails}>{post.title}</button></h3>
      {post.url && <SocialLink href={post.url} className="text-link">Ver publicação</SocialLink>}
    </div>
    <dialog
      ref={dialog}
      className="post-dialog"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={() => {
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      {open && <div className="post-dialog-content">
        <div className="post-dialog-header">
          <h2 id={titleId}>{post.title}</h2>
          <button type="button" className="post-close" aria-label="Fechar detalhes" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        </div>
        <div className="project-image post-dialog-media">{renderMedia()}</div>
        {post.description && <p className="post-caption">{post.description}</p>}
        {post.url && <SocialLink href={post.url} className="text-link">Ver publicação no Instagram</SocialLink>}
      </div>}
    </dialog>
  </article>;
}
