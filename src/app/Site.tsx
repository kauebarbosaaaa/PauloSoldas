import { useEffect, useState } from "react";

const pauloWhatsapp =
  "https://wa.me/5511970922240?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";
const richardWhatsapp =
  "https://wa.me/5511973061109?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";
const linktreeUrl = "https://linktr.ee/paulosoldas";

type IconName = "arrow" | "close" | "expand" | "instagram" | "location" | "menu" | "phone" | "whatsapp";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    close: <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>,
    expand: <><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    phone: <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.28.55 3.5.55A1.1 1.1 0 0 1 21 16.6V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.4a1.1 1.1 0 0 1 1.1 1.1c0 1.22.19 2.4.55 3.5a1 1 0 0 1-.25 1Z" />,
    whatsapp: <><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.6Z" /><path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.2.6 0l.8-1c.2-.2.4-.3.7-.2l1.8.8c.3.1.4.3.4.5 0 .5-.2 1.3-.7 1.7-.5.5-1.3.7-2.1.5-1-.2-2.3-.8-3.8-2.1-1.2-1.1-2.1-2.3-2.5-3.3-.4-1-.2-2.1.1-2.7l.6-.4Z" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function ValueIcon({ type }: { type: "ethics" | "respect" | "improvement" }) {
  const paths = {
    ethics: <><path d="M12 2 20 6v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4Z" /><path d="m8 12 2.5 2.5L16 9" /></>,
    respect: <><path d="m3 12 4-4 5 5" /><path d="m21 12-4-4-5 5" /><path d="m7 8 3-3h4l3 3" /><path d="m7 16 3 3h4l3-3" /></>,
    improvement: <><path d="M4 19h5v-5h5V9h6" /><path d="m16 5 4 4-4 4" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

const services = [
  { number: "01", title: "Soldas especiais", text: "Execução especializada em alumínio, bronze, cobre, inox, aço, latão e ferro fundido.", image: "/images/reference/tig.jpg" },
  { number: "02", title: "Processos de soldagem", text: "Aplicação criteriosa dos processos TIG, MIG, MAG e brazagem, conforme cada material e necessidade.", image: "/images/reference/soldagem-argonio.jpg" },
  { number: "03", title: "Montagens industriais", text: "Montagem de estruturas metálicas e conjuntos mecânicos com alinhamento, resistência e precisão.", image: "/images/reference/banner-industrial.jpg" },
  { number: "04", title: "Instalações técnicas", text: "Soluções industriais executadas em conformidade com padrões técnicos e práticas de segurança.", image: "/images/reference/metal-industrial.jpeg" },
];

const specializedServices = [
  {
    number: "01",
    label: "Alumínio",
    title: "Solda em Alumínio",
    text: "Reparos e fabricação com acabamento limpo, resistência e precisão para peças e componentes de alumínio.",
  },
  {
    number: "02",
    label: "Inox",
    title: "Solda em Inox / Aço Inoxidável",
    text: "Soldagem técnica em inox para peças, equipamentos e estruturas que exigem higiene, durabilidade e estética.",
  },
  {
    number: "03",
    label: "Cobre e bronze",
    title: "Solda em Cobre e Bronze",
    text: "Uniões seguras e acabamento cuidadoso para tubulações, peças decorativas e componentes especiais.",
  },
  {
    number: "04",
    label: "Ferro",
    title: "Solda em Ferro / Ferrosos",
    text: "Reparos robustos e fabricação em ferro para uso diário, industrial e estrutural.",
  },
  {
    number: "05",
    label: "Metalon",
    title: "Estruturas em Metalon",
    text: "Portões, coberturas, mezaninos e escadas. Projeto, fabricação e instalação com estrutura firme e acabamento caprichado.",
  },
  {
    number: "06",
    label: "Sob medida",
    title: "Peças Industriais e Sob Medida",
    text: "Desenvolvimento de peças sob medida e apoio à LM Usinagem para demandas industriais e personalizadas.",
  },
];

const gallery = [
  { src: "/images/reference/tig.jpg", title: "Precisão em cada união", category: "Soldagem TIG" },
  { src: "/images/reference/banner-industrial.jpg", title: "Estruturas resistentes", category: "Montagem industrial" },
  { src: "/images/reference/frente.png", title: "Atuação profissional", category: "Paulo Soldas" },
  { src: "/images/reference/soldagem-argonio.jpg", title: "Técnica e acabamento", category: "Soldas especiais" },
];

const materials = [
  {
    name: "Alumínio",
    content: "O alumínio possui alta condutividade térmica, fazendo com que o calor se dissipe rapidamente durante a soldagem. Por isso, exige controle preciso da temperatura e parâmetros específicos para garantir uma união resistente e de qualidade.",
    applications: "Estruturas metálicas, componentes industriais e equipamentos.",
  },
  {
    name: "Bronze",
    content: "O bronze é uma liga metálica conhecida por sua resistência ao desgaste e à corrosão. Sua composição pode variar, influenciando diretamente os cuidados necessários durante os processos de soldagem e união de peças.",
    applications: "Buchas, engrenagens, componentes mecânicos e peças navais.",
  },
  {
    name: "Cobre",
    content: "O cobre é um excelente condutor de calor e eletricidade. Durante a soldagem, sua elevada condutividade térmica exige atenção especial à distribuição de calor e à escolha dos parâmetros adequados.",
    applications: "Tubulações, conexões, barramentos e componentes elétricos.",
  },
  {
    name: "Inox",
    content: "O aço inoxidável possui resistência à corrosão devido à presença de cromo em sua composição. Durante a soldagem, o controle térmico é fundamental para preservar suas propriedades e garantir um acabamento de qualidade.",
    applications: "Indústrias alimentícias, farmacêuticas, estruturas e equipamentos industriais.",
  },
  {
    name: "Aço",
    content: "O aço é um dos materiais mais utilizados na indústria devido à sua versatilidade, resistência e variedade de aplicações. Sua composição química e espessura determinam os procedimentos e parâmetros mais adequados para cada soldagem.",
    applications: "Estruturas metálicas, máquinas, implementos e equipamentos industriais.",
  },
  {
    name: "Latão",
    content: "O latão é uma liga formada principalmente por cobre e zinco. Durante processos de aquecimento e soldagem, é necessário controlar cuidadosamente a temperatura, pois o zinco pode volatilizar e interferir na qualidade da união.",
    applications: "Conexões, válvulas, componentes hidráulicos e peças industriais.",
  },
  {
    name: "Ferro fundido",
    content: "O ferro fundido possui elevado teor de carbono, característica que proporciona boas propriedades de fundição, mas exige cuidados especiais em reparos por soldagem. O controle térmico e a escolha do procedimento são essenciais para evitar trincas e fragilidades.",
    applications: "Blocos de motores, carcaças, bases de máquinas e componentes industriais.",
  },
];

export type SitePage = "home" | "about" | "services" | "work" | "contact";

export default function Site({ page }: { page: SitePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<(typeof gallery)[number] | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<number | null>(null);
  const [contactChooserOpen, setContactChooserOpen] = useState(false);
  const [activeServiceCard, setActiveServiceCard] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible"));
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeImage || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeImage, menuOpen]);

  return (
    <div className="site-shell">
      <header className="header">
        <a href="/" className="brand brand-signature" aria-label="Paulo Soldas — início">
          <img src="/images/elements/soldador-rodape-azul.png" alt="" />
          <span><strong>Paulo Soldas</strong><small>Soldagem & montagens industriais</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="/quem-somos">Quem somos</a><a href="/servicos">Serviços</a><a href="/trabalhos">Trabalhos</a><a href="/contato">Contato</a>
        </nav>
        <a href={pauloWhatsapp} target="_blank" rel="noreferrer" className="header-cta">Solicitar orçamento <Icon name="arrow" size={18} /></a>
        <button className="menu-button" aria-label="Abrir menu" onClick={() => setMenuOpen(true)}><Icon name="menu" size={26} /></button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-head">
          <a href="/" className="brand-signature" aria-label="Paulo Soldas — início">
            <img src="/images/elements/soldador-rodape-azul.png" alt="" />
            <span><strong>Paulo Soldas</strong><small>Soldagem & montagens industriais</small></span>
          </a>
          <button aria-label="Fechar menu" onClick={() => setMenuOpen(false)}><Icon name="close" size={28} /></button>
        </div>
        <nav>{[["Início", "/"], ["Quem somos", "/quem-somos"], ["Serviços", "/servicos"], ["Trabalhos", "/trabalhos"], ["Contato", "/contato"]].map(([label, href], i) => <a href={href} onClick={() => setMenuOpen(false)} key={href}><span>0{i + 1}</span>{label}</a>)}</nav>
        <a className="button button-primary" href={pauloWhatsapp}>Falar pelo WhatsApp</a>
      </div>

      <main className={page === "home" ? "" : "inner-page"}>
        {page === "home" && <>
        <section className="hero" id="inicio">
          <img className="hero-image" src="/images/hero-welding.png" alt="Profissional realizando soldagem em ambiente industrial" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span />Soldagem & montagens industriais</div>
            <h1>Soluções confiáveis,<br /><em>feitas para durar.</em></h1>
            <p>Técnica, segurança e precisão em serviços de soldagem e soluções industriais sob medida.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/servicos">Conheça nossos serviços <Icon name="arrow" /></a>
              <a className="button button-ghost" href="/contato">Entre em contato</a>
            </div>
          </div>
          <div className="hero-foot"><span>Tradição e resistência</span><span className="scroll-cue"><i />Role para conhecer</span></div>
        </section>
        <section className="home-about" id="sobre">
          <div className="home-about-image reveal">
            <img src="/images/reference/soldagem-argonio.jpg" alt="Processo especializado de soldagem" />
            <span>Qualidade em cada união</span>
          </div>
          <div className="home-about-copy reveal">
            <div className="eyebrow"><span />Sobre</div>
            <h2><em>União</em>, <em>resistência</em><br />e <em>precisão</em></h2>
            <p>A Paulo Soldas nasceu com o compromisso de oferecer soluções em soldagem com qualidade, segurança e confiança. Acreditamos que a solda vai além do processo técnico: ela representa união, resistência e precisão.</p>
            <p>Cada trabalho é tratado com atenção à medida, ao acabamento e ao uso final da peça ou estrutura.</p>
          </div>
          <div className="home-values">
            {[
              { number: "01", title: "Ética", text: "Trabalho honesto, do orçamento à entrega.", icon: "ethics" as const },
              { number: "02", title: "Respeito", text: "Respeito por cada cliente, prazo e material.", icon: "respect" as const },
              { number: "03", title: "Melhoria contínua", text: "Evolução constante em técnica e cuidado.", icon: "improvement" as const },
            ].map((value) => (
              <article className="home-value-card reveal" key={value.number}>
                <div><span>{value.number}</span><i><ValueIcon type={value.icon} /></i></div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="process-section">
          <div className="process-heading reveal">
            <div className="eyebrow light"><span />Como funciona</div>
            <h2>Do primeiro contato<br /><em>à entrega.</em></h2>
          </div>
          <div className="process-steps">
            {[
              ["01", "Manda foto / chama no WhatsApp", "Envie foto do serviço ou da peça e conte o que precisa."],
              ["02", "Recebe orçamento", "Analisamos o serviço e enviamos o orçamento com clareza."],
              ["03", "Aprovamos e executamos", "Com sua aprovação, partimos para a execução do trabalho."],
              ["04", "Entrega com qualidade", "Você recebe o serviço conferido e com acabamento caprichado."],
            ].map(([number, title, text]) => (
              <article className="process-step reveal" key={number}>
                <div><span>{number}</span><i /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="page-portals">
          <div className="page-portals-intro reveal"><span>Explore a Paulo Soldas</span><h2>Conheça cada parte<br />da nossa história.</h2></div>
          <div className="page-portals-grid">
            {[["01", "Quem somos", "Tradição, experiência e compromisso técnico.", "/quem-somos"], ["02", "Serviços", "Soldas especiais e montagens industriais.", "/servicos"], ["03", "Nosso trabalho", "Processos, projetos e resultados.", "/trabalhos"], ["04", "Contato", "Fale com Paulo ou Richard.", "/contato"]].map(([number, title, text, href]) => (
              <a href={href} key={href}><small>{number}</small><strong>{title}</strong><p>{text}</p><span>Conhecer <Icon name="arrow" size={17} /></span></a>
            ))}
          </div>
        </section>
        </>}

        {page === "about" && (
        <section className="identity" id="sobre">
          <div className="identity-intro reveal">
            <div>
              <div className="eyebrow"><span />Quem somos nós?</div>
              <h2>Precisão técnica.<br /><em>Relações sólidas.</em></h2>
            </div>
            <p>Uma atuação construída com experiência prática, atenção aos detalhes e compromisso com resultados seguros, duráveis e confiáveis.</p>
          </div>

          <article className="identity-chapter">
            <div className="chapter-image reveal">
              <img src="/images/reference/soldagem-argonio.jpg" alt="Processo técnico de soldagem" />
              <span>Soldagem especializada</span>
            </div>
            <div className="chapter-copy reveal">
              <span className="chapter-number">01 — Nossa empresa</span>
              <h3>Seriedade em cada trabalho realizado.</h3>
              <p>A Paulo Soldas é uma empresa especializada em serviços de soldagem e montagens industriais, atuando com seriedade, precisão técnica e compromisso com a qualidade.</p>
              <p>Atendemos clientes de diferentes setores com soluções completas, seguras e duráveis, sempre alinhadas às necessidades específicas de cada projeto.</p>
            </div>
          </article>

          <article className="identity-chapter reverse">
            <div className="chapter-image reveal">
              <img src="/images/reference/tig.jpg" alt="Execução de soldagem TIG" />
              <span>Técnica aplicada</span>
            </div>
            <div className="chapter-copy reveal">
              <span className="chapter-number">02 — Nossa especialidade</span>
              <h3>O processo certo para cada material.</h3>
              <p>Executamos soldas especiais em alumínio, bronze, cobre, inox, aço, latão e ferro fundido, utilizando processos consagrados e eficientes.</p>
              <div className="process-list">
                {["TIG", "MIG", "MAG", "Brazagem"].map((process, index) => (
                  <span key={process}><small>0{index + 1}</small>{process}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="identity-chapter">
            <div className="chapter-image chapter-image-tall reveal">
              <img src="/images/reference/metal-industrial.jpeg" alt="Estrutura metálica industrial" />
              <span>Resistência estrutural</span>
            </div>
            <div className="chapter-copy reveal">
              <span className="chapter-number">03 — Nossa experiência</span>
              <h3>Montagens pensadas para desempenho.</h3>
              <p>Realizamos montagens industriais que abrangem estruturas metálicas, conjuntos mecânicos e instalações técnicas.</p>
              <p>Cada execução busca garantir alinhamento, resistência estrutural e conformidade com padrões técnicos e de segurança, da análise inicial à finalização do trabalho.</p>
              <div className="chapter-tags"><span>Estruturas metálicas</span><span>Conjuntos mecânicos</span><span>Instalações técnicas</span></div>
            </div>
          </article>

          <article className="identity-chapter reverse">
            <div className="chapter-image chapter-image-wide reveal">
              <img src="/images/reference/banner-industrial.jpg" alt="Trabalho técnico em ambiente industrial" />
              <span>Soluções sob medida</span>
            </div>
            <div className="chapter-copy reveal">
              <span className="chapter-number">04 — Nosso compromisso</span>
              <h3>Entender primeiro. Resolver com precisão.</h3>
              <p>A Paulo Soldas valoriza o relacionamento transparente e profissional, oferecendo atendimento próximo, orientação técnica e soluções personalizadas.</p>
              <p>Nosso compromisso vai além da execução: buscamos compreender cada necessidade para entregar resultados confiáveis que agreguem valor e segurança aos projetos.</p>
            </div>
          </article>

          <article className="values-chapter reveal">
            <div className="values-heading">
              <span className="chapter-number">05 — Nossos valores</span>
              <h3>Princípios que sustentam cada entrega.</h3>
              <p>Trabalhamos pautados por valores sólidos, investindo constantemente em técnica, capacitação e aperfeiçoamento dos processos.</p>
            </div>
            <div className="values-grid">
              {["Ética", "Responsabilidade", "Respeito", "Qualidade", "Melhoria contínua"].map((value, index) => (
                <div key={value}><span>0{index + 1}</span><strong>{value}</strong></div>
              ))}
            </div>
          </article>

          <div className="identity-cta reveal">
            <img className="cta-welder" src="/images/elements/welder-blue-transparent.png" alt="" />
            <div>
              <span>Tradição e resistência</span>
              <h3>Mais do que soldar,<br />construímos confiança.</h3>
              <p>Conte-nos sobre seu projeto. Nossa equipe está preparada para entender sua necessidade e encontrar a melhor solução.</p>
            </div>
            <div className="identity-cta-actions">
              <a className="button button-primary" href={pauloWhatsapp} target="_blank" rel="noreferrer">Solicitar atendimento <Icon name="arrow" /></a>
              <a className="channel-link" href={linktreeUrl} target="_blank" rel="noreferrer">Conheça nossos canais <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>
        )}

        {page === "services" && (
        <section className="services" id="servicos">
          <div className="section-head reveal">
            <div><div className="eyebrow light"><span />Especialidades</div><h2>Domínio técnico.<br /><em>Soluções completas.</em></h2></div>
            <p>Cada demanda é analisada de forma criteriosa para definir o processo, os materiais e a execução mais adequados.</p>
          </div>
          <div className="service-grid">{services.map((service) => <article className="service-card reveal" key={service.number}>
            <img src={service.image} alt="" /><div className="service-overlay" /><span className="service-number">{service.number}</span>
            <div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p><span className="service-link">Serviço especializado <Icon name="arrow" /></span></div>
          </article>)}</div>
          <div className="what-we-do">
            <div className="what-we-do-head service-entrance">
              <div>
                <div className="eyebrow light"><span />O que fazemos</div>
                <h3>Serviços</h3>
              </div>
              <p>Soldagem especializada para peças, estruturas e demandas industriais — do reparo à fabricação sob medida.</p>
            </div>
            <div className="specialized-service-grid">
              {specializedServices.map((service, index) => (
                <article
                  className={`specialized-service-card service-entrance ${activeServiceCard === index ? "active" : ""}`}
                  key={service.number}
                  style={{ animationDelay: `${index * 70}ms` }}
                  tabIndex={0}
                  onClick={() => setActiveServiceCard(index)}
                  onFocus={() => setActiveServiceCard(index)}
                  onMouseEnter={() => setActiveServiceCard(index)}
                >
                  <div className="specialized-service-top">
                    <span>{service.number}</span>
                    <small>{service.label}</small>
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.text}</p>
                  <a href="https://wa.me/5511970922240" target="_blank" rel="noreferrer">
                    Pedir orçamento <Icon name="arrow" size={18} />
                  </a>
                </article>
              ))}
            </div>
          </div>
          <div className="materials reveal">
            <div className="materials-heading">
              <span>Materiais trabalhados</span>
              <h3>Especialidade em <em>diferentes ligas e metais.</em></h3>
              <p>Processos definidos de acordo com cada material e aplicação.</p>
            </div>
            <div className="materials-grid">
              {materials.map((material, index) => (
                <button
                  className={`material-item ${activeMaterial === index ? "active" : ""}`}
                  key={material.name}
                  onClick={() => setActiveMaterial(index)}
                  aria-expanded={activeMaterial === index}
                  aria-controls="material-technical-sheet"
                >
                  <small>0{index + 1}</small>
                  <strong>{material.name}</strong>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            {activeMaterial !== null && (
              <div
                className="material-detail"
                id="material-technical-sheet"
                key={materials[activeMaterial].name}
                role="region"
                aria-live="polite"
              >
                <div className="material-detail-title">
                  <span>Ficha técnica — 0{activeMaterial + 1}</span>
                  <h4>Você sabia?</h4>
                </div>
                <div className="material-detail-content">
                  <p>{materials[activeMaterial].content}</p>
                  <div>
                    <small>Aplicações</small>
                    <strong>{materials[activeMaterial].applications}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        )}

        {page === "work" && <>
        <section className="work" id="trabalhos">
          <div className="work-heading reveal">
            <div className="eyebrow"><span />Nosso trabalho</div><h2>Resultados que<br /><em>falam por si.</em></h2>
            <p>Técnica aplicada com cuidado para alcançar resistência, desempenho e acabamento em cada serviço.</p>
          </div>
          <div className="gallery">{gallery.map((image, i) => <button className={`gallery-item gallery-item-${i + 1} reveal`} key={image.src} onClick={() => setActiveImage(image)} aria-label={`Ampliar imagem: ${image.title}`}>
            <img src={image.src} alt={image.title} /><span className="gallery-gradient" /><span className="gallery-caption"><small>{image.category}</small><strong>{image.title}</strong></span><span className="expand"><Icon name="expand" /></span>
          </button>)}</div>
        </section>

        <section className="difference" id="diferenciais">
          <div className="difference-label reveal"><span>02</span><p>O que orienta cada projeto</p></div>
          <div className="difference-main reveal">
            <span className="section-kicker">Nosso compromisso</span><h2>O trabalho bem feito<br /><em>é o nosso padrão.</em></h2>
            <p className="lead">Planejamento, atenção aos detalhes e responsabilidade para entregar soluções seguras, duráveis e alinhadas a cada necessidade.</p>
            <div className="difference-list">{[
              ["01", "Experiência prática", "Conhecimento aplicado a demandas de diferentes setores."],
              ["02", "Execução criteriosa", "Métodos adequados e atenção técnica em todas as etapas."],
              ["03", "Materiais de qualidade", "Escolhas que favorecem resistência, desempenho e segurança."],
              ["04", "Relação transparente", "Comunicação clara, ética e compromisso com o combinado."],
            ].map(([n, title, text]) => <div className="difference-item" key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
          </div>
        </section>
        </>}

        {page === "contact" && (
        <section className="contact" id="contato">
          <div className="contact-info reveal">
            <div className="eyebrow light"><span />Contato e localização</div><h2>Vamos construir uma<br /><em>solução juntos?</em></h2>
            <p className="contact-intro">Fale conosco pelo WhatsApp ou visite nossa oficina. Estamos prontos para entender sua necessidade.</p>
            <div className="contact-details">
              <a href={pauloWhatsapp} target="_blank" rel="noreferrer"><i><Icon name="whatsapp" /></i><span><small>WhatsApp — Paulo</small><strong>(11) 97092-2240</strong></span></a>
              <a href={richardWhatsapp} target="_blank" rel="noreferrer"><i><Icon name="whatsapp" /></i><span><small>WhatsApp — Richard</small><strong>(11) 97306-1109</strong></span></a>
              <div><i><Icon name="location" /></i><span><small>Oficina</small><strong>R. Luís Nunes, 417 — Jardim da Serra<br />Cabreúva — SP, 13315-000</strong></span></div>
              <div><i><Icon name="phone" /></i><span><small>Horário de funcionamento</small><strong>07:00 — 17:00</strong><em>Fechado nos principais feriados.</em></span></div>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={pauloWhatsapp} target="_blank" rel="noreferrer">Falar com Paulo <Icon name="arrow" /></a>
              <a className="button button-outline" href={richardWhatsapp} target="_blank" rel="noreferrer">Falar com Richard <Icon name="arrow" /></a>
              <a className="button button-ghost" href="https://www.google.com/maps/dir/?api=1&destination=R.%20Lu%C3%ADs%20Nunes%2C%20417%20-%20Jardim%20da%20Serra%2C%20Cabre%C3%BAva%20-%20SP%2C%2013315-000" target="_blank" rel="noreferrer">Traçar rota</a>
            </div>
            <a className="contact-channel-link" href={linktreeUrl} target="_blank" rel="noreferrer">
              <span>Prefere outro canal?</span>
              Explore nossos canais de contato
              <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="map-wrap reveal">
            <iframe title="Localização da Paulo Soldas" src="https://www.google.com/maps?q=R.%20Lu%C3%ADs%20Nunes%2C%20417%20-%20Jardim%20da%20Serra%2C%20Cabre%C3%BAva%20-%20SP%2C%2013315-000&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="map-card"><img src="/images/brand/logo-horizontal-soldador-v3.svg" alt="" /><span>Oficina Paulo Soldas</span><strong>Cabreúva — SP</strong></div>
          </div>
        </section>
        )}
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              <img src="/images/elements/soldador-rodape-azul.png" alt="" />
              <div>
                <strong>Paulo Soldas</strong>
                <span>Soldagem & montagens industriais</span>
              </div>
            </div>
            <div className="footer-brand-contacts">
              <a href={pauloWhatsapp} target="_blank" rel="noreferrer"><small>Paulo</small>(11) 97092-2240</a>
              <a href={richardWhatsapp} target="_blank" rel="noreferrer"><small>Richard</small>(11) 97306-1109</a>
            </div>
          </div>
          <div className="footer-nav"><span>Navegação</span><a href="/quem-somos">Quem somos</a><a href="/servicos">Serviços</a><a href="/trabalhos">Nosso trabalho</a><a href="/contato">Contato</a></div>
          <div className="footer-social"><span>Acompanhe</span><a href="https://www.instagram.com/paulo_soldas" target="_blank" rel="noreferrer"><Icon name="instagram" /> Instagram</a><a href="https://www.facebook.com/PPsoldas" target="_blank" rel="noreferrer"><b className="facebook">f</b> Facebook</a><a className="footer-linktree" href={linktreeUrl} target="_blank" rel="noreferrer"><Icon name="arrow" /> Central de links</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Paulo Soldas. Todos os direitos reservados.</span><a href="/">Voltar ao início ↑</a></div>
      </footer>

      {contactChooserOpen && (
        <div className="contact-picker" role="dialog" aria-modal="false" aria-labelledby="contact-picker-title">
          <div className="contact-picker-head">
            <div>
              <small>Atendimento via WhatsApp</small>
              <strong id="contact-picker-title">Com quem deseja falar?</strong>
            </div>
            <button onClick={() => setContactChooserOpen(false)} aria-label="Fechar opções de contato"><Icon name="close" size={20} /></button>
          </div>
          <div className="contact-picker-options">
            <a href={pauloWhatsapp} target="_blank" rel="noreferrer" onClick={() => setContactChooserOpen(false)}>
              <i><Icon name="whatsapp" /></i>
              <span><strong>Paulo</strong><small>(11) 97092-2240</small></span>
              <Icon name="arrow" size={18} />
            </a>
            <a href={richardWhatsapp} target="_blank" rel="noreferrer" onClick={() => setContactChooserOpen(false)}>
              <i><Icon name="whatsapp" /></i>
              <span><strong>Richard</strong><small>(11) 97306-1109</small></span>
              <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      )}

      <button
        className={`whatsapp-float ${contactChooserOpen ? "active" : ""}`}
        onClick={() => setContactChooserOpen((open) => !open)}
        aria-expanded={contactChooserOpen}
        aria-controls="contact-picker-title"
        aria-label="Escolher contato do WhatsApp"
      >
        <Icon name="whatsapp" size={27} /><span>Fale conosco</span>
      </button>

      {activeImage && <div className="lightbox" role="dialog" aria-modal="true">
        <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Fechar imagem"><Icon name="close" size={28} /></button>
        <img src={activeImage.src} alt={activeImage.title} /><div><span>{activeImage.category}</span><strong>{activeImage.title}</strong></div>
      </div>}
    </div>
  );
}
