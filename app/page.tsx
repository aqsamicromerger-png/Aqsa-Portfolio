const GITHUB = "https://github.com/aqsamicromerger-png";
const LINKEDIN = "https://www.linkedin.com/in/syeda-aqsa-hassan-sami-001372194/";
const EMAIL = ""; // TODO: add your email, e.g. "you@example.com"

const stack = ["TypeScript", "Next.js", "React", "Python", "FastAPI", "OpenAI Agents SDK", "MCP", "PostgreSQL", "MongoDB", "Sanity"];

const skills = [
  {
    title: "AI Agents",
    text: "OpenAI Agents SDK, tool calling, multi-agent workflows, handoffs, guardrails, MCP, agent memory, RAG, workflow automation.",
    icon: <><rect x="4" y="7" width="16" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></>,
  },
  {
    title: "Frontend",
    text: "TypeScript, React and Next.js — typed, component-driven interfaces with clean API integration.",
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 14l-2 2 2 2M12 18l2-4" /></>,
  },
  {
    title: "Backend",
    text: "Python, FastAPI, Node.js and REST APIs — the services that connect agents, data and users.",
    icon: <><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></>,
  },
  {
    title: "Data and CMS",
    text: "PostgreSQL and MongoDB for app data, Sanity for content teams can edit themselves.",
    icon: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  },
];

const flow = [
  { lbl: "INPUT", t: "User request", d: "Chat, form or webhook" },
  { lbl: "GUARDRAILS", t: "Safety check", d: "Validate before acting", cls: "guard" },
  { lbl: "TRIAGE AGENT", t: "Handoffs", d: "Routes to a specialist", cls: "main" },
  { lbl: "TOOLS · MCP", t: "RAG + APIs", d: "Grounded with memory" },
  { lbl: "OUTPUT", t: "Action done", d: "Answer, update, automation" },
];

// Replace these with your real projects as you build them.
const projects = [
  { tag: "AI AGENT", name: "Coming soon", text: "A multi-agent assistant built with the OpenAI Agents SDK.", stack: "Agents SDK · FastAPI · Next.js" },
  { tag: "RAG · MCP", name: "Coming soon", text: "A knowledge agent grounded in documents with RAG and MCP tools.", stack: "Python · PostgreSQL · MCP" },
  { tag: "FULL-STACK", name: "Coming soon", text: "A content-driven web app with an editable CMS.", stack: "Next.js · Sanity · MongoDB" },
];

function Icon({ children, size = 28 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const GithubIcon = () => (
  <Icon size={18}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></Icon>
);
const LinkedinIcon = () => (
  <Icon size={18}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></Icon>
);

export default function Home() {
  return (
    <>
      <header className="wrap header">
        <a href="#top" className="logo"><span className="dot" />Syeda Aqsa</a>
        <nav className="nav" aria-label="Main">
          <a href="#skills">Skills</a>
          <a href="#agents">Agent work</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="btn-primary">Contact me</a>
        </nav>
      </header>

      <main>
        <section id="top" className="wrap hero">
          <div className="hero-text">
            <div className="eyebrow">AI Agent Developer · Full-Stack Developer</div>
            <h1>I build AI agents that do real work — and the web apps they live in.</h1>
            <p className="lead">
              Hi, I&apos;m Syeda Aqsa Hassan Sami. I design multi-agent workflows with the OpenAI Agents SDK and ship them inside fast, typed Next.js and FastAPI apps.
            </p>
            <div className="row">
              <a href="#projects" className="btn btn-primary">See my work</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon />GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn-ghost"><LinkedinIcon />LinkedIn</a>
            </div>
          </div>
          <div className="code" aria-label="Example agent code">
            <div className="code-bar"><span className="c" /><span className="c" /><span className="c" /><span style={{ marginLeft: 8 }}>agents.py</span></div>
            <pre>
<span className="k">from</span> agents <span className="k">import</span> Agent, Runner{"\n\n"}
research = Agent({"\n"}
{"  "}name=<span className="s">&quot;Researcher&quot;</span>,{"\n"}
{"  "}tools=[web_search, rag_lookup],{"\n"}
){"\n\n"}
triage = Agent({"\n"}
{"  "}name=<span className="s">&quot;Triage&quot;</span>,{"\n"}
{"  "}handoffs=[research, support],{"\n"}
{"  "}input_guardrails=[safety_check],{"\n"}
){"\n\n"}
result = Runner.run_sync(triage, query){"\n"}
<span className="cm"># → routed, grounded, guarded ✓</span>
            </pre>
          </div>
        </section>

        <section className="strip">
          <div className="wrap">{stack.map((s) => <span key={s}>{s}</span>)}</div>
        </section>

        <section id="skills" className="wrap section" style={{ paddingTop: 112 }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / Skills</div>
              <h2>From agent logic to the button a user clicks.</h2>
            </div>
            <p>Intermediate developer working across the whole stack — agent design, APIs, databases and frontend.</p>
          </div>
          <div className="grid">
            {skills.map((s) => (
              <div key={s.title} className="card">
                <span style={{ color: "var(--accent)" }}><Icon>{s.icon}</Icon></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="agents" className="wrap section">
          <div className="section-head">
            <div>
              <div className="eyebrow">02 / How I build agents</div>
              <h2>Agents that route, reason and stay in bounds.</h2>
            </div>
          </div>
          <div className="flow">
            {flow.map((f) => (
              <div key={f.lbl} className={`step ${f.cls ?? ""}`}>
                <div className="lbl">{f.lbl}</div>
                <div className="t">{f.t}</div>
                <div className="d">{f.d}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap section">
          <div className="section-head">
            <div>
              <div className="eyebrow">03 / Projects</div>
              <h2>Selected work</h2>
            </div>
            <a href={GITHUB} target="_blank" rel="noreferrer" style={{ padding: "12px 0", fontWeight: 500 }}>All repositories on GitHub →</a>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.tag} className="project">
                <div className="thumb">Project screenshot</div>
                <div className="project-body">
                  <div className="tag">{p.tag}</div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <div className="stack">{p.stack}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="contact-text">
              <div className="eyebrow">04 / Contact</div>
              <h2>Have a workflow an agent could take over? Let&apos;s talk.</h2>
              <p>Open to freelance work, internships and full-time roles in AI agent and full-stack development.</p>
            </div>
            <div className="links">
              {EMAIL && <a href={`mailto:${EMAIL}`} className="btn-primary">{EMAIL}<span>→</span></a>}
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className={EMAIL ? "" : "btn-primary"}>LinkedIn<span>Syeda Aqsa Hassan Sami</span></a>
              <a href={GITHUB} target="_blank" rel="noreferrer">GitHub<span>aqsamicromerger-png</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© 2026 Syeda Aqsa Hassan Sami</span>
        <span className="mono">Built with Next.js · TypeScript</span>
      </footer>
    </>
  );
}
