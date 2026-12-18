import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import { FaBrain, FaGem, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import clipFore from "../assets/clipfore.png";
import stockdata from "../assets/stockdata.png";
import storeweb from "../assets/storeweb.png";

import "./Portfolio.css";

const FEATURED_PROJECTS = [
  {
    id: "enterprise-ai",
    icon: <FaBrain />,
    badge: "Generative AI & Cloud",
    title: "Enterprise AI Assistant",
    tech: [
      "Python",
      "LLMs",
      "RAG",
      "FastAPI",
      "Gemini API",
      "Qdrant",
      "Next.js",
      "GCP",
      "Docker",
    ],
    summary:
      "Enterprise-grade LLM-powered RAG assistant for intelligent question answering over private company documents, deployed on Google Cloud Run.",
    highlights: [
      "Integrated Google Gemini LLMs for contextual response generation, prompt engineering, and document-grounded conversations.",
      "Built document processing pipelines using PyMuPDF, metadata-aware chunking, and Sentence Transformers embeddings.",
      "Implemented hybrid retrieval using Qdrant, BM25, and Reciprocal Rank Fusion (RRF) with relevance filtering.",
      "Developed FastAPI REST APIs, document lifecycle management, citation validation, and hallucination-reduction mechanisms.",
      "Containerized and deployed on GCP using Docker, Cloud Run, Cloud Storage, IAM, and Cloud Monitoring.",
    ],
  },
  {
    id: "jewellery-suite",
    icon: <FaGem />,
    badge: "Automation & ML Analytics",
    title: "Jewellery Industry Automation Suite",
    tech: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "ETL",
      "ERP Automation",
    ],
    summary:
      "Suite of 5 industry-specific automation and ML analytics solutions covering MBMG, Malabar Gold, raw material management, and branch reporting.",
    highlights: [
      "Built automated packing list generation systems for MBMG and Malabar Gold, processing order and inventory data.",
      "Developed raw material tracking and processing automation for diamonds, stones, and gold.",
      "Built a studded jewellery dashboard and a detailed branch-wise jewellery dashboard for centralized performance analysis.",
      "Applied Machine Learning techniques using Scikit-learn for predictive insights and identifying patterns in inventory datasets.",
      "Integrated Python-based data preprocessing and analytical workflows to improve reporting accuracy and operational efficiency.",
    ],
  },
];

const SHOWCASE_PROJECTS = [
  {
    title: "Algo Trading & Stock Dashboard",
    image: stockdata,
    tech: "Python, Pandas, NumPy, React.js, Broker APIs, AWS",
    summary:
      "Real-time trading analytics and live P&L dashboard surfacing Nifty & Sensex algorithmic strategy signals, backtest metrics, and execution controls.",
    highlights: [
      "Evaluates Sharpe ratio, max drawdown, and win rate with transaction costs and slippage included.",
      "Streams live execution signals and portfolio P&L on responsive React.js dashboards.",
    ],
    github: "https://github.com/Jay-nimbark112",
  },
  {
    title: "ClipForge Media Processor",
    image: clipFore,
    tech: "Node.js, Express.js, FFmpeg, React.js",
    summary:
      "Web-based video and media processing pipeline enabling automated clipping, format conversion, and backend task management.",
    highlights: [
      "Automated FFmpeg processing workflows with REST API endpoints.",
      "Clean frontend interface for media uploads and job tracking.",
    ],
    github: "https://github.com/Jay-nimbark112",
  },
  {
    title: "Full-Stack Store Platform",
    image: storeweb,
    tech: "PHP, Laravel, MySQL, React.js, REST APIs",
    summary:
      "Scalable e-commerce and inventory web application with role-based authentication, catalog management, and 20+ CRUD workflows.",
    highlights: [
      "Designed REST APIs for cart, checkout, and order lifecycle workflows.",
      "Implemented relational MySQL schemas with form validation and error handling.",
    ],
    github: "https://github.com/Jay-nimbark112",
  },
];

export function Portfolio({ darkMode, projects = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);

  // Merge any extra backend projects that aren't duplicates
  const backendExtras = (Array.isArray(projects) ? projects : []).map((p) => ({
    title: p.title || "Project",
    image: stockdata,
    tech: "Full Stack",
    summary: p.description || "Full-stack web project.",
    highlights: p.description ? [p.description] : [],
    link: p.link,
  }));

  const carouselProjects = [...SHOWCASE_PROJECTS, ...backendExtras];

  return (
    <section
      id="portfolio"
      className={`portfolio-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">FEATURED WORK</span>
          <h2 className="fw-bold mt-2 section-title">Projects &amp; Portfolio</h2>
          <p className="opacity-75 mx-auto" style={{ maxWidth: "660px" }}>
            Production AI systems, enterprise automation suites, algorithmic trading
            dashboards, and full-stack web applications.
          </p>
        </div>

        {/* Flagship Resume Projects */}
        <div className="row g-4 mb-5">
          {FEATURED_PROJECTS.map((proj) => (
            <div key={proj.id} className="col-lg-6 d-flex">
              <div className="featured-project-card w-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className="featured-project-icon">{proj.icon}</div>
                    <div>
                      <span className="featured-badge">{proj.badge}</span>
                      <h4 className="fw-bold mb-0 mt-1">{proj.title}</h4>
                    </div>
                  </div>
                </div>

                <p className="opacity-85 mb-3">{proj.summary}</p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  {proj.tech.map((t) => (
                    <span key={t} className="project-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="featured-project-list mb-0 mt-auto">
                  {proj.highlights.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Showcase Carousel */}
        <h4 className="text-center fw-bold mb-2">More Builds &amp; Visual Showcase</h4>
        <p className="text-center small opacity-75 mb-3">
          Click any project to inspect details and architecture highlights.
        </p>

        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 35,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{ delay: 3500, disableOnInteraction: true }}
          pagination={{ clickable: true }}
          navigation={true}
          className="mySwiper"
        >
          {carouselProjects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="portfolio-card">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <h5 className="fw-bold mb-1">{project.title}</h5>
                  <p className="small mb-2">{project.tech}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="btn btn-primary btn-sm rounded-pill px-3"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Detail Modal */}
        {selectedProject && (
          <div
            className="project-modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h4 className="fw-bold mb-1">{selectedProject.title}</h4>
                  <p className="text-primary small fw-semibold mb-0">
                    {selectedProject.tech}
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                >
                  <FaTimes />
                </button>
              </div>

              <p className="mb-3">{selectedProject.summary}</p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <ul className="mb-4">
                  {selectedProject.highlights.map((item, i) => (
                    <li key={i} className="mb-1">
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="d-flex gap-2 justify-content-end">
                {(selectedProject.link || selectedProject.github) && (
                  <a
                    href={selectedProject.link || selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-2"
                  >
                    GitHub / Link <FaExternalLinkAlt size={12} />
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}