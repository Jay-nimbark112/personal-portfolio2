import "./Testimonial.css";

export function Testimonial({ darkMode }) {
  const highlights = [
    {
      name: "Enterprise AI Assistant",
      role: "LLM & Hybrid RAG on GCP",
      text: "Built document-grounded Q&A with Gemini API, PyMuPDF, Qdrant, BM25 & Reciprocal Rank Fusion, citation validation, and Cloud Run deployment.",
      stars: 5,
    },
    {
      name: "Jewellery Automation Suite",
      role: "5 Industry Solutions • MBMG & Malabar Gold",
      text: "Automated packing list generation, raw material tracking (diamonds, stones, gold), and studded & branch-wise ML analytics dashboards.",
      stars: 5,
    },
    {
      name: "Algorithmic Trading Platform",
      role: "Junomoneta Finsol Pvt Ltd",
      text: "Delivered 15+ trading features, backtested Nifty/Sensex strategies with slippage & Sharpe evaluation, and deployed live broker execution via AWS.",
      stars: 5,
    },
    {
      name: "ERP & ML Workflow Automation",
      role: "Gurukrupa Exports Pvt Ltd",
      text: "Streamlined ERP & Excel data merging, cleaning, validation, and Scikit-learn regression/classification models for predictive reporting.",
      stars: 5,
    },
    {
      name: "Full-Stack API Architecture",
      role: "Metal Mind HR & Corizo",
      text: "Engineered 25+ REST APIs, auth systems, and 20+ CRUD workflows across React, Next.js, Node.js, Laravel, MongoDB, Supabase & AWS EC2.",
      stars: 5,
    },
  ];

  // Double the array for a seamless infinite marquee
  const loopList = [...highlights, ...highlights];

  return (
    <section
      id="testimonial"
      className={`test-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-eyebrow">PROVEN OUTCOMES</span>
          <h2 className="fw-bold mt-2 section-title">
            Engineering Highlights
          </h2>
        </div>

        <div className="testimonial-wrapper">
          <div className="testimonial-track">
            {loopList.map((item, index) => (
              <div className="test-card" key={index}>
                <div className="stars">{"★".repeat(item.stars)}</div>
                <p className="test-text">&ldquo;{item.text}&rdquo;</p>
                <div className="test-footer">
                  <h6 className="fw-bold mb-0">{item.name}</h6>
                  <small className="highlight-role">{item.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}