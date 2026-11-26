import PostCard from "./post-card";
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
      {cards.map((post) => <PostCard post={post} key={post.url ?? post.title} />)}
    </div>}
  </FeedSection>;
}
