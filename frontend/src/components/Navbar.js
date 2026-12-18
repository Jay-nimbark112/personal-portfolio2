import "./Navbar.css";

export function Navbar({ darkMode, toggleTheme }) {
  const closeMobileMenu = () => {
    const navCollapse = document.getElementById("navbarNav");
    if (navCollapse && navCollapse.classList.contains("show")) {
      navCollapse.classList.remove("show");
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top px-4 ${
        darkMode ? "navbar-dark bg-black nav-border-dark" : "navbar-light bg-white nav-border-light"
      }`}
      style={{ minHeight: "70px" }}
    >
      <div className="container">
        {/* LOGO + TOGGLE */}
        <div className="d-flex align-items-center gap-3">
          <a
            className={`navbar-brand fw-bold fs-4 m-0 ${
              darkMode ? "text-light" : "text-dark"
            }`}
            href="#home"
          >
            JAY
          </a>

          <label className="toggle-switch" aria-label="Toggle dark mode">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
            />
            <span className="track">
              <span className="icon sun">☀️</span>
              <span className="icon moon">🌙</span>
              <span className="thumb"></span>
            </span>
          </label>
        </div>

        {/* HAMBURGER BUTTON (BOOTSTRAP) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="ms-auto d-flex flex-column flex-lg-row align-items-center align-items-lg-center justify-content-center justify-content-lg-end gap-2 gap-lg-3 py-3 py-lg-0">
            <a className="nav-link" href="#home" onClick={closeMobileMenu}>Home</a>
            <a className="nav-link" href="#services" onClick={closeMobileMenu}>Services</a>
            <a className="nav-link" href="#skills" onClick={closeMobileMenu}>Skills</a>
            <a className="nav-link" href="#experience" onClick={closeMobileMenu}>Experience</a>
            <a className="nav-link" href="#portfolio" onClick={closeMobileMenu}>Projects</a>
            <a className="nav-link" href="#education" onClick={closeMobileMenu}>Education</a>
            <a className="nav-link" href="#testimonial" onClick={closeMobileMenu}>Highlights</a>

            {/* CONTACT BUTTON */}
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="btn btn-primary rounded-pill px-4 cont mx-auto mx-lg-0"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}