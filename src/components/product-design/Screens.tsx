// Rebuilt product screens and process artifacts for the Product Design page.
// Screens are drawn in HTML/CSS (not images) and keep each product's own language (Spanish).
import type { ReactNode } from "react";

/* ---------- Frames ---------- */
export function Phone({ children, label, tone = "light" }: { children: ReactNode; label?: string | undefined; tone?: "light" | "dark" }) {
  return (
    <figure className="pd-phone-wrap">
      <div className={`pd-phone pd-phone--${tone}`}>
        <div className="pd-phone-bar" aria-hidden="true">
          <span>9:41</span>
          <i />
        </div>
        <div className="pd-phone-screen">{children}</div>
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

export function Browser({ children, url, label }: { children: ReactNode; url: string; label?: string | undefined }) {
  return (
    <figure className="pd-browser-wrap">
      <div className="pd-browser">
        <div className="pd-browser-bar" aria-hidden="true">
          <i /><i /><i />
          <span>{url}</span>
        </div>
        <div className="pd-browser-screen">{children}</div>
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

/* ---------- SEOS Partners (mobile) ---------- */
export function SeosOtp() {
  return (
    <div className="sp sp-otp">
      <span className="sp-back">← Atrás</span>
      <div className="sp-otp-icon" aria-hidden="true">✉</div>
      <h4>Verifica tu identidad</h4>
      <p>Ingresa el código de 6 dígitos que enviamos a <b>andres@correo.com</b></p>
      <div className="sp-otp-boxes">
        {["4", "5", "8", "6", "", ""].map((d, i) => (
          <span key={i} className={i === 4 ? "is-focus" : ""}>{d}</span>
        ))}
      </div>
      <button className="sp-btn sp-btn--navy" type="button" tabIndex={-1}>Verificar</button>
      <p className="sp-muted">¿No te llegó? <u>Reenviar en 0:24</u></p>
      <p className="sp-link">Recibir el código por SMS</p>
    </div>
  );
}

const clients = [
  { n: "Esteban Maldonado", a: "$ 38.500.000", s: "ok" },
  { n: "Laura Gómez", a: "$ 22.000.000", s: "wait" },
  { n: "Carlos Ortega", a: "$ 45.000.000", s: "ok" },
  { n: "Diana Ruiz", a: "$ 17.800.000", s: "no" },
  { n: "Rafael Calle", a: "$ 30.200.000", s: "wait" },
];
const statusLabel = { ok: "Preaprobado", wait: "En estudio", no: "Negado" } as const;

export function SeosClients() {
  return (
    <div className="sp sp-clients">
      <div className="sp-head">
        <h4>Mis clientes</h4>
        <span className="sp-avatar">AS</span>
      </div>
      <div className="sp-search">Buscar cliente</div>
      <div className="sp-chips">
        <span className="is-on">Todos 12</span><span>Preaprobados 5</span><span>En estudio 4</span>
      </div>
      <ul className="sp-list">
        {clients.map((c) => (
          <li key={c.n}>
            <span className="sp-ini">{c.n.split(" ").map((w) => w[0]).join("")}</span>
            <span className="sp-who"><b>{c.n}</b><small>{c.a}</small></span>
            <span className={`sp-status sp-status--${c.s}`}>{statusLabel[c.s as keyof typeof statusLabel]}</span>
          </li>
        ))}
      </ul>
      <button className="sp-fab" type="button" tabIndex={-1}>＋ Agregar cliente</button>
    </div>
  );
}

export function SeosResult() {
  return (
    <div className="sp sp-result">
      <span className="sp-back">← Mis clientes</span>
      <div className="sp-result-card">
        <small>Laura Gómez · Sistema 6,2 kWp</small>
        <span className="sp-badge">Preaprobado</span>
        <strong>$ 22.000.000</strong>
        <div className="sp-result-row"><span>Plazo</span><b>84 meses</b></div>
        <div className="sp-result-row"><span>Cuota estimada</span><b>$ 389.000</b></div>
      </div>
      <ol className="sp-timeline">
        <li className="is-done"><b>Solicitud enviada</b><small>Hoy, 9:12 a. m.</small></li>
        <li className="is-done"><b>Estudio de crédito</b><small>Aprobado automáticamente</small></li>
        <li className="is-now"><b>Visita técnica</b><small>Agenda con el cliente</small></li>
        <li><b>Desembolso</b><small>Después de la visita</small></li>
      </ol>
      <button className="sp-btn sp-btn--sun" type="button" tabIndex={-1}>Agendar visita</button>
    </div>
  );
}

/* ---------- SEOS Studio (desktop) ---------- */
const stages = [
  { t: "Simulación", n: 18, checks: ["Factura cargada", "Consumo validado"], tool: "Simulador", ai: false },
  { t: "Estudio de crédito", n: 9, checks: ["Centrales de riesgo", "Ingresos"], tool: "Scoring", ai: true },
  { t: "Visita técnica", n: 6, checks: ["Fotos de cubierta", "Tablero eléctrico"], tool: "App de campo", ai: false },
  { t: "Instalación", n: 4, checks: ["Acta de entrega", "Conexión a red"], tool: "Monitoreo", ai: true },
];

export function StudioWorkflow() {
  return (
    <div className="st">
      <aside className="st-nav">
        <b className="st-logo">SEOS<span>studio</span></b>
        {["Proyectos", "Workflows", "Clientes", "Cartera", "Monitoreo", "Roles"].map((m, i) => (
          <span key={m} className={i === 1 ? "is-on" : ""}>{m}</span>
        ))}
      </aside>
      <div className="st-main">
        <div className="st-top">
          <div><small>Workflows /</small><h4>Crédito solar residencial</h4></div>
          <span className="st-btn">＋ Nueva etapa</span>
        </div>
        <div className="st-board">
          {stages.map((s, i) => (
            <div key={s.t} className="st-col">
              <div className="st-col-head"><span>{String(i + 1).padStart(2, "0")}</span><b>{s.t}</b><em>{s.n}</em></div>
              {s.checks.map((c) => <div key={c} className="st-chip st-chip--check">✓ {c}</div>)}
              <div className="st-chip st-chip--tool">⚙ {s.tool}</div>
              {s.ai && <div className="st-chip st-chip--ai">✦ Agente IA</div>}
            </div>
          ))}
        </div>
      </div>
      <aside className="st-inspector">
        <small>Etapa seleccionada</small>
        <b>Estudio de crédito</b>
        <label>Responsable<span>Analista de crédito</span></label>
        <label>SLA<span>24 horas</span></label>
        <label>Agente IA<span>Pre-scoring con historial</span></label>
        <div className="st-toggle"><i /> Notificar al aliado</div>
      </aside>
    </div>
  );
}

/* ---------- Rentek simulator (mobile) ---------- */
export function RentekStep() {
  return (
    <div className="rk">
      <div className="rk-brand">Rentek</div>
      <div className="rk-body">
        <h4>Simula tu arrendamiento</h4>
        <div className="rk-steps"><span className="is-on">1 Producto</span><span className="is-on">2 Monto</span><span>3 Resultado</span></div>
        <p className="rk-label">Tipo de producto</p>
        <div className="rk-options">
          <span className="is-on">Renting de activos</span><span>Renting de tecnología</span><span>Préstamo</span>
        </div>
        <p className="rk-label">Valor de los activos</p>
        <div className="rk-input is-error">$ 10.000.000</div>
        <p className="rk-error">El monto mínimo es $ 50.000.000</p>
        <div className="rk-slider"><i style={{ width: "6%" }} /></div>
        <button className="rk-btn" type="button" tabIndex={-1} disabled>Ver mi simulación</button>
      </div>
    </div>
  );
}

export function RentekResult() {
  return (
    <div className="rk">
      <div className="rk-brand">Rentek</div>
      <div className="rk-body">
        <h4>Tu simulación está lista</h4>
        <div className="rk-fee">
          <small>Canon mensual estimado</small>
          <strong>$ 4.360.000</strong>
          <span>Renting de activos · $ 80.000.000</span>
        </div>
        <p className="rk-label">Plazo</p>
        <div className="rk-seg"><span>12</span><span className="is-on">24</span><span>36</span><em>meses</em></div>
        <p className="rk-note">Valor de referencia sujeto a estudio de crédito.</p>
        <button className="rk-btn rk-btn--yellow" type="button" tabIndex={-1}>Recibir propuesta</button>
        <button className="rk-ghost" type="button" tabIndex={-1}>Compartir simulación</button>
      </div>
    </div>
  );
}

/* ---------- LegalSplit (desktop) ---------- */
const splits = [
  { v: "Videoclip — Luna Nueva", p: "Banda Roja", m: ["CM", "AR", "JL"], d: [60, 25, 15], s: "Activo", g: "$1,240.00" },
  { v: "Documental — Backstage", p: "Banda Roja", m: ["PA", "MR"], d: [50, 50], s: "Activo", g: "$870.00" },
  { v: "Videoclip — El Regreso", p: "Solista MX", m: ["LC", "NV", "SK", "+1"], d: [40, 30, 20, 10], s: "En revisión", g: "$320.00" },
  { v: "Live Session — Vol. 2", p: "Trío Acústico", m: ["TA", "BR", "DM"], d: [33, 33, 34], s: "Pendiente", g: "—" },
];
const splitColors = ["#3b5bfd", "#8b5cf6", "#10b981", "#f59e0b"];

export function LegalSplitScreen() {
  return (
    <div className="ls">
      <aside className="ls-nav">
        <b>LegalSplit</b>
        {["Dashboard", "Proyectos", "Splits", "Contratos", "Cobros", "Miembros"].map((m, i) => (
          <span key={m} className={i === 2 ? "is-on" : ""}>{m}</span>
        ))}
      </aside>
      <div className="ls-main">
        <div className="ls-top">
          <div><h4>Splits</h4><small>Repartos de monetización por plataforma</small></div>
          <span className="ls-btn">＋ Nuevo split</span>
        </div>
        <div className="ls-kpis">
          <div><small>Ganancias del mes</small><b>$2,430</b><em>+18%</em></div>
          <div><small>Splits activos</small><b>9</b><em className="is-muted">3 en revisión</em></div>
          <div><small>Por cobrar</small><b>$3.200.000</b><em className="is-warn">2 vencen esta semana</em></div>
        </div>
        <div className="ls-tabs"><span className="is-on">YouTube</span><span>Spotify</span><span>TikTok</span><span>Twitch</span></div>
        <div className="ls-table">
          <div className="ls-row ls-row--head"><span>Video</span><span>Miembros</span><span>Distribución</span><span>Estado</span><span>Ganancias</span></div>
          {splits.map((r) => (
            <div key={r.v} className="ls-row">
              <span><b>{r.v}</b><small>{r.p}</small></span>
              <span className="ls-avatars">{r.m.map((x, i) => <i key={x} style={{ background: splitColors[i % 4] }}>{x}</i>)}</span>
              <span className="ls-bar">{r.d.map((p, i) => <i key={i} style={{ width: `${p}%`, background: splitColors[i % 4] }} title={`${p}%`} />)}</span>
              <span className={`ls-status ls-status--${r.s === "Activo" ? "ok" : r.s === "Pendiente" ? "idle" : "warn"}`}>{r.s}</span>
              <span className="ls-money">{r.g}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- UNICOLMAYOR menu (mobile, before / after) ---------- */
const longMenu = ["Inicio", "Transparencia y acceso a la información", "Atención y servicios a la ciudadanía", "La institución", "Nuestra entidad", "Programas de pregrado", "Programas de posgrado", "Educación continuada", "Investigación", "Extensión y proyección social", "Bienestar universitario", "Egresados", "Biblioteca", "Contratación", "Sala de prensa", "Normatividad"];
const groupedMenu = [
  { g: "Estudiar", i: ["Pregrado", "Posgrado", "Educación continuada"] },
  { g: "La universidad", i: ["Institución", "Investigación", "Bienestar"] },
  { g: "Trámites y servicios", i: ["Atención al ciudadano", "Biblioteca", "Egresados"] },
  { g: "Transparencia", i: ["Contratación", "Normatividad"] },
];

export function UnicolMenuBefore() {
  return (
    <div className="uc uc--before">
      <div className="uc-gov">GOV.CO</div>
      <div className="uc-head">Menú</div>
      <ul>{longMenu.map((m) => <li key={m}>{m}<span>›</span></li>)}</ul>
    </div>
  );
}

export function UnicolMenuAfter() {
  return (
    <div className="uc uc--after">
      <div className="uc-gov">GOV.CO</div>
      <div className="uc-head">Menú<span className="uc-search">Buscar</span></div>
      {groupedMenu.map((g, i) => (
        <div key={g.g} className={`uc-group${i === 0 ? " is-open" : ""}`}>
          <b>{g.g}<span>{i === 0 ? "−" : "+"}</span></b>
          {i === 0 && <ul>{g.i.map((x) => <li key={x}>{x}</li>)}</ul>}
        </div>
      ))}
      <div className="uc-quick"><span>Inscríbete</span><span>Pagos</span><span>Calendario</span></div>
    </div>
  );
}

/* ---------- Process artifacts ---------- */
export function StickyNotes({ notes }: { notes: string[] }) {
  return (
    <div className="pd-notes">
      {notes.map((n, i) => (
        <p key={n} className={`pd-note pd-note--${i % 3}`}><small>HMW</small>{n}</p>
      ))}
    </div>
  );
}

export function FlowDiagram({ steps, label }: { steps: { t: string; kind?: "start" | "decision" | "end" }[]; label: string }) {
  return (
    <div className="pd-flow" role="img" aria-label={label}>
      {steps.map((s, i) => (
        <div key={s.t} className="pd-flow-step">
          <span className={`pd-flow-node pd-flow-node--${s.kind ?? "step"}`}>{s.t}</span>
          {i < steps.length - 1 && <i aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}

export function Matrix({ cols, rows, label }: { cols: string[]; rows: { r: string; v: (0 | 1 | 2)[] }[]; label: string }) {
  return (
    <div className="pd-matrix" role="table" aria-label={label}>
      <div className="pd-matrix-row pd-matrix-row--head" role="row">
        <span role="columnheader" />
        {cols.map((c) => <span key={c} role="columnheader">{c}</span>)}
      </div>
      {rows.map((row) => (
        <div key={row.r} className="pd-matrix-row" role="row">
          <span role="rowheader">{row.r}</span>
          {row.v.map((v, i) => (
            <span key={i} role="cell" className={`pd-dot pd-dot--${v}`} aria-label={v === 2 ? "edit" : v === 1 ? "view" : "none"} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function StepCompare({ before, after, beforeLabel, afterLabel }: { before: string[]; after: string[]; beforeLabel: string; afterLabel: string }) {
  return (
    <div className="pd-compare">
      <div><small>{beforeLabel}</small><ol>{before.map((s) => <li key={s}>{s}</li>)}</ol></div>
      <div className="is-after"><small>{afterLabel}</small><ol>{after.map((s) => <li key={s}>{s}</li>)}</ol></div>
    </div>
  );
}

export function EntityMap({ nodes, label }: { nodes: { t: string; d: string }[]; label: string }) {
  return (
    <div className="pd-entities" role="img" aria-label={label}>
      {nodes.map((n, i) => (
        <div key={n.t} className="pd-entity">
          <b>{n.t}</b>
          <small>{n.d}</small>
          {i < nodes.length - 1 && <i aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}
