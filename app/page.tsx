import Link from "next/link";
import { Suspense } from "react";
import { Feed, FeedSection } from "./feed";
import PrinterHero from "./printer-hero";
import { delivery, Icon } from "./ui";

export default function Home() {
  return <main>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="signal" /> ESTÚDIO DE IMPRESSÃO 3D</p>
        <h1 id="hero-title">Ideias que<br />ganham <em>forma<span>.</span></em></h1>
        <p>Da primeira camada ao projeto final. Explore o universo da impressão 3D e descubra o que você pode criar com a TexLabz.</p>
        <div className="actions">
          <a className="button primary" href="#projetos">Explorar projetos <Icon name="arrow" /></a>
          <Link className="button secondary" href="/orcamento">Pedir orçamento <Icon name="external" /></Link>
        </div>
        <p className="delivery"><Icon name="pin" /> {delivery}</p>
      </div>
      <PrinterHero />
    </section>

    <Suspense fallback={<FeedSection><p className="section-note">Carregando publicações…</p></FeedSection>}>
      <Feed />
    </Suspense>

    <section className="cta island reveal" aria-labelledby="cta-title">
      <div><p className="eyebrow"><Icon name="cube" /> DO MODELO À PEÇA</p><h2 id="cta-title">Como funciona a impressão 3D?</h2><p>Veja as etapas de um projeto, do arquivo digital ao acabamento.</p></div>
      <Link className="button secondary" href="/processo">Conhecer o processo <Icon name="arrow" /></Link>
    </section>
  </main>;
}
