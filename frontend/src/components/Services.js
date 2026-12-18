import "./Services.css";
import { FaCode, FaRobot, FaChartLine, FaCloud } from "react-icons/fa";

export function Services({ darkMode }) {
  const services = [
    {
      icon: <FaCode />,
      title: "Full Stack Development",
      desc: "Scalable web apps and REST/WebSocket APIs built with React.js, Next.js, TypeScript, Node.js, FastAPI, Django, Flask, Laravel, and SQL/NoSQL databases.",
    },
    {
      icon: <FaRobot />,
      title: "Generative AI & RAG",
      desc: "Enterprise LLM & RAG assistants with Gemini API, AWS Bedrock, hybrid search (Qdrant, BM25, RRF), and Agentic AI workflows via LangChain, LangGraph & MCP.",
    },
    {
      icon: <FaChartLine />,
      title: "Automation, ML & Algo Trading",
      desc: "Python & Pandas ERP/Excel workflow automation, Scikit-learn predictive models, and backtested Nifty/Sensex algorithmic strategies via broker APIs.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud & DevOps",
      desc: "Production deployments on AWS (EC2, S3, IAM, VPC) and GCP (Cloud Run, Compute Engine, Storage) with Docker, Kubernetes, CI/CD, and monitoring.",
    },
  ];

  const stats = [
    { value: "~3 Yrs", label: "Experience" },
    { value: "35+ APIs", label: "REST & Broker Integrations" },
    { value: "5+", label: "Industry Automation Suites" },
    { value: "AWS & GCP", label: "Cloud Deployments" },
  ];

  return (
    <section
      id="services"
      className={`py-5 services-section ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">WHAT I DO</span>
          <h2 className="fw-bold mt-2 mb-3">Summary &amp; Services</h2>
          <p className="summary-lead mx-auto">
            Full Stack Developer with nearly 3 years of experience building scalable web
            applications, REST APIs, backend systems, and automation solutions using Python,
            JavaScript, TypeScript, React.js, Next.js, Node.js, and SQL — with hands-on
            expertise in Generative AI, LLMs, NLP, RAG, FastAPI, AWS, GCP, Docker, and CI/CD.
          </p>
        </div>

        {/* Quick Impact Strip */}
        <div className="row g-3 mb-5 justify-content-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="col-6 col-md-3">
              <div className={`stat-pill ${darkMode ? "card-dark" : "card-light"}`}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {services.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-3 d-flex">
              <div
                className={`service-card w-100 h-100 ${
                  darkMode ? "card-dark" : "card-light"
                }`}
              >
                <div className="service-icon">{item.icon}</div>
                <h5 className="mt-3 fw-bold">{item.title}</h5>
                <p className="small mt-2 mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="service-end-fire">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}
