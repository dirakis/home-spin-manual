"use client";

import {  useState, useEffect, useRef } from "react";

const tokens = {
  brand: "#6424fd",
  brandLight: "#ede9fe",
  brandDark: "#4a1adb",
  surface: "#f7f8fa",
  surfaceCard: "#ffffff",
  border: "#e5e7eb",
  textPrimary: "#141418",
  textSecondary: "#71717f",
  textTertiary: "#9090a0",
  success: "#16a34a",
  successLight: "#dcfce7",
  warning: "#fda000",
  warningLight: "#fff3cd",
  danger: "#e5193a",
  dangerLight: "#fee2e2",
  new: "#0891b2",
  newLight: "#d4f8ff",
};

const nav = [
  { id: "why", label: "Por qué cambia", icon: "⚡" },
  { id: "map", label: "Mapa de transformación", icon: "🗺" },
  {
    id: "modules", label: "Módulos", icon: "⬡", children: [
      { id: "saldo", label: "Saldo" },
      { id: "hoyquiero", label: "Hoy quiero" },
      { id: "actioncard", label: "Action Card" },
      { id: "carousel", label: "Smart Carousel" },
      { id: "tarjetas", label: "Tarjetas" },
      { id: "grilla", label: "Grilla Financiera" },
      { id: "tabbar", label: "Tab Bar" },
      { id: "banners", label: "Banners" },
    ]
  },
  { id: "removed", label: "Lo que se elimina", icon: "✕" },
  { id: "patterns", label: "Patrones nuevos", icon: "✦" },
  { id: "governance", label: "Gobernanza", icon: "◈" },
];

const modules = [
  {
    id: "saldo",
    name: "Saldo",
    status: "modified",
    before: {
      desc: "Panel central con saldo disponible, botón de depósito prominente y acceso a CLABE. El botón 'Depositar a mi cuenta' dominaba visualmente el módulo.",
      issues: ["Botón de depósito en el header compite con el saldo", "Ver mi CLABE era solo texto link sin jerarquía", "Sin acceso rápido a ayuda"],
    },
    after: {
      desc: "Row superior con IconButton de ayuda y botón outline 'Ver mi CLABE'. Saldo con tipografía display. Ícono de ocultar a la derecha del monto.",
      wins: ["Jerarquía clara entre información y acciones", "Acceso a ayuda visible sin saturar", "Ver mi CLABE con peso visual correcto"],
    },
    metric: "El saldo es el módulo con mayor tiempo de atención en la sesión. Reducir friction en acciones secundarias mejora el tiempo hasta primer acción.",
    rational: "El saldo resuelve la pregunta principal del usuario: ¿cuánto tengo? Todo lo demás es secundario. La reorganización del header libera jerarquía para que el número sea el protagonista.",
  },
  {
    id: "hoyquiero",
    name: "Hoy quiero",
    status: "modified",
    before: {
      desc: "Grid 4x2 con 7 acciones financieras y botón 'Más opciones'. Contenedor blanco con sombra. Orden definido por rentabilidad del negocio.",
      issues: ["Grid 4x2 ocupa demasiado espacio vertical", "Contenedor blanco genera separación innecesaria del fondo", "Sin interacción contextual al seleccionar"],
    },
    after: {
      desc: "Scroll horizontal sin contenedor. Al tocar un JTBD, los demás bajan opacidad y aparecen chips con métodos específicos. Progress ring de 4s cierra automáticamente.",
      wins: ["Ocupa menos espacio vertical", "Se integra al background sin card", "Interacción contextual reduce pasos hasta la acción"],
    },
    metric: "Customer Effort Score: reducir taps hasta completar tarea crítica. Objetivo: regla de los 2 taps.",
    rational: "Hoy quiero es el hub de acciones financieras. La interacción con chips elimina una pantalla intermedia de selección de método sin perder el acceso al flujo completo.",
  },
  {
    id: "actioncard",
    name: "Action Card",
    status: "new",
    before: {
      desc: "No existía como módulo independiente. Los usuarios nuevos sin depósito veían el mismo home que usuarios activos, con acciones que no podían ejecutar.",
      issues: ["Usuarios nuevos veían Transferir/Retirar/Pagar sin poder usarlos", "Sin foco claro en la única acción que importaba: depositar", "Activation Rate: 12.19%"],
    },
    after: {
      desc: "Módulo exclusivo para usuarios sin primer depósito. Fondo oscuro, dos CTAs: Depositar en OXXO (primario) y Recibir por transferencia (secundario). Desaparece tras el primer depósito.",
      wins: ["Un solo foco cuando el usuario tiene una sola tarea crítica", "Dos métodos de fondeo sin duplicar módulos", "Reemplaza Smart Carousel en estado inactivo"],
    },
    metric: "Activation Rate baseline: 12.19%. Hipótesis: reducir ruido cognitivo en estado nuevo aumenta conversión al primer depósito.",
    rational: "El error del home anterior era mostrar todas las capacidades del producto a alguien que aún no puede usarlas. La Action Card concentra el 100% del foco en activar la cuenta.",
  },
  {
    id: "carousel",
    name: "Smart Carousel",
    status: "modified",
    before: {
      desc: "Carrusel de banners educacionales/promocionales de gran formato en la parte baja del home. Controlado por CRM, sin personalización por comportamiento.",
      issues: ["Sin inteligencia contextual", "Mismo contenido para todos los usuarios", "Posición baja reduce visibilidad"],
    },
    after: {
      desc: "Cards dinámicas con ancho variable por foco. Discovery para usuarios sin historial, recurrentes personalizados para usuarios activos. Card activa muestra dos CTAs, inactivas solo logo + título.",
      wins: ["Personalización basada en comportamiento real", "Cards dinámicas comunican inteligencia sin explicarla", "Overflow menu para gestionar sugerencias"],
    },
    metric: "Task Success Rate: % de usuarios que inician una intención y la completan. El carrusel personalizado reduce el tiempo hasta la acción recurrente.",
    rational: "El carrusel deja de ser un espacio publicitario y se convierte en un asistente contextual. La diferencia entre discovery y recurrente no es visual — es de datos.",
  },
  {
    id: "tarjetas",
    name: "Tarjetas",
    status: "modified",
    before: {
      desc: "Carrusel visual de tarjetas físicas, virtuales y temporales. Posicionado después del área de banners, con baja visibilidad en el primer scroll.",
      issues: ["Posición baja, fuera del primer viewport en muchos devices", "Sin estados de alerta visibles desde el home"],
    },
    after: {
      desc: "Módulo posicionado para aparecer en el fold del primer scroll. Misma estructura de carrusel horizontal pero con visibilidad garantizada en viewport 1080x2340.",
      wins: ["Visible en el primer scroll sin necesidad de acción", "El usuario ve el estado de sus tarjetas inmediatamente"],
    },
    metric: "El 38% de usuarios tienen tarjeta física activa. Tener el módulo visible en el primer scroll reduce las llamadas a soporte por tarjetas bloqueadas.",
    rational: "Tarjetas es el módulo de confianza del producto — el usuario necesita saber que su tarjeta está OK antes de ir a pagar. La posición en el home comunica esa prioridad.",
  },
  {
    id: "grilla",
    name: "Grilla Financiera",
    status: "modified",
    before: {
      desc: "Grid 2x2 con todas las cards de productos activos mostrando información completa: montos, fechas, barras de progreso, CTAs. Alta densidad de información.",
      issues: ["Demasiada información por card genera sobrecarga", "Sin jerarquía entre 'todo bien' y 'acción requerida'", "Cards de Premia y Finanzas con mismo peso visual sin razón"],
    },
    after: {
      desc: "Cards con un solo dato clave por producto. Tres estados: todo bien, atención, acción requerida. Borde ámbar + badge de color para urgencia. Grilla oculta hasta primer depósito.",
      wins: ["Una señal clara por producto: ¿necesito hacer algo aquí?", "Estados visuales comunican urgencia sin texto adicional", "Oculta en estado nuevo reduce carga cognitiva"],
    },
    metric: "Reducir la información por card al dato más relevante disminuye el tiempo de procesamiento visual y aumenta el CTR hacia los productos.",
    rational: "El home no es el lugar para el detalle — es el lugar para la señal. Cada card responde una sola pregunta: ¿necesito hacer algo aquí? El detalle vive adentro del producto.",
  },
  {
    id: "tabbar",
    name: "Tab Bar",
    status: "modified",
    before: {
      desc: "Navbar con 5 tabs: Inicio, Tarjetas, Pago QR, Pagos, Menú. Icono de checklist con badge rojo para actividad.",
      issues: ["Menú mezclaba perfil con navegación global", "5 tabs genera densidad visual", "Sin animación de transición entre tabs"],
    },
    after: {
      desc: "4 tabs: Home, Actividad, Notificaciones, Perfil. Oval animado con spring se mueve entre tabs. Vistas transicionan con fade. Menú ecosistémico migra a la app general.",
      wins: ["4 tabs enfocados en SBO como módulo financiero", "Perfil separado de menú ecosistémico", "Animación comunica continuidad entre secciones"],
    },
    metric: "Reducir tabs de 5 a 4 disminuye el tiempo de decisión en la navegación. El oval animado reduce la percepción de latencia en la transición.",
    rational: "En el contexto de Single App, la tab bar de SBO es la navegación del módulo financiero, no del ecosistema. El menú global pertenece al hub de OXXO.",
  },
  {
    id: "banners",
    name: "Banners",
    status: "modified",
    before: {
      desc: "Content Card arriba (triggers de activación), Medium Banner al medio (campañas), Carrusel educacional abajo (discovery). Tres formatos sin gobernanza unificada.",
      issues: ["Tres módulos de comunicación sin reglas claras de prioridad", "Sin distinción entre comunicación de negocio y educación de producto", "Imagen ocupaba bloque completo sin padding"],
    },
    after: {
      desc: "Dos tipos formales: Tarjeta Promocional (negocio, con fecha de vencimiento) y Tarjeta de Descubrimiento (producto, hasta que el usuario actúa). Imagen con padding interno. Variantes compacta y expandida.",
      wins: ["Distinción clara entre owner negocio vs producto", "Imagen equilibrada con padding — no compite con el texto", "Reglas de aparición y prioridad definidas"],
    },
    metric: "CTR por componente como métrica primaria. La Tarjeta de Descubrimiento tiene prioridad sobre la Tarjeta Promocional — la adopción de producto vale más que la conversión comercial.",
    rational: "Unificar tres módulos de comunicación en dos tipos formales con owners distintos permite medir, priorizar y gobernar el espacio sin depender de decisiones ad hoc.",
  },
];

const removedModules = [
  { name: "Content Card", reason: "Sustituido por Action Card con lógica de estado por usuario", migration: "Action Card" },
  { name: "Medium Banner", reason: "Sin gobernanza, bajo CTR, espacio sin reglas claras", migration: "Tarjeta Promocional con Yield Rule" },
  { name: "Lending en Home", reason: "Interrumpe el flujo de activación en estado nuevo", migration: "Grilla Financiera" },
  { name: "Movimientos en Home", reason: "Duplica el tab de Actividad, genera ruido en el primer scroll", migration: "Tab Actividad" },
  { name: "Header actual", reason: "Estructura reemplazada por nuevo sistema de Saldo + Tab Bar", migration: "Saldo + Tab Bar" },
  { name: "Premia Access standalone", reason: "Integrado en Grilla Financiera como card de producto", migration: "Grilla Financiera" },
];

const patterns = [
  {
    id: "hq-chips",
    name: "Hoy quiero — selección con chips",
    description: "Tap en shortcut → opacidad baja en no seleccionados → chips de métodos aparecen con fade → progress ring de 4s → colapso automático.",
    principle: "Reducir pasos hasta la acción sin eliminar el acceso al flujo completo.",
    tech: "Reanimated 2 · withSpring · withTiming · SVG strokeDashoffset",
  },
  {
    id: "carousel-dynamic",
    name: "Smart Carousel — cards dinámicas",
    description: "Scroll define foco → card activa se expande al 72% del ancho → dos CTAs visibles → cards inactivas al 38% sin CTAs.",
    principle: "La inteligencia contextual se comunica a través del layout, no del copy.",
    tech: "FlatList · snapToInterval · Reanimated 2 · withSpring en width",
  },
  {
    id: "action-card",
    name: "Action Card — estado nuevo",
    description: "Aparece solo cuando cuenta está inactiva (sin primer depósito). Reemplaza Smart Carousel. Desaparece tras primer depósito.",
    principle: "Un solo foco cuando el usuario tiene una sola tarea crítica.",
    tech: "Estado condicional · primerDeposito === false",
  },
  {
    id: "tabbar-anim",
    name: "Tab Bar — oval animado",
    description: "El fondo del tab activo se mueve con spring hacia el nuevo tab. Vistas transicionan con fade de 180ms.",
    principle: "El movimiento comunica continuidad entre secciones, no ruptura.",
    tech: "Reanimated 2 · withSpring · onPressIn para inicio inmediato",
  },
  {
    id: "overflow-menu",
    name: "Smart Carousel — overflow menu",
    description: "Long press en card → bottom sheet con: Guardar como favorito, Editar, Eliminar (rojo), Nueva acción. Título dinámico con nombre de la card.",
    principle: "Gestión separada de ejecución. El tap ejecuta, el long press gestiona.",
    tech: "@gorhom/bottom-sheet · Reanimated 2",
  },
  {
    id: "fci-modal",
    name: "Modal de activación — usuario nuevo",
    description: "Tap en cualquier shortcut de Hoy quiero con saldo $0 → intercepta navegación → bottom sheet al 92% con ilustración + dos CTAs de fondeo.",
    principle: "El sistema anticipa la fricción y ofrece el camino correcto antes de que el usuario se frustre.",
    tech: "@gorhom/bottom-sheet · withSpring scale en ilustración",
  },
];

// ─── Components ───────────────────────────────────────────────

function Badge({ type, children }) {
  const styles = {
    new: { bg: tokens.newLight, color: tokens.new },
    modified: { bg: "#fff3cd", color: "#854f0b" },
    removed: { bg: tokens.dangerLight, color: tokens.danger },
    active: { bg: tokens.successLight, color: tokens.success },
  };
  const s = styles[type] || styles.active;
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 10, fontWeight: 700, padding: "3px 8px",
      borderRadius: 50, letterSpacing: "0.04em", textTransform: "uppercase",
      display: "inline-block",
    }}>
      {children}
    </span>
  );
}

function BeforeAfterToggle({ before, after }) {
  const [view, setView] = useState("before");
  return (
    <div>
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
        {["before", "after"].map(v => (
          <button key={v} onClick={() => setView(v)} style={{
            padding: "6px 16px", borderRadius: 50, fontSize: 12, fontWeight: 600,
            border: "none", cursor: "pointer",
            background: view === v ? tokens.brand : tokens.surface,
            color: view === v ? "#fff" : tokens.textSecondary,
            transition: "all 0.2s",
          }}>
            {v === "before" ? "Antes" : "Ahora"}
          </button>
        ))}
      </div>
      <div style={{
        background: tokens.surface, borderRadius: 16,
        padding: 20, border: `1px solid ${tokens.border}`,
        transition: "all 0.3s",
      }}>
        <p style={{ fontSize: 13, color: tokens.textSecondary, lineHeight: 1.6, marginBottom: 12 }}>
          {view === "before" ? before.desc : after.desc}
        </p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
          {(view === "before" ? before.issues : after.wins).map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <span style={{ color: view === "before" ? tokens.danger : tokens.success, fontSize: 12, marginTop: 2 }}>
                {view === "before" ? "✕" : "✓"}
              </span>
              <span style={{ fontSize: 12, color: tokens.textSecondary, lineHeight: 1.5 }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ModuleSection({ module }) {
  return (
    <div id={module.id} style={{ marginBottom: 64, scrollMarginTop: 80 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <h3 style={{ fontSize: 22, fontWeight: 700, color: tokens.textPrimary, fontFamily: "inherit" }}>
          {module.name}
        </h3>
        <Badge type={module.status}>
          {module.status === "new" ? "Nuevo" : module.status === "modified" ? "Modificado" : "Eliminado"}
        </Badge>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div style={{ background: tokens.surfaceCard, borderRadius: 16, padding: 20, border: `1px solid ${tokens.border}` }}>
          <BeforeAfterToggle before={module.before} after={module.after} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: tokens.surfaceCard, borderRadius: 16, padding: 20, border: `1px solid ${tokens.border}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: tokens.brand, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
              Racional
            </div>
            <p style={{ fontSize: 13, color: tokens.textSecondary, lineHeight: 1.6 }}>{module.rational}</p>
          </div>
          <div style={{ background: tokens.brandLight, borderRadius: 16, padding: 20, border: `1px solid #d8c8ff` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: tokens.brand, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
              Métrica
            </div>
            <p style={{ fontSize: 13, color: tokens.brandDark, lineHeight: 1.6 }}>{module.metric}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────

export default function HomeManual() {
  const [activeSection, setActiveSection] = useState("why");
  const [expandedNav, setExpandedNav] = useState(true);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    ["why","map","saldo","hoyquiero","actioncard","carousel","tarjetas","grilla","tabbar","banners","removed","patterns","governance"]
      .forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: tokens.surface, fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif" }}>

      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0, position: "sticky", top: 0, height: "100vh",
        background: tokens.surfaceCard, borderRight: `1px solid ${tokens.border}`,
        overflowY: "auto", display: "flex", flexDirection: "column",
      }}>
        <div style={{ padding: "24px 20px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: tokens.brand, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, fontStyle: "italic" }}>s</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: tokens.textPrimary }}>spin by oxxo</span>
          </div>
          <div style={{ fontSize: 11, color: tokens.textTertiary, marginTop: 4 }}>Home Design Manual · Q2 2026</div>
        </div>

        <div style={{ height: 1, background: tokens.border, margin: "0 20px" }} />

        <nav style={{ padding: "12px 12px", flex: 1 }}>
          {nav.map(item => (
            <div key={item.id}>
              <button onClick={() => {
                if (item.children) setExpandedNav(p => !p);
                else scrollTo(item.id);
              }} style={{
                width: "100%", textAlign: "left", display: "flex", alignItems: "center",
                gap: 8, padding: "8px 10px", borderRadius: 10, border: "none",
                cursor: "pointer", fontSize: 13, fontWeight: 500,
                background: activeSection === item.id ? tokens.brandLight : "transparent",
                color: activeSection === item.id ? tokens.brand : tokens.textSecondary,
                transition: "all 0.15s",
              }}>
                <span style={{ fontSize: 14 }}>{item.icon}</span>
                {item.label}
              </button>
              {item.children && expandedNav && (
                <div style={{ paddingLeft: 20, marginTop: 2, marginBottom: 4 }}>
                  {item.children.map(child => (
                    <button key={child.id} onClick={() => scrollTo(child.id)} style={{
                      width: "100%", textAlign: "left", padding: "6px 10px",
                      borderRadius: 8, border: "none", cursor: "pointer",
                      fontSize: 12, fontWeight: 400,
                      background: activeSection === child.id ? tokens.brandLight : "transparent",
                      color: activeSection === child.id ? tokens.brand : tokens.textTertiary,
                      transition: "all 0.15s",
                    }}>
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, overflowY: "auto", padding: "48px 56px", maxWidth: 900 }}>

        {/* Cover */}
        <div style={{ marginBottom: 72 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: tokens.brand, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>
            Design Documentation
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: tokens.textPrimary, lineHeight: 1.1, marginBottom: 16 }}>
            Home SBO<br />
            <span style={{ color: tokens.brand }}>Northstar</span>
          </h1>
          <p style={{ fontSize: 16, color: tokens.textSecondary, lineHeight: 1.6, maxWidth: 560 }}>
            Documentación de las decisiones de diseño que transforman el Home de un contenedor de accesos directos a un motor de conversión enfocado en activación y retención.
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
            {["Producto", "Diseño", "Negocio"].map(tag => (
              <span key={tag} style={{
                background: tokens.surface, border: `1px solid ${tokens.border}`,
                borderRadius: 50, padding: "4px 12px", fontSize: 12, color: tokens.textSecondary,
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Why */}
        <section id="why" style={{ marginBottom: 72, scrollMarginTop: 80 }}>
          <SectionHeader number="01" title="Por qué cambia" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 32 }}>
            {[
              { icon: "📈", title: "Crecimiento sin gobernanza", desc: "El Home creció por jerarquía organizacional, no por datos. Sin reglas de rendimiento ni priorización." },
              { icon: "👤", title: "Diseño para stakeholders", desc: "La pantalla priorizó visibilidad del negocio sobre simplicidad. Alta carga cognitiva, experiencia genérica." },
              { icon: "🧭", title: "Sin north star claro", desc: "El Home fue un contenedor de accesos. Nunca se definió qué comportamiento debía detonar." },
            ].map((item, i) => (
              <div key={i} style={{ background: tokens.surfaceCard, borderRadius: 16, padding: 20, border: `1px solid ${tokens.border}` }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{item.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: tokens.textPrimary, marginBottom: 6 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: tokens.textSecondary, lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ background: tokens.brand, borderRadius: 20, padding: 32, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 4 }}>Activation Rate actual (baseline)</div>
              <div style={{ fontSize: 48, fontWeight: 800, color: "#fff" }}>12.19%</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", lineHeight: 1.5, maxWidth: 280 }}>
                El 50% de usuarios nuevos se vuelven inactivos. El 11% explora 6+ veces antes de abandonar.
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section id="map" style={{ marginBottom: 72, scrollMarginTop: 80 }}>
          <SectionHeader number="02" title="Mapa de transformación" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <ModuleMap title="Home actual" items={[
              { name: "Header", status: "modified" },
              { name: "Content Card", status: "removed" },
              { name: "Saldo", status: "modified" },
              { name: "Apartados", status: "modified" },
              { name: "Hoy quiero", status: "modified" },
              { name: "Medium Banner", status: "removed" },
              { name: "Tarjetas", status: "modified" },
              { name: "Lending / Credit", status: "removed" },
              { name: "Premia Access", status: "removed" },
              { name: "Carrusel Educacional", status: "modified" },
              { name: "Movimientos", status: "removed" },
              { name: "Navbar 5 tabs", status: "modified" },
            ]} />
            <ModuleMap title="Home Northstar" items={[
              { name: "Saldo + Row superior", status: "modified" },
              { name: "Action Card (usuario nuevo)", status: "new" },
              { name: "Hoy quiero — scroll horizontal", status: "modified" },
              { name: "Smart Carousel — cards dinámicas", status: "modified" },
              { name: "Tarjetas", status: "modified" },
              { name: "Grilla Financiera — estados", status: "modified" },
              { name: "Tarjeta Promocional", status: "new" },
              { name: "Tarjeta de Descubrimiento", status: "new" },
              { name: "Tab Bar 4 tabs + oval", status: "modified" },
            ]} />
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 16, padding: "12px 0" }}>
            {[["new", "Nuevo"], ["modified", "Modificado"], ["removed", "Eliminado"]].map(([type, label]) => (
              <div key={type} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Badge type={type}>{label}</Badge>
              </div>
            ))}
          </div>
        </section>

        {/* Modules */}
        <section style={{ marginBottom: 72 }}>
          <SectionHeader number="03" title="Módulos" />
          {modules.map(m => <ModuleSection key={m.id} module={m} />)}
        </section>

        {/* Removed */}
        <section id="removed" style={{ marginBottom: 72, scrollMarginTop: 80 }}>
          <SectionHeader number="04" title="Lo que se elimina" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {removedModules.map((m, i) => (
              <div key={i} style={{
                background: tokens.surfaceCard, borderRadius: 14,
                padding: "16px 20px", border: `1px solid ${tokens.border}`,
                display: "grid", gridTemplateColumns: "160px 1fr 160px", alignItems: "center", gap: 16,
              }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: tokens.textPrimary }}>{m.name}</div>
                <div style={{ fontSize: 12, color: tokens.textSecondary, lineHeight: 1.5 }}>{m.reason}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 10, color: tokens.textTertiary }}>migra a</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: tokens.brand }}>{m.migration}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Patterns */}
        <section id="patterns" style={{ marginBottom: 72, scrollMarginTop: 80 }}>
          <SectionHeader number="05" title="Patrones nuevos" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {patterns.map((p, i) => (
              <div key={i} style={{
                background: tokens.surfaceCard, borderRadius: 16,
                padding: 24, border: `1px solid ${tokens.border}`,
              }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: tokens.brand, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>
                  Patrón
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: tokens.textPrimary, marginBottom: 8, lineHeight: 1.3 }}>{p.name}</div>
                <p style={{ fontSize: 12, color: tokens.textSecondary, lineHeight: 1.6, marginBottom: 12 }}>{p.description}</p>
                <div style={{ background: tokens.brandLight, borderRadius: 10, padding: "10px 14px", marginBottom: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: tokens.brand, marginBottom: 4 }}>PRINCIPIO</div>
                  <div style={{ fontSize: 12, color: tokens.brandDark, lineHeight: 1.5 }}>{p.principle}</div>
                </div>
                <div style={{ fontSize: 11, color: tokens.textTertiary, fontFamily: "monospace" }}>{p.tech}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Governance */}
        <section id="governance" style={{ marginBottom: 72, scrollMarginTop: 80 }}>
          <SectionHeader number="06" title="Gobernanza" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              { icon: "◈", title: "Home Council", desc: "Cualquier iniciativa que quiera presencia en el Home pasa por revisión del equipo. Sin excepción." },
              { icon: "◎", title: "Yield Rule", desc: "Cada módulo tiene un CTR mínimo. Si no lo cumple en el período definido, entra en proceso de sunset." },
              { icon: "⬡", title: "Toolkit", desc: "Solo se usan componentes definidos en el Home Toolkit. No se crean nuevos sin validación del Home team." },
            ].map((item, i) => (
              <div key={i} style={{ background: tokens.surfaceCard, borderRadius: 16, padding: 24, border: `1px solid ${tokens.border}` }}>
                <div style={{ fontSize: 28, marginBottom: 12, color: tokens.brand }}>{item.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: tokens.textPrimary, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: tokens.textSecondary, lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ background: tokens.surface, borderRadius: 16, padding: 24, marginTop: 16, border: `1px solid ${tokens.border}`, textAlign: "center" }}>
            <div style={{ fontSize: 13, color: tokens.textSecondary, lineHeight: 1.6 }}>
              Este documento es un punto de partida, no un punto final. Cada decisión está sujeta a validación con datos reales.
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

function SectionHeader({ number, title }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 28 }}>
      <span style={{ fontSize: 12, fontWeight: 700, color: tokens.brand, fontVariantNumeric: "tabular-nums" }}>{number}</span>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: tokens.textPrimary, fontFamily: "inherit" }}>{title}</h2>
    </div>
  );
}

function ModuleMap({ title, items }) {
  return (
    <div style={{ background: tokens.surfaceCard, borderRadius: 16, padding: 20, border: `1px solid ${tokens.border}` }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: tokens.textSecondary, marginBottom: 14 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 12px", borderRadius: 10,
            background: item.status === "removed" ? tokens.dangerLight : item.status === "new" ? tokens.newLight : tokens.surface,
            border: `1px solid ${item.status === "removed" ? "#fca5a5" : item.status === "new" ? "#a0eef8" : tokens.border}`,
          }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: tokens.textPrimary }}>{item.name}</span>
            <Badge type={item.status}>
              {item.status === "new" ? "Nuevo" : item.status === "modified" ? "Mod." : "Eliminado"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
