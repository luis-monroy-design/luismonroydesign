import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import css from "../styles/product-design.css?url";
import { companyHeadLinks } from "../components/CompanyPage";
import { useLang } from "../lib/lang";
import {
  Browser,
  EntityMap,
  FlowDiagram,
  LegalSplitScreen,
  Matrix,
  Phone,
  RentekResult,
  RentekStep,
  SeosClients,
  SeosOtp,
  SeosResult,
  StepCompare,
  StickyNotes,
  StudioWorkflow,
  UnicolMenuAfter,
  UnicolMenuBefore,
} from "../components/product-design/Screens";

const title = "Product Design — Luis Monroy";
const description = "How Luis Monroy works as a Product and UX/UI Designer: research, information architecture, flows, prototyping, testing and handoff, shown through rebuilt product screens.";

export const Route = createFileRoute("/product-design")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
    links: [...companyHeadLinks, { rel: "stylesheet", href: css }],
  }),
  component: ProductDesign,
});

/* ---------- Copy ---------- */
const copy = {
  en: {
    eyebrow: "Product Design",
    h1: "From a fuzzy problem to a screen people can use.",
    lede: "This page is about how I work, not just how it looks: the research, structure, flows and decisions behind each interface, with the screens rebuilt to show the result.",
    jump: "See the case studies",
    processTag: "How I work",
    processTitle: "Six phases, always in this order.",
    phases: [
      { t: "Discover", d: "Interviews, analytics and benchmarks to find the real problem.", m: "Interviews · Surveys · GA4 · Hotjar" },
      { t: "Define", d: "How Might We, journeys and success metrics agreed with the team.", m: "HMW · Journeys · KPIs" },
      { t: "Structure", d: "Information architecture, card sorting and user flows.", m: "Sitemaps · Card sorting · Flows" },
      { t: "Prototype", d: "From wireframes to high fidelity, built on a design system.", m: "Figma · Design systems" },
      { t: "Test", d: "Usability tests and A/B tests before anything ships.", m: "Maze · A/B · Usability" },
      { t: "Hand off", d: "Specs, states and edge cases, or the build itself with code.", m: "Dev Mode · Claude Code · Webflow" },
    ],
    casesTag: "Case studies",
    casesTitle: "Process first, pixels second.",
    labels: { problem: "Problem", role: "Role", methods: "Methods", outcome: "Outcome", artifacts: "Process", screens: "Rebuilt screens" },
    cases: {
      partners: {
        kicker: "SEOS Energy · Native app",
        name: "SEOS Partners",
        role: "Product Designer · 2023–2025",
        problem: "Solar sales partners quoted on paper and waited days to know if a client qualified for credit, so deals cooled off.",
        methods: ["Design Sprint", "How Might We", "User flow", "Usability testing", "Service design"],
        outcome: "Pre-approval moved inside the app, with identity by OTP and a tracked status per client. Part of the work that cut support tickets by 55%.",
        hmw: ["How might we give a credit answer during the first visit?", "How might we let partners follow every client without calling us?", "How might we verify identity without paperwork?"],
        flow: "User flow: partner pre-approval",
        steps: [
          { t: "Login with OTP", kind: "start" as const },
          { t: "My clients" },
          { t: "Add client" },
          { t: "Credit check", kind: "decision" as const },
          { t: "Pre-approved", kind: "end" as const },
        ],
        findings: [
          ["High", "Partners didn't trust the result without the amount and term in plain sight."],
          ["Medium", "The client list needed status filters before search."],
          ["Low", "The OTP needed an SMS fallback in rural areas."],
        ],
        findingsTitle: "Usability test findings → changes",
        screenLabels: ["Identity by OTP", "Clients with status", "Result + next step"],
      },
      studio: {
        kicker: "SEOS Energy · Operations platform",
        name: "SEOS Studio",
        role: "Product Designer · 2024–2026",
        problem: "Simulation, credit, technical visits and installation lived in separate tools, so nobody saw a project end to end.",
        methods: ["Role mapping", "Process mapping", "Workflow design", "Design system"],
        outcome: "One platform where every team works on the same project record, with configurable stages, checks and AI agents.",
        matrixLabel: "Roles by module",
        cols: ["Simul.", "Credit", "Visits", "Install.", "Billing"],
        rows: [
          { r: "Sales partner", v: [2, 1, 1, 1, 0] as (0 | 1 | 2)[] },
          { r: "Credit analyst", v: [1, 2, 0, 0, 1] as (0 | 1 | 2)[] },
          { r: "Field technician", v: [0, 0, 2, 2, 0] as (0 | 1 | 2)[] },
          { r: "Admin", v: [2, 2, 2, 2, 2] as (0 | 1 | 2)[] },
        ],
        legend: "● edits · ◐ views · ○ no access",
        screenLabels: ["Workflow builder: stages, checks, tools and AI agents"],
      },
      rentek: {
        kicker: "Rentek · Web simulator",
        name: "Renting simulator",
        role: "UX/UI Designer · 2024–2025",
        problem: "The old simulator asked for personal data before showing any number, and most visitors left before the result.",
        methods: ["Funnel analysis", "Flow reduction", "Inline validation", "A/B testing"],
        outcome: "+30% lead capture versus the previous simulator: the result comes first, contact comes after.",
        before: ["Personal data", "Company data", "Product", "Amount", "Result"],
        after: ["Product + amount", "Result + share"],
        beforeLabel: "Before: 5 steps",
        afterLabel: "After: 2 steps",
        screenLabels: ["Inline validation", "Result before contact"],
      },
      legalsplit: {
        kicker: "LegalSplit · SaaS for creators",
        name: "LegalSplit",
        role: "Product Designer & builder",
        problem: "Music collectives tracked contracts and royalty splits in spreadsheets, so nobody knew who was owed what per video or platform.",
        methods: ["Domain modelling", "Information architecture", "Dashboard design", "Front-end build"],
        outcome: "A single source of truth from project to payout, with splits per platform and alerts for pending collections.",
        mapLabel: "Entity map",
        nodes: [
          { t: "Project", d: "Artist or band" },
          { t: "Contract", d: "Signed scopes" },
          { t: "Members", d: "Who takes part" },
          { t: "Split", d: "% per video" },
          { t: "Payout", d: "Per platform" },
        ],
        screenLabels: ["Splits per platform, with the distribution visible at a glance"],
      },
      unicol: {
        kicker: "Micrositios · Government portal",
        name: "UNICOLMAYOR",
        role: "UX/UI Designer · 2026",
        problem: "Expanded side menus with 16 items pushed the content below the fold on every page of the university portal.",
        methods: ["Content audit", "Card sorting", "Information architecture", "Mobile-first menus"],
        outcome: "Menus regrouped by task: 68% less scrolling to reach content on the Unicolmayor and Transmilenio portals.",
        screenLabels: ["Before: 16 items in a row", "After: 4 groups by task"],
      },
    },
    moreTag: "UX challenges",
    moreTitle: "More process, on Behance.",
    more: [
      ["Meli Play", "Content rating and recommendations for a streaming platform."],
      ["RappiEco", "Eco-friendly delivery with carbon tracking per order."],
      ["HBO Max", "Content discovery and watch parties for LATAM."],
      ["Fanbase", "Fan subscriptions and drops for music artists."],
      ["Gannar", "Automated micro-investment for Millennials and Gen Z."],
      ["Eatin", "Cloud kitchen operations dashboard."],
      ["Colegio Virtual", "Gamified e-learning with parent tracking."],
    ],
    toolsTag: "Toolkit",
    toolsTitle: "What I use, by phase.",
    tools: [
      ["Research", "User interviews · Surveys · Customer journeys · Maze · Optimal Workshop · Hotjar · Clarity · GA4 · Amplitude"],
      ["Strategy & structure", "How Might We · KPIs & OKRs · Information architecture · Card sorting · User flows"],
      ["Interface", "Figma · Design systems · Interaction design · UX writing · Prototyping · Framer"],
      ["Testing", "Usability testing · A/B testing · Funnel analysis"],
      ["Build & handoff", "Claude Code · Figma Make · Cursor · Webflow · Lovable · Vercel · Jira · Agile / Scrum"],
    ],
    ctaTitle: "Have a product problem worth solving?",
    ctaBody: "I can take it from research to a working build.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "Back to portfolio",
  },
  es: {
    eyebrow: "Product Design",
    h1: "De un problema difuso a una pantalla que la gente puede usar.",
    lede: "Esta página trata de cómo trabajo, no solo de cómo se ve: la investigación, la estructura, los flujos y las decisiones detrás de cada interfaz, con las pantallas reconstruidas para mostrar el resultado.",
    jump: "Ver los casos",
    processTag: "Cómo trabajo",
    processTitle: "Seis fases, siempre en este orden.",
    phases: [
      { t: "Descubrir", d: "Entrevistas, analítica y benchmark para encontrar el problema real.", m: "Entrevistas · Encuestas · GA4 · Hotjar" },
      { t: "Definir", d: "How Might We, journeys y métricas de éxito acordadas con el equipo.", m: "HMW · Journeys · KPIs" },
      { t: "Estructurar", d: "Arquitectura de información, card sorting y flujos de usuario.", m: "Sitemaps · Card sorting · Flujos" },
      { t: "Prototipar", d: "De wireframes a alta fidelidad, sobre un design system.", m: "Figma · Design systems" },
      { t: "Probar", d: "Pruebas de usabilidad y A/B antes de lanzar.", m: "Maze · A/B · Usabilidad" },
      { t: "Entregar", d: "Specs, estados y casos borde, o el desarrollo mismo con código.", m: "Dev Mode · Claude Code · Webflow" },
    ],
    casesTag: "Casos de estudio",
    casesTitle: "Primero el proceso, después los píxeles.",
    labels: { problem: "Problema", role: "Rol", methods: "Métodos", outcome: "Resultado", artifacts: "Proceso", screens: "Pantallas reconstruidas" },
    cases: {
      partners: {
        kicker: "SEOS Energy · App nativa",
        name: "SEOS Partners",
        role: "Product Designer · 2023–2025",
        problem: "Los aliados comerciales cotizaban en papel y esperaban días para saber si un cliente calificaba al crédito, y los negocios se enfriaban.",
        methods: ["Design Sprint", "How Might We", "Flujo de usuario", "Pruebas de usabilidad", "Diseño de servicios"],
        outcome: "La preaprobación pasó a la app, con identidad por OTP y estado visible por cliente. Parte del trabajo que redujo los tickets de soporte en 55%.",
        hmw: ["¿Cómo podríamos dar una respuesta de crédito en la primera visita?", "¿Cómo podríamos dejar que el aliado siga a cada cliente sin llamarnos?", "¿Cómo podríamos verificar la identidad sin papeles?"],
        flow: "Flujo de usuario: preaprobación del aliado",
        steps: [
          { t: "Ingreso con OTP", kind: "start" as const },
          { t: "Mis clientes" },
          { t: "Agregar cliente" },
          { t: "Estudio de crédito", kind: "decision" as const },
          { t: "Preaprobado", kind: "end" as const },
        ],
        findings: [
          ["Alta", "Los aliados no confiaban en el resultado sin ver monto y plazo claramente."],
          ["Media", "La lista de clientes necesitaba filtros por estado antes que buscador."],
          ["Baja", "El OTP necesitaba respaldo por SMS en zonas rurales."],
        ],
        findingsTitle: "Hallazgos de usabilidad → cambios",
        screenLabels: ["Identidad por OTP", "Clientes con estado", "Resultado + siguiente paso"],
      },
      studio: {
        kicker: "SEOS Energy · Plataforma operativa",
        name: "SEOS Studio",
        role: "Product Designer · 2024–2026",
        problem: "Simulación, crédito, visitas técnicas e instalación vivían en herramientas separadas y nadie veía un proyecto de principio a fin.",
        methods: ["Mapeo de roles", "Mapeo de procesos", "Diseño de workflows", "Design system"],
        outcome: "Una plataforma donde todos los equipos trabajan sobre el mismo proyecto, con etapas, checks y agentes de IA configurables.",
        matrixLabel: "Roles por módulo",
        cols: ["Simul.", "Crédito", "Visitas", "Instal.", "Cartera"],
        rows: [
          { r: "Aliado comercial", v: [2, 1, 1, 1, 0] as (0 | 1 | 2)[] },
          { r: "Analista de crédito", v: [1, 2, 0, 0, 1] as (0 | 1 | 2)[] },
          { r: "Técnico de campo", v: [0, 0, 2, 2, 0] as (0 | 1 | 2)[] },
          { r: "Administrador", v: [2, 2, 2, 2, 2] as (0 | 1 | 2)[] },
        ],
        legend: "● edita · ◐ consulta · ○ sin acceso",
        screenLabels: ["Constructor de workflows: etapas, checks, herramientas y agentes de IA"],
      },
      rentek: {
        kicker: "Rentek · Simulador web",
        name: "Simulador de renting",
        role: "Diseñador UX/UI · 2024–2025",
        problem: "El simulador anterior pedía datos personales antes de mostrar cualquier cifra, y la mayoría se iba antes del resultado.",
        methods: ["Análisis de embudo", "Reducción de pasos", "Validación en línea", "Pruebas A/B"],
        outcome: "+30% de leads frente al simulador anterior: primero el resultado, después el contacto.",
        before: ["Datos personales", "Datos de la empresa", "Producto", "Monto", "Resultado"],
        after: ["Producto + monto", "Resultado + compartir"],
        beforeLabel: "Antes: 5 pasos",
        afterLabel: "Después: 2 pasos",
        screenLabels: ["Validación en línea", "Resultado antes del contacto"],
      },
      legalsplit: {
        kicker: "LegalSplit · SaaS para creadores",
        name: "LegalSplit",
        role: "Product Designer y desarrollo",
        problem: "Los colectivos musicales llevaban contratos y repartos de regalías en hojas de cálculo, y nadie sabía cuánto se le debía a quién por video o plataforma.",
        methods: ["Modelado del dominio", "Arquitectura de información", "Diseño de dashboards", "Desarrollo front-end"],
        outcome: "Una sola fuente de verdad del proyecto al cobro, con splits por plataforma y alertas de cobros pendientes.",
        mapLabel: "Mapa de entidades",
        nodes: [
          { t: "Proyecto", d: "Artista o banda" },
          { t: "Contrato", d: "Alcances firmados" },
          { t: "Miembros", d: "Quién participa" },
          { t: "Split", d: "% por video" },
          { t: "Cobro", d: "Por plataforma" },
        ],
        screenLabels: ["Splits por plataforma, con la distribución visible de un vistazo"],
      },
      unicol: {
        kicker: "Micrositios · Portal de gobierno",
        name: "UNICOLMAYOR",
        role: "Diseñador UX/UI · 2026",
        problem: "Menús laterales expandidos con 16 opciones empujaban el contenido fuera de la pantalla en cada página del portal universitario.",
        methods: ["Auditoría de contenido", "Card sorting", "Arquitectura de información", "Menús mobile-first"],
        outcome: "Menús reagrupados por tarea: 68% menos scroll para llegar al contenido en los portales de Unicolmayor y Transmilenio.",
        screenLabels: ["Antes: 16 opciones seguidas", "Después: 4 grupos por tarea"],
      },
    },
    moreTag: "Retos UX",
    moreTitle: "Más proceso, en Behance.",
    more: [
      ["Meli Play", "Calificación y recomendaciones para una plataforma de streaming."],
      ["RappiEco", "Domicilios sostenibles con huella de carbono por pedido."],
      ["HBO Max", "Descubrimiento de contenido y watch parties para LATAM."],
      ["Fanbase", "Suscripciones y lanzamientos exclusivos para artistas."],
      ["Gannar", "Microinversión automática para Millennials y Gen Z."],
      ["Eatin", "Dashboard de operación para cocinas ocultas."],
      ["Colegio Virtual", "E-learning gamificado con seguimiento para padres."],
    ],
    toolsTag: "Herramientas",
    toolsTitle: "Lo que uso, por fase.",
    tools: [
      ["Investigación", "Entrevistas · Encuestas · Customer journeys · Maze · Optimal Workshop · Hotjar · Clarity · GA4 · Amplitude"],
      ["Estrategia y estructura", "How Might We · KPIs y OKRs · Arquitectura de información · Card sorting · Flujos de usuario"],
      ["Interfaz", "Figma · Design systems · Diseño de interacción · UX writing · Prototipado · Framer"],
      ["Pruebas", "Pruebas de usabilidad · Pruebas A/B · Análisis de embudo"],
      ["Desarrollo y entrega", "Claude Code · Figma Make · Cursor · Webflow · Lovable · Vercel · Jira · Agile / Scrum"],
    ],
    ctaTitle: "¿Tienes un problema de producto que valga la pena resolver?",
    ctaBody: "Puedo llevarlo de la investigación a un desarrollo funcionando.",
    ctaPrimary: "Hablemos",
    ctaSecondary: "Volver al portafolio",
  },
};

const behance: Record<string, string> = {
  "Meli Play": "https://www.behance.net/gallery/254209087/Mercado-Play-UXUI-Design",
  RappiEco: "https://www.behance.net/gallery/177661549/UXUI-ECO-Rappi",
  "HBO Max": "https://www.behance.net/gallery/178194807/UXUI-HBO-MAX-CASE-STUDY",
  Fanbase: "https://www.behance.net/gallery/200367583/FanBase-Product-Design-(MVP)",
  Gannar: "https://www.behance.net/gallery/202417835/Gannar-App-UXUI-Design",
  Eatin: "https://www.behance.net/gallery/179760849/Product-Design-UXUI-eatin",
  "Colegio Virtual": "https://www.behance.net/gallery/181362791/UXUI-Rediseno-Web-Colegio-Virtual-Nacional",
};

type Labels = (typeof copy)["en"]["labels"];

function CaseMeta({ c, l, index }: { c: { kicker: string; name: string; role: string; problem: string; methods: string[]; outcome: string }; l: Labels; index: number }) {
  return (
    <div className="pd-case-meta">
      <span className="pd-case-num">{String(index).padStart(2, "0")}</span>
      <p className="pd-kicker">{c.kicker}</p>
      <h3>{c.name}</h3>
      <dl>
        <div><dt>{l.role}</dt><dd>{c.role}</dd></div>
        <div><dt>{l.problem}</dt><dd>{c.problem}</dd></div>
        <div>
          <dt>{l.methods}</dt>
          <dd><ul className="pd-methods">{c.methods.map((m) => <li key={m}>{m}</li>)}</ul></dd>
        </div>
        <div className="pd-outcome"><dt>{l.outcome}</dt><dd>{c.outcome}</dd></div>
      </dl>
    </div>
  );
}

function ProductDesign() {
  const [lang] = useLang();
  const t = copy[lang];
  const l = t.labels;
  const k = t.cases;

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <main className="pd">
      {/* Hero: the process as a stack of real artifacts */}
      <section className="pd-hero">
        <div className="pd-hero-copy">
          <span className="section-tag">{t.eyebrow}</span>
          <h1>{t.h1}</h1>
          <p>{t.lede}</p>
          <a href="#cases" className="btn-primary">{t.jump}</a>
        </div>
        <div className="pd-stack" aria-hidden="true">
          <div className="pd-stack-card pd-stack-card--note">
            <small>HMW</small>
            {k.partners.hmw[0]}
          </div>
          <div className="pd-stack-card pd-stack-card--flow">
            <span>OTP</span><i /><span>{lang === "en" ? "Clients" : "Clientes"}</span><i /><span className="is-diamond">?</span><i /><span className="is-end">✓</span>
          </div>
          <div className="pd-stack-card pd-stack-card--wire">
            <b /><i /><i /><i className="short" /><em /><em /><em />
          </div>
          <div className="pd-stack-card pd-stack-card--hifi">
            <Phone><SeosClients /></Phone>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="pd-process" aria-labelledby="pd-process-title">
        <div className="section-header">
          <span className="section-tag">{t.processTag}</span>
          <h2 className="section-title" id="pd-process-title">{t.processTitle}</h2>
        </div>
        <ol className="pd-phases">
          {t.phases.map((p, i) => (
            <li key={p.t}>
              <span className="pd-phase-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <small>{p.m}</small>
            </li>
          ))}
        </ol>
      </section>

      {/* Cases */}
      <section className="pd-cases" id="cases" aria-labelledby="pd-cases-title">
        <div className="section-header">
          <span className="section-tag">{t.casesTag}</span>
          <h2 className="section-title" id="pd-cases-title">{t.casesTitle}</h2>
        </div>

        <article className="pd-case">
          <CaseMeta c={k.partners} l={l} index={1} />
          <div className="pd-case-stage">
            <div className="pd-panel">
              <span className="pd-panel-label">{l.artifacts}</span>
              <StickyNotes notes={k.partners.hmw} />
              <FlowDiagram steps={k.partners.steps} label={k.partners.flow} />
              <div className="pd-findings">
                <b>{k.partners.findingsTitle}</b>
                <ul>
                  {k.partners.findings.map(([sev, f]) => (
                    <li key={f}><span className={`pd-sev pd-sev--${sev === "High" || sev === "Alta" ? "hi" : sev === "Medium" || sev === "Media" ? "md" : "lo"}`}>{sev}</span>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="pd-panel pd-panel--screens pd-panel--seos">
              <span className="pd-panel-label">{l.screens}</span>
              <div className="pd-phones">
                <Phone label={k.partners.screenLabels[0]}><SeosOtp /></Phone>
                <Phone label={k.partners.screenLabels[1]}><SeosClients /></Phone>
                <Phone label={k.partners.screenLabels[2]}><SeosResult /></Phone>
              </div>
            </div>
          </div>
        </article>

        <article className="pd-case">
          <CaseMeta c={k.studio} l={l} index={2} />
          <div className="pd-case-stage">
            <div className="pd-panel">
              <span className="pd-panel-label">{l.artifacts} · {k.studio.matrixLabel}</span>
              <Matrix cols={k.studio.cols} rows={k.studio.rows} label={k.studio.matrixLabel} />
              <p className="pd-legend">{k.studio.legend}</p>
            </div>
            <div className="pd-panel pd-panel--screens pd-panel--studio">
              <span className="pd-panel-label">{l.screens}</span>
              <Browser url="studio.seosenergy.co/workflows" label={k.studio.screenLabels[0]}><StudioWorkflow /></Browser>
            </div>
          </div>
        </article>

        <article className="pd-case">
          <CaseMeta c={k.rentek} l={l} index={3} />
          <div className="pd-case-stage">
            <div className="pd-panel">
              <span className="pd-panel-label">{l.artifacts}</span>
              <StepCompare before={k.rentek.before} after={k.rentek.after} beforeLabel={k.rentek.beforeLabel} afterLabel={k.rentek.afterLabel} />
            </div>
            <div className="pd-panel pd-panel--screens pd-panel--rentek">
              <span className="pd-panel-label">{l.screens}</span>
              <div className="pd-phones pd-phones--two">
                <Phone label={k.rentek.screenLabels[0]}><RentekStep /></Phone>
                <Phone label={k.rentek.screenLabels[1]}><RentekResult /></Phone>
              </div>
            </div>
          </div>
        </article>

        <article className="pd-case">
          <CaseMeta c={k.legalsplit} l={l} index={4} />
          <div className="pd-case-stage">
            <div className="pd-panel">
              <span className="pd-panel-label">{l.artifacts} · {k.legalsplit.mapLabel}</span>
              <EntityMap nodes={k.legalsplit.nodes} label={k.legalsplit.mapLabel} />
            </div>
            <div className="pd-panel pd-panel--screens pd-panel--legal">
              <span className="pd-panel-label">{l.screens}</span>
              <Browser url="app.legalsplit.co/splits" label={k.legalsplit.screenLabels[0]}><LegalSplitScreen /></Browser>
            </div>
          </div>
        </article>

        <article className="pd-case">
          <CaseMeta c={k.unicol} l={l} index={5} />
          <div className="pd-case-stage">
            <div className="pd-panel pd-panel--screens pd-panel--unicol">
              <span className="pd-panel-label">{l.artifacts} + {l.screens}</span>
              <div className="pd-phones pd-phones--two">
                <Phone label={k.unicol.screenLabels[0]}><UnicolMenuBefore /></Phone>
                <Phone label={k.unicol.screenLabels[1]}><UnicolMenuAfter /></Phone>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* More challenges */}
      <section className="pd-more" aria-labelledby="pd-more-title">
        <div className="section-header">
          <span className="section-tag">{t.moreTag}</span>
          <h2 className="section-title" id="pd-more-title">{t.moreTitle}</h2>
        </div>
        <ul className="pd-more-list">
          {t.more.map(([n, d]) => (
            <li key={n}>
              <a href={n ? behance[n] : undefined} target="_blank" rel="noopener noreferrer">
                <b>{n}</b>
                <span>{d}</span>
                <i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Toolkit */}
      <section className="pd-tools" aria-labelledby="pd-tools-title">
        <div className="section-header">
          <span className="section-tag">{t.toolsTag}</span>
          <h2 className="section-title" id="pd-tools-title">{t.toolsTitle}</h2>
        </div>
        <dl className="pd-tool-list">
          {t.tools.map(([h, v]) => (
            <div key={h}><dt>{h}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="pd-cta">
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaBody}</p>
        <div className="pd-cta-actions">
          <a href="/#contact" className="btn-primary">{t.ctaPrimary}</a>
          <a href="/" className="btn-secondary">{t.ctaSecondary}</a>
        </div>
      </section>
    </main>
  );
}
