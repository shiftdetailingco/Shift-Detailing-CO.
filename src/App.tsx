import { useEffect, useRef, useState, type FormEvent } from "react";
import heroImage from "./assets/moto-garagem.jpg";
import helmetImage from "./assets/capacete.jpg";
import engineImage from "./assets/componentes.jpg";
import polishImage from "./assets/polimento.jpg";
import partsImage from "./assets/motor.jpg";
import pedalImage from "./assets/bacalhaus.jpg";
import carImage from "./assets/carro.jpg";
import CatalogDownload from "./CatalogDownload";

const WHATSAPP = "5541984633959";

type Service = {
  id: string;
  category: "stage" | "special" | "car";
  tag?: string;
  title: string;
  messageTitle?: string;
  price?: number;
  description?: string;
  items?: string[];
  note?: string;
  image?: string;
  imageAlt?: string;
};

const services: Service[] = [
  {
    id: "stage-01", category: "stage", tag: "Stage 01", title: "Lavagem técnica", price: 80,
    items: ["Pré-lavagem sem atrito", "Lavagem com produto de pH neutro", "Proteção de plásticos e lubrificação da corrente"],
  },
  {
    id: "stage-02", category: "stage", tag: "Stage 02", title: "Proteção intensiva", price: 100,
    items: ["Pré-lavagem sem atrito", "Descontaminação ferrosa", "Selante sintético para plásticos", "Proteção básica de pintura"],
  },
  {
    id: "stage-03", category: "stage", tag: "Stage 03", title: "Lavagem cirúrgica", price: 120,
    items: ["Pré-lavagem sem atrito", "Descontaminação ferrosa", "Descontaminação de pintura", "Selante com SiO₂ e proteção hidrofóbica", "Condicionamento de chicotes e plásticos", "Proteção de pinturas e partes metálicas"],
  },
  {
    id: "stage-04", category: "stage", tag: "Stage 04", title: "Lavagem personalizada",
    items: ["Avaliação individual da moto", "Etapas de acordo com a necessidade", "Possibilidade de correção, proteção ou restauração", "Prazo e processo definidos antes do serviço"],
  },
  {
    id: "capacete", category: "special", title: "Higienização de capacete", price: 70,
    image: helmetImage, imageAlt: "Capacete preto sobre uma motocicleta",
    items: ["Limpeza do casco e das áreas de contato", "Cuidados com viseira e acabamento", "Higienização da forração quando compatível", "Finalização sem resíduos pesados"],
    note: "A desmontagem e a lavagem da forração dependem do modelo do capacete.",
  },
  {
    id: "polimento", category: "special", title: "Polimento e vitrificação",
    image: polishImage, imageAlt: "Detalhe do acabamento de uma motocicleta",
    items: ["Redução de marcas e opacidade", "Recuperação de brilho e profundidade", "Preparação para a etapa de proteção", "Camada protetora de alta aderência", "Maior repelência à água e sujeira", "Facilidade nas lavagens de manutenção"],
    note: "Aplicação conforme o tipo de superfície.",
  },
  {
    id: "motor", category: "special", title: "Restauração de motor",
    image: engineImage, imageAlt: "Detalhe do motor de uma motocicleta",
    items: ["Remoção técnica de sujeiras e resíduos", "Tratamento visual de metais e áreas oxidadas", "Recuperação do aspecto uniforme", "Proteção final adequada ao acabamento"],
  },
  {
    id: "pintura", category: "special", title: "Pintura de componentes",
    image: partsImage, imageAlt: "Detalhe de acabamento e componentes de uma motocicleta",
    items: ["Partes metálicas e componentes compatíveis", "Preparação e pintura de bengalas", "Recuperação estética de tampas de motor"],
    note: "O serviço depende da avaliação do material e do estado atual da peça.",
  },
  {
    id: "bacalhaus", category: "special", title: "Restauração de bacalhaus e pedaleiras",
    image: pedalImage, imageAlt: "Pedaleira e suporte de pedal de uma motocicleta",
    items: ["Avaliação do material e do estado atual da peça", "Restauração e uniformização do acabamento", "Proteção final adequada ao tipo de superfície"],
    note: "O serviço depende da avaliação do material e do estado atual da peça.",
  },
  {
    id: "car-lavagem", category: "car", title: "Lavagem detalhada", messageTitle: "Lavagem detalhada automotiva", price: 150,
    description: "Serviço completo de limpeza e conservação, incluindo lavagem externa da lataria, aspiração interna de carpetes e estofados, aplicação de cera na pintura para realçar o brilho e proporcionar proteção, além da aplicação de selante nos plásticos externos, renovando sua aparência e auxiliando na conservação contra o desgaste.",
  },
  {
    id: "car-detalhamento", category: "car", title: "Detalhamento especial", price: 200,
    description: "Lavagem detalhada interna e externa, incluindo higienização de todas as superfícies internas com produtos antibacterianos, limpeza das entradas de ar-condicionado, aplicação de cera premium com SiO₂ na pintura e selante nos plásticos internos e externos, garantindo limpeza, brilho e proteção.",
  },
  { id: "car-parabrisa", category: "car", title: "Cristalização de parabrisa", price: 100 },
  {
    id: "car-motor", category: "car", title: "Lavagem e proteção de motor", messageTitle: "Lavagem e proteção de motor automotivo", price: 150,
    description: "Limpeza do compartimento do motor, seguida da aplicação de verniz de motor, ajudando a conservar plásticos e borrachas, prevenir ressecamentos e renovar o acabamento.",
  },
  {
    id: "car-vidros", category: "car", title: "Descontaminação de vidros", price: 60,
    description: "Remoção de impurezas, manchas, marcas de chuva ácida e resíduos impregnados nos vidros, restaurando a transparência e melhorando a visibilidade.",
  },
];

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fullTitle = (service: Service) => service.messageTitle || (service.tag ? `${service.tag} - ${service.title}` : service.title);

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function PlusIcon({ selected = false }: { selected?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">{selected ? <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}</svg>;
}

function CarServiceIcon({ id }: { id: string }) {
  const paths: Record<string, React.ReactNode> = {
    "car-lavagem": <path d="M12 3.5c2.6 3.1 4.3 5.6 4.3 8a4.3 4.3 0 1 1-8.6 0c0-2.4 1.7-4.9 4.3-8Z" />,
    "car-detalhamento": <><path d="m12 3 2.1 5.2L19 10.5l-4.9 2.3L12 18l-2.1-5.2L5 10.5l4.9-2.3L12 3Z" /><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" /></>,
    "car-parabrisa": <><path d="M4 12c.7-4 2.8-6.5 8-6.5s7.3 2.5 8 6.5c-1.7 3-4 4.5-8 4.5s-6.3-1.5-8-4.5Z" /><path d="m8 14 6-8" /></>,
    "car-motor": <><path d="M7 8h4V5h3v3h3v3h2v5h-2v2h-3v-2H7v2H4v-2H2v-5h2V8h3Z" /><path d="M7 10.5h10" /></>,
    "car-vidros": <><path d="M5 4h14v16H5z" /><path d="m8 16 8-12M12 16h5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[id] || paths["car-lavagem"]}</svg>;
}

function BenefitIcon({ id }: { id: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: <><path d="M12 3.5 5 5.8v5.4c0 4.4 3 7.6 7 9.3 4-1.7 7-4.9 7-9.3V5.8L12 3.5Z" /><path d="m9 11.6 2.1 2.1 4-4.2" /></>,
    sparkle: <><path d="M12 3.5 13.7 9 19 10.7l-5.3 1.7L12 18l-1.7-5.6L5 10.7 10.3 9 12 3.5Z" /><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" /></>,
    car: <><path d="M4 16.5 5.7 9a2 2 0 0 1 2-1.6h8.6a2 2 0 0 1 2 1.6L20 16.5" /><path d="M3 16.5h18v3h-2.5M3 16.5v3h2.5" /><circle cx="7.5" cy="16.5" r="1.6" /><circle cx="16.5" cy="16.5" r="1.6" /></>,
    handshake: <><path d="m3 9 4-3 4 3 2-1.5L17 10l4-1 1 3-4.5 4.5a2.4 2.4 0 0 1-3.4 0L10 12.5" /><path d="M8.5 15.5 10 17a2 2 0 0 0 2.8 0l1.2-1.2M3 12l2.5 2.5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[id] || paths.shield}</svg>;
}

function WhatsAppIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8.6 7.7c.3-.2.6-.2.8.2l.7 1.5c.1.3 0 .5-.2.7l-.5.6c.5 1.1 1.4 2 2.6 2.6l.6-.6c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.4.3.7-.2.8-.9 1.4-1.8 1.4-2.5-.2-5.5-3.1-5.7-5.6 0-.9.4-1.7 1-2.1Z" fill="currentColor" /></svg>;
}

function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className={large ? "brand brand--large" : "brand"}>
      <span className="brand__name">SHIFT<span className="brand__slash">/</span></span>
      <span className="brand__sub">DETAILING <span>CO.</span></span>
    </span>
  );
}

function ServiceCard({ service, selected, onToggle }: { service: Service; selected: boolean; onToggle: () => void }) {
  return (
    <article className={`service-card${selected ? " is-selected" : ""}`}>
      {service.image && <div className="service-card__image"><img src={service.image} alt={service.imageAlt || ""} loading="lazy" /></div>}
      <div className="service-card__body">
        <div className="service-card__topline">
          <span>{service.tag || "Cuidado especial"}</span>
          {service.tag && <span className="service-card__index">{service.tag.replace("Stage ", "")} / 04</span>}
        </div>
        <h3>{service.title}</h3>
        {service.price !== undefined ? (
          <p className="service-card__price"><span>R$</span> {service.price}<small>,00</small></p>
        ) : <p className="service-card__quote">Sob avaliação</p>}
        <div className="service-card__divider" />
        <p className="service-card__label">O que está incluso</p>
        <ul>
          {service.items?.map((item) => <li key={item}><span aria-hidden="true" />{item}</li>)}
        </ul>
        {service.note && <p className="service-card__note">{service.note}</p>}
        <button
          type="button"
          className="service-card__button"
          aria-pressed={selected}
          aria-label={`${selected ? "Remover" : "Adicionar"} ${fullTitle(service)}`}
          onClick={onToggle}
        >
          {selected ? "Selecionado" : "Adicionar serviço"}<PlusIcon selected={selected} />
        </button>
      </div>
    </article>
  );
}

type FormData = { name: string; phone: string; vehicle: string; plate: string; date: string; notes: string };

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<FormData>({ name: "", phone: "", vehicle: "", plate: "", date: "", notes: "" });
  const dialogRef = useRef<HTMLDivElement>(null);
  const chosen = services.filter((service) => selectedIds.includes(service.id));
  const total = chosen.reduce((sum, service) => sum + (service.price ?? 0), 0);
  const hasFixedPrice = chosen.some((service) => service.price !== undefined);
  const hasQuote = chosen.some((service) => service.price === undefined);
  const totalLabel = hasFixedPrice ? `${money(total)}${hasQuote ? " + sob avaliação" : ""}` : "Sob avaliação";
  const onlyHelmet = chosen.length === 1 && chosen[0].id === "capacete";

  useEffect(() => {
    if (!isFormOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFormOpen(false);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, input, textarea, a[href]"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [isFormOpen]);

  const toggle = (id: string) => {
    setSelectedIds((previous) => previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]);
  };

  const update = (field: keyof FormData, value: string) => setForm((previous) => ({ ...previous, [field]: value }));

  const sendToWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Olá, Shift Detailing Co.! Gostaria de solicitar um agendamento.",
      "",
      "*Serviços escolhidos:*",
      ...chosen.map((service) => `- ${fullTitle(service)}: ${service.price !== undefined ? money(service.price) : "sob avaliação"}`),
      "",
      `*Total estimado:* ${totalLabel}`,
      "",
      "*Meus dados:*",
      `Nome: ${form.name.trim()}`,
      `Telefone: ${form.phone.trim()}`,
      `${onlyHelmet ? "Modelo do capacete" : "Veículo"}: ${form.vehicle.trim()}`,
      ...(!onlyHelmet && form.plate.trim() ? [`Placa: ${form.plate.trim()}`] : []),
      ...(form.date ? [`Data de preferência: ${form.date.split("-").reverse().join("/")}`] : []),
      ...(form.notes.trim() ? [`Observações: ${form.notes.trim()}`] : []),
    ].join("\n");
    window.location.assign(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`);
  };

  return (
    <div className="site-shell">
      <section className="hero" id="inicio">
        <img className="hero__image" src={heroImage} alt="" />
        <div className="hero__shade" />
        <header className="site-header container">
          <a className="site-header__logo" href="#inicio" aria-label="Shift Detailing Co., início"><Logo /></a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#catalogo">Motos</a>
            <a href="#carros">Carros</a>
            <a href="#contato">Contato</a>
            <a className="site-nav__contact" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> Fale conosco</a>
          </nav>
        </header>
        <div className="hero__inner container">
          <p className="eyebrow hero__eyebrow"><span /> Estética automotiva premium</p>
          <h1><Logo large /></h1>
          <h2>Sua moto em<br />outro nível<span>.</span></h2>
          <p className="hero__description">Cuidado, proteção e brilho para quem valoriza cada detalhe.</p>
          <a href="#catalogo" className="button button--red">Conheça os serviços <ArrowIcon /></a>
        </div>
      </section>

      <main className="catalog container" id="catalogo">
        <section className="catalog-section" aria-labelledby="stages-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Nossos serviços / motos</p>
              <h2 id="stages-title">Escolha o seu stage<span>.</span></h2>
            </div>
            <p>Da lavagem técnica ao cuidado personalizado. Escolha o tratamento ideal para a sua moto.</p>
          </div>
          <div className="service-grid">
            {services.filter((service) => service.category === "stage").map((service) => (
              <ServiceCard key={service.id} service={service} selected={selectedIds.includes(service.id)} onToggle={() => toggle(service.id)} />
            ))}
          </div>
        </section>

        <section className="catalog-section catalog-section--special" aria-labelledby="special-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Atenção aos detalhes</p>
              <h2 id="special-title">Cuidados especiais<span>.</span></h2>
            </div>
            <p>Serviços para renovar, proteger e preservar o que acompanha você em cada caminho.</p>
          </div>
          <div className="service-grid service-grid--special">
            {services.filter((service) => service.category === "special").map((service) => (
              <ServiceCard key={service.id} service={service} selected={selectedIds.includes(service.id)} onToggle={() => toggle(service.id)} />
            ))}
          </div>
        </section>

        <section className="catalog-section car-section" id="carros" aria-labelledby="car-title">
          <div className="car-banner">
            <img src={carImage} alt="Carro preto premium em garagem escura" loading="lazy" />
            <div className="car-banner__shade" />
            <div className="car-banner__content">
              <p className="eyebrow"><span /> Estética automotiva premium</p>
              <h2 id="car-title">Seu carro sempre<br />no <span>melhor nível</span>.</h2>
              <p>Cuidado, proteção e brilho em cada detalhe.</p>
              <span className="car-banner__badge">Serviços para carros</span>
            </div>
          </div>

          <div className="section-heading car-heading">
            <div>
              <p className="eyebrow"><span /> Nossos serviços</p>
              <h2>Carros<span>.</span></h2>
            </div>
            <p>Escolha um ou mais serviços para o seu carro e confirme o orçamento pelo WhatsApp.</p>
          </div>

          <div className="car-grid">
            {services.filter((service) => service.category === "car").map((service) => {
              const selected = selectedIds.includes(service.id);
              return (
                <button key={service.id} type="button" className={`car-card${selected ? " is-selected" : ""}`} onClick={() => toggle(service.id)} aria-pressed={selected} aria-label={`${selected ? "Remover" : "Adicionar"} ${fullTitle(service)}`}>
                  <span className="car-card__icon"><CarServiceIcon id={service.id} /></span>
                  <span className="car-card__body">
                    <strong>{service.title}</strong>
                    {service.description && <small>{service.description}</small>}
                    <span className={`car-card__price${service.price !== undefined ? " car-card__price--value" : ""}`}>{service.price !== undefined ? money(service.price) : "Sob avaliação"}</span>
                  </span>
                  <span className="car-card__action"><span>{selected ? "Selecionado" : "Selecionar"}</span><PlusIcon selected={selected} /></span>
                </button>
              );
            })}
          </div>

          <div className="car-benefits" aria-label="Benefícios">
            {[
              { icon: "shield", label: "Proteção prolongada" },
              { icon: "sparkle", label: "Brilho intenso" },
              { icon: "car", label: "Valorização do seu veículo" },
              { icon: "handshake", label: "Atendimento personalizado" },
            ].map((benefit) => (
              <div className="car-benefit" key={benefit.label}><BenefitIcon id={benefit.icon} /><span>{benefit.label}</span></div>
            ))}
          </div>
          <p className="catalog-note">Confirme o orçamento e a disponibilidade pelo WhatsApp: (41) 98463-3959.</p>
        </section>
      </main>

      <footer className="footer" id="contato">
        <div className="container footer__inner">
          <div><p className="eyebrow"><span /> Vamos conversar?</p><h2>O próximo detalhe<br />é o seu<span>.</span></h2></div>
          <div className="footer__contact"><p>Escolha seus serviços ou fale diretamente conosco.</p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> (41) 98463-3959 <ArrowIcon /></a></div>
        </div>
        <div className="container footer__bottom">
          <Logo /><p>Detalhes que fazem a diferença.</p>
          <div className="footer__links"><CatalogDownload /><a href="#inicio">Voltar ao início</a></div>
        </div>
      </footer>

      {chosen.length > 0 && (
        <div className="selection-bar" role="region" aria-label="Resumo dos serviços selecionados" aria-live="polite">
          <div className="selection-bar__inner container">
            <div className="selection-bar__count"><span>{chosen.length}</span><p>{chosen.length === 1 ? "serviço selecionado" : "serviços selecionados"}<small>Confira sua escolha</small></p></div>
            <div className="selection-bar__total"><span>Total estimado</span><strong>{totalLabel}</strong></div>
            <button className="button button--red" type="button" onClick={() => setIsFormOpen(true)}>Continuar <ArrowIcon /></button>
          </div>
        </div>
      )}

      {isFormOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsFormOpen(false); }}>
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1} ref={dialogRef}>
            <div className="dialog__header">
              <div><p className="eyebrow"><span /> Falta pouco</p><h2 id="dialog-title">Vamos agendar<span>.</span></h2></div>
              <button className="dialog__close" type="button" onClick={() => setIsFormOpen(false)} aria-label="Fechar formulário"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
            </div>
            <p className="dialog__intro">Preencha seus dados para continuar a conversa pelo WhatsApp.</p>
            <div className="order-summary">
              <p className="order-summary__heading">Sua seleção</p>
              {chosen.map((service) => <div className="order-summary__item" key={service.id}><span>{fullTitle(service)}</span><strong>{service.price !== undefined ? money(service.price) : "Sob avaliação"}</strong></div>)}
              <div className="order-summary__total"><span>Total estimado</span><strong>{totalLabel}</strong></div>
            </div>
            <form onSubmit={sendToWhatsApp}>
              <div className="form-grid">
                <label className="form-field form-field--full">Nome completo <span>*</span><input name="name" autoComplete="name" required pattern={".*\\S.*"} maxLength={120} value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Como podemos chamar você?" /></label>
                <label className="form-field form-field--full">WhatsApp / telefone <span>*</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern={".*\\S.*"} minLength={10} maxLength={25} value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="(00) 00000-0000" /></label>
                <label className="form-field form-field--full">{onlyHelmet ? "Modelo do capacete" : "Veículo (marca e modelo)"} <span>*</span><input name="vehicle" required pattern={".*\\S.*"} maxLength={120} value={form.vehicle} onChange={(event) => update("vehicle", event.target.value)} placeholder={onlyHelmet ? "Ex.: Norisk FF391" : "Ex.: Honda CB 500"} /></label>
                {!onlyHelmet && <label className="form-field">Placa <small>(opcional)</small><input name="plate" maxLength={12} value={form.plate} onChange={(event) => update("plate", event.target.value)} placeholder="ABC1D23" /></label>}
                <label className={`form-field${onlyHelmet ? " form-field--full" : ""}`}>Data de preferência <small>(opcional)</small><input name="date" type="date" value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
                <label className="form-field form-field--full">Observações <small>(opcional)</small><textarea name="notes" rows={3} maxLength={500} value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder="Conte algo que devemos saber" /></label>
              </div>
              <button className="button button--whatsapp" type="submit"><WhatsAppIcon /> Continuar no WhatsApp <ArrowIcon /></button>
              <p className="form-disclaimer">A mensagem será preparada no WhatsApp. Você poderá revisá-la antes de enviar.</p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
