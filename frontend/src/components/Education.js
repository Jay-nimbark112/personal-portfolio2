import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import "./Education.css";

const EDUCATION_LIST = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Parul University, Vadodara",
    score: "CGPA: 8.18",
    period: "2020 – 2024",
  },
  {
    degree: "12th (Science)",
    institution: "Ramkrishna Vidhyabhavan, Surat",
    score: "72%",
    period: "2018 – 2020",
  },
  {
    degree: "10th (SSC)",
    institution: "Sadhana Vidhyabhavan, Surat",
    score: "87.5%",
    period: "2017 – 2018",
  },
];

const CERTIFICATIONS_LIST = [
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    badge: "Cloud",
  },
  {
    title: "Microsoft Certified: Power Platform Fundamentals (PL-900)",
    issuer: "Microsoft",
    badge: "Low-Code / BI",
  },
  {
    title: "Anthropic - Claude-101",
    issuer: "Anthropic",
    badge: "Generative AI",
  },
  {
    title: "Anthropic - Claude with Amazon Bedrock",
    issuer: "Anthropic & AWS",
    badge: "AI on Cloud",
  },
];

export function Education({ darkMode }) {
  return (
    <section
      id="education"
      className={`education-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">CREDENTIALS</span>
          <h2 className="fw-bold mt-2">Education &amp; Certifications</h2>
        </div>

        <div className="row g-4">
          {/* Education Column */}
          <div className="col-lg-6">
            <div className="edu-panel h-100">
              <div className="d-flex align-items-center gap-2 mb-4">
                <FaGraduationCap className="text-primary" size={24} />
                <h4 className="fw-bold mb-0">Education</h4>
              </div>

              <div className="d-flex flex-column gap-3">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={idx} className="edu-item">
                    <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
                      <h5 className="fw-bold mb-1">{edu.degree}</h5>
                      <span className="edu-period">{edu.period}</span>
                    </div>
                    <p className="mb-1 opacity-85">{edu.institution}</p>
                    <span className="edu-score">{edu.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="col-lg-6">
            <div className="edu-panel h-100">
              <div className="d-flex align-items-center gap-2 mb-4">
                <FaCertificate className="text-primary" size={22} />
                <h4 className="fw-bold mb-0">Certifications</h4>
              </div>

              <div className="d-flex flex-column gap-3">
                {CERTIFICATIONS_LIST.map((cert, idx) => (
                  <div
                    key={idx}
                    className="edu-item d-flex justify-content-between align-items-center gap-3"
                  >
                    <div>
                      <h6 className="fw-bold mb-1">{cert.title}</h6>
                      <small className="opacity-75">{cert.issuer}</small>
                    </div>
                    <span className="cert-badge">{cert.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
