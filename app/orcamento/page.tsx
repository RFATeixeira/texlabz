import { delivery, direct, Icon, SocialLink } from "../ui";

export const metadata = { title: "Como pedir orçamento" };

export default function Orcamento() {
  return <main className="inner">
    <header className="inner-heading"><p className="eyebrow"><Icon name="message" /> ORÇAMENTO</p><h1>Quanto custa <em>imprimir em 3D?</em></h1><p>O valor depende do material, da quantidade, do tempo de impressão e de etapas como modelagem e acabamento.</p><p className="delivery"><Icon name="pin" /> {delivery}</p></header>
    <div className="info-grid">
      <section className="island info-card"><h2>O que enviar</h2><ul><li>Descrição da peça e do uso pretendido</li><li>Medidas aproximadas e quantidade</li><li>Arquivo STL ou 3MF, fotos ou esboços</li><li>Preferência de cor, acabamento e prazo</li></ul></section>
      <section className="island info-card"><h2>O que combinar</h2><ul><li>Se o arquivo precisa de ajustes ou modelagem</li><li>Material e acabamento adequados ao uso</li><li>Valor, prazo e opções de entrega</li></ul></section>
    </div>
    <div className="actions"><SocialLink href={direct} className="button primary"><Icon name="instagram" /> Solicitar orçamento pelo Direct</SocialLink></div>
  </main>;
}
