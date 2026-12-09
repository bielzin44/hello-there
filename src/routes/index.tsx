import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Download, Gift, Heart, Lock, Palette, Pencil, PlayCircle, Printer, Scissors, ShieldCheck, Sparkles, Star, TreePine, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({meta:[{title:"Mini Livrinhos para Colorir | Especial de Natal"},{name:"description",content:"Uma folha A4, um mini livrinho e muitas possibilidades de diversão. Conheça os kits de atividades para imprimir."}]}),
  component: Landing,
});

// Composição e preços da página de referência; validar inventário, entrega e direitos comerciais antes de habilitar compras.
// Não usar os checkouts de terceiros.
const checkout = { basic:"", full:"" };
type Preview = {title:string;category:string;src:string};
const themes: Preview[] = [
  {
    "title": "Feliz Natal",
    "category": "Natal",
    "src": "/images/natal/tema-01.webp"
  },
  {
    "title": "Natal divertido",
    "category": "Natal",
    "src": "/images/natal/tema-02.webp"
  },
  {
    "title": "Renas do Natal",
    "category": "Natal",
    "src": "/images/natal/tema-03.webp"
  },
  {
    "title": "Papai Noel e amigos",
    "category": "Natal",
    "src": "/images/natal/tema-04.webp"
  },
  {
    "title": "Árvore e boneco de neve",
    "category": "Natal",
    "src": "/images/natal/tema-05.webp"
  },
  {
    "title": "Papai Noel clássico",
    "category": "Natal",
    "src": "/images/natal/tema-06.webp"
  },
  {
    "title": "Mickey e Minnie de Natal",
    "category": "Natal",
    "src": "/images/natal/tema-07.webp"
  },
  {
    "title": "Árvore e enfeites",
    "category": "Natal",
    "src": "/images/natal/tema-08.webp"
  },
  {
    "title": "Papai Noel para colorir",
    "category": "Natal",
    "src": "/images/natal/tema-09.webp"
  },
  {
    "title": "Natal na neve",
    "category": "Natal",
    "src": "/images/natal/tema-10.webp"
  },
  {
    "title": "Natal Kawaii",
    "category": "Natal",
    "src": "/images/natal/tema-11.webp"
  },
  {
    "title": "Natal Fofo",
    "category": "Natal",
    "src": "/images/natal/tema-12.webp"
  },
  {
    "title": "Among Us de Natal",
    "category": "Natal",
    "src": "/images/natal/tema-13.webp"
  },
  {
    "title": "Sinos e enfeites de Natal",
    "category": "Natal",
    "src": "/images/natal/tema-14.webp"
  },
  {
    "title": "Cartões de Natal",
    "category": "Natal",
    "src": "/images/natal/tema-15.webp"
  },
  {
    "title": "Barbie",
    "category": "Princesas",
    "src": "/images/natal/tema-16.webp"
  },
  {
    "title": "Moana",
    "category": "Princesas",
    "src": "/images/natal/tema-17.webp"
  },
  {
    "title": "Frozen",
    "category": "Princesas",
    "src": "/images/natal/tema-18.webp"
  },
  {
    "title": "Pequena Sereia",
    "category": "Princesas",
    "src": "/images/natal/tema-19.webp"
  },
  {
    "title": "Branca de Neve",
    "category": "Princesas",
    "src": "/images/natal/tema-20.webp"
  },
  {
    "title": "Pocahontas",
    "category": "Princesas",
    "src": "/images/natal/tema-21.webp"
  },
  {
    "title": "Valente",
    "category": "Princesas",
    "src": "/images/natal/tema-22.webp"
  },
  {
    "title": "A Bela e a Fera",
    "category": "Princesas",
    "src": "/images/natal/tema-23.webp"
  },
  {
    "title": "Enrolados",
    "category": "Princesas",
    "src": "/images/natal/tema-24.webp"
  },
  {
    "title": "Aladdin",
    "category": "Princesas",
    "src": "/images/natal/tema-25.webp"
  },
  {
    "title": "Batman",
    "category": "Heróis",
    "src": "/images/natal/tema-26.webp"
  },
  {
    "title": "Ben 10",
    "category": "Heróis",
    "src": "/images/natal/tema-27.webp"
  },
  {
    "title": "Homem-Aranha",
    "category": "Heróis",
    "src": "/images/natal/tema-28.webp"
  },
  {
    "title": "Dragon Ball",
    "category": "Heróis",
    "src": "/images/natal/tema-29.webp"
  },
  {
    "title": "Homem de Ferro",
    "category": "Heróis",
    "src": "/images/natal/tema-30.webp"
  },
  {
    "title": "Jovens Titãs",
    "category": "Heróis",
    "src": "/images/natal/tema-31.webp"
  },
  {
    "title": "Bob Esponja",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-32.webp"
  },
  {
    "title": "Bluey",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-33.webp"
  },
  {
    "title": "Carros",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-34.webp"
  },
  {
    "title": "Masha e o Urso",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-35.webp"
  },
  {
    "title": "Coraline",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-36.webp"
  },
  {
    "title": "Meninas Poderosas",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-37.webp"
  },
  {
    "title": "Rei Leão",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-38.webp"
  },
  {
    "title": "Detona Ralph",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-39.webp"
  },
  {
    "title": "Hello Kitty",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-40.webp"
  },
  {
    "title": "Divertida Mente",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-41.webp"
  },
  {
    "title": "Peppa Pig",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-42.webp"
  },
  {
    "title": "Kuromi",
    "category": "Desenhos e personagens",
    "src": "/images/natal/tema-43.webp"
  },
  {
    "title": "Minecraft",
    "category": "Jogos",
    "src": "/images/natal/tema-44.webp"
  },
  {
    "title": "Super Mario",
    "category": "Jogos",
    "src": "/images/natal/tema-45.webp"
  },
  {
    "title": "Minecraft — construção",
    "category": "Jogos",
    "src": "/images/natal/tema-46.webp"
  }
];
const byId = (n:number) => themes[n-1];
const colors = ["#f8d4e1","#dce7ff","#ffe69d","#d6edcc","#e3d7fb"];
const categories = ["Todos","Natal","Princesas","Heróis","Desenhos e personagens","Jogos"];
const heroIds = [6,16,33,26,12,44];
const seasonalIds = [1,3,6,9,10,11,12,15];
const extras = [
 {name:"+20 jogos bíblicos",desc:"Atividades para momentos de aprendizado e convivência.",icon:BookOpen,color:"#e9ddfa"},
 {name:"+150 artes pixel",desc:"Desenhos em quadradinhos para criar e colorir.",icon:Palette,color:"#ffdfad"},
 {name:"Videoaula de montagem",desc:"Acompanhe as etapas da dobra e do recorte.",icon:PlayCircle,color:"#dceaff"},
 {name:"Capa editável no Canva",desc:"Adapte o nome da criança, escola ou festa.",icon:Pencil,color:"#f6d8e5"},
 {name:"Atualizações semanais",desc:"Novos temas conforme a programação do kit.",icon:Sparkles,color:"#deefcf"},
];
function CTA({children="Escolher meus livrinhos"}:{children?:string}){return <a className="ml-cta" href="#pacote-basico">{children}<ArrowRight size={19}/></a>}
function Sample({item,className="",eager=false}:{item:Preview;className?:string;eager?:boolean}){return <img className={className} src={item.src} alt={"Prévia do livrinho: "+item.title} width={540} height={385} loading={eager?"eager":"lazy"} decoding="async"/>}
function Headline({label,title,description}:{label:string;title:string;description?:string}){return <div className="ml-section-head"><span className="ml-label">{label}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
function Gallery(){
 const [category,setCategory]=useState("Todos");
 const [limit,setLimit]=useState(12);
 const [selected,setSelected]=useState<Preview|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=dialog.current;if(selected&&!d?.open)d?.showModal();else if(!selected&&d?.open)d.close()},[selected]);
 const filtered=themes.filter(x=>category==="Todos"||x.category===category);
 return <section className="ml-section ml-gallery-section" id="temas"><div className="ml-wrap"><Headline label="A diversão não acaba no Natal" title="Tem um tema para cada criança!" description="Explore as prévias dos arquivos que recebemos: personagens, princesas, heróis, jogos e uma coleção especial de Natal."/><div className="ml-tabs" role="group" aria-label="Filtrar temas">{categories.map(x=><button type="button" key={x} aria-pressed={category===x} onClick={()=>{setCategory(x);setLimit(12)}}>{x}</button>)}</div><div className="ml-gallery-count">{filtered.length} demonstrações nesta categoria</div><div className="ml-gallery">{filtered.slice(0,limit).map((x,i)=><button className="ml-theme" type="button" key={x.src} style={{background:colors[i%colors.length]}} onClick={()=>setSelected(x)}><div className="ml-theme-img"><Sample item={x}/>{x.category==="Natal"&&<span className="ml-christmas-tag"><TreePine size={12}/> Natal</span>}</div><div className="ml-theme-name"><span>{x.title}</span><span aria-hidden="true">+</span></div></button>)}</div>{limit<filtered.length&&<div className="ml-center"><button className="ml-outline" onClick={()=>setLimit(x=>x+12)}>Mostrar mais temas <ArrowRight size={17}/></button></div>}<dialog ref={dialog} className="ml-dialog" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}} aria-label={selected?.title||"Prévia ampliada"}>{selected&&<><div className="ml-dialog-head"><strong>{selected.title}</strong><button type="button" autoFocus onClick={()=>setSelected(null)} aria-label="Fechar"><X/></button></div><Sample item={selected}/><p>Imagem reduzida para demonstração.</p></>}</dialog></div></section>;
}
function Ribbon(){
 const [paused,setPaused]=useState(false);
 return <section aria-label="Mais temas dos livrinhos" className="ml-ribbon"><div className={"ml-track "+(paused?"ml-paused":"")}>{[0,1].map(copy=><div className="ml-track-strip" key={copy} aria-hidden={copy===1||undefined}>{[1,18,28,12,32,19,44,6,43,34,16,26].map((n,i)=><div className="ml-ribbon-item" key={n} style={{background:colors[i%5]}}><Sample item={byId(n)}/><strong>{byId(n).title}</strong></div>)}</div>)}</div><button className="ml-motion" onClick={()=>setPaused(x=>!x)}>{paused?"Reproduzir":"Pausar"} carrossel</button></section>
}
function Holiday(){
 return <section className="ml-holiday" id="natal"><div className="ml-wrap ml-section"><Headline label="Bônus sazonal nos dois kits" title="A ceia ficou ainda mais divertida!" description="Prepare pequenas surpresas para as crianças, com desenhos natalinos para pintar em família, na escola ou nas comemorações de fim de ano."/><div className="ml-holiday-grid"><article className="ml-holiday-main"><div className="ml-holiday-copy"><span className="ml-holiday-icon"><TreePine size={28}/></span><h3>Natal mágico</h3><p>Papai Noel, renas, bonecos de neve e enfeites em modelos para montar e colorir.</p></div><div className="ml-holiday-samples">{seasonalIds.slice(0,4).map(n=><Sample key={n} item={byId(n)}/>)}</div></article><article className="ml-holiday-side"><div className="ml-holiday-copy"><span className="ml-holiday-icon"><Star size={27}/></span><h3>Natal em família</h3><p>Cartões, temas fofos e atividades para compartilhar carinho nesta época.</p></div><div className="ml-holiday-samples">{seasonalIds.slice(4).map(n=><Sample key={n} item={byId(n)}/>)}</div></article></div><div className="ml-center"><CTA>Quero preparar as lembrancinhas</CTA></div></div></section>
}
function FoldDemo(){
 const [step,setStep]=useState(0);
 const steps=[{name:"Escolha e imprima",desc:"Selecione o desenho e imprima uma folha A4 comum.",icon:Printer},{name:"Dobre e recorte",desc:"Siga as marcações e o tutorial de montagem do modelo. Um adulto deve ajudar com a tesoura.",icon:Scissors},{name:"Pronto para colorir!",desc:"Entregue o mini livrinho com lápis de cor e deixe a criatividade fluir.",icon:Palette}];
 return <section className="ml-wrap ml-section ml-how" id="como-funciona"><Headline label="Simples de fazer" title="Uma folha, três passos, muita diversão."/><div className="ml-how-grid"><div className="ml-steps">{steps.map(({name,desc,icon:Icon},i)=><button type="button" aria-pressed={step===i} className="ml-step" key={name} onClick={()=>setStep(i)}><span className="ml-step-icon"><Icon size={25}/></span><span><small>PASSO {i+1}</small><strong>{name}</strong><span>{desc}</span></span><ArrowRight size={18}/></button>)}</div><div className="ml-fold-stage" aria-label="Ilustração da transformação da folha"><div className="ml-fold-top"><span>FOLHA A4</span><span>MINI LIVRINHO</span></div><div className="ml-fold-visual" key={step}>{step===0?<div className="ml-fold-paper"><Sample item={byId(6)}/></div>:step===1?<div className="ml-fold-paper ml-folding"><Sample item={byId(6)}/><span className="ml-fold-line"/><span className="ml-fold-scissors"><Scissors size={38}/></span></div>:<div className="ml-fold-book"><div className="ml-book-cover"><TreePine size={48}/><strong>Meu Natal para colorir</strong><small>Ilustração de montagem</small></div><div className="ml-book-page"><Star size={49} strokeWidth={1.5}/><span>Minha criação!</span></div></div>}</div><span className="ml-fold-note">{steps[step].name} · demonstração ilustrativa</span><div className="ml-step-controls"><button aria-label="Passo anterior" onClick={()=>setStep(i=>(i+2)%3)}><ChevronLeft size={19}/></button>{steps.map((s,i)=><button key={s.name} aria-label={s.name} aria-pressed={step===i} onClick={()=>setStep(i)}>{i+1}</button>)}<button aria-label="Próximo passo" onClick={()=>setStep(i=>(i+1)%3)}><ChevronRight size={19}/></button></div></div></div></section>
}
function Plans(){
 const base=["Coleção de mini livrinhos em PDF","+600 temas para imprimir","Temas natalinos inclusos","Imprima novamente sempre que precisar"];
 const complete=["Tudo do Kit Básico","+200 temas adicionais (mais de 800 no total)","Acesso vitalício",...extras.map(x=>x.name)];
 return <section className="ml-offer ml-section" id="pacote-basico"><div id="oferta"/><div className="ml-wrap"><Headline label="Escolha o seu pacote" title="Um pequeno investimento, muitas brincadeiras." description="Planos e preços conforme a oferta de referência."/><div className="ml-plans">{[{name:"Kit Básico",price:"12,90",amount:"+600",color:"#e3efdb",ids:[6,33,16],features:base,url:checkout.basic},{name:"Kit Completo",price:"17,90",amount:"+800",color:"#ffe59d",ids:[12,18,28,44],features:complete,url:checkout.full}].map((p,i)=><article key={p.name} className={"ml-plan "+(i?"ml-plan-full":"")}>{i===1&&<div className="ml-plan-ribbon"><Star size={16} fill="currentColor"/> MAIS TEMAS E BÔNUS</div>}<span className="ml-plan-kicker" style={{background:p.color}}>{p.name}</span><div className="ml-plan-pics" style={{background:p.color}}>{p.ids.map((n,j)=><Sample key={n} className={"ml-plan-photo p"+j} item={byId(n)}/>)}</div><h3>{p.amount} temas</h3><span className="ml-plan-holiday"><TreePine size={15}/> Especial de Natal incluído</span><div className="ml-price"><small>R$</small> {p.price}</div><span className="ml-once">Pagamento único</span><ul>{p.features.map(feature=><li key={feature}><Check size={18}/>{feature}</li>)}</ul>{p.url?<a className="ml-cta" href={p.url}>Quero o {p.name}<ArrowRight size={19}/></a>:<button className="ml-cta" disabled>Checkout em configuração</button>}<div className="ml-plan-security"><Lock size={13}/> Compra segura · Garantia de 7 dias</div></article>)}</div><div className="ml-guarantee"><ShieldCheck size={49}/><div><h3>7 dias de garantia</h3><p>Você tem o prazo legal de arrependimento para compras online.</p></div></div></div></section>
}
function Landing(){
 return <div className="ml"><style>{css}</style><div className="ml-top"><TreePine size={15}/> Especial de Natal · diversão que continua durante o ano <Star size={15}/></div><header className="ml-wrap ml-header"><a href="#inicio" className="ml-logo"><span><BookOpen size={27}/></span><div>mini <b>livrinhos</b><small>de colorir</small></div></a><nav><a href="#temas">Ver temas</a><a href="#como-funciona">Como montar</a><a className="ml-nav-buy" href="#pacote-basico">Ver kits <ArrowRight size={15}/></a></nav></header>
 <main id="inicio"><section className="ml-hero"><div className="ml-wrap ml-hero-grid"><div className="ml-hero-copy"><span className="ml-label ml-label-hero"><Sparkles size={15}/> BRINCADEIRAS PARA O ANO INTEIRO</span><h1>Uma folha A4.<br/>Um <em>mini livrinho.</em><br/>Um mundo de cores!</h1><p>Prepare lembrancinhas e momentos criativos com uma coleção de mais de 800 temas no kit completo. Imprima, monte e deixe as crianças pintarem seus personagens favoritos — com uma edição especial de Natal incluída.</p><div className="ml-hero-pills"><span><Check size={15}/> Pronto para imprimir</span><span><Check size={15}/> Uma folha por livrinho</span><span><Check size={15}/> Menos tempo nas telas</span></div><CTA>Quero meus mini livrinhos</CTA><div className="ml-trust"><ShieldCheck size={15}/> 7 dias de garantia <span>•</span> <Download size={15}/> Produto digital</div></div><div className="ml-desk"><span className="ml-desk-heading"><Star size={17} fill="#ffcc55"/> A FÁBRICA DE LIVRINHOS</span><span className="ml-desk-spark ml-spark-a" aria-hidden="true">✦</span><span className="ml-desk-spark ml-spark-b" aria-hidden="true">✧</span><div className="ml-desk-sheet ml-desk-back"><Sample item={byId(heroIds[1])} eager/></div><div className="ml-desk-sheet ml-desk-right"><Sample item={byId(heroIds[2])} eager/></div><div className="ml-desk-sheet ml-desk-main"><Sample item={byId(heroIds[0])} eager/><div className="ml-sheet-sticker"><TreePine size={15}/> Especial de Natal</div></div><div className="ml-desk-mini"><Sample item={byId(heroIds[3])} eager/><Sample item={byId(heroIds[4])} eager/><Sample item={byId(heroIds[5])} eager/></div><div className="ml-desk-bottom"><span><Palette size={20}/> Escolha o tema favorito!</span><small>Prévias reais dos PDFs enviados</small></div></div></div></section>
 <div className="ml-wrap ml-facts"><div><Palette/><strong>Temas para todo gosto</strong><span>Personagens e muito mais</span></div><div><Printer/><strong>Papel A4 comum</strong><span>Impressão simples</span></div><div><Heart/><strong>Diversão sem tela</strong><span>Em casa e nas festas</span></div></div>
 <Ribbon/><Gallery/><Holiday/><FoldDemo/>
 <section className="ml-use-section"><div className="ml-wrap ml-section"><Headline label="Mais carinho, menos correria" title="A lembrancinha que cabe no bolso e na rotina." description="Crie algo diferente em vez de depender de lembranças prontas e caras."/><div className="ml-use-grid"><article className="ml-use-natal"><TreePine size={32}/><h3>Para o Natal</h3><p>Mesinha infantil na ceia, sacolinhas da escola, encontros da igreja e brincadeiras nas férias.</p></article><article className="ml-use-party"><Gift size={32}/><h3>Para todas as festas</h3><p>Brindes de aniversário, atividades de sala, Dia das Crianças, viagens e tardes em família.</p></article></div><div className="ml-audience"><span>Mães e pais</span><span>Avós</span><span>Professoras</span><span>Escolas e igrejas</span><span>Organizadores de festas</span></div></div></section>
 <section className="ml-wrap ml-section"><Headline label="Extras do pacote completo" title="Mais ideias para criar e brincar!" description="Cinco complementos previstos no Kit Completo, além dos temas adicionais."/><div className="ml-extras">{extras.map(({name,desc,icon:Icon,color},i)=><article key={name} style={{background:color}}><div className="ml-extra-icon"><Icon size={35}/><span>0{i+1}</span></div><h3>{name}</h3><p>{desc}</p></article>)}</div><div className="ml-center"><CTA>Ver os dois kits</CTA></div></section>
 <Plans/><section className="ml-wrap ml-section ml-faq"><Headline label="Perguntas frequentes" title="Tudo o que você precisa saber"/>{[["Os livrinhos são só de Natal?","Não. A coleção reúne temas para diferentes ocasiões, com uma seleção natalina nos dois kits."],["O produto é físico?","Não. Os livrinhos são arquivos em PDF para imprimir e montar."],["Preciso de impressora especial?","Não. Use papel A4 comum em uma impressora compatível."],["Posso imprimir mais de uma vez?","Sim, a oferta é pensada para impressões repetidas, dentro dos direitos de uso aplicáveis."],["Qual é a diferença entre os kits?","O Básico prevê mais de 600 temas; o Completo, mais de 800, com jogos bíblicos, artes pixel, videoaula, Canva editável e atualizações."],["Para qual idade?","A referência indica crianças de 3 a 10 anos. Um adulto deve acompanhar o recorte."],["Como recebo os arquivos?","A entrega será digital. O checkout próprio e a entrega ainda precisam ser configurados."]].map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section>
 <section className="ml-last"><div className="ml-wrap"><TreePine size={34}/><h2>Que tal colorir o Natal e o resto do ano?</h2><p>Escolha seus temas e prepare novas lembranças com as crianças.</p><CTA/></div></section></main><footer className="ml-footer"><div className="ml-wrap"><strong>Mini Livrinhos para Colorir</strong><span>Produto digital · © 2026</span></div></footer><a className="ml-mobile" href="#pacote-basico">Ver kits a partir de R$ 12,90 <ArrowRight size={18}/></a></div>
}
const css=`
.ml{--green:#205943;--red:#c43a4c;--ink:#203f35;--muted:#4b655b;--cream:#fff9ec;background:var(--cream);color:var(--ink);font-family:ui-rounded,"Trebuchet MS",system-ui,sans-serif;line-height:1.55;overflow:hidden}
.ml *{box-sizing:border-box}.ml a{color:inherit;text-decoration:none}.ml h1,.ml h2,.ml h3,.ml p{margin:0}.ml h1,.ml h2,.ml h3{font-family:ui-rounded,"Arial Rounded MT Bold","Trebuchet MS",system-ui,sans-serif;font-weight:900;letter-spacing:-.05em;line-height:1.08}.ml h1{font-size:clamp(2.65rem,5.1vw,4.75rem);margin:18px 0}.ml h1 em{color:var(--red);font-style:normal}.ml h2{font-size:clamp(2rem,4.1vw,3.45rem)}.ml h3{font-size:1.35rem}.ml p{color:var(--muted);margin-top:12px}.ml-wrap{max-width:1180px;margin:0 auto;padding-inline:26px}.ml-top{background:var(--green);color:#fff8d9;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;font-weight:800;text-align:center;padding:9px 14px}.ml-header{display:flex;align-items:center;justify-content:space-between;padding-block:20px}.ml-logo{display:flex;align-items:center;gap:10px;font-size:22px;line-height:1;font-weight:900;letter-spacing:-.06em}.ml-logo>span{width:45px;height:45px;border-radius:14px;display:grid;place-items:center;background:#ffdf78;transform:rotate(-7deg)}.ml-logo b{color:var(--red)}.ml-logo small{display:block;font-size:12px;letter-spacing:.12em;margin-top:5px}.ml-header nav{display:flex;align-items:center;gap:23px;font-size:13px;font-weight:800}.ml-nav-buy{display:flex;align-items:center;gap:7px;border:1px solid #bad3b8;border-radius:999px;padding:9px 14px;background:#e8f1df}.ml-hero{background:radial-gradient(circle at 88% 3%,#ffdd8a,transparent 36%),linear-gradient(110deg,#fff4d9,#ffedf0 61%,#e5f1d9);padding:53px 0 66px}.ml-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.ml-label{display:inline-flex;align-items:center;gap:7px;background:#ffe69d;color:#715017;border-radius:999px;padding:7px 13px;font-size:11px;font-weight:900;letter-spacing:.055em;text-transform:uppercase}.ml-label-hero{background:#e0efda;color:var(--green)}.ml-hero-copy>p{font-size:18px;line-height:1.65}.ml-hero-pills{display:flex;gap:8px;flex-wrap:wrap;margin:22px 0}.ml-hero-pills span{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:800;background:#fffaf1;border:1px solid #e8e8cc;border-radius:999px;padding:6px 9px}.ml-hero-pills svg{color:#21834e}.ml-cta{display:inline-flex;align-items:center;justify-content:center;gap:15px;background:#21804b;color:white!important;border:0;border-radius:15px;padding:17px 24px;font-size:16px;font-weight:900;box-shadow:0 5px 0 #155f36;cursor:pointer;transition:transform .2s,background .2s}.ml-cta:hover{background:#196d40;transform:translateY(-2px)}.ml-cta:disabled{opacity:.65;cursor:not-allowed;transform:none}.ml-trust{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#536c5d;margin-top:17px}.ml-desk{position:relative;min-height:445px;background:#d8ecd2;border:4px solid white;border-radius:32px;box-shadow:0 8px 0 #c9e0be;isolation:isolate;overflow:hidden;display:grid;place-items:center}.ml-desk:before{content:"";position:absolute;inset:0;background:radial-gradient(#fff9 2px,transparent 2px) 0 0/25px 25px;z-index:-1}.ml-desk-heading{position:absolute;top:18px;left:18px;display:flex;align-items:center;gap:6px;color:var(--green);font-size:10px;font-weight:900;letter-spacing:.12em}.ml-desk-spark{position:absolute;color:#e3ac3e;font-size:35px}.ml-spark-a{left:8%;top:23%}.ml-spark-b{right:8%;top:13%}.ml-desk-sheet{position:absolute;border:6px solid white;border-radius:8px;background:white;box-shadow:0 8px 16px #23463525;width:60%;overflow:visible}.ml-desk-sheet img{display:block;width:100%;height:auto;border-radius:3px}.ml-desk-back{left:6%;top:17%;transform:rotate(-12deg)}.ml-desk-right{right:6%;top:24%;transform:rotate(12deg)}.ml-desk-main{width:72%;z-index:2;top:32%;transform:rotate(-3deg)}.ml-sheet-sticker{position:absolute;bottom:-9px;right:-9px;background:var(--red);color:white;padding:6px 10px;border-radius:999px;display:flex;align-items:center;gap:5px;font-size:11px;font-weight:900}.ml-desk-mini{display:flex;position:absolute;bottom:16%;left:10%;right:10%;gap:8px;z-index:3;justify-content:center}.ml-desk-mini img{width:29%;height:auto;object-fit:contain;border:4px solid white;border-radius:6px;box-shadow:0 4px 9px #23463520}.ml-desk-mini img:first-child{transform:rotate(-7deg)}.ml-desk-mini img:last-child{transform:rotate(6deg)}.ml-desk-bottom{position:absolute;bottom:14px;left:15px;right:15px;display:flex;flex-direction:column;align-items:center;gap:2px}.ml-desk-bottom>span{display:flex;align-items:center;gap:6px;font-weight:900;font-size:14px}.ml-desk-bottom small{font-size:10px;color:#536c5d}.ml-facts{display:grid;grid-template-columns:repeat(3,1fr);background:#fffdf7;border:2px solid #f0e7cb;position:relative;margin-top:-24px;border-radius:23px;box-shadow:0 5px 0 #e9dfc7;padding-block:17px;max-width:1080px}.ml-facts>div{display:grid;grid-template-columns:36px auto;align-items:center;justify-content:center;column-gap:9px;padding:7px}.ml-facts>div+div{border-left:1px solid #e7e4d8}.ml-facts svg{grid-row:span 2;width:32px;height:32px;background:#e2efdf;border-radius:10px;padding:6px;color:#257d4a}.ml-facts>div:nth-child(2) svg{background:#e1e8ff;color:#4d66b5}.ml-facts>div:nth-child(3) svg{background:#f9dbe4;color:#bc425c}.ml-facts strong{font-size:14px}.ml-facts span{font-size:11px;color:var(--muted)}.ml-ribbon{padding:33px 0 0;overflow:hidden}.ml-track{display:flex;width:max-content;animation:ml-scroll 49s linear infinite;gap:12px}.ml-track-strip{display:flex;gap:12px}.ml-track:hover,.ml-paused{animation-play-state:paused}.ml-ribbon-item{width:176px;flex-shrink:0;padding:9px;border:2px solid white;border-radius:15px;text-align:center}.ml-ribbon-item img{width:100%;height:auto;border-radius:8px;display:block}.ml-ribbon-item strong{font-size:12px}.ml-motion{display:block;margin:8px auto 0;background:none;border:0;color:var(--muted);text-decoration:underline;font-size:11px;cursor:pointer}@keyframes ml-scroll{to{transform:translateX(calc(-50% - 6px))}}.ml-section{padding-block:67px}.ml-section-head{text-align:center;max-width:790px;margin:0 auto 32px}.ml-section-head h2{margin-top:13px}.ml-section-head p{font-size:16px;max-width:680px;margin:13px auto 0}.ml-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:22px 0 10px}.ml-tabs button,.ml-outline{border:1px solid #a7c6ae;background:#fffdf7;border-radius:999px;color:var(--green);padding:9px 15px;font-size:13px;font-weight:800;cursor:pointer}.ml-tabs button[aria-pressed=true]{color:white;background:var(--green);border-color:var(--green)}.ml-gallery-count{font-size:12px;color:var(--muted);text-align:center;margin-bottom:18px}.ml-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.ml-theme{border:2px solid white;border-radius:19px;padding:10px;box-shadow:0 4px 0 #243e3019;cursor:pointer;color:var(--ink);text-align:left;transition:transform .2s;min-width:0}.ml-theme:hover{transform:translateY(-3px)}.ml-theme-img{background:white;border-radius:11px;position:relative;overflow:hidden;aspect-ratio:540/385}.ml-theme-img img{width:100%;height:100%;object-fit:contain;display:block}.ml-christmas-tag{position:absolute;top:6px;left:6px;display:flex;align-items:center;gap:3px;background:var(--green);color:white;padding:3px 7px;border-radius:999px;font-size:9px;font-weight:800}.ml-theme-name{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:10px 2px 3px;font-size:14px;font-weight:900}.ml-theme-name>span:last-child{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#fff9;flex-shrink:0;font-size:18px}.ml-center{text-align:center;margin-top:26px}.ml-outline{display:inline-flex;align-items:center;gap:9px;padding:12px 19px}.ml-dialog{width:min(760px,92vw);max-height:90vh;border:0;border-radius:20px;padding:18px;background:#fffaf0;color:var(--ink);margin:auto;overflow:auto}.ml-dialog::backdrop{background:#173b30bd}.ml-dialog-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px;gap:12px}.ml-dialog-head button{border:0;background:#e2efdf;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;cursor:pointer}.ml-dialog img{width:100%;height:auto;max-height:65vh;object-fit:contain;background:white}.ml-dialog p{font-size:12px;text-align:center}.ml-holiday{background:#e3efda;border-radius:46px 46px 0 0;border-block:1px solid #d6e5c9}.ml-holiday-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.ml-holiday-grid article{background:#fffaf0;border:3px solid white;border-radius:25px;overflow:hidden;padding:22px}.ml-holiday-grid .ml-holiday-side{background:#fff0dc}.ml-holiday-copy{margin-bottom:16px}.ml-holiday-icon{display:grid;place-items:center;background:#f3dce0;color:var(--red);width:47px;height:47px;border-radius:15px;margin-bottom:13px}.ml-holiday-side .ml-holiday-icon{background:#ffe394;color:#98630e}.ml-holiday-samples{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.ml-holiday-samples img{width:100%;height:auto;border:3px solid white;border-radius:9px;display:block}.ml-how-grid{display:grid;grid-template-columns:1fr 1fr;gap:25px;align-items:stretch}.ml-steps{display:grid;gap:10px}.ml-step{display:flex;align-items:center;text-align:left;gap:14px;background:#fffdf7;border:2px solid #ebe5d1;border-radius:20px;padding:17px;cursor:pointer;color:var(--ink)}.ml-step[aria-pressed=true]{background:#e5efd9;border-color:#a2c3a0}.ml-step-icon{width:48px;height:48px;flex-shrink:0;border-radius:15px;display:grid;place-items:center;background:#ffdf78;color:var(--green)}.ml-step>span:nth-child(2){flex:1}.ml-step>span:nth-child(2)>*{display:block}.ml-step small{font-size:10px;font-weight:900;letter-spacing:.1em;color:var(--red)}.ml-step strong{font-size:18px;font-weight:900;line-height:1.2;margin:4px 0}.ml-step span span{font-size:13px;color:var(--muted)}.ml-step>svg{flex-shrink:0}.ml-fold-stage{display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:#e7e1fa;border:3px solid white;box-shadow:0 5px 0 #d8cdef;border-radius:26px;padding:18px;min-height:320px;gap:15px}.ml-fold-top{display:flex;justify-content:space-between;width:100%;font-size:10px;font-weight:900;letter-spacing:.12em;color:#665499}.ml-fold-visual{width:100%;display:flex;align-items:center;justify-content:center;min-height:190px;animation:ml-appear .3s ease-out}.ml-fold-paper{position:relative;width:75%;max-width:340px;border:5px solid white;border-radius:5px;box-shadow:0 8px 15px #554a7b30;transform:rotate(-3deg)}.ml-fold-paper img{width:100%;height:auto;display:block}.ml-fold-line{position:absolute;top:0;bottom:0;left:50%;border-left:3px dashed #c43a4c}.ml-fold-scissors{position:absolute;top:35%;left:46%;color:var(--red);background:white;border-radius:50%;padding:5px}.ml-folding{transform:rotate(3deg) perspective(650px) rotateY(18deg)}.ml-fold-book{display:flex;width:76%;max-width:320px;aspect-ratio:1.3;transform:rotate(-5deg);filter:drop-shadow(0 9px 5px #554a7b25)}.ml-book-cover,.ml-book-page{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;width:50%;gap:8px;padding:9px;border:3px solid white;border-radius:5px;background:#d0e6c6;color:var(--green);font-weight:800}.ml-book-page{background:white;color:#665499;border-left:2px solid #e8dcd1}.ml-book-cover small{font-size:8px}.ml-fold-note{font-size:11px;color:#665499;text-align:center}.ml-step-controls{display:flex;gap:8px}.ml-step-controls button{display:grid;place-items:center;border:0;background:white;color:#665499;border-radius:50%;width:31px;height:31px;cursor:pointer;font-weight:900}.ml-step-controls button[aria-pressed=true]{background:#665499;color:white}@keyframes ml-appear{from{opacity:.65;transform:translateY(4px)}to{opacity:1;transform:none}}.ml-use-section{background:#fce5e5}.ml-use-grid{display:grid;grid-template-columns:1fr 1fr;gap:17px}.ml-use-grid article{background:#fffdf7;border:3px solid white;border-radius:25px;padding:24px}.ml-use-natal>svg{color:var(--green)}.ml-use-party>svg{color:var(--red)}.ml-use-grid h3{margin-top:12px}.ml-audience{display:flex;justify-content:center;flex-wrap:wrap;gap:9px;margin-top:22px}.ml-audience span{background:#fff8ed;border:1px solid #f3d2cc;border-radius:999px;padding:7px 11px;font-size:12px;font-weight:800}.ml-extras{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.ml-extras article{padding:18px;border:2px solid white;border-radius:20px}.ml-extra-icon{display:flex;justify-content:space-between;align-items:center;color:var(--green);margin-bottom:17px}.ml-extra-icon span{font-weight:900;font-size:13px;opacity:.7}.ml-extras h3{font-size:19px}.ml-extras p{font-size:13px}.ml-offer{background:var(--green);color:#fff9ed;border-radius:46px 46px 0 0;scroll-margin-top:12px}.ml-offer .ml-section-head p{color:#dbeed9}.ml-plans{display:grid;grid-template-columns:1fr 1fr;gap:23px;max-width:900px;margin:auto;align-items:stretch}.ml-plan{position:relative;display:flex;flex-direction:column;align-items:flex-start;background:#fffdf7;border:3px solid #fffdf7;border-radius:28px;color:var(--ink);padding:25px}.ml-plan-full{border-color:#ffd775;box-shadow:0 6px 0 #d9ae4d}.ml-plan-ribbon{display:flex;align-items:center;justify-content:center;gap:6px;background:#ffe49b;color:#73501d;width:100%;border-radius:11px;padding:8px;font-size:11px;font-weight:900;margin-bottom:13px}.ml-plan-kicker{font-size:12px;font-weight:900;padding:6px 11px;border-radius:999px}.ml-plan-pics{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:12px 0 17px;padding:12px;border-radius:15px}.ml-plan-photo{display:block;width:100%;height:auto;border:3px solid white;border-radius:7px}.ml-plan-photo.p0{transform:rotate(-3deg)}.ml-plan-photo.p1{transform:rotate(4deg)}.ml-plan h3{font-size:35px}.ml-plan-holiday{display:flex;align-items:center;gap:5px;background:#e4efdb;color:var(--green);font-size:11px;font-weight:800;border-radius:999px;padding:6px 9px;margin-top:10px}.ml-price{font-size:56px;letter-spacing:-.075em;font-weight:900;color:var(--green);line-height:1.15;margin-top:14px}.ml-price small{font-size:23px;letter-spacing:-.02em}.ml-once{font-size:12px;color:var(--muted)}.ml-plan ul{list-style:none;padding:0;margin:16px 0 22px;flex:1;width:100%}.ml-plan li{display:flex;gap:8px;align-items:flex-start;border-bottom:1px solid #e9e9de;padding:8px 0;font-size:14px}.ml-plan li svg{color:#25804c;flex-shrink:0}.ml-plan .ml-cta{width:100%;font-size:14px;padding:15px}.ml-plan-security{font-size:10px;display:flex;align-items:center;gap:4px;color:var(--muted);margin-top:14px}.ml-guarantee{display:flex;align-items:center;gap:17px;border:2px dashed #ffffff60;border-radius:20px;padding:18px;max-width:620px;margin:32px auto 0}.ml-guarantee svg{color:#ffdb79;flex-shrink:0}.ml-guarantee p{color:#e0eedc;font-size:14px}.ml-faq{max-width:860px}.ml-faq details{border:1px solid #e7ddc8;background:#fffdf6;border-radius:14px;padding:16px 18px;margin:10px 0}.ml-faq summary{font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;list-style:none}.ml-faq summary::-webkit-details-marker{display:none}.ml-faq summary span{font-size:21px;color:var(--red)}.ml-faq p{font-size:14px}.ml-last{text-align:center;background:#fbe1e6;padding:45px 0}.ml-last svg{color:var(--green)}.ml-last h2{margin-top:12px}.ml-last .ml-cta{margin-top:20px}.ml-last .ml-cta svg{color:white}.ml-footer{background:#e6efdd;padding:22px 0;font-size:12px}.ml-footer .ml-wrap{display:flex;justify-content:space-between;gap:10px}.ml-mobile{display:none}.ml :focus-visible{outline:3px solid #bb7530;outline-offset:3px}
@media(max-width:800px){.ml-wrap{padding-inline:17px}.ml-header{padding-block:13px}.ml-logo{font-size:18px}.ml-logo>span{width:37px;height:37px}.ml-header nav{gap:8px;font-size:11px}.ml-header nav>a:not(.ml-nav-buy){display:none}.ml-nav-buy{padding:8px 10px}.ml-hero{padding:25px 0 47px}.ml-hero-grid,.ml-how-grid,.ml-plans{grid-template-columns:1fr;gap:23px}.ml-hero-copy{text-align:center}.ml h1{font-size:clamp(38px,10vw,53px);margin:14px 0}.ml-hero-copy>p{font-size:16px}.ml-hero-pills,.ml-trust{justify-content:center}.ml-hero-pills{gap:5px;margin:16px 0}.ml-hero-pills span{font-size:10px;padding:5px 6px}.ml-hero-copy .ml-cta{width:100%}.ml-desk{min-height:340px;max-width:490px;width:100%;margin:auto;border-radius:24px}.ml-desk-sheet{border-width:4px}.ml-desk-heading{font-size:8px;left:12px;top:12px}.ml-desk-bottom>span{font-size:12px}.ml-facts{margin: -18px 13px 0;padding:12px 3px;border-radius:17px}.ml-facts>div{display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:6px 3px}.ml-facts svg{width:27px;height:27px;padding:5px}.ml-facts strong{font-size:11px}.ml-facts span{font-size:9px}.ml-ribbon{padding-top:24px}.ml-ribbon-item{width:132px;padding:6px}.ml-section{padding-block:45px}.ml-section-head{margin-bottom:24px}.ml-section-head p{font-size:14px}.ml-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ml-theme{padding:7px;border-radius:14px}.ml-theme-name{font-size:12px;line-height:1.2}.ml-theme-img{border-radius:8px}.ml-theme-name>span:last-child{width:20px;height:20px}.ml-tabs{gap:6px}.ml-tabs button{padding:7px 10px;font-size:11px}.ml-holiday,.ml-offer{border-radius:25px 25px 0 0}.ml-holiday-grid,.ml-use-grid{grid-template-columns:1fr;gap:13px}.ml-holiday-grid article{padding:16px;border-radius:19px}.ml-step{padding:13px;gap:9px}.ml-step-icon{width:40px;height:40px}.ml-step strong{font-size:16px}.ml-step span span{font-size:12px}.ml-extras{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ml-extras article{padding:13px}.ml-extras h3{font-size:16px}.ml-extras p{font-size:12px}.ml-extras article:last-child{grid-column:span 2}.ml-plan{padding:20px;border-radius:22px}.ml-footer{padding-bottom:85px}.ml-footer .ml-wrap{flex-direction:column;gap:4px}.ml-mobile{display:flex;position:fixed;bottom:0;left:0;right:0;background:#21804b;color:white!important;align-items:center;justify-content:space-between;gap:8px;padding:15px 18px calc(15px + env(safe-area-inset-bottom));font-size:14px;font-weight:900;z-index:100}}
@media(prefers-reduced-motion:reduce){.ml *{animation:none!important;transition:none!important}}
`;
