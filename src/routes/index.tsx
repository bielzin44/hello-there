import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Brain, Check, ChevronDown, ClipboardList, FileText, Gift, Lock, Quote, ShieldCheck, Stethoscope, Zap } from "lucide-react";

export const Route = createFileRoute("/")({ component: EnfermagemLanding });

const asset = "/images/enfermagem";
const price = "R$ 14,90";

function checkoutUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.origin === "https://pay.cakto.com.br" && url.pathname.length > 1 &&
      !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
const checkout = checkoutUrl(import.meta.env["VITE_CAKTO_ENFERMAGEM_URL"]);

const books = [
  { id: "mapa-1", title: "Mapas Mentais — Parte 1", count: "44 mapas • 5 módulos", description: "Construa sua base: SUS, ética, segurança do paciente, fundamentos, medicamentos e cálculos." },
  { id: "mapa-2", title: "Mapas Mentais — Parte 2", count: "40 mapas • 5 módulos", description: "Revise imunização, vigilância, saúde do adulto, da pessoa idosa, da mulher e da criança, além de urgências." },
  { id: "mapa-3", title: "Mapas Mentais — Parte 3", count: "36 mapas • 6 módulos", description: "Aprofunde a revisão de perioperatório, CME, hemoterapia, saúde mental, procedimentos e assistência." },
] as const;

const bonuses = [
  { id: "memoria", title: "Manual da Memorização em Enfermagem", count: "41 folhas", description: "Use macetes, associações e mnemônicos para fixar conceitos. Treine com 20 desafios e confira as respostas." },
  { id: "pegadinhas", title: "40 Pegadinhas Comentadas", count: "12 folhas", description: "Treine sua atenção às alternativas que confundem candidatos e entenda por que conceitos semelhantes não são iguais." },
  { id: "casos", title: "20 Casos Clínicos Simulados", count: "17 folhas", description: "Coloque o conhecimento em prática com situações simuladas e comentários que ajudam a compreender o raciocínio." },
  { id: "questoes", title: "60 Questões com Gabarito Comentado", count: "26 folhas", description: "Descubra os pontos que ainda precisa revisar e aprenda com as explicações do gabarito." },
] as const;

const materials = [...books, ...bonuses];
type Material = (typeof materials)[number];

function PreviewImage({ item, variant = "cover", className = "" }: { item: Material; variant?: "cover" | "sample"; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`enf-image-placeholder ${className}`} role="img" aria-label={`Prévia de ${item.title} não disponível`}><BookOpen aria-hidden="true" size={32}/><strong>{item.title}</strong><small>{item.count}</small><span>Prévia indisponível</span></div>;
  return <img className={className} src={`${asset}/${item.id}-${variant}.webp`} width={650} height={919} alt={`${variant === "cover" ? "Apresentação" : "Página interna"} — ${item.title}`} loading="lazy" onError={() => setFailed(true)}/>;
}

function NurseHero() {
  const [failed, setFailed] = useState(false);
  if (failed) return <figure className="enf-hero-art" aria-label="Capas reais das apostilas"><PreviewImage item={books[0]} className="enf-hero-cover"/><div className="enf-hero-bonuses"><PreviewImage item={bonuses[0]}/><PreviewImage item={bonuses[3]}/></div></figure>;
  return <figure className="enf-nurse-hero"><img src={`${asset}/enfermeira-kit.webp`} width={848} height={1060} alt="Ilustração publicitária de uma enfermeira segurando o kit de preparação para concursos" fetchPriority="high" onError={() => setFailed(true)}/><figcaption>Imagem ilustrativa. Os materiais são entregues em formato digital PDF.</figcaption></figure>;
}

function BuyButton({ compact = false }: { compact?: boolean }) {
  if (!checkout) {
    return compact ? <a className="rf-cta" href="#oferta"><span>Quero estudar com o kit</span><strong>{price}</strong></a> :
      <><button className="rf-cta enf-unavailable" disabled>Compra temporariamente indisponível</button><p className="enf-checkout-note" role="status">O checkout ainda não está disponível.</p></>;
  }
  return <a className="rf-cta rf-cta-full" href={checkout}><span>Quero meu kit de Enfermagem</span>{compact && <strong>{price}</strong>}</a>;
}

function OfferMarquee() {
  return <div className="rf-topline" role="region" aria-label="Oferta especial"><div className="rf-offer-track" aria-hidden="true">{[0,1].map(copy => <div className="rf-offer-strip" key={copy}>{[0,1,2,3].map(n => <span className="rf-offer-message" key={n}>⚡ 120 MAPAS MENTAIS + 4 BÔNUS • R$ 14,90 • PAGAMENTO ÚNICO</span>)}</div>)}</div></div>;
}

function Catalog({ items }: { items: readonly Material[] }) {
  return <div className="rf-catalog rf-book-grid enf-catalog">{items.map(item => <article key={item.id}><PreviewImage item={item}/><div><h3>{item.title}</h3><p className="enf-count">{item.count}</p><p>{item.description}</p></div></article>)}</div>;
}

type Testimonial = { name: string; role?: string; quote: string };

// Exemplos fictícios, claramente identificados. Substituir por relatos autênticos autorizados quando disponíveis.
const testimonials: readonly Testimonial[] = [
  { name: "Memorização visual", role: "Exemplo fictício • não é relato de cliente", quote: "Em vez de tentar decorar textos longos, eu poderia usar os mapas ilustrados para relacionar os conceitos e revisar os pontos principais." },
  { name: "Estudo organizado", role: "Exemplo fictício • não é relato de cliente", quote: "Com as apostilas divididas por módulos, eu teria uma maneira mais prática de organizar os assuntos do meu concurso." },
  { name: "Revisão na rotina", role: "Exemplo fictício • não é relato de cliente", quote: "Eu poderia aproveitar os intervalos para revisar os mapas no celular e, depois, praticar com as questões e o gabarito comentado." },
];

function Testimonials() {
  return <section id="depoimentos" className="rf-section enf-testimonials" aria-labelledby="titulo-depoimentos">
    <div className="rf-wrap">
      <div className="rf-section-head">
        <p className="rf-kicker">EXPERIÊNCIA DE ESTUDO</p>
        <h2 id="titulo-depoimentos">Imagine como o kit pode ajudar nos seus estudos</h2>
        <p>Três exemplos fictícios de uso do material. Não representam avaliações ou depoimentos de compradores reais.</p>
      </div>
      <div className="enf-testimonial-row" tabIndex={0} role="region" aria-label="Exemplos fictícios de experiências de estudo">
        {testimonials.map((item,index) => <article className="enf-testimonial-card" key={index}>
          <Quote size={28} aria-hidden="true"/>
          <blockquote>{item.quote}</blockquote>
          <div className="enf-testimonial-person"><span className="enf-testimonial-initial" aria-hidden="true">{index + 1}</span><div><strong>{item.name}</strong>{item.role && <small>{item.role}</small>}</div></div>
        </article>)}
      </div>
    </div>
  </section>;
}

const faq = [
  ["Para quem é este material?", "O kit foi pensado especialmente para estudantes e candidatos a concursos de Técnico de Enfermagem que buscam uma revisão visual e organizada. Compare os módulos com o edital do seu concurso."],
  ["O material é físico?", "Você recebe arquivos digitais em PDF, não livros físicos. Pode estudar pelo celular, tablet ou computador, ou imprimir as páginas que desejar."],
  ["Preciso pagar mensalidade?", "Não! São R$ 14,90 pelo kit completo, em pagamento único, sem mensalidade."],
  ["O material garante aprovação?", "O kit é um apoio para organizar e reforçar seus estudos. A aprovação depende da sua preparação e do concurso. Consulte o edital e as fontes oficiais."],
  ["Como recebo os PDFs?", "Assim que a compra for confirmada, siga as instruções de acesso fornecidas pela plataforma de pagamento."],
];

function EnfermagemLanding() {
  return <div className="rf-site enf-site">
    <a className="rf-skip" href="#conteudo-principal">Pular para o conteúdo</a>
    <header className="rf-header"><OfferMarquee/></header>
    <main id="conteudo-principal">
      <section id="topo" className="rf-hero" aria-labelledby="titulo-principal">
        <div className="rf-wrap rf-hero-grid">
          <div className="rf-hero-copy">
            <p className="rf-kicker">PREPARAÇÃO VISUAL PARA CONCURSOS DE ENFERMAGEM</p>
            <h1 id="titulo-principal">Você não precisa decorar apostilas enormes para <em>se preparar para seu concurso de Enfermagem.</em></h1>
            <p className="rf-hero-deck">Transforme conteúdos difíceis em revisões visuais, organizadas e fáceis de consultar. Com <strong>120 mapas mentais ilustrados e 4 bônus inclusos no kit</strong>, você pode estudar, testar seus conhecimentos e identificar o que precisa revisar — mesmo com uma rotina corrida.</p>
            <ul className="enf-hero-benefits"><li><Check size={18} aria-hidden="true"/> 120 mapas mentais em 16 módulos</li><li><Check size={18} aria-hidden="true"/> 3 apostilas completas + 4 bônus</li><li><Check size={18} aria-hidden="true"/> Revise no celular ou imprima seus PDFs</li></ul><div className="rf-hero-actions"><BuyButton compact/></div>
            <p className="rf-trust"><ShieldCheck size={17} aria-hidden="true"/> Pagamento único de R$ 14,90 · Sem mensalidade · PDF digital</p>
          </div>
          <NurseHero/>
        </div>
      </section>

      <section id="amostras" className="rf-section rf-samples" aria-labelledby="titulo-amostras">
        <div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-amostras">Veja como os assuntos ficam mais fáceis de visualizar</h2><p>Confira páginas reais das apostilas: esquemas coloridos, resumos visuais e exercícios comentados. É o conteúdo que você recebe, sem imagens genéricas.</p></div>
        <div className="rf-sample-window"><div className="rf-sample-track">{[false,true].map(clone => <div className="rf-sample-strip" key={String(clone)} aria-hidden={clone || undefined}>{materials.map(item => <PreviewImage key={item.id} item={item} variant="sample" className="rf-sample-page"/>)}</div>)}</div></div>
        <div className="rf-field-examples"><div className="rf-section-head"><h3>Um jeito mais organizado de estudar em 3 passos</h3></div><div className="rf-steps"><p><BookOpen size={18} aria-hidden="true"/> Entenda com os mapas</p><p><ClipboardList size={18} aria-hidden="true"/> Pratique com questões</p><p><Brain size={18} aria-hidden="true"/> Revise seus pontos fracos</p></div></div></div>
      </section>
      <section className="rf-section enf-method" aria-labelledby="titulo-metodo"><div className="rf-wrap"><div className="rf-section-head"><p className="rf-kicker">ESTUDE COM UM OBJETIVO</p><h2 id="titulo-metodo">Chega de reler o mesmo conteúdo sem saber se aprendeu</h2><p>Entre trabalho, estágio e rotina pessoal, nem sempre sobra tempo para montar resumos. O kit reúne ferramentas para aproveitar melhor seus momentos de estudo.</p></div><div className="enf-method-grid"><article><Brain size={30} aria-hidden="true"/><h3>Visualize antes de memorizar</h3><p>Encontre relações entre os conceitos com mapas mentais e esquemas ilustrados.</p></article><article><ClipboardList size={30} aria-hidden="true"/><h3>Treine o raciocínio de prova</h3><p>Resolva questões e situações simuladas para descobrir onde ainda tem dúvidas.</p></article><article><BookOpen size={30} aria-hidden="true"/><h3>Revise com mais direção</h3><p>Volte aos temas que errou, em vez de recomeçar toda a matéria.</p></article></div><div className="enf-method-action"><a className="rf-cta" href="#oferta">Quero conhecer o kit completo</a></div></div></section>
      <section id="cadernos" className="rf-section" aria-labelledby="titulo-cadernos"><div className="rf-wrap"><div className="rf-section-head"><p className="rf-kicker">SEU MATERIAL PRINCIPAL</p><h2 id="titulo-cadernos">120 mapas mentais para guiar suas revisões</h2><p>Três apostilas e 16 módulos para organizar seu estudo do núcleo comum aos assuntos específicos. Consulte o tema que precisa revisar, sem procurar informações em várias fontes ao mesmo tempo.</p></div><Catalog items={books}/></div></section>
      <section id="bonus" className="rf-section rf-bonus" aria-labelledby="titulo-bonus"><div className="rf-wrap"><div className="rf-section-head"><p className="rf-kicker">4 BÔNUS INCLUÍDOS NO KIT</p><h2 id="titulo-bonus">Além dos mapas, você recebe 4 ferramentas para praticar e fixar</h2><p>Não fique apenas na leitura. Use os bônus para reforçar a memória, entender pegadinhas, aplicar o conteúdo em casos simulados e corrigir seus erros.</p></div><Catalog items={bonuses}/></div></section>
      <Testimonials/>
      <section id="oferta" className="rf-section rf-offer" aria-labelledby="titulo-oferta"><div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-oferta">Seu kit completo de preparação por apenas R$ 14,90</h2><p>Receba as três apostilas e os quatro bônus em um único pagamento. São sete materiais digitais para complementar seus estudos, sem assinatura.</p></div>
        <div className="rf-offer-grid enf-single-offer"><article className="rf-price-card rf-price-card-full">
          <span className="rf-plan-badge"><Gift size={14} aria-hidden="true"/> Kit completo</span>
          <div className="rf-price-card-head"><h3>Enfermagem para Concursos</h3><p className="rf-plan-description">7 materiais digitais • Mapas, memória e prática</p><div className="rf-plan-payment"><p className="rf-plan-price">{price}</p><p className="rf-pay-info">Pagamento único</p></div></div>
          <div className="rf-price-card-body"><h4><BookOpen size={18} aria-hidden="true"/> 120 mapas mentais • 16 módulos</h4><ul className="rf-plan-list" aria-label="Apostilas incluídas">{books.map(item => <li key={item.id}><Check size={16} aria-hidden="true"/>{item.title}</li>)}</ul>
          <div className="rf-plan-bonuses"><h4><Gift size={18} aria-hidden="true"/> 4 bônus inclusos</h4><ul className="rf-plan-list" aria-label="Bônus incluídos">{bonuses.map(item => <li key={item.id}><Check size={16} aria-hidden="true"/>{item.title}</li>)}</ul></div></div>
          <div className="rf-plan-checkout"><BuyButton/><p className="rf-plan-badges"><span><Lock size={11} aria-hidden="true"/> Compra segura</span><span><ShieldCheck size={11} aria-hidden="true"/> Garantia legal de 7 dias</span><span><Zap size={11} aria-hidden="true"/> Produto digital</span></p></div>
        </article></div></div></section>
      <section className="rf-section rf-faq" aria-labelledby="titulo-duvidas"><div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-duvidas">Tudo o que você precisa saber antes de adquirir</h2></div>{faq.map(([question,answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>
    </main>
    <footer className="rf-footer"><div className="rf-wrap"><span><Stethoscope size={18} aria-hidden="true"/> Enfermagem para Concursos</span><span><FileText size={17} aria-hidden="true"/> Material educacional para revisão de concursos • Consulte fontes oficiais e protocolos vigentes</span></div></footer>
  </div>;
}
