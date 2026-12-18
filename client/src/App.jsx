import { useEffect, useState } from "react";
import {
  Activity, BookOpen, BriefcaseBusiness, CalendarDays, ChevronDown,
  GraduationCap, LayoutDashboard, Library, Menu, Settings, ShieldCheck,
  Users, Wallet,
} from "lucide-react";
import "./App.css";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Students", icon: GraduationCap },
  { label: "Faculty & Staff", icon: Users },
  { label: "Academics", icon: BookOpen },
  { label: "Attendance", icon: CalendarDays },
  { label: "Examinations", icon: ShieldCheck },
  { label: "Finance", icon: Wallet },
  { label: "Library", icon: Library },
  { label: "Placements", icon: BriefcaseBusiness },
  { label: "Settings", icon: Settings },
];

const plannedModules = [
  ["Student lifecycle", "Admissions, profiles, guardians and enrollment"],
  ["Academic operations", "Programs, curriculum, terms and sections"],
  ["Attendance", "Class sessions, records and correction workflow"],
  ["Examinations", "Assessments, marks, grading and publication"],
  ["Finance", "Fee structures, invoices, payments and receipts"],
  ["Campus services", "Library, hostel, transport and inventory"],
];

export default function App() {
  const [apiStatus, setApiStatus] = useState("Checking");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/v1/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health request failed");
        return response.json();
      })
      .then((payload) => setApiStatus(payload.success ? "Online" : "Unavailable"))
      .catch((error) => {
        if (error.name !== "AbortError") setApiStatus("Offline");
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="/" aria-label="Campus360 home">
          <span className="brand-mark">C</span>
          <span><strong>Campus360</strong><small>COLLEGE ERP</small></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon }, index) => (
            <a className={index === 0 ? "nav-link active" : "nav-link"} href="#overview" key={label}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "Overview" && <span className="active-dot" />}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="institution-chip"><span className="institution-avatar">I</span><span><b>Institution workspace</b><small>Demo environment</small></span><ChevronDown size={15}/></div>
          <p>Campus360 · Development build</p>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-right"><span className="environment-pill">DEVELOPMENT</span><div className="user-avatar">AD</div></div>
        </header>

        <section className="page-heading">
          <div><p className="eyebrow">INSTITUTION MANAGEMENT PLATFORM</p><h1>Good to see you.</h1><p className="subheading">Your campus operations, organized in one place.</p></div>
          <div className="date-label"><CalendarDays size={16}/> Project foundation</div>
        </section>

        <section className="status-grid" aria-label="System status">
          <article className="status-card"><span className="status-icon blue"><Activity size={19}/></span><div><small>API STATUS</small><strong>{apiStatus}</strong><span className="muted">Express health endpoint</span></div></article>
          <article className="status-card"><span className="status-icon green"><ShieldCheck size={19}/></span><div><small>ARCHITECTURE</small><strong>Modular monolith</strong><span className="muted">MERN stack foundation</span></div></article>
          <article className="status-card"><span className="status-icon violet"><GraduationCap size={19}/></span><div><small>PRODUCT SCOPE</small><strong>Engineering college</strong><span className="muted">Configurable academic model</span></div></article>
        </section>

        <section className="section-heading"><div><p className="eyebrow">PLATFORM BLUEPRINT</p><h2>ERP module landscape</h2><p className="muted">Planned modules. Feature screens will be implemented phase by phase.</p></div><span className="count-pill">06 DOMAINS</span></section>
        <section className="module-grid">
          {plannedModules.map(([title, description], index) => (
            <article className="module-card" key={title}><span className="module-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p><span className="planned-label">PLANNED</span></article>
          ))}
        </section>
        <footer className="footer"><span>© {new Date().getFullYear()} Campus360</span><span>Built for connected campus operations</span></footer>
      </main>
    </div>
  );
}
