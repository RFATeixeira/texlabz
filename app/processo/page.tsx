import Link from "next/link";
import { Icon } from "../ui";

export const metadata = { title: "Como funciona a impressão 3D" };

const steps = [
  ["Ideia e medidas", "Descreva o que você quer criar, para que serve e quais dimensões precisam ser respeitadas. Fotos e esboços ajudam a entender o formato e os encaixes."],
  ["Modelo 3D", "O arquivo digital define a geometria da peça. Se você já tiver um STL ou 3MF, compartilhe-o para avaliação. Se tiver só uma ideia, indique que precisa de modelagem."],
  ["Preparação e impressão", "O software de fatiamento divide o modelo em camadas e define os movimentos da impressora. Na impressão com filamento, o bico deposita o material camada por camada."],
  ["Acabamento e conferência", "Após a impressão, os suportes são removidos quando necessário. As dimensões, os encaixes e o acabamento são conferidos conforme a finalidade da peça."],
];

export default function Processo() {
  return <main className="inner">
    <header className="inner-heading"><p className="eyebrow"><Icon name="layers" /> PROCESSO</p><h1>Da ideia à <em>peça impressa.</em></h1><p>Entenda como um modelo digital vira um objeto físico, camada por camada.</p></header>
    <ol className="steps">{steps.map(([title, description], index) => <li className="island reveal" key={title}><span className="step-number">{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{description}</p></div></li>)}</ol>
    <div className="actions"><Link className="button primary" href="/orcamento">Como pedir orçamento <Icon name="arrow" /></Link></div>
  </main>;
}
