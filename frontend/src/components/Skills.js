import { useState } from "react";
import "./Skills.css";

const SKILL_GROUPS = [
  {
    category: "Languages",
    group: "Web & Backend",
    items: ["Python", "JavaScript", "TypeScript", "PHP", "SQL", "Bash", "C/C++"],
  },
  {
    category: "Frontend",
    group: "Web & Backend",
    items: [
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    category: "Backend & APIs",
    group: "Web & Backend",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "Django",
      "Flask",
      "Laravel",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    category: "Databases",
    group: "Web & Backend",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Qdrant (Vector DB)",
    ],
  },
  {
    category: "AI / ML",
    group: "AI & Agents",
    items: [
      "LLMs",
      "NLP",
      "PyTorch",
      "TensorFlow",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "AWS Bedrock",
    ],
  },
  {
    category: "Agentic AI",
    group: "AI & Agents",
    items: [
      "AI Agents",
      "Agentic Workflows",
      "LangChain",
      "LangGraph",
      "Tool Calling",
      "MCP (Model Context Protocol)",
    ],
  },
  {
    category: "Data & Automation",
    group: "Data & Trading",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "PyMuPDF",
      "ETL",
      "Excel/ERP Data Automation",
      "Scikit-learn",
    ],
  },
  {
    category: "Algo Trading",
    group: "Data & Trading",
    items: [
      "Strategy Development",
      "Backtesting",
      "Broker APIs",
      "Nifty/Sensex Derivatives",
    ],
  },
  {
    category: "Cloud & DevOps",
    group: "Cloud & Tools",
    items: [
      "AWS (EC2, S3, IAM, VPC)",
      "GCP (Cloud Run, Compute Engine, Cloud Storage, Cloud IAM, Cloud Monitoring, Cloud Logging)",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Loki",
      "CI/CD",
      "Git",
      "GitHub",
      "Linux",
      "cPanel",
    ],
  },
  {
    category: "AI Coding Tools",
    group: "Cloud & Tools",
    items: [
      "Cursor",
      "Claude Code",
      "Google Antigravity",
      "GitHub Copilot",
      "OpenAI Codex",
      "ChatGPT",
      "Claude",
      "Gemini",
    ],
  },
  {
    category: "Core Concepts",
    group: "Cloud & Tools",
    items: [
      "Data Structures & Algorithms",
      "Agile (Scrum)",
      "Cloud Deployment",
      "Containerization",
    ],
  },
];

const FILTERS = ["All", "Web & Backend", "AI & Agents", "Data & Trading", "Cloud & Tools"];

export function Skills({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleGroups =
    activeFilter === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.group === activeFilter);

  return (
    <section
      id="skills"
      className={`skills-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-eyebrow">TECH STACK</span>
          <h2 className="fw-bold mt-2 mb-3">Technical Skills</h2>
          <p className="opacity-75 mx-auto" style={{ maxWidth: "650px" }}>
            Full-stack engineering, generative AI &amp; RAG pipelines, data automation,
            algorithmic trading, and cloud-native DevOps.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`skill-filter-btn ${
                activeFilter === filter ? "active" : ""
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="row g-4">
          {visibleGroups.map((group) => (
            <div key={group.category} className="col-md-6 col-lg-4 d-flex">
              <div className="skill-card w-100">
                <h5 className="skill-card-title">{group.category}</h5>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
