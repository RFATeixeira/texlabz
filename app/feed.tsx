import Image from "next/image";
import MediaCarousel from "./media-carousel";
import { getInstagramFeed } from "./instagram";
import { examples } from "./posts";
import { Icon, SocialLink } from "./ui";

export function FeedSection({ title = "Publicações recentes", children }: { title?: string; children: React.ReactNode }) {
  return <section className="projects reveal" id="projetos" aria-labelledby="projects-title">
    <div className="section-heading">
      <div><p className="eyebrow"><Icon name="instagram" /> INSTAGRAM</p><h2 id="projects-title">{title}</h2></div>
      <SocialLink>Ver @texlabz</SocialLink>
    </div>
    {children}
  </section>;
}

export async function Feed() {
  const { posts, status } = await getInstagramFeed();
  const cards = status === "unconfigured" ? examples : posts;

  return <FeedSection title={status === "unconfigured" ? "Projetos e inspirações" : undefined}>
    {status === "unconfigured" && <p className="section-note">Exemplos ilustrativos de impressão 3D. Acompanhe as publicações da TexLabz no Instagram.</p>}
    {status === "unavailable" && <p className="section-note">O feed está temporariamente indisponível. As publicações estão no perfil do Instagram.</p>}
    {status === "ready" && !posts.length && <p className="section-note">Nenhuma publicação disponível no momento.</p>}
    {cards.length > 0 && <div className="project-grid">
      {cards.map((post) => <article className="project-card" key={post.url ?? post.title}>
        <div className="project-image">
          {post.slides?.length ? <MediaCarousel slides={post.slides} /> : post.image ? <Image src={post.image} alt={post.alt} unoptimized={!!post.url} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" /> : <Icon name="instagram" />}
          {post.category !== "Carrossel" && <span className="project-category">{post.category}</span>}
        </div>
        <div className="project-detail">
          <div className="project-text" tabIndex={0}>
            <h3>{post.title}</h3>
            {post.description && <p className="post-caption">{post.description}</p>}
          </div>
          {post.url && <SocialLink href={post.url} className="text-link">Ver publicação</SocialLink>}
        </div>
      </article>)}
    </div>}
  </FeedSection>;
}
