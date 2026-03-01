import React, { useMemo, useState } from "react";

const portfolioData = {
  profile: {
    name: "Param Shah",
    title: "Software Engineer - Backend, Distributed Systems, AI/ML Infra",
    status: "Open to Backend, Distributed Systems, and AI/ML Infra roles",
    summary:
      "Software engineer with production experience building and operating scalable backend services and infrastructure. I enjoy designing clean, reliable systems across APIs, data platforms, concurrency, and performance-sensitive execution paths. Available to join immediately and currently on H1-B visa.",
  },
  highlights: [
    { label: "Snapshot Latency", value: "-13%" },
    { label: "Dataset Scale", value: "6.2 TB/node" },
    { label: "Incidents Resolved", value: "30+ Sev-2" },
    { label: "ATM Throughput", value: "30K+/min" },
  ],
  strengths: [
    {
      title: "Distributed Systems & Backend",
      description:
        "Building fault-tolerant, event-driven backend systems with concurrency-safe execution, async workflows, and production-grade observability.",
    },
    {
      title: "AI/ML Infrastructure",
      description:
        "Designing ML data and serving infrastructure with feature consistency guarantees, low-latency online paths, and drift-aware monitoring.",
    },
    {
      title: "Reliability & Performance",
      description:
        "Improving system reliability and performance through telemetry, benchmark-driven validation, resilient state handling, and on-call ownership.",
    },
  ],
  roleFit: [
    {
      title: "Distributed Systems Engineering",
      mustHave: ["Concurrency correctness", "Failure recovery", "Consistency semantics", "Backpressure and throughput"],
      evidence:
        "Redshift restore state machine redesign, Raft-based KV store, Kafka-driven transaction pipelines, and high-throughput ATM microservices.",
    },
    {
      title: "AI/ML Infrastructure",
      mustHave: ["Online/offline consistency", "Feature freshness", "Serving latency", "Evaluation and drift visibility"],
      evidence:
        "Built SmartShop feature store with point-in-time correctness, low-latency serving, idempotent replay, and monitoring for freshness/drift.",
    },
    {
      title: "Production Operations",
      mustHave: ["SLO/telemetry", "On-call ownership", "Runbook maturity", "Benchmark-driven validation"],
      evidence:
        "Resolved 30+ Sev-2 incidents during AWS service event, built Grafana dashboards, and validated behavior at scale with TPC-H/TPC-DS.",
    },
  ],
  experience: [
    {
      company: "Amazon Web Services (Redshift), Palo Alto, CA",
      role: "Software Development Engineer",
      date: "Jun 2025 - Present",
      logo: {
        src: "/logos/amazon-official.svg",
        alt: "Amazon logo",
      },
      metrics: [
        "Led a multi-terabyte data restore pipeline from a synchronous, main-thread-blocking workflow into an asynchronous, concurrent C++ state machine with background worker execution and event-driven coordination.",
        "Delivered a 13% reduction (~30 seconds) in snapshot latency for 6.2 TB per-node datasets and commit time in a critical table restore path.",
        "Implemented durable metadata persistence and restart reconciliation to ensure crash-safe, idempotent replication across node failures.",
        "Improved reliability and visibility via structured telemetry, Grafana dashboards, and large-scale TPC-H/TPC-DS benchmark validation under production-like workloads.",
        "Served as primary on-call engineer during a major AWS service event, triaging and resolving 30+ Sev-2 incidents and improving runbooks for high-availability distributed infrastructure.",
      ],
    },
    {
      company: "Amazon Web Services (Redshift), Palo Alto, CA",
      role: "Software Engineer Intern",
      date: "May 2024 - Aug 2024",
      logo: {
        src: "/logos/amazon-official.svg",
        alt: "Amazon logo",
      },
      metrics: [
        "Designed and implemented a C++ cache admission policy to dynamically route intermediate compute blocks between memory and S3 spill storage using query access patterns.",
        "Added cache and spill metrics around thresholds and prefetching, enabling tuning that reduced unnecessary spill I/O by 15-20% and improved Iceberg query stability at scale.",
      ],
    },
    {
      company: "Bru Finance, Mumbai, India",
      role: "Backend Engineer",
      date: "Feb 2022 - Jun 2023",
      metrics: [
        "Built distributed REST services in Node.js (Express) for transaction processing and wallet settlement with PostgreSQL schema/index optimization supporting 10K+ monthly transactions.",
        "Implemented Kafka-based async transaction confirmations and balance updates, improving throughput by 30% and reducing production defects by 25% through structured logging and automated testing.",
      ],
    },
    {
      company: "Diebold Nixdorf, Mumbai, India",
      role: "Software Development Engineer",
      date: "Aug 2021 - Mar 2022",
      metrics: [
        "Designed Java/Spring Boot microservices processing 30,000+ onus and offus ATM transactions per minute with Kafka eventing and Redis caching.",
        "Deployed containerized services on AWS and built automated CI/CD pipelines with Git workflows, integrated testing, and monitoring to improve release reliability.",
      ],
    },
  ],
  projects: [
    {
      name: "SmartShop",
      problem: "ML products required consistent features across offline training and low-latency online inference.",
      architecture:
        "Built a distributed ML feature store with point-in-time correctness, feature versioning, Kafka/Spark pipelines, idempotent replay, and Kubernetes-based serving.",
      impact: "Enabled <10ms p95 online inference features while preserving training-serving consistency and improving freshness/drift visibility.",
      tags: ["ML Infra", "Distributed Systems", "Kubernetes", "Kafka"],
      productionSignals: ["Point-in-time correctness", "Training-serving skew prevention", "Idempotent replay", "Feature drift monitoring"],
      links: {
        github: "https://github.com/paramsh10/smartshop",
        demo: "https://example.com/smartshop",
      },
    },
    {
      name: "Distributed KVStore (Raft)",
      problem: "Built a fault-tolerant key-value data service with correctness under failures and fast leader transitions.",
      architecture:
        "Implemented Raft leader election, log replication, linearizable request handling, plus snapshotting and log compaction for bounded state growth.",
      impact: "Achieved >99.9% correctness with sub-second failover, ~70% disk-state reduction, and ~60% faster crash recovery.",
      tags: ["Distributed Systems", "Raft", "Reliability", "Databases"],
      productionSignals: ["Linearizable requests", "Sub-second leader failover", "Snapshot + compaction strategy", "Fault-injection tested"],
      links: {
        github: "https://github.com/paramsh10/distributed-kvstore-raft",
        demo: "https://example.com/distributed-kvstore-raft",
      },
    },
    {
      name: "Minibase Vector DB: LSH-Forest Search Engine",
      problem: "Large-scale similarity search required efficient nearest-neighbor retrieval on high-dimensional vectors.",
      architecture:
        "Implemented a 100D vector query engine in MinibaseDB using LSH-Forest indexing and prefix trees with n-NN and top-k query support (Java).",
      impact: "Improved vector retrieval efficiency for large datasets with custom index structures and optimized query execution.",
      tags: ["Databases", "Vector Search", "Java", "Distributed Systems"],
      productionSignals: ["Top-k + n-NN support", "Index-aware query planning", "High-dimensional retrieval tuning", "Large-dataset optimization"],
      links: {
        github: "https://github.com/paramsh10/minibase-vector-db",
        demo: "https://example.com/minibase-vector-db",
      },
    },
    {
      name: "EvalTrace AI: LLM Evaluation & Inference Platform",
      problem:
        "LLM-powered features lacked consistent quality validation and production visibility across prompts, model versions, and latency/cost tradeoffs.",
      architecture:
        "Built an AI/ML infra service with asynchronous evaluation jobs, golden-set regression checks, prompt/version tracking, and OpenTelemetry-based inference tracing.",
      impact:
        "Improved release confidence for model/prompt changes by adding automated offline eval gates and production dashboards for latency, token cost, and failure-rate monitoring.",
      tags: ["ML Infra", "Reliability", "Observability", "Distributed Systems"],
      productionSignals: ["Offline + online eval workflow", "Trace-linked quality monitoring", "Prompt/model version lineage", "SLO-aligned inference dashboards"],
      links: {
        github: "https://github.com/paramsh10/llm-eval-observability-platform",
        demo: "https://example.com/llm-eval-observability-platform",
      },
    },
  ],
  skills: {
    Languages: ["C", "C++", "Go", "Java", "Python", "JavaScript", "TypeScript", "Shell"],
    "Backend & Systems": ["Spring Boot", "Node.js (Express)", "REST", "gRPC", "Kafka", "RabbitMQ", "Redis", "Raft", "IPC/RPC"],
    "Cloud & Data": [
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "MySQL",
      "DynamoDB",
      "MongoDB",
      "Cassandra",
      "LevelDB",
      "Prometheus",
      "ELK Stack",
    ],
  },
  links: {
    email: "mailto:paramsh10@gmail.com",
    github: "https://github.com/paramsh10",
    linkedin: "https://www.linkedin.com/in/paramsh10",
    phone: "tel:+16022142142",
    resume: "/Param_Shah_Resume_SDE.pdf",
  },
};

function Header({ name }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home">
          {name}
        </a>
        <nav aria-label="Primary">
          <a href="#strengths">Strengths</a>
          <a href="#role-fit">Role Fit</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero({ profile, highlights, links }) {
  return (
    <section className="hero" id="home">
      <p className="eyebrow">{profile.status}</p>
      <h1>{profile.name}</h1>
      <p className="hero-role">{profile.title}</p>
      <p className="hero-summary">{profile.summary}</p>

      <div className="hero-actions">
        <a className="btn btn-primary" href="#projects">
          View Projects
        </a>
        <a className="btn btn-secondary" href={links.resume} target="_blank" rel="noreferrer">
          Download Resume
        </a>
        <a className="btn btn-secondary" href="#contact">
          Contact
        </a>
      </div>

      <div className="metrics-grid">
        {highlights.map((item) => (
          <article className="metric-card" key={item.label}>
            <p>{item.label}</p>
            <h3>{item.value}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function Strengths({ strengths }) {
  return (
    <section className="section" id="strengths">
      <div className="section-head">
        <h2>Core Strengths</h2>
        <p>Backend depth, distributed thinking, and AI infra execution.</p>
      </div>
      <div className="strength-grid">
        {strengths.map((item) => (
          <article className="glass-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function RoleFit({ roleFit }) {
  return (
    <section className="section" id="role-fit">
      <div className="section-head">
        <h2>AI/ML Infra + Distributed Systems Role Fit</h2>
        <p>Core expectations for target roles and direct evidence from shipped work.</p>
      </div>
      <div className="role-fit-grid">
        {roleFit.map((item) => (
          <article className="glass-card role-fit-card" key={item.title}>
            <h3>{item.title}</h3>
            <p className="label">Key Expectations</p>
            <ul className="signal-list">
              {item.mustHave.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
            <p className="label">Evidence</p>
            <p>{item.evidence}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience({ experience }) {
  return (
    <section className="section" id="experience">
      <div className="section-head">
        <h2>Resume Experience Highlights</h2>
        <p>Backend, distributed systems, and AI/ML infra work summarized from resume-ready impact points.</p>
      </div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="glass-card experience-card" key={`${item.company}-${item.date}`}>
            <div className="exp-top">
              <div>
                <div className="company-row">
                  {item.logo ? (
                    <div className="company-logo-wrap">
                      <img className="company-logo" src={item.logo.src} alt={item.logo.alt} loading="lazy" />
                    </div>
                  ) : null}
                  <h3>{item.company}</h3>
                </div>
                <p className="role">{item.role}</p>
              </div>
              <span>{item.date}</span>
            </div>
            <ul>
              {item.metrics.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({ projects }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Distributed Systems", "ML Infra", "Reliability", "Databases"];

  const filtered = useMemo(() => {
    if (filter === "All") {
      return projects;
    }
    return projects.filter((project) => project.tags.includes(filter));
  }, [filter, projects]);

  return (
    <section className="section" id="projects">
      <div className="section-head projects-head">
        <div>
          <h2>Featured AI + Systems Projects</h2>
          <p>Architecture-forward projects with measurable backend and ML infra impact.</p>
        </div>
        <div className="filter-row" role="tablist" aria-label="Project filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`chip ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
              type="button"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {filtered.map((project) => (
          <article className="glass-card project-card" key={project.name}>
            <h3>{project.name}</h3>
            <div className="project-row">
              <p className="label">Problem</p>
              <p>{project.problem}</p>
            </div>
            <div className="project-row">
              <p className="label">Architecture</p>
              <p>{project.architecture}</p>
            </div>
            <div className="project-row">
              <p className="label">Impact</p>
              <p>{project.impact}</p>
            </div>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-row">
              <p className="label">Production Signals</p>
              <ul className="signal-list">
                {project.productionSignals.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </div>
            <div className="link-row">
              <a href={project.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.links.demo} target="_blank" rel="noreferrer">
                Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stack({ skills }) {
  return (
    <section className="section" id="stack">
      <div className="section-head">
        <h2>Tech Stack</h2>
        <p>Technologies I use to build robust backend and AI infrastructure systems.</p>
      </div>
      <div className="stack-grid">
        {Object.entries(skills).map(([category, items]) => (
          <article className="glass-card stack-card" key={category}>
            <h3>{category}</h3>
            <div className="tag-row">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ profile, links }) {
  return (
    <section className="section" id="contact">
      <div className="section-head">
        <h2>Contact + Resume</h2>
        <p>Open to software engineering opportunities in backend, distributed systems, and AI infra.</p>
      </div>
      <article className="glass-card contact-card">
        <h3>Let's Build Reliable Systems</h3>
        <p>
          If you are hiring for backend platform engineering, distributed architecture, or AI infrastructure, I would
          love to connect.
        </p>
        <div className="contact-links">
          <a href={links.email}>Email</a>
          <a href={links.phone}>Phone</a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={links.resume} target="_blank" rel="noreferrer">
            Resume PDF
          </a>
        </div>
        <p className="signature">{profile.name}</p>
      </article>
    </section>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <Header name={portfolioData.profile.name} />
      <main className="container page-shell">
        <Hero profile={portfolioData.profile} highlights={portfolioData.highlights} links={portfolioData.links} />
        <Strengths strengths={portfolioData.strengths} />
        <RoleFit roleFit={portfolioData.roleFit} />
        <Experience experience={portfolioData.experience} />
        <Projects projects={portfolioData.projects} />
        <Stack skills={portfolioData.skills} />
        <Contact profile={portfolioData.profile} links={portfolioData.links} />
      </main>
      <footer className="site-footer">
        <div className="container">© {year} {portfolioData.profile.name}. Built with React + Vite.</div>
      </footer>
    </>
  );
}
