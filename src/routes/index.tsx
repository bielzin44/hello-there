import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Brain, Check, ChevronDown, ClipboardList, FileText, Gift, Lock, ShieldCheck, Stethoscope, Zap } from "lucide-react";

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
  { id: "mapa-1", title: "Mapas Mentais — Parte 1", count: "44 mapas • 5 módulos", description: "SUS, ética, segurança, fundamentos, medicamentos e cálculos." },
  { id: "mapa-2", title: "Mapas Mentais — Parte 2", count: "40 mapas • 5 módulos", description: "Imunização, vigilância, saúde do adulto e da pessoa idosa, mulher e criança, urgências." },
  { id: "mapa-3", title: "Mapas Mentais — Parte 3", count: "36 mapas • 6 módulos", description: "Perioperatório, CME, hemoterapia, saúde mental, procedimentos, cálculos e assistência." },
] as const;

const bonuses = [
  { id: "memoria", title: "Manual da Memorização em Enfermagem", count: "41 folhas", description: "Macetes, mnemônicos, associações visuais e 20 desafios com respostas." },
  { id: "pegadinhas", title: "40 Pegadinhas Comentadas", count: "12 folhas", description: "Entenda as armadilhas das provas e aprenda a diferenciar conceitos parecidos." },
  { id: "casos", title: "20 Casos Clínicos Simulados", count: "17 folhas", description: "Pratique a aplicação da teoria em situações de assistência com comentários." },
  { id: "questoes", title: "60 Questões com Gabarito Comentado", count: "26 folhas", description: "Teste o que aprendeu e use os comentários para revisar seus erros." },
] as const;

const materials = [...books, ...bonuses];
type Material = (typeof materials)[number];

function PreviewImage({ item, variant = "cover", className = "" }: { item: Material; variant?: "cover" | "sample"; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`enf-image-placeholder ${className}`} role="img" aria-label={`Prévia de ${item.title} não disponível`}><BookOpen aria-hidden="true" size={32}/><strong>{item.title}</strong><small>{item.count}</small><span>Prévia indisponível</span></div>;
  return <img className={className} src={`${asset}/${item.id}-${variant}.webp`} width={650} height={919} alt={`${variant === "cover" ? "Apresentação" : "Página interna"} — ${item.title}`} loading="lazy" onError={() => setFailed(true)}/>;
}

function BuyButton({ compact = false }: { compact?: boolean }) {
  if (!checkout) {
    return compact ? <a className="rf-cta" href="#oferta"><span>Conheça o kit</span><strong>{price}</strong></a> :
      <><button className="rf-cta enf-unavailable" disabled>Compra temporariamente indisponível</button><p className="enf-checkout-note" role="status">O checkout ainda não está disponível.</p></>;
  }
  return <a className="rf-cta rf-cta-full" href={checkout}><span>Quero meu kit completo</span>{compact && <strong>{price}</strong>}</a>;
}

function OfferMarquee() {
  return <div className="rf-topline" role="region" aria-label="Oferta especial"><div className="rf-offer-track" aria-hidden="true">{[0,1].map(copy => <div className="rf-offer-strip" key={copy}>{[0,1,2,3].map(n => <span className="rf-offer-message" key={n}>⚡ KIT COMPLETO • R$ 14,90 • PAGAMENTO ÚNICO</span>)}</div>)}</div></div>;
}

function Catalog({ items }: { items: readonly Material[] }) {
  return <div className="rf-catalog rf-book-grid enf-catalog">{items.map(item => <article key={item.id}><PreviewImage item={item}/><div><h3>{item.title}</h3><p className="enf-count">{item.count}</p><p>{item.description}</p></div></article>)}</div>;
}

const faq = [
  ["Para quem é este material?", "Para estudantes e candidatos a concursos de Técnico de Enfermagem que querem revisar conteúdos de forma visual. Consulte sempre o edital da sua prova."],
  ["O material é físico?", "Não. São apostilas digitais em PDF, para consultar no celular, tablet ou computador e imprimir se desejar."],
  ["Preciso pagar mensalidade?", "Não. O valor anunciado é de R$ 14,90 em pagamento único."],
  ["O material garante aprovação?", "Não. É um apoio para seus estudos e não substitui o edital, as fontes oficiais, cursos ou treinamento profissional."],
  ["Como recebo os PDFs?", "Após a confirmação da compra, siga as instruções de acesso enviadas pela plataforma de pagamento."],
];

function EnfermagemLanding() {
  return <div className="rf-site enf-site">
    <a className="rf-skip" href="#conteudo-principal">Pular para o conteúdo</a>
    <header className="rf-header"><OfferMarquee/></header>
    <main id="conteudo-principal">
      <section id="topo" className="rf-hero" aria-labelledby="titulo-principal">
        <div className="rf-wrap rf-hero-grid">
          <div className="rf-hero-copy">
            <p className="rf-kicker">ENFERMAGEM PARA CONCURSOS • TÉCNICO DE ENFERMAGEM</p>
            <h1 id="titulo-principal">Estuda, estuda e na hora da prova <em>parece que esqueceu tudo?</em></h1>
            <p className="rf-hero-deck">Revise os assuntos essenciais com <strong>120 mapas mentais ilustrados, 16 módulos e 4 bônus</strong>. Organize o conteúdo, pratique questões e reforce a memorização sem depender de resumos enormes.</p>
            <div className="rf-hero-actions"><BuyButton compact/></div>
            <p className="rf-trust"><ShieldCheck size={17} aria-hidden="true"/> Pagamento único · Material digital em PDF</p>
          </div>
          <figure className="enf-hero-art" aria-label="Apresentação das apostilas">
            <PreviewImage item={books[0]} className="enf-hero-cover"/>
            <div className="enf-hero-bonuses"><PreviewImage item={bonuses[0]}/><PreviewImage item={bonuses[3]}/></div>
          </figure>
        </div>
      </section>

      <section id="amostras" className="rf-section rf-samples" aria-labelledby="titulo-amostras">
        <div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-amostras">Veja o material por dentro</h2><p>Mapas mentais, fichas ilustradas, situações simuladas e questões para revisar de forma ativa.</p></div>
        <div className="rf-sample-window"><div className="rf-sample-track">{[false,true].map(clone => <div className="rf-sample-strip" key={String(clone)} aria-hidden={clone || undefined}>{materials.map(item => <PreviewImage key={item.id} item={item} variant="sample" className="rf-sample-page"/>)}</div>)}</div></div>
        <div className="rf-field-examples"><div className="rf-section-head"><h3>Estude, pratique e revise</h3></div><div className="rf-steps"><p><BookOpen size={18} aria-hidden="true"/> Revise os mapas</p><p><ClipboardList size={18} aria-hidden="true"/> Resolva questões</p><p><Brain size={18} aria-hidden="true"/> Reforce sua memória</p></div></div></div>
      </section>
      <section id="cadernos" className="rf-section" aria-labelledby="titulo-cadernos"><div className="rf-wrap"><div className="rf-section-head"><p className="rf-kicker">MATERIAL PRINCIPAL</p><h2 id="titulo-cadernos">120 mapas mentais em 3 apostilas</h2><p>16 módulos organizados em três partes para facilitar a revisão do núcleo comum e da trilha específica.</p></div><Catalog items={books}/></div></section>
      <section id="bonus" className="rf-section rf-bonus" aria-labelledby="titulo-bonus"><div className="rf-wrap"><div className="rf-section-head"><p className="rf-kicker">JÁ INCLUÍDOS NO PREÇO</p><h2 id="titulo-bonus">4 bônus para estudar com mais estratégia</h2><p>Memorize os conceitos, reconheça pegadinhas, pratique situações clínicas e corrija seus erros.</p></div><Catalog items={bonuses}/></div></section>
      <section id="oferta" className="rf-section rf-offer" aria-labelledby="titulo-oferta"><div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-oferta">Tudo em um único plano</h2><p>Leve os 120 mapas mentais e todos os bônus desta oferta, sem mensalidades.</p></div>
        <div className="rf-offer-grid enf-single-offer"><article className="rf-price-card rf-price-card-full">
          <span className="rf-plan-badge"><Gift size={14} aria-hidden="true"/> Kit completo</span>
          <div className="rf-price-card-head"><h3>Enfermagem para Concursos</h3><p className="rf-plan-description">Material principal + 4 bônus em PDF</p><div className="rf-plan-payment"><p className="rf-plan-price">{price}</p><p className="rf-pay-info">Pagamento único</p></div></div>
          <div className="rf-price-card-body"><h4><BookOpen size={18} aria-hidden="true"/> 120 mapas mentais • 16 módulos</h4><ul className="rf-plan-list" aria-label="Apostilas incluídas">{books.map(item => <li key={item.id}><Check size={16} aria-hidden="true"/>{item.title}</li>)}</ul>
          <div className="rf-plan-bonuses"><h4><Gift size={18} aria-hidden="true"/> 4 bônus inclusos</h4><ul className="rf-plan-list" aria-label="Bônus incluídos">{bonuses.map(item => <li key={item.id}><Check size={16} aria-hidden="true"/>{item.title}</li>)}</ul></div></div>
          <div className="rf-plan-checkout"><BuyButton/><p className="rf-plan-badges"><span><Lock size={11} aria-hidden="true"/> Compra segura</span><span><ShieldCheck size={11} aria-hidden="true"/> Garantia legal de 7 dias</span><span><Zap size={11} aria-hidden="true"/> Produto digital</span></p></div>
        </article></div></div></section>
      <section className="rf-section rf-faq" aria-labelledby="titulo-duvidas"><div className="rf-wrap"><div className="rf-section-head"><h2 id="titulo-duvidas">Dúvidas frequentes</h2></div>{faq.map(([question,answer]) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>
    </main>
    <footer className="rf-footer"><div className="rf-wrap"><span><Stethoscope size={18} aria-hidden="true"/> Enfermagem para Concursos</span><span><FileText size={17} aria-hidden="true"/> Material educacional digital • Não substitui protocolos clínicos</span></div></footer>
  </div>;
}
