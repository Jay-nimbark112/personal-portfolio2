import './Experience.css';

export function Experience({ darkMode }) {
  const experiences = [
    {
      role: "Software Engineer L1",
      company: "Gurukrupa Exports Pvt Ltd",
      tech: "Python, Pandas, Scikit-learn, Machine Learning, ERP & Excel Automation",
      duration: "August 2026 - Present",
      badge: "Current",
      points: [
        "Developed Python automation scripts to streamline repetitive business processes and data workflows.",
        "Extracted, processed, and analyzed ERP data using Python and Pandas for business reporting.",
        "Automated Excel data merging, cleaning, preprocessing, and validation using Pandas.",
        "Implemented data preprocessing and feature engineering techniques to prepare datasets for ML models.",
        "Developed Regression and Classification models using Scikit-learn for predictive analytics and data-driven insights.",
        "Performed model training, evaluation, and performance analysis to build reusable automated workflows.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Metal Mind HR Services (Company Closed)",
      tech: "React.js, Node.js (Express), PHP, Laravel, MySQL, Vercel, AWS EC2",
      duration: "April 2026 - July 2026",
      points: [
        "Developed and maintained full-stack web applications using React.js, Node.js (Express), PHP, Laravel, and MySQL.",
        "Developed and integrated 15+ REST APIs to support business workflows and frontend-backend communication.",
        "Implemented application features and resolved bugs to improve functionality and system reliability.",
        "Integrated frontend and backend services to streamline business workflows and improve application performance.",
        "Deployed frontend applications on Vercel and backend services on AWS EC2, handling production maintenance and troubleshooting.",
      ],
    },
    {
      role: "Full Stack Developer (Research Analyst)",
      company: "Junomoneta Finsol Pvt Ltd",
      tech: "React.js, Python, Pandas, NumPy, REST APIs, Broker APIs, AWS, Agile (Scrum)",
      duration: "Jul 2024 - Mar 2026",
      points: [
        "Built end-to-end trading platform features, combining React.js interfaces and 10+ REST APIs to deliver 15+ user-facing features in an Agile (Scrum) team.",
        "Developed Python (pandas, NumPy) algorithmic strategies for Nifty and Sensex, covering signal generation, entry/exit logic, and position sizing.",
        "Backtested strategies on historical data, evaluating Sharpe ratio, max drawdown, and win rate with transaction costs and slippage included.",
        "Deployed strategies live via broker APIs with automated execution and risk controls, and surfaced live signals and P&L on web dashboards.",
        "Resolved 30+ bugs and managed 10+ AWS deployments, maintaining 100+ Git/GitHub commits.",
      ],
    },
    {
      role: "Full Stack Developer Intern",
      company: "Corizo",
      tech: "Node.js, Express.js, React.js, Next.js, MongoDB, Supabase, REST APIs",
      duration: "Nov 2023 - April 2024",
      points: [
        "Built 3+ full-stack web applications using Node.js, Express.js, React.js, Next.js, MongoDB, and Supabase.",
        "Developed responsive and reusable UI components to improve application usability and maintainability.",
        "Designed, developed, and integrated 10+ REST APIs for frontend-backend communication.",
        "Implemented user authentication, authorization, and 20+ CRUD operations across two full-stack applications.",
        "Integrated MongoDB and Supabase for database management, data storage, retrieval, form validation, and error handling.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className={`exp-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">CAREER JOURNEY</span>
          <h2 className="fw-bold mt-2 section-title">Work Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`timeline-item ${
                index % 2 === 0 ? "left" : "right"
              }`}
            >
              <div className="timeline-content">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                  <h5 className="fw-bold mb-0">{exp.role}</h5>
                  <span className="exp-duration-badge">{exp.duration}</span>
                </div>

                <p className="text-primary fw-semibold mb-2">{exp.company}</p>

                <div className="exp-tech-stack mb-3">
                  {exp.tech.split(",").map((t, i) => (
                    <span key={i} className="exp-tech-pill">
                      {t.trim()}
                    </span>
                  ))}
                </div>

                <ul className="mt-2 mb-0">
                  {exp.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
