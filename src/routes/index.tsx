import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, Gift, Lock, Palette, Printer, Scissors, ShieldCheck, Star, TreePine, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({meta:[{title:"Mini Livrinhos para Colorir | Especial de Natal"},{name:"description",content:"Lembrancinhas de Natal com mini livrinhos para imprimir, dobrar e colorir."}]}),
  component: Landing,
});

// Preços e composição da referência. Confirmar acervo, direitos e entrega antes de ativar as vendas.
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

const byId=(n:number)=>themes[n-1];
const featured=[6,12,3,18,26,33,16,44];
const colors=["#fff0c5","#e3efdc","#f9dfe5","#e6e3fc"];
function CTA({children="Quero meus livrinhos"}:{children?:string}){
 return <a className="ml-cta" href="#pacote-basico">{children}<ArrowRight size={18}/></a>
}
function Sample({item,eager=false}:{item:Preview;eager?:boolean}){
 return <img src={item.src} alt={"Prévia do tema "+item.title} width={540} height={385} loading={eager?"eager":"lazy"} decoding="async"/>
}
function Gallery(){
 const [expanded,setExpanded]=useState(false);
 const [selected,setSelected]=useState<Preview|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=dialog.current;if(selected&&d&&!d.open)d.showModal();else if(!selected&&d?.open)d.close()},[selected]);
 const items=expanded?themes:featured.map(byId);
 return <section className="ml-wrap ml-section" id="temas">
 <div className="ml-heading"><h2>Natal, personagens e muita diversão!</h2><p>Veja alguns dos temas reais dos livrinhos.</p></div>
 <div className="ml-gallery">{items.map((item,i)=><button type="button" key={item.src} className="ml-theme" style={{background:colors[i%4]}} onClick={()=>setSelected(item)}><Sample item={item}/><strong>{item.title}</strong></button>)}</div>
 <div className="ml-center"><button className="ml-more" type="button" aria-expanded={expanded} onClick={()=>setExpanded(x=>!x)}>{expanded?"Mostrar menos":"Ver mais temas"} {expanded?"−":"+"}</button></div>
 <div className="ml-natal-note"><TreePine size={22}/><span><strong>Especial de Natal incluído nos dois kits.</strong> E os outros temas continuam úteis durante o ano inteiro.</span></div>
 <dialog ref={dialog} className="ml-dialog" aria-label={selected?.title||"Prévia"} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}}>{selected&&<><div className="ml-dialog-head"><strong>{selected.title}</strong><button type="button" onClick={()=>setSelected(null)} aria-label="Fechar"><X size={22}/></button></div><Sample item={selected}/><p>Prévia reduzida do PDF.</p></>}</dialog>
 </section>
}
function Plans(){
 const plans=[
 {name:"Kit Básico",price:"12,90",amount:"+600 temas",url:checkout.basic,items:["Mini livrinhos em PDF","Mais de 600 temas","Coleção especial de Natal"]},
 {name:"Kit Completo",price:"17,90",amount:"+800 temas",url:checkout.full,items:["Tudo do Kit Básico","Mais de 800 temas no total","+20 jogos bíblicos","+150 artes pixel","Videoaula de montagem","Canva editável","Atualizações semanais","Acesso vitalício"]}
 ];
 return <section className="ml-offer" id="pacote-basico"><div id="oferta"/><div className="ml-wrap ml-section"><div className="ml-heading"><h2>Escolha seu pacote</h2><p>Pagamento único, sem mensalidade.</p></div><div className="ml-plans">{plans.map((p,i)=><article className={"ml-plan "+(i?"ml-complete":"")} key={p.name}>{i===1&&<div className="ml-best"><Star size={15} fill="currentColor"/> MAIS COMPLETO · APENAS R$ 5 A MAIS</div>}<h3>{p.name}</h3><div className="ml-amount">{p.amount}</div><div className="ml-plan-pics">{(i?[12,18,26]:[6,33,16]).map(n=><Sample key={n} item={byId(n)}/>)}</div><div className="ml-price"><small>R$</small> {p.price}</div><span className="ml-payment">Pagamento único</span><ul>{p.items.map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul>{p.url?<a className="ml-cta" href={p.url}>Quero o {p.name}<ArrowRight size={18}/></a>:<button className="ml-cta" disabled>Checkout em configuração</button>}<div className="ml-secure"><Lock size={12}/> Produto digital · Garantia de 7 dias</div></article>)}</div><div className="ml-guarantee"><ShieldCheck size={31}/><div><strong>7 dias de garantia</strong><p>Direito de arrependimento nas compras online.</p></div></div></div></section>
}
function Landing(){
 return <div className="ml"><style>{css}</style>
 <div className="ml-top"><TreePine size={15}/> ESPECIAL DE NATAL · COLEÇÃO PARA COLORIR <TreePine size={15}/></div>
 <header className="ml-wrap ml-header"><a href="#inicio" className="ml-logo"><BookOpen size={23}/> <span>mini <b>livrinhos</b></span></a><a href="#pacote-basico" className="ml-nav">Ver pacotes <ArrowRight size={14}/></a></header>
 <main id="inicio">
 <section className="ml-hero"><div className="ml-wrap ml-hero-grid">
 <div className="ml-copy"><span className="ml-tag"><Gift size={15}/> A lembrancinha perfeita para o Natal</span><h1>Transforme uma folha A4 em um <em>mini livrinho de Natal!</em></h1><p>Imprima, dobre e deixe as crianças se divertirem colorindo. São mais de 800 temas no kit completo, com personagens e coleção natalina.</p><div className="ml-from">A partir de <strong>R$ 12,90</strong></div><CTA>Quero meus mini livrinhos</CTA><div className="ml-trust"><ShieldCheck size={15}/> 7 dias de garantia · Material digital</div></div>
 <div className="ml-hero-art"><div className="ml-art-label"><Star size={16} fill="#f7c443"/> Mini livrinhos para imprimir</div><div className="ml-hero-stack"><div className="ml-paper ml-back"><Sample item={byId(12)} eager/></div><div className="ml-paper ml-right"><Sample item={byId(18)} eager/></div><div className="ml-paper ml-front"><Sample item={byId(6)} eager/></div></div><div className="ml-art-caption"><TreePine size={17}/> Especial de Natal + outros temas</div><small>Prévias reais dos PDFs</small></div>
 </div></section>
 <section className="ml-wrap ml-quick" id="como-funciona"><div><Printer/><span><strong>Imprima</strong><small>Uma folha A4</small></span></div><ArrowRight className="ml-step-arrow"/><div><Scissors/><span><strong>Dobre e recorte</strong><small>Com ajuda de um adulto</small></span></div><ArrowRight className="ml-step-arrow"/><div><Palette/><span><strong>Pronto!</strong><small>É só colorir</small></span></div></section>
 <Gallery/>
 <Plans/>
 <section className="ml-wrap ml-faq"><h2>Dúvidas frequentes</h2>{[["O material é físico?","Não. São arquivos digitais em PDF para imprimir."],["Os dois kits incluem Natal?","Sim, além dos demais temas para usar durante o ano."],["Como recebo o acesso?","O acesso será digital. A plataforma de pagamento e a entrega ainda precisam ser configuradas."]].map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section>
 </main><footer className="ml-footer"><div className="ml-wrap">Mini Livrinhos para Colorir · Produto digital</div></footer><a className="ml-mobile" href="#pacote-basico">Ver kits a partir de R$ 12,90 <ArrowRight size={18}/></a></div>
}
const css=`
.ml{--ink:#244838;--green:#207746;--red:#c1394a;--muted:#53685e;background:#fffaf2;color:var(--ink);font-family:ui-rounded,"Trebuchet MS",system-ui,sans-serif;line-height:1.5;overflow:hidden}.ml *{box-sizing:border-box}.ml a{color:inherit;text-decoration:none}.ml h1,.ml h2,.ml h3,.ml p{margin:0}.ml h1,.ml h2,.ml h3{font-weight:900;letter-spacing:-.045em;line-height:1.12}.ml h1{font-size:clamp(36px,4.8vw,64px);margin:15px 0}.ml h1 em{color:var(--red);font-style:normal}.ml h2{font-size:clamp(26px,3.1vw,39px)}.ml p{color:var(--muted);margin-top:9px}.ml-wrap{max-width:1050px;margin:auto;padding-inline:24px}.ml-top{background:#286044;color:#fff9e6;display:flex;align-items:center;justify-content:center;gap:8px;font-size:11px;font-weight:850;padding:9px 10px;text-align:center}.ml-header{display:flex;justify-content:space-between;align-items:center;padding-block:14px}.ml-logo{display:flex;align-items:center;gap:8px;font-size:20px;font-weight:900;letter-spacing:-.04em}.ml-logo b{color:var(--red)}.ml-logo svg{color:var(--green)}.ml-nav{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:800}.ml-hero{background:linear-gradient(115deg,#fff0d9,#ffebe8 57%,#e4efda);padding:40px 0}.ml-hero-grid{display:grid;grid-template-columns:1.06fr 1fr;gap:28px;align-items:center}.ml-tag{display:inline-flex;align-items:center;gap:7px;background:#ffe39c;color:#79531c;border-radius:999px;padding:7px 11px;font-weight:800;font-size:11px}.ml-copy p{font-size:17px;max-width:485px}.ml-from{margin:20px 0 10px;font-size:14px;color:var(--green)}.ml-from strong{font-size:25px;font-weight:900;letter-spacing:-.035em}.ml-cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;border:0;background:var(--green);color:white!important;border-radius:12px;padding:15px 21px;font-size:15px;font-weight:900;box-shadow:0 4px 0 #145832;cursor:pointer}.ml-cta:hover{background:#19683b}.ml-cta:disabled{opacity:.65;cursor:not-allowed}.ml-trust{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);margin-top:13px}.ml-hero-art{background:#dcebd2;border:3px solid #fff;border-radius:26px;position:relative;min-height:340px;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:14px}.ml-art-label,.ml-art-caption{display:flex;align-items:center;gap:7px;font-weight:900;font-size:13px;z-index:2}.ml-art-label{position:absolute;top:15px;left:15px}.ml-hero-stack{position:relative;width:100%;height:255px}.ml-paper{position:absolute;background:white;border:4px solid white;border-radius:7px;width:64%;box-shadow:0 6px 12px #26483830}.ml-paper img{display:block;width:100%;height:auto;border-radius:3px}.ml-back{top:24px;left:3%;transform:rotate(-10deg)}.ml-right{top:24px;right:2%;transform:rotate(11deg)}.ml-front{top:66px;left:13%;width:74%;transform:rotate(-2deg);z-index:2}.ml-art-caption{font-size:12px}.ml-hero-art>small{font-size:10px;margin-top:3px;color:var(--muted)}.ml-quick{display:flex;align-items:center;justify-content:center;gap:22px;padding-block:19px;border-bottom:1px solid #e9e0d1}.ml-quick>div{display:flex;align-items:center;gap:8px}.ml-quick>div>svg{width:32px;height:32px;background:#e2eddb;color:var(--green);padding:6px;border-radius:9px}.ml-quick strong,.ml-quick small{display:block}.ml-quick strong{font-size:13px}.ml-quick small{color:var(--muted);font-size:10px}.ml-step-arrow{width:15px;color:#8d9a83}.ml-section{padding-block:36px}.ml-heading{text-align:center;max-width:700px;margin:0 auto 20px}.ml-heading p{font-size:14px}.ml-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.ml-theme{border:2px solid white;border-radius:13px;padding:7px;color:var(--ink);cursor:pointer;min-width:0;text-align:center}.ml-theme img{width:100%;height:auto;display:block;border-radius:6px;background:white}.ml-theme strong{display:block;font-size:12px;padding:7px 1px 2px}.ml-center{text-align:center;margin:14px 0}.ml-more{background:none;border:1px solid #91b39a;border-radius:999px;padding:8px 15px;font-size:12px;font-weight:800;color:var(--green);cursor:pointer}.ml-natal-note{display:flex;align-items:center;justify-content:center;gap:9px;background:#f1edda;border-radius:11px;padding:11px 15px;margin-top:18px;font-size:13px}.ml-natal-note svg{flex-shrink:0;color:var(--green)}.ml-dialog{width:min(720px,92vw);max-height:88vh;overflow:auto;border:0;border-radius:15px;padding:15px;background:#fffaf2;margin:auto;color:var(--ink)}.ml-dialog::backdrop{background:#142b22bb}.ml-dialog-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.ml-dialog-head button{display:grid;place-items:center;border:0;background:#e3eddb;border-radius:50%;width:35px;height:35px;cursor:pointer}.ml-dialog img{width:100%;height:auto;max-height:68vh;object-fit:contain}.ml-dialog p{text-align:center;font-size:11px}.ml-offer{background:#286044;color:#fffaf2;scroll-margin-top:12px}.ml-offer .ml-heading p{color:#e4efde}.ml-plans{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:760px;margin:auto;align-items:stretch}.ml-plan{display:flex;flex-direction:column;align-items:flex-start;position:relative;background:#fffdf8;color:var(--ink);border:3px solid white;border-radius:20px;padding:19px}.ml-complete{border-color:#fbd46d}.ml-best{width:100%;display:flex;justify-content:center;align-items:center;gap:5px;font-size:10px;font-weight:900;background:#ffe49b;color:#77571f;border-radius:8px;padding:7px;margin-bottom:9px}.ml-plan h3{font-size:23px}.ml-amount{font-size:14px;font-weight:800;margin-top:3px;color:var(--green)}.ml-plan-pics{display:flex;gap:4px;width:100%;padding:7px;background:#e4eedc;border-radius:10px;margin-top:10px}.ml-complete .ml-plan-pics{background:#fff0c5}.ml-plan-pics img{width:calc((100% - 8px)/3);height:auto;object-fit:contain;border-radius:4px;background:#fff}.ml-price{font-size:46px;font-weight:900;letter-spacing:-.06em;color:var(--green);line-height:1.15;margin-top:12px}.ml-price small{font-size:20px;letter-spacing:0}.ml-payment{font-size:11px;color:var(--muted)}.ml-plan ul{padding:0;margin:13px 0 17px;list-style:none;flex:1;width:100%}.ml-plan li{display:flex;align-items:flex-start;gap:7px;font-size:13px;padding:5px 0;border-bottom:1px solid #eeece3}.ml-plan li svg{flex-shrink:0;color:var(--green)}.ml-plan .ml-cta{width:100%;font-size:13px;padding:13px 10px}.ml-secure{font-size:10px;display:flex;align-items:center;gap:4px;color:var(--muted);margin-top:11px}.ml-guarantee{display:flex;align-items:center;justify-content:center;gap:10px;max-width:440px;margin:22px auto 0;font-size:13px}.ml-guarantee svg{color:#ffdd83;flex-shrink:0}.ml-guarantee p{color:#e4efde;font-size:12px;margin:3px 0 0}.ml-faq{max-width:760px;padding-block:28px}.ml-faq h2{font-size:23px;text-align:center;margin-bottom:15px}.ml-faq details{border-bottom:1px solid #e9e1d3;padding:12px 2px}.ml-faq summary{cursor:pointer;font-weight:800;display:flex;justify-content:space-between;font-size:14px;list-style:none}.ml-faq summary::-webkit-details-marker{display:none}.ml-faq p{font-size:13px}.ml-footer{padding:16px 0;background:#e7efde;text-align:center;color:var(--muted);font-size:11px}.ml-mobile{display:none}.ml :focus-visible{outline:3px solid #bc8138;outline-offset:2px}
@media(max-width:740px){.ml-wrap{padding-inline:17px}.ml-header{padding-block:11px}.ml-logo{font-size:17px}.ml-hero{padding:22px 0 24px}.ml-hero-grid{grid-template-columns:1fr;gap:19px}.ml-copy{text-align:center}.ml h1{font-size:clamp(32px,8.7vw,44px);margin:12px 0}.ml-copy p{font-size:15px;margin-inline:auto}.ml-from{margin:14px 0 8px}.ml-copy .ml-cta{width:100%}.ml-trust{justify-content:center}.ml-hero-art{min-height:265px;max-width:440px;width:100%;margin:auto;border-radius:19px;padding:10px}.ml-hero-stack{height:203px;max-width:350px}.ml-art-label{font-size:10px;top:10px;left:10px}.ml-front{top:48px}.ml-back,.ml-right{top:19px}.ml-art-caption{font-size:11px}.ml-quick{gap:5px;padding-block:13px}.ml-quick>div{flex:1;flex-direction:column;text-align:center;gap:3px}.ml-quick>div>svg{width:26px;height:26px;padding:5px}.ml-quick strong{font-size:11px}.ml-quick small{font-size:9px}.ml-step-arrow{width:12px;flex-shrink:0}.ml-section{padding-block:27px}.ml-heading{margin-bottom:15px}.ml-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.ml-theme{padding:5px;border-radius:11px}.ml-theme strong{font-size:11px;padding-top:5px}.ml-natal-note{font-size:12px;padding:9px}.ml-plans{grid-template-columns:1fr;gap:12px;max-width:420px}.ml-plan{padding:16px}.ml-plan-pics{max-width:100%;padding:5px}.ml-price{font-size:43px}.ml-footer{padding-bottom:73px}.ml-mobile{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:100;align-items:center;justify-content:space-between;gap:8px;background:var(--green);color:#fff!important;font-size:13px;font-weight:850;padding:14px 17px calc(14px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){.ml *{animation:none!important;transition:none!important}}
`;
