import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { dobrinhasAnimation } from "../lib/dobrinhas-animation";
import { ArrowRight, BookOpen, Check, ChevronDown, Gift, Lock, Palette, Printer, Scissors, ShieldCheck, Sparkles, TreePine, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dobrinhas Mágicas | Mini livrinhos para colorir" }, { name: "description", content: "Uma folha A4 vira um mini livrinho. Conheça a coleção Dobrinhas Mágicas com temas natalinos e para o ano inteiro." }] }),
  component: Landing,
});

// Oferta em preparação: validar o acervo, os bônus e os direitos de uso antes de anunciar.
// Configure os links próprios de pagamento; nunca use os links de outra loja.
const checkout = { basic: "", full: "" };
type Theme = { title: string; category: string; src: string };
const themes: Theme[] = [{"title":"Feliz Natal","category":"Natal","src":"/images/natal/tema-01.webp"},{"title":"Natal divertido","category":"Natal","src":"/images/natal/tema-02.webp"},{"title":"Renas do Natal","category":"Natal","src":"/images/natal/tema-03.webp"},{"title":"Papai Noel e amigos","category":"Natal","src":"/images/natal/tema-04.webp"},{"title":"Árvore e boneco de neve","category":"Natal","src":"/images/natal/tema-05.webp"},{"title":"Papai Noel clássico","category":"Natal","src":"/images/natal/tema-06.webp"},{"title":"Mickey e Minnie de Natal","category":"Natal","src":"/images/natal/tema-07.webp"},{"title":"Árvore e enfeites","category":"Natal","src":"/images/natal/tema-08.webp"},{"title":"Papai Noel para colorir","category":"Natal","src":"/images/natal/tema-09.webp"},{"title":"Natal na neve","category":"Natal","src":"/images/natal/tema-10.webp"},{"title":"Natal Kawaii","category":"Natal","src":"/images/natal/tema-11.webp"},{"title":"Natal Fofo","category":"Natal","src":"/images/natal/tema-12.webp"},{"title":"Among Us de Natal","category":"Natal","src":"/images/natal/tema-13.webp"},{"title":"Sinos e enfeites de Natal","category":"Natal","src":"/images/natal/tema-14.webp"},{"title":"Cartões de Natal","category":"Natal","src":"/images/natal/tema-15.webp"},{"title":"Barbie","category":"Princesas","src":"/images/natal/tema-16.webp"},{"title":"Moana","category":"Princesas","src":"/images/natal/tema-17.webp"},{"title":"Frozen","category":"Princesas","src":"/images/natal/tema-18.webp"},{"title":"Pequena Sereia","category":"Princesas","src":"/images/natal/tema-19.webp"},{"title":"Branca de Neve","category":"Princesas","src":"/images/natal/tema-20.webp"},{"title":"Pocahontas","category":"Princesas","src":"/images/natal/tema-21.webp"},{"title":"Valente","category":"Princesas","src":"/images/natal/tema-22.webp"},{"title":"A Bela e a Fera","category":"Princesas","src":"/images/natal/tema-23.webp"},{"title":"Enrolados","category":"Princesas","src":"/images/natal/tema-24.webp"},{"title":"Aladdin","category":"Princesas","src":"/images/natal/tema-25.webp"},{"title":"Batman","category":"Heróis","src":"/images/natal/tema-26.webp"},{"title":"Ben 10","category":"Heróis","src":"/images/natal/tema-27.webp"},{"title":"Homem-Aranha","category":"Heróis","src":"/images/natal/tema-28.webp"},{"title":"Dragon Ball","category":"Heróis","src":"/images/natal/tema-29.webp"},{"title":"Homem de Ferro","category":"Heróis","src":"/images/natal/tema-30.webp"},{"title":"Jovens Titãs","category":"Heróis","src":"/images/natal/tema-31.webp"},{"title":"Bob Esponja","category":"Desenhos e personagens","src":"/images/natal/tema-32.webp"},{"title":"Bluey","category":"Desenhos e personagens","src":"/images/natal/tema-33.webp"},{"title":"Carros","category":"Desenhos e personagens","src":"/images/natal/tema-34.webp"},{"title":"Masha e o Urso","category":"Desenhos e personagens","src":"/images/natal/tema-35.webp"},{"title":"Coraline","category":"Desenhos e personagens","src":"/images/natal/tema-36.webp"},{"title":"Meninas Poderosas","category":"Desenhos e personagens","src":"/images/natal/tema-37.webp"},{"title":"Rei Leão","category":"Desenhos e personagens","src":"/images/natal/tema-38.webp"},{"title":"Detona Ralph","category":"Desenhos e personagens","src":"/images/natal/tema-39.webp"},{"title":"Hello Kitty","category":"Desenhos e personagens","src":"/images/natal/tema-40.webp"},{"title":"Divertida Mente","category":"Desenhos e personagens","src":"/images/natal/tema-41.webp"},{"title":"Peppa Pig","category":"Desenhos e personagens","src":"/images/natal/tema-42.webp"},{"title":"Kuromi","category":"Desenhos e personagens","src":"/images/natal/tema-43.webp"},{"title":"Minecraft","category":"Jogos","src":"/images/natal/tema-44.webp"},{"title":"Super Mario","category":"Jogos","src":"/images/natal/tema-45.webp"},{"title":"Minecraft — construção","category":"Jogos","src":"/images/natal/tema-46.webp"}];
const byId = (n: number) => themes[n - 1];
const featured = [6, 12, 11, 13, 16, 18, 28, 33];
const categories = ["Todos", "Natal", "Princesas", "Heróis", "Desenhos e personagens", "Jogos"];
const tints = ["#f9e7e8", "#f8efd9", "#e7eedb", "#eee6f8", "#e3edf8"];

function Sheet({ item, eager = false }: { item: Theme; eager?: boolean }) {
  return <span className="dob-sheet"><img src={item.src} alt={item.title + " — folha de oito páginas"} width={540} height={385} loading={eager ? "eager" : "lazy"} decoding="async" /></span>;
}
function BuyLink({ children }: { children: string }) {
  return <a href="#pacote-basico" className="dob-button">{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}

const demoSteps = [
  { title: "Imprima", text: "Uma folha A4 para cada livrinho.", icon: Printer },
  { title: "Dobre e recorte", text: "Monte o livrinho com a ajuda de um adulto.", icon: Scissors },
  { title: "É só colorir!", text: "Uma lembrancinha pronta para alegrar o Natal.", icon: Palette },
];
function Demo() {
  return <div className="dob-demo dob-native-demo" aria-label="Demonstração automática de montagem dos livrinhos">
    <div className="dob-demo-top"><span><Sparkles size={16}/> De uma folha a um livrinho</span></div>
    <div className="dob-demo-stage">
      <img className="dob-native-animation" src={dobrinhasAnimation} width={640} height={479} alt="Imprima, dobre e recorte uma folha A4 para montar mini livrinhos de colorir." loading="eager" fetchPriority="high" decoding="async"/>
    </div>
    <div className="dob-auto-steps" aria-label="Etapas da montagem">{demoSteps.map(({title,icon:Icon}) => <div key={title} className="dob-auto-step"><Icon size={19}/><span>{title}</span></div>)}</div>
  </div>;
}

// Interleave the actual collection so Christmas and other characters appear throughout the loop.
const galleryOrder = (() => {
  const groups = categories.filter(c=>c!=="Todos").map(c=>themes.filter(t=>t.category===c));
  const result:Theme[] = featured.map(byId);
  const seen = new Set(result.map(t=>t.src));
  const max = Math.max(...groups.map(g=>g.length));
  for(let i=0;i<max;i++) for(const g of groups) {
    const t=g[i];
    if(t&&!seen.has(t.src)){result.push(t);seen.add(t.src);}
  }
  return result;
})();

function Gallery() {
  const viewport = useRef<HTMLDivElement>(null);
  const firstStrip = useRef<HTMLDivElement>(null);
  const [paused,setPaused] = useState(false);
  const [selected,setSelected] = useState<Theme|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement|null>(null);
  const interactingUntil = useRef(0);
  useEffect(() => {
    const d=dialog.current;
    if(selected&&d&&!d.open)d.showModal();
    else if(!selected&&d?.open)d.close();
  },[selected]);
  useEffect(() => {
    const el=viewport.current;
    const strip=firstStrip.current;
    if(!el||!strip||paused||selected)return;
    let frame=0,last=0,position=el.scrollLeft,applied=el.scrollLeft;
    const tick=(now:number)=>{
      const elapsed=last?Math.min(now-last,50):0;
      last=now;
      const width=strip.getBoundingClientRect().width;
      if(now<interactingUntil.current){
        position=el.scrollLeft;
        applied=el.scrollLeft;
      }else if(width>0){
        if(Math.abs(el.scrollLeft-applied)>2)position=el.scrollLeft;
        position=(position+elapsed*0.042)%width;
        el.scrollLeft=position;
        applied=el.scrollLeft;
      }
      frame=window.requestAnimationFrame(tick);
    };
    frame=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(frame);
  },[paused,selected]);
  const manual=()=>{interactingUntil.current=performance.now()+3500;};
  return <section className="dob-section dob-gallery-section dob-moving-gallery" id="temas">
    <div className="dob-wrap">
      <div className="dob-heading"><span className="dob-kicker"><Gift size={15}/> Natal e muito mais</span><h2>Uma coleção inteira de diversão</h2><p>Conheça os livrinhos que vão encantar a criançada!</p></div>
      <div className="dob-loop-viewport" ref={viewport} onPointerDown={manual} onPointerUp={manual} onTouchMove={manual} onWheel={manual} aria-label="Vitrine de livrinhos para colorir">
        <div className="dob-loop-track">
          {[0,1].map(copy=><div className="dob-loop-strip" ref={copy===0?firstStrip:undefined} key={copy} aria-hidden={copy===1||undefined}>
            {galleryOrder.map((item,i)=><button className="dob-theme dob-loop-card" style={{background:tints[i%tints.length]}} type="button" key={item.src} tabIndex={copy===1?-1:0} onFocus={manual} onClick={e=>{lastTrigger.current=e.currentTarget;setSelected(item);}}>
              <span className="dob-theme-art"><Sheet item={item} eager={i<8}/>{item.category==="Natal"&&<span className="dob-theme-natal"><TreePine size={12}/> Natal</span>}</span>
              <span className="dob-theme-title"><strong>{item.title}</strong></span>
            </button>)}
          </div>)}
        </div>
      </div>
      <div className="dob-loop-foot"><span>Temas de Natal, princesas, heróis e muito mais.</span><button className="dob-loop-pause" type="button" onClick={()=>setPaused(v=>!v)}>{paused?"Retomar":"Pausar vitrine"}</button></div>
      <dialog ref={dialog} className="dob-dialog" aria-label={selected?.title||"Tema selecionado"} onClose={()=>{setSelected(null);lastTrigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)setSelected(null);}}>{selected&&<><div className="dob-dialog-head"><strong>{selected.title}</strong><button type="button" aria-label="Fechar" onClick={()=>setSelected(null)}><X size={24}/></button></div><Sheet item={selected}/></>}</dialog>
    </div>
  </section>;
}
function ChristmasBar() {
  const [calendar,setCalendar]=useState<{days:number|null;date:string}|null>(null);
  const tickerWindow=useRef<HTMLDivElement>(null);
  const tickerStrip=useRef<HTMLDivElement>(null);
  const position=useRef(0);
  useEffect(()=>{
    const el=tickerWindow.current, strip=tickerStrip.current;
    if(!el||!strip)return;
    let frame=0,last=0;
    const tick=(now:number)=>{
      const elapsed=last?Math.min(now-last,50):0;
      last=now;
      const width=strip.getBoundingClientRect().width;
      if(width>0){
        position.current=(position.current+elapsed*.065)%width;
        el.scrollLeft=position.current;
      }
      frame=window.requestAnimationFrame(tick);
    };
    frame=window.requestAnimationFrame(tick);
    return ()=>window.cancelAnimationFrame(frame);
  },[]);
  useEffect(()=>{
    const update=()=>{
      const parts=new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
      const value=(type:string)=>Number(parts.find(p=>p.type===type)?.value);
      const y=value("year"),m=value("month"),d=value("day");
      const remaining=Math.round((Date.UTC(y,11,25)-Date.UTC(y,m-1,d))/86400000);
      const next={days:m===12&&remaining>=0?remaining:null,date:String(d).padStart(2,"0")+"/"+String(m).padStart(2,"0")};
      setCalendar(old=>old&&old.days===next.days&&old.date===next.date?old:next);
    };
    update();
    const timer=window.setInterval(update,1000);
    return ()=>window.clearInterval(timer);
  },[]);
  const days=calendar?.days??null;
  const countdown=days===0?"FELIZ NATAL":days!==null?"FALTAM "+days+(days===1?" DIA":" DIAS")+" PARA O NATAL":"ESPECIAL DE NATAL";
  const bonus="BÔNUS EXCLUSIVOS DO KIT COMPLETO"+(calendar?" · HOJE, "+calendar.date:"");
  return <div className="dob-top dob-festive-bar dob-count-ticker">
    <span className="dob-ticker-sr">{countdown} · {bonus}</span>
    <div className="dob-ticker-window" ref={tickerWindow} aria-hidden="true">
      <div className="dob-ticker-track">{[0,1].map(copy=><div className="dob-ticker-strip" ref={copy===0?tickerStrip:undefined} key={copy}>{[0,1,2,3].map(n=><div className="dob-ticker-pair" key={n}>
        <span className="dob-ticker-message"><TreePine size={17}/>{days!==null&&days>0?<span>FALTAM <strong className="dob-ticker-accent">{days} {days===1?"DIA":"DIAS"}</strong> PARA O NATAL</span>:<span>{countdown}</span>}</span>
        <span className="dob-ticker-separator">✦</span>
        <span className="dob-ticker-message"><Gift size={17}/><span>BÔNUS EXCLUSIVOS DO KIT COMPLETO{calendar&&<> · <strong className="dob-ticker-accent">HOJE, {calendar.date}</strong></>}</span></span>
        <span className="dob-ticker-separator">✦</span>
      </div>)}</div>)}</div>
    </div>
    
  </div>;
}

function ExtraShowcase() {
  return <section className="dob-extra-section dob-section" aria-label="Inspiração e bônus dos livrinhos"><div className="dob-wrap dob-extra-grid">
    <article className="dob-extra-card">
      <div className="dob-extra-heading"><span className="dob-kicker"><Sparkles size={15}/> Momentos de verdade</span><h2>Menos telas, mais memórias!</h2><p>Uma lembrancinha para colorir na ceia, na escola ou em família.</p></div>
      <img className="dob-extra-art" src="/images/natal/natal-em-familia.webp" alt="Cena ilustrativa de uma criança colorindo um mini livrinho de Natal, com a folha A4 ao lado" width={850} height={638} loading="lazy" decoding="async"/>
    </article>
    <article className="dob-extra-card">
      <div className="dob-extra-heading"><span className="dob-kicker"><Gift size={15}/> Exclusivo do Completo</span><h2>Ainda mais motivos para brincar!</h2><p>Jogos bíblicos, artes pixel, videoaula, Canva e atualizações.</p></div>
      <img className="dob-extra-art" src="/images/natal/bonus-natal.webp" alt="Ilustração dos cinco bônus do Kit Completo: 20 jogos bíblicos, 150 artes pixel, vídeo da dobra, Canva editável e atualizações semanais" width={900} height={675} loading="lazy" decoding="async"/>
    </article>
  </div><div className="dob-extra-action"><BuyLink>ESCOLHER MEU KIT</BuyLink><small>Imagens ilustrativas · material digital para imprimir.</small></div></section>;
}

function Plans() {
  const plans = [
    { name: "Kit Básico", amount: "+600 temas", price: "12,90", image: "/images/natal/kit-basico-natal.webp", features: ["Mini livrinhos em PDF", "Coleção de Natal incluída", "Imprima quantas vezes quiser"], url: checkout.basic },
    { name: "Kit Completo", amount: "+800 temas", price: "17,90", image: "/images/natal/kit-completo-natal.webp", features: ["Tudo do Básico + 200 temas exclusivos", "+20 jogos bíblicos e +150 artes pixel", "Videoaula da dobra e Canva editável", "Acesso vitalício e atualizações semanais"], url: checkout.full },
  ];
  return <section className="dob-offer dob-section" id="pacote-basico"><span id="oferta"/><div className="dob-wrap">
    <div className="dob-heading"><span className="dob-kicker"><Gift size={15}/> Escolha seu presente</span><h2>Qual kit combina com você?</h2><p>Pagamento único. Coleção de Natal nos dois kits.</p></div>
    <div className="dob-plans">{plans.map((p,i) => <article key={p.name} className={"dob-plan" + (i ? " dob-premium" : "")}>
      <div className="dob-plan-badge">{i ? "★ MELHOR CUSTO-BENEFÍCIO" : "KIT ESSENCIAL"}</div>
      <div className="dob-plan-intro"><h3>{p.name}</h3><strong className="dob-amount">{p.amount}</strong></div><figure className="dob-plan-art"><img src={p.image} alt={"Ilustração do "+p.name+" de mini livrinhos"} width={800} height={600} loading="lazy" decoding="async"/></figure>
      <div className="dob-plan-contents">Veja o que está incluso:</div>
      <ul>{p.features.map(f => <li key={f}><Check size={18}/><span>{f}</span></li>)}</ul>
      <div className="dob-plan-purchase"><div className="dob-plan-price-row"><div className="dob-price"><small>R$</small> {p.price}</div><div className="dob-plan-payment"><span>Pagamento único</span>{i===1&&<strong>Apenas R$ 5 a mais</strong>}</div></div>
      {p.url ? <a className="dob-button dob-buy" href={p.url}>QUERO O KIT {i ? "COMPLETO" : "BÁSICO"}<ArrowRight size={18}/></a> : <button className="dob-button dob-buy" type="button" disabled aria-label={"Quero o "+p.name+" — compra indisponível no momento"}>QUERO O KIT {i ? "COMPLETO" : "BÁSICO"}<ArrowRight size={18}/></button>}
      <span className="dob-safe"><ShieldCheck size={13}/> Garantia de 7 dias <span aria-hidden="true">·</span> <Lock size={13}/> Produto digital</span></div>
    </article>)}</div>
    <div className="dob-guarantee"><ShieldCheck size={32}/><div><strong>7 dias de garantia</strong><p>Você pode solicitar o reembolso dentro de 7 dias após a compra.</p></div></div>
  </div></section>;
}
function WaysToUse() {
  const uses=[
    {title:"Lembrancinhas de Natal",text:"Um mimo para as crianças na ceia e nas confraternizações.",icon:Gift,id:6},
    {title:"Atividades escolares",text:"Uma atividade criativa para a turma e as férias.",icon:BookOpen,id:12},
    {title:"Diversão em família",text:"Tempo juntos, com lápis de cor e muita imaginação.",icon:Palette,id:33},
    {title:"Presentes criativos",text:"Monte pequenos livrinhos personalizados para presentear.",icon:Sparkles,id:15},
  ];
  return <section className="dob-section dob-uses"><div className="dob-wrap">
    <div className="dob-heading"><span className="dob-kicker"><Gift size={15}/> Pequenos presentes, grandes sorrisos</span><h2>Muito mais que livrinhos para colorir</h2><p>Quatro ideias para aproveitar a coleção.</p></div>
    <div className="dob-uses-grid">{uses.map(({title,text,icon:Icon,id},i)=><article className="dob-use-card" key={title} style={{background:tints[i]}}>
      <div className="dob-use-art"><Sheet item={byId(id)}/><span className="dob-use-icon"><Icon size={19}/></span></div>
      <h3>{title}</h3><p>{text}</p>
    </article>)}</div>
  </div></section>;
}
function KitComparison() {
  const rows=[
    ["Temas para colorir","+600","+800"],
    ["Coleção especial de Natal",true,true],
    ["Impressão ilimitada",true,true],
    ["20 jogos bíblicos",false,true],
    ["150 artes pixel",false,true],
    ["Videoaula da dobra",false,true],
    ["Canva editável",false,true],
    ["Atualizações semanais",false,true],
  ] as const;
  const cell=(v:string|boolean)=>typeof v==="string"?v:v?<Check size={17} aria-label="Incluído"/>:<span aria-label="Não incluído">—</span>;
  return <section className="dob-section dob-compare" aria-labelledby="dob-compare-title"><div className="dob-wrap">
    <div className="dob-heading"><span className="dob-kicker"><Sparkles size={15}/> Compare os kits</span><h2 id="dob-compare-title">Mais diversão por apenas R$ 5 a mais</h2><p>Confira a diferença entre as duas opções.</p></div>
    <div className="dob-compare-panel"><table><thead><tr><th scope="col">Você recebe</th><th scope="col">Básico</th><th scope="col">Completo</th></tr></thead><tbody>{rows.map(([name,basic,full])=><tr key={name}><th scope="row">{name}</th><td>{cell(basic)}</td><td>{cell(full)}</td></tr>)}</tbody><tfoot><tr><th scope="row">Pagamento único</th><td>R$ 12,90</td><td>R$ 17,90</td></tr></tfoot></table></div>
    <div className="dob-compare-action"><BuyLink>ESCOLHER MEU KIT</BuyLink></div>
  </div></section>;
}
function FestiveDivider() {
  return <div className="dob-festive-divider" aria-hidden="true"><span/><TreePine size={18}/><Sparkles size={15}/><Gift size={20}/><Sparkles size={15}/><TreePine size={18}/><span/></div>;
}
function SnowAccents() {
  return <div className="dob-snow" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{left:((i*29+7)%100)+"%",animationDelay:-(i%8)*1.35+"s",animationDuration:(8+i%5)+"s",fontSize:(i%3===0?13:8)+"px"}}>{i%3===0?"❄":"✦"}</i>)}</div>;
}
function MobileKitBar() {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const update=()=>{
      const offer=document.getElementById("pacote-basico");
      const hero=document.querySelector(".dob-hero");
      if(!offer||!hero)return;
      const bounds=offer.getBoundingClientRect();
      const inOffer=bounds.top<window.innerHeight&&bounds.bottom>0;
      const pastHero=hero.getBoundingClientRect().bottom<window.innerHeight*.65;
      setVisible(pastHero&&!inOffer);
    };
    update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[]);
  return visible?<aside className="dob-mobile-buy"><div><span>Especial de Natal</span><strong>A partir de R$ 12,90</strong></div><BuyLink>QUERO MEU KIT</BuyLink></aside>:null;
}
function ScrollPolish() {
  useEffect(()=>{
    if(typeof IntersectionObserver==="undefined"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){
        observer.unobserve(e.target);
        if(typeof e.target.animate==="function")e.target.animate([{opacity:.78,transform:"translateY(9px)"},{opacity:1,transform:"translateY(0)"}],{duration:430,easing:"ease-out"});
      }
    },{threshold:.12});
    document.querySelectorAll(".dob-uses .dob-use-card,.dob-extra-card,.dob-plan,.dob-compare-panel,.dob-guarantee,.dob-faq").forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return null;
}
// Only display real, approved, anonymous purchase events from a verified public feed.
// The empty feed keeps notifications invisible until real purchase data is connected.
type PurchaseNotice={id:string;kit:"basic"|"full";confirmedAt:string};
function RealPurchaseNotice() {
  const [notice,setNotice]=useState<PurchaseNotice|null>(null);
  useEffect(()=>{
    let active=true,loading=false;
    let hide=0,shown=new Set<string>();
    const check=async()=>{
      if(loading||document.hidden)return;
      loading=true;
      try{
        const res=await fetch("/images/natal/compras-confirmadas.json",{cache:"no-store"});
        if(!res.ok)return;
        const data=await res.json();
        if(!active||!Array.isArray(data.purchases))return;
        const now=Date.now();
        const item=data.purchases.find((x:PurchaseNotice)=>x&&typeof x.id==="string"&&!shown.has(x.id)&&(x.kit==="basic"||x.kit==="full")&&typeof x.confirmedAt==="string"&&Number.isFinite(Date.parse(x.confirmedAt))&&now-Date.parse(x.confirmedAt)>=0&&now-Date.parse(x.confirmedAt)<86400000);
        if(!item)return;
        shown.add(item.id);setNotice(item);window.clearTimeout(hide);hide=window.setTimeout(()=>{if(active)setNotice(null);},6000);
      }catch{}finally{loading=false;}
    };
    const first=window.setTimeout(check,12000),timer=window.setInterval(check,45000);
    return ()=>{active=false;window.clearTimeout(first);window.clearInterval(timer);window.clearTimeout(hide);};
  },[]);
  if(!notice)return null;
  return <div className="dob-real-notice" role="status"><span className="dob-real-icon"><Check size={20}/></span><div><strong>Compra confirmada</strong><p>Kit {notice.kit==="full"?"Completo":"Básico"} · nas últimas 24 horas</p></div><button type="button" onClick={()=>setNotice(null)} aria-label="Fechar notificação"><X size={17}/></button></div>;
}

function Landing() {
  return <div className="dob"><style>{css}</style>
    <ChristmasBar/>
    <header className="dob-wrap dob-header"><a className="dob-brand" href="#inicio"><span className="dob-mark"><BookOpen size={23}/></span><span>Dobrinhas <b>Mágicas</b></span></a><a className="dob-header-cta" href="#pacote-basico">Ver kits <ArrowRight size={15}/></a></header>
    <main id="inicio">
      <section className="dob-hero"><SnowAccents/><div className="dob-wrap dob-hero-grid">
        <div className="dob-hero-copy"><span className="dob-hero-kicker"><Gift size={16}/> NATAL COM MAIS CORES E MENOS TELAS</span><h1>Mini livrinhos para <em>colorir e presentear!</em></h1><p>Uma folha A4 se transforma em uma lembrancinha que as crianças vão amar. Conheça os <strong>+800 temas do Kit Completo</strong>, incluindo a coleção especial de Natal.</p></div>
        <Demo/>
        <div className="dob-hero-actions"><div className="dob-from">A partir de <strong>R$ 12,90</strong></div><BuyLink>QUERO MEUS LIVRINHOS</BuyLink><div className="dob-trust"><ShieldCheck size={16}/> 7 dias de garantia <span>·</span> Produto digital</div></div>
      </div></section>
      <div className="dob-wrap dob-benefits"><div><Printer size={23}/><span><strong>Uma folha A4</strong><small>Imprima em casa</small></span></div><div><Palette size={23}/><span><strong>+800 temas</strong><small>No Kit Completo</small></span></div><div><Gift size={23}/><span><strong>Natal incluído</strong><small>Divirta-se o ano inteiro</small></span></div></div>
      <Gallery/>
      <FestiveDivider/>
      <WaysToUse/>
      <ExtraShowcase/>
      <FestiveDivider/>
      <Plans/>
      <KitComparison/>
      <section className="dob-wrap dob-faq"><h2>Dúvidas frequentes</h2>{[["O produto é físico?", "Não. São arquivos digitais em PDF para imprimir."],["Os dois kits incluem os temas natalinos?", "Sim. Ambos incluem a coleção de Natal e temas para outras ocasiões."],["Como vou receber o material?", "A entrega será digital. O acesso ainda precisa ser configurado na plataforma de pagamento."]].map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={17}/></summary><p>{a}</p></details>)}</section>
    </main><footer className="dob-footer">Dobrinhas Mágicas · Produto digital</footer><MobileKitBar/><ScrollPolish/><RealPurchaseNotice/>
  </div>;
}

const css = `
.dob{--red:#bc2038;--deep:#88152b;--gold:#f7cc68;--ink:#382d29;--muted:#74615b;--green:#287346;--paper:#fffaf3;background:var(--paper);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.5;min-height:100vh;isolation:isolate;overflow-x:clip}
.dob,.dob *{box-sizing:border-box}.dob :is(h1,h2,h3,p,ul,figure){margin:0}.dob :is(h1,h2,h3){font-weight:850;line-height:1.12;letter-spacing:-.045em}.dob a{text-decoration:none;color:inherit}.dob button{font:inherit;cursor:pointer}.dob img{display:block;max-width:100%}.dob :focus-visible{outline:3px solid #dca63b;outline-offset:3px}.dob-wrap{width:min(1080px,100%);margin-inline:auto;padding-inline:24px}.dob-section{padding-block:44px}.dob-top{display:flex;align-items:center;justify-content:center;gap:8px;background:#861429;color:#fff1d5;padding:8px 12px;font-weight:800;font-size:11px;letter-spacing:.075em;text-align:center}.dob-header{display:flex;align-items:center;justify-content:space-between;min-height:64px;gap:12px}.dob-brand{display:flex;gap:9px;align-items:center;font-size:21px;font-weight:850;letter-spacing:-.055em;color:var(--deep)!important}.dob-brand b{color:var(--red)}.dob-mark{display:grid;place-items:center;width:39px;height:39px;border-radius:12px;background:#f8df9e;color:var(--deep);flex:none}.dob-header-cta{display:flex;align-items:center;gap:5px;font-size:13px;font-weight:800;color:var(--red)!important;white-space:nowrap}
.dob-hero{background:radial-gradient(ellipse at 80% 30%,#d7454f,transparent 54%),linear-gradient(125deg,#9a1730,#b21d36 70%,#97162f);color:#fffaf2;padding:38px 0 42px}.dob-hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.04fr);grid-template-areas:"copy demo" "actions demo";gap:15px 37px;align-items:center}.dob-hero-copy{grid-area:copy;align-self:end;min-width:0}.dob-hero-kicker{display:inline-flex;align-items:center;gap:6px;background:#f7d991;color:#812535;border-radius:999px;padding:6px 10px;font-size:10px;font-weight:850;letter-spacing:.035em}.dob-hero h1{font-size:clamp(36px,4.65vw,61px);margin:15px 0 14px;text-wrap:balance}.dob-hero h1 em{color:#ffdb83;font-style:normal}.dob-hero-copy p{max-width:500px;font-size:17px;line-height:1.65;color:#ffe9e4}.dob-hero-copy p strong{color:#fff;font-weight:800}.dob-hero-actions{grid-area:actions;align-self:start;min-width:0}.dob-from{font-size:14px;color:#ffe8dc;margin-bottom:9px}.dob-from strong{font-size:25px;color:#ffdc87;font-weight:900;letter-spacing:-.03em}.dob-button{display:inline-flex;justify-content:center;align-items:center;gap:12px;border:0;border-radius:11px;background:#f8cf70;color:#6e2530!important;min-height:51px;padding:14px 22px;font-size:14px!important;font-weight:850!important;line-height:1.25;box-shadow:0 4px 0 #c6963d;transition:background .18s,transform .18s;text-align:center}.dob-button:hover{background:#ffdb8d;transform:translateY(-1px)}.dob-button:disabled{opacity:.67;cursor:not-allowed;transform:none;box-shadow:none}.dob-trust{display:flex;align-items:center;gap:6px;margin-top:13px;font-size:11px;color:#ffe6d8}.dob-trust svg{color:#f9d88d}
.dob-demo{grid-area:demo;min-width:0;background:#fffaf3;color:var(--ink);border:3px solid #f9d8a0;border-radius:22px;padding:10px;box-shadow:0 12px 30px #5b0a2730}.dob-demo-top{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:1px 3px 9px}.dob-demo-top>span{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:800;color:var(--deep)}.dob-demo-top>span svg{color:#c78d2f;flex:none}.dob-play{display:flex;align-items:center;gap:4px;font-size:10px!important;font-weight:700!important;color:var(--deep);border:1px solid #e9c7b8;background:#fffdf8;border-radius:7px;padding:5px 7px;white-space:nowrap}.dob-demo-stage{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:13px;background:radial-gradient(ellipse at 50% 38%,#d84d52,#a71931 65%,#8b1730);isolation:isolate}.dob-demo-stage:before{content:"";position:absolute;inset:0;background:radial-gradient(#ffdda155 1px,transparent 1px) 0 0/20px 20px;z-index:-1}.dob-scene{position:absolute;inset:0;display:grid;place-items:center;padding:28px 23px 35px;animation:dob-in .42s ease-out}.dob-scene-2{padding:0;background:#f9e9d5}.dob-result-photo{height:100%;width:100%;object-fit:contain;object-position:center;min-height:0}.dob-scene-label{position:absolute;bottom:7px;right:7px;background:#fff8ed;color:#8c2435;padding:4px 7px;border-radius:5px;font-size:9px;font-weight:750;box-shadow:0 2px 5px #552b2820}.dob-sheet{display:block;width:100%;aspect-ratio:540/355;overflow:hidden;background:#fff;position:relative}.dob-sheet img{position:absolute;inset:0 auto auto 0;display:block;width:100%;height:auto;max-width:none}.dob-paper{position:relative;width:min(86%,390px);padding:7px;background:#fff;box-shadow:0 12px 18px #60102855;transform:rotate(-4deg);border-radius:4px}.dob-a4{position:absolute;bottom:-9px;right:-8px;background:#f7d17f;color:#7d2336;border-radius:7px;padding:4px 10px;font-size:14px;font-weight:900}.dob-fold-visual{position:relative;width:min(88%,390px);perspective:750px}.dob-fold-paper{position:relative;background:#fff;padding:6px;border-radius:4px;box-shadow:0 10px 15px #60102855;transform:rotate(-4deg) rotateX(12deg);transform-style:preserve-3d}.dob-fold-flap{position:absolute;inset:50% 6px 6px;background:linear-gradient(175deg,#fff9e7 5%,#e7dbcb 91%);opacity:.92;transform-origin:top;transform:rotateX(-35deg);border-top:1px solid #d8c7b4}.dob-fold-line{position:absolute;left:6px;right:6px;top:50%;border-top:2px dashed #b92f42}.dob-scissors{position:absolute;right:-13px;top:42%;display:grid;place-items:center;width:43px;height:43px;border-radius:50%;background:#f9d17a;color:#8c2435;box-shadow:0 3px 7px #60102845}.dob-result-books{display:flex;align-items:center;justify-content:center;gap:11px;width:85%;height:100%;padding:18px}.dob-result-books .dob-book{width:28%}.dob-book{display:block;width:100%;aspect-ratio:110/155;background:#fff8ed;border:2px solid #fff9e8;border-radius:3px 6px 6px 3px;box-shadow:2px 1px 0 #e6dac7,4px 2px 0 #cfb9a4,5px 5px 9px #5d403126;overflow:hidden}.dob-book svg{display:block;width:100%;height:100%}.dob-demo-caption{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 3px 8px;font-size:12px;color:var(--deep);line-height:1.3}.dob-demo-caption>span{color:var(--muted);font-size:11px;flex:none}.dob-step-buttons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.dob-step-buttons button{display:flex;justify-content:center;align-items:center;gap:5px;min-width:0;padding:8px 5px;border-radius:8px;border:1px solid #f0dfd2;background:#f8eee5;color:#76564e;font-size:10px!important;font-weight:800!important;line-height:1.25;text-align:center}.dob-step-buttons button svg{flex:none;width:17px;height:17px}.dob-step-buttons button[aria-pressed=true]{background:var(--red);border-color:var(--red);color:#fff}@keyframes dob-in{from{opacity:.35;transform:translateY(5px)}to{opacity:1;transform:none}}
.dob-benefits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding-block:17px;gap:12px;border-bottom:1px solid #ecded2}.dob-benefits>div{display:flex;align-items:center;justify-content:center;gap:8px;min-width:0}.dob-benefits>div>svg{color:var(--red);flex:none}.dob-benefits strong,.dob-benefits small{display:block}.dob-benefits strong{font-size:13px;font-weight:800}.dob-benefits small{font-size:11px;color:var(--muted)}
.dob-heading{text-align:center;max-width:680px;margin:0 auto 22px}.dob-kicker{display:inline-flex;align-items:center;gap:6px;text-transform:uppercase;font-size:10px;font-weight:850;letter-spacing:.09em;color:var(--red);margin-bottom:8px}.dob-heading h2{font-size:clamp(27px,3.6vw,41px);color:var(--deep);text-wrap:balance}.dob-heading p{font-size:14px;color:var(--muted);margin-top:8px}.dob-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:7px;margin-bottom:18px}.dob-tabs button{border:1px solid #e6c8be;background:#fffdf8;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:750;color:var(--deep)}.dob-tabs button[aria-pressed=true]{background:var(--red);border-color:var(--red);color:#fff}.dob-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.dob-theme{display:flex;flex-direction:column;align-items:stretch;min-width:0;border:2px solid #fff;border-radius:14px;padding:8px;box-shadow:0 3px 8px #7b49371a;color:var(--ink);transition:transform .18s}.dob-theme:hover{transform:translateY(-3px)}.dob-theme-art{display:block;position:relative;overflow:hidden;border-radius:7px}.dob-theme-natal{display:flex;align-items:center;gap:3px;position:absolute;top:5px;left:5px;background:var(--red);color:#fff;border-radius:999px;padding:3px 6px;font-size:9px;font-weight:750}.dob-theme-title{display:flex;justify-content:space-between;align-items:center;text-align:left;gap:6px;padding:8px 2px 1px;font-size:12px;line-height:1.3}.dob-theme-title strong{overflow-wrap:anywhere}.dob-theme-title>span{width:22px;height:22px;flex:none;background:#fff9;border-radius:50%;display:grid;place-items:center;color:var(--red);font-weight:800;font-size:17px}.dob-more{display:flex;align-items:center;gap:8px;margin:18px auto 0;border:1px solid #d8a69a;background:#fffaf3;padding:9px 15px;border-radius:9px;font-size:12px!important;font-weight:800!important;color:var(--deep)}.dob-flip{transform:rotate(180deg)}.dob-dialog{width:min(760px,calc(100% - 28px));max-height:90vh;margin:auto;border:0;border-radius:17px;padding:16px;background:var(--paper);color:var(--ink);overflow:auto}.dob-dialog::backdrop{background:#2d1722cc}.dob-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}.dob-dialog-head button{display:grid;place-items:center;width:35px;height:35px;border:0;border-radius:9px;color:var(--red);background:#f4dfdc}.dob-dialog .dob-sheet{max-width:min(100%,calc(68vh * 540 / 355));margin:auto}
.dob-offer{background:#f9e9e3;border-block:1px solid #eed6ce;scroll-margin-top:12px}.dob-plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px;max-width:850px;margin:auto;align-items:start}.dob-plan{min-width:0;background:#fffdf8;border:1px solid #e4d5c6;border-radius:18px;padding:19px;box-shadow:0 4px 12px #714f3d0c}.dob-premium{border:2px solid #c92d42;box-shadow:0 5px 0 #c92d4218}.dob-plan-badge{border-radius:7px;background:#f3e9de;color:#786255;padding:7px 6px;font-size:10px;font-weight:800;letter-spacing:.035em;text-align:center;margin-bottom:15px}.dob-premium .dob-plan-badge{background:var(--red);color:white}.dob-plan-intro{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:78px}.dob-plan h3{font-size:25px;color:var(--deep)}.dob-amount{display:block;color:var(--red);font-weight:850;font-size:15px;margin-top:3px}.dob-plan-books{display:flex;justify-content:flex-end;align-items:center;gap:5px;flex:0 0 43%;min-width:0}.dob-plan-books .dob-book{width:28%;max-width:45px}.dob-plan:not(.dob-premium) .dob-plan-books .dob-book{width:36%;max-width:51px}.dob-price{font-size:48px;color:var(--deep);font-weight:900;line-height:1.1;letter-spacing:-.065em;margin-top:12px}.dob-price small{font-size:20px;letter-spacing:0}.dob-payment{font-size:11px;color:var(--muted)}.dob-plan ul{list-style:none;padding:0;margin:13px 0 17px}.dob-plan li{display:flex;gap:7px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #eee6db;font-size:13px;line-height:1.35}.dob-plan li svg{color:var(--green);flex:none;margin-top:1px}.dob-buy{width:100%;min-height:48px;background:var(--red);color:#fff!important;box-shadow:0 3px 0 var(--deep);font-size:13px!important;padding-inline:8px}.dob-buy:hover{background:var(--deep)}.dob-premium .dob-buy{background:var(--green);box-shadow:0 3px 0 #16502f}.dob-premium .dob-buy:hover{background:#1b6039}.dob-safe{display:flex;align-items:center;justify-content:center;gap:5px;font-size:10px;color:var(--muted);margin-top:10px}.dob-guarantee{display:flex;align-items:center;justify-content:center;gap:10px;margin:23px auto 0;color:var(--ink);font-size:14px}.dob-guarantee svg{color:var(--green);flex:none}.dob-guarantee p{font-size:11px;color:var(--muted)}.dob-faq{max-width:730px;padding-block:29px}.dob-faq h2{font-size:24px;text-align:center;color:var(--deep);margin-bottom:12px}.dob-faq details{border-bottom:1px solid #ecddd2;padding:12px 2px}.dob-faq summary{display:flex;align-items:center;justify-content:space-between;gap:7px;font-size:14px;font-weight:750;list-style:none;cursor:pointer}.dob-faq summary::-webkit-details-marker{display:none}.dob-faq details[open] summary svg{transform:rotate(180deg)}.dob-faq p{color:var(--muted);font-size:13px;margin-top:8px}.dob-footer{text-align:center;font-size:11px;color:var(--muted);background:#f4e7dc;padding:17px}
@media(max-width:760px){.dob-wrap{padding-inline:16px}.dob-top{font-size:9px;letter-spacing:.04em}.dob-header{min-height:56px}.dob-brand{font-size:18px;gap:6px}.dob-mark{width:34px;height:34px}.dob-header-cta{font-size:11px}.dob-hero{padding:24px 0 27px}.dob-hero-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:"copy" "demo" "actions";gap:17px}.dob-hero-copy{text-align:center}.dob-hero-kicker{font-size:9px}.dob-hero h1{font-size:clamp(33px,9vw,47px);margin:12px auto;max-width:540px}.dob-hero-copy p{font-size:15px;line-height:1.5;margin:auto}.dob-demo{width:min(100%,440px);margin:auto;padding:7px;border-radius:17px;border-width:2px}.dob-demo-top{padding:1px 2px 7px}.dob-demo-top>span{font-size:10px}.dob-play{font-size:9px!important}.dob-demo-stage{border-radius:10px}.dob-scene{padding:22px 16px 28px}.dob-scene-2{padding:0}.dob-demo-caption{font-size:11px;padding:7px 2px}.dob-step-buttons button{padding:7px 3px;gap:3px;font-size:9px!important}.dob-step-buttons button svg{width:14px;height:14px}.dob-hero-actions{text-align:center;width:min(100%,440px);margin:auto}.dob-hero-actions .dob-button{width:100%}.dob-from{margin-bottom:7px}.dob-trust{justify-content:center;margin-top:10px}.dob-benefits{padding-block:13px;gap:5px}.dob-benefits>div{flex-direction:column;gap:4px;text-align:center}.dob-benefits>div>svg{width:20px;height:20px}.dob-benefits strong{font-size:11px}.dob-benefits small{font-size:9px}.dob-section{padding-block:30px}.dob-heading{margin-bottom:17px}.dob-heading p{font-size:13px}.dob-tabs{gap:5px;margin-bottom:12px}.dob-tabs button{font-size:10px;padding:6px 9px}.dob-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.dob-theme{padding:6px;border-radius:11px}.dob-theme-title{font-size:11px;padding-top:6px}.dob-theme-title>span{width:19px;height:19px}.dob-plans{grid-template-columns:minmax(0,1fr);max-width:440px;gap:13px}.dob-plan{padding:16px}.dob-price{font-size:43px}.dob-faq{padding-block:25px}}
@media(max-width:350px){.dob-wrap{padding-inline:12px}.dob-brand{font-size:16px}.dob-hero h1{font-size:30px}.dob-demo-top>span{font-size:9px}.dob-step-buttons button{font-size:8px!important}.dob-step-buttons button svg{width:12px;height:12px}.dob-plan h3{font-size:23px}}
@media(prefers-reduced-motion:reduce){.dob *{animation:none!important;transition:none!important}}

.dob-native-demo .dob-demo-stage{aspect-ratio:640/479;background:#a71931}
.dob-native-animation{width:100%;height:100%;object-fit:contain;display:block}
.dob-auto-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:8px}
.dob-auto-step{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;padding:8px 5px;border-radius:8px;background:#f8eee5;color:#76564e;font-size:10px;font-weight:800;text-align:center;line-height:1.25}
.dob-auto-step svg{flex:none;width:17px;height:17px}
@media(max-width:760px){.dob-auto-step{padding:7px 3px;gap:3px;font-size:9px}.dob-auto-step svg{width:14px;height:14px}}
@media(max-width:350px){.dob-auto-step{font-size:8px}.dob-auto-step svg{width:12px;height:12px}}

/* Horizontal product showcase: driven by scroll position rather than CSS animations. */
.dob-moving-gallery .dob-heading{margin-bottom:18px}
.dob-loop-viewport{width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-behavior:auto!important;padding:4px 0 8px;overscroll-behavior-inline:contain}
.dob-loop-viewport::-webkit-scrollbar{display:none}
.dob-loop-track{display:flex;width:max-content;max-width:none;align-items:stretch}
.dob-loop-strip{display:flex;flex:none;gap:13px;padding-right:13px;align-items:stretch}
.dob-loop-card{width:clamp(200px,23vw,249px);flex:0 0 auto;min-width:0;scroll-margin:8px;text-align:left}
.dob-loop-card .dob-theme-title{justify-content:flex-start;min-height:29px}
.dob-loop-card .dob-theme-art{width:100%}
.dob-loop-foot{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 12px;color:var(--muted);font-size:11px;text-align:center;margin-top:10px}
.dob-loop-pause{border:0;background:none;color:var(--muted);text-decoration:underline;font-size:10px!important;padding:4px}
@media(max-width:760px){.dob-loop-strip{gap:9px;padding-right:9px}.dob-loop-card{width:clamp(145px,44vw,205px)}.dob-loop-foot{font-size:10px;margin-top:6px}.dob-moving-gallery .dob-heading{margin-bottom:13px}}

/* Final Christmas accents and price-independent product art. */
.dob-festive-bar{position:relative;overflow:hidden;min-height:32px}
.dob-festive-bar>svg{flex:none}
.dob-lights{display:flex;align-items:center;gap:9px;pointer-events:none;flex:none;margin:0 10px}
.dob-lights i{display:block;width:5px;height:6px;border-radius:50%;background:#ffdc87;box-shadow:0 0 6px #ffe3a1;animation:dob-twinkle 2.8s ease-in-out infinite alternate}
.dob-lights i:nth-child(3n){background:#f6a0a1;box-shadow:0 0 5px #ffd6cf}
.dob-lights i:nth-child(3n+1){background:#a3e0b4;box-shadow:0 0 5px #b9f3cc}
@keyframes dob-twinkle{from{opacity:.55}to{opacity:1}}
.dob-extra-section{background:#fff0e3;border-block:1px solid #f0ddd1;padding-block:32px}
.dob-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;align-items:start}
.dob-extra-card{min-width:0;text-align:center}
.dob-extra-heading{margin-bottom:13px;min-height:94px}
.dob-extra-heading h2{font-size:clamp(23px,2.7vw,32px);color:var(--deep);text-wrap:balance}
.dob-extra-heading p{font-size:13px;line-height:1.45;color:var(--muted);margin-top:7px}
.dob-extra-art{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;border:2px solid #fffdf7;border-radius:15px;box-shadow:0 5px 16px #78402c1a;background:#fff7ea}
.dob-extra-action{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:20px 16px 0;text-align:center}
.dob-extra-action small{color:var(--muted);font-size:10px}
.dob-plan-intro{display:flex;min-height:0;justify-content:space-between;gap:6px;align-items:center;margin-bottom:12px}
.dob-plan-intro .dob-amount{white-space:nowrap;font-size:13px;margin:0}
.dob-plan-art{width:100%;margin:0!important}
.dob-plan-art img{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;border-radius:10px;background:#fff2e1}
.dob-plan .dob-price{margin-top:15px}
@media(max-width:760px){.dob-lights{gap:5px;margin:0 2px}.dob-lights i{width:4px;height:5px}.dob-lights i:nth-child(n+4){display:none}.dob-extra-section{padding-block:25px}.dob-extra-grid{grid-template-columns:minmax(0,1fr);gap:24px;max-width:550px}.dob-extra-heading{min-height:0;margin-bottom:11px}.dob-extra-heading h2{font-size:25px}.dob-extra-heading p{font-size:13px}.dob-extra-art{border-radius:12px}.dob-extra-action{padding-top:18px}.dob-extra-action .dob-button{width:min(100%,440px)}.dob-plan-intro .dob-amount{font-size:12px}}
@media(prefers-reduced-motion:reduce){.dob-lights i{animation:none!important}}

/* Continuous seasonal ticker. No flash, layout movement or horizontal page overflow. */
.dob-count-ticker{display:flex;align-items:center;gap:0;width:100%;padding:0;background:linear-gradient(90deg,#a50e29,#cf233c 50%,#a50e29);color:#fffaf3;min-height:42px;box-shadow:inset 0 -1px #f7cc6870;letter-spacing:.045em;position:relative}
.dob-ticker-window{overflow:hidden;flex:1;min-width:0;scroll-behavior:auto!important;scrollbar-width:none}.dob-ticker-window::-webkit-scrollbar{display:none}
.dob-ticker-track{display:flex;width:max-content;max-width:none;animation:none!important;transform:none!important}
.dob-ticker-strip,.dob-ticker-pair{display:flex;align-items:center;flex:none}
.dob-ticker-pair{gap:22px;padding-right:22px}
.dob-ticker-message{display:flex;align-items:center;gap:8px;white-space:nowrap;font-size:13px;font-weight:900;min-height:42px}
.dob-ticker-message svg{flex:none;color:#ffde87}
.dob-ticker-accent{color:#ffdc78;font-weight:950}
.dob-ticker-separator{color:#ffd878;font-size:15px;flex:none}



.dob-ticker-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

@media(max-width:760px){.dob-count-ticker{min-height:38px}.dob-ticker-message{font-size:11px;min-height:38px;gap:6px}.dob-ticker-message svg{width:15px;height:15px}.dob-ticker-pair{gap:17px;padding-right:17px}}


/* Final offer card layout: preserve product art, prices and checkout destinations. */
.dob-offer{background:radial-gradient(ellipse at 50% 0%,#fff9ed 0%,#f9e7e1 70%);padding-block:36px}
.dob-plans{max-width:860px;gap:20px;align-items:stretch}
.dob-plan{display:flex;flex-direction:column;position:relative;padding:14px;border-radius:20px;background:#fffdf9;border:1px solid #e1d5ca;box-shadow:0 8px 24px #71332712}
.dob-plan.dob-premium{border:2px solid #c32a3d;padding:13px;box-shadow:0 8px 26px #9d172522}
.dob-plan .dob-plan-badge{padding:10px 8px;margin-bottom:12px;font-size:11px;letter-spacing:.06em;border-radius:11px;background:#f4e9dc;color:#795143}
.dob-premium .dob-plan-badge{background:linear-gradient(100deg,#94172b,#cc263e);color:#fff8e8}
.dob-plan .dob-plan-intro{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:0 0 12px;min-height:0}
.dob-plan h3{font-size:27px;letter-spacing:-.035em}
.dob-plan-intro .dob-amount{font-size:12px;font-weight:850;color:#8e2639;background:#fae8e3;border-radius:20px;padding:5px 10px}
.dob-premium .dob-plan-intro .dob-amount{background:#fbe8ae;color:#805018}
.dob-plan .dob-plan-art img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;border:1px solid #f2e2cc;border-radius:12px}
.dob-plan-contents{font-size:12px;font-weight:850;color:var(--deep);margin:15px 4px 0}
.dob-plan ul{flex:1;margin:4px 4px 13px;padding:0}
.dob-plan li{border-bottom:1px solid #f0e8df;padding:8px 0;font-size:13px;line-height:1.4}
.dob-plan li:last-child{border-bottom:0}
.dob-plan-purchase{background:#f9f1e7;border:1px solid #eddfd1;border-radius:14px;padding:12px}
.dob-premium .dob-plan-purchase{background:#fff3d5;border-color:#efd9a2}
.dob-plan-price-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:5px 12px;padding:0 0 12px;text-align:center}
.dob-plan .dob-price{margin:0;font-size:clamp(38px,5vw,49px);line-height:1;color:var(--deep);white-space:nowrap}
.dob-plan .dob-price small{font-size:20px;font-weight:750}
.dob-plan-payment{display:flex;flex-direction:column;gap:3px;font-size:11px;line-height:1.4;color:var(--muted)}
.dob-plan-payment strong{color:#24653d;font-size:11px;font-weight:800}
.dob-plan .dob-buy{border:0;border-radius:11px;min-height:54px;font-size:13px!important;font-weight:850;letter-spacing:.02em;justify-content:center}
.dob-plan .dob-buy:disabled{opacity:1;cursor:not-allowed}
.dob-plan .dob-safe{font-size:10px;gap:4px;flex-wrap:wrap;line-height:1.4;margin-top:12px}
.dob-plan .dob-safe svg{color:var(--green);flex:none}
.dob-guarantee{max-width:620px;background:#fffdf9;border:1px solid #e9d9c9;border-radius:14px;padding:15px 18px;margin-top:22px;justify-content:center}
.dob-guarantee strong{font-size:14px}
@media(max-width:760px){.dob-offer{padding-block:28px}.dob-plans{max-width:440px;gap:17px}.dob-plan{padding:12px}.dob-plan.dob-premium{padding:11px}.dob-plan h3{font-size:25px}.dob-plan .dob-plan-badge{font-size:10px}.dob-plan .dob-price{font-size:43px}.dob-plan-purchase{padding:11px}.dob-guarantee{padding:12px;max-width:440px}}

/* Light, seasonal finishing details. */
.dob-hero{position:relative;isolation:isolate;overflow:hidden}
.dob-hero-grid{position:relative;z-index:1}
.dob-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;color:#fff1cb}
.dob-snow i{position:absolute;top:-20px;font-style:normal;opacity:.3;animation:dob-snow-fall 10s linear infinite}
@keyframes dob-snow-fall{0%{transform:translate(0,-15px)}100%{transform:translate(30px,650px)}}
.dob-festive-divider{display:flex;align-items:center;justify-content:center;gap:9px;padding:6px 24px;color:#a8273b;max-width:680px;margin:auto}
.dob-festive-divider span{height:1px;flex:1;background:linear-gradient(90deg,transparent,#e2b958)}
.dob-festive-divider span:last-child{transform:rotate(180deg)}
.dob-festive-divider svg:nth-of-type(2),.dob-festive-divider svg:nth-of-type(4){color:#ca9533;animation:dob-twinkle 2.5s alternate infinite}
.dob-uses{padding-block:26px 32px}
.dob-uses-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.dob-use-card{border:1px solid #e8dacf;border-radius:14px;padding:9px;min-width:0;box-shadow:0 3px 12px #562d2510;text-align:center}
.dob-use-art{position:relative;border-radius:8px;overflow:hidden;background:#fff}
.dob-use-icon{position:absolute;bottom:5px;right:5px;background:#9c2238;color:#fff7e4;border:1px solid #fff;border-radius:50%;display:grid;place-items:center;width:30px;height:30px}
.dob-use-card h3{font-size:16px;line-height:1.18;color:var(--deep);margin:11px 0 5px}
.dob-use-card p{color:var(--muted);font-size:12px;line-height:1.45;margin-bottom:4px}
.dob-compare{padding-block:30px 32px}
.dob-compare-panel{border:1px solid #e7d5c7;background:#fffdf8;border-radius:14px;overflow:hidden;max-width:720px;margin:auto;box-shadow:0 5px 18px #7229240c}
.dob-compare-panel table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}
.dob-compare-panel th,.dob-compare-panel td{padding:10px 8px;border-bottom:1px solid #f0e5db;text-align:center;vertical-align:middle}
.dob-compare-panel th:first-child{width:52%;text-align:left;padding-left:15px}
.dob-compare-panel th{font-weight:650}
.dob-compare-panel thead{background:#f4e7dc;color:var(--deep)}
.dob-compare-panel thead th:last-child{background:var(--red);color:#fff}
.dob-compare-panel tbody td:last-child,.dob-compare-panel tfoot td:last-child{background:#fff1d3}
.dob-compare-panel td svg{color:var(--green);display:inline-block;vertical-align:middle}
.dob-compare-panel td span{color:#a58b81}
.dob-compare-panel tfoot{font-weight:850;color:var(--deep);background:#f9eee4}
.dob-compare-panel tfoot td,.dob-compare-panel tfoot th{border:0}
.dob-compare-action{display:flex;justify-content:center;margin-top:16px}
.dob-premium .dob-plan-badge{position:relative;overflow:hidden}
.dob-premium .dob-plan-badge::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 38%,#ffe7ae60 50%,transparent 62%);transform:translateX(-120%);animation:dob-gold-shine 5s ease-in-out infinite}
@keyframes dob-gold-shine{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}
.dob-hero-actions .dob-button,.dob-compare-action .dob-button{animation:dob-button-glow 3s ease-in-out infinite}
@keyframes dob-button-glow{0%,100%{box-shadow:0 4px 0 #c6963d,0 0 0 0 #f8cf7033}50%{box-shadow:0 4px 0 #c6963d,0 0 0 5px #f8cf7033}}
.dob-mobile-buy{display:none}
.dob-real-notice{position:fixed;left:14px;bottom:18px;z-index:35;display:flex;gap:9px;align-items:center;background:#fffdf8;border:1px solid #e5d4c6;border-radius:12px;padding:10px 12px;box-shadow:0 5px 20px #542e2c26;max-width:calc(100vw - 28px)}
.dob-real-icon{display:grid;place-items:center;background:#e1f1e5;color:#287346;width:35px;height:35px;border-radius:50%;flex:none}
.dob-real-notice strong{font-size:12px;color:var(--deep)}
.dob-real-notice p{font-size:11px;color:var(--muted)}
.dob-real-notice button{background:transparent;color:var(--muted);border:0;padding:5px;display:grid;place-items:center;margin-left:5px}
@media(max-width:760px){
 .dob-uses-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .dob-use-card{padding:6px;border-radius:11px}.dob-use-card h3{font-size:14px;margin-top:8px}.dob-use-card p{font-size:11px}
 .dob-uses{padding-block:22px 25px}.dob-compare{padding-block:26px}.dob-compare-panel table{font-size:11px}.dob-compare-panel th,.dob-compare-panel td{padding:8px 4px}.dob-compare-panel th:first-child{width:50%;padding-left:9px}
 .dob-mobile-buy{position:fixed;z-index:30;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px calc(9px + env(safe-area-inset-bottom));background:#fff9ed;border-top:1px solid #e5d3b7;box-shadow:0 -3px 14px #542e2c16}
 .dob-mobile-buy>div{display:flex;flex-direction:column;gap:1px;min-width:0}.dob-mobile-buy>div span{font-size:10px;color:var(--muted)}.dob-mobile-buy strong{font-size:13px;color:var(--deep);line-height:1.2}
 .dob-mobile-buy .dob-button{width:auto;flex:none;min-height:41px;padding:9px 11px;background:#287346;color:white!important;box-shadow:0 3px 0 #16502f;font-size:11px!important;gap:5px}.dob-mobile-buy .dob-button svg{width:14px;height:14px}
 .dob-footer{padding-bottom:calc(84px + env(safe-area-inset-bottom))}.dob-real-notice{bottom:calc(80px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:reduce){.dob-snow i,.dob-festive-divider svg,.dob-premium .dob-plan-badge::after,.dob-hero-actions .dob-button,.dob-compare-action .dob-button{animation:none!important}}
`;
