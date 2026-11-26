import { delivery, direct, Icon, SocialLink } from "../ui";

export const metadata = { title: "Contato" };

export default function Contato() {
  return <main className="inner">
    <header className="inner-heading"><p className="eyebrow"><Icon name="message" /> CONTATO</p><h1>Fale com a <em>TexLabz.</em></h1><p>Envie sua ideia, tire dúvidas sobre impressão 3D ou converse sobre um orçamento pelo Instagram.</p><p className="delivery"><Icon name="pin" /> {delivery}</p></header>
    <section className="island info-card contact-card"><Icon name="instagram" /><h2>@texlabz</h2><div className="actions"><SocialLink href={direct} className="button primary">Enviar mensagem</SocialLink><SocialLink>Visitar perfil</SocialLink></div></section>
  </main>;
}
