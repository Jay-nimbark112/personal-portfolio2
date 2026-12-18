import { useState } from "react";
import axios from "axios";

import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaGlobe,
} from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import "./Contact.css";

export function Contact({ darkMode }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setStatus({ type: "success", text: "Message sent successfully!" });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        text: "Could not reach backend server. Feel free to email or call directly!",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: "", text: "" }), 4000);
    }
  };

  return (
    <section
      id="contact"
      className={`contact-section py-5 ${darkMode ? "dark" : "light"}`}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">CONTACT</span>
          <h2 className="fw-bold mt-2 section-title">Get In Touch</h2>
        </div>

        <div className="row g-4 justify-content-center">
          {/* LEFT SIDE */}
          <div className="col-md-5">
            <div className="contact-info-card">
              <h4 className="fw-bold mb-4">Let&apos;s Connect</h4>

              <div className="info-item mb-3">
                <FaPhoneAlt className="text-primary me-3 flex-shrink-0" size={18} />
                <a href="tel:+917778880049" className="contact-link">
                  +91-7778880049
                </a>
              </div>

              <div className="info-item mb-3">
                <FaEnvelope className="text-primary me-3 flex-shrink-0" size={20} />
                <a
                  href="mailto:jaynimbark5869@gmail.com"
                  className="contact-link text-break"
                >
                  jaynimbark5869@gmail.com
                </a>
              </div>

              <div className="info-item mb-3">
                <FaMapMarkerAlt className="text-primary me-3 flex-shrink-0" size={20} />
                <span>Surat, Gujarat, India</span>
              </div>

              <div className="info-item mb-4">
                <FaGlobe className="text-primary me-3 flex-shrink-0" size={20} />
                <span>workwithjay2</span>
              </div>

              <h5 className="fw-bold mb-3">Profiles</h5>

              <div className="social-links d-flex gap-3 flex-wrap">
                <a
                  href="https://github.com/Jay-nimbark112"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon github"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/jaynimbark"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon linkedin"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>

                <a
                  href="https://youtube.com/@jdn9717"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon youtube"
                  aria-label="YouTube"
                >
                  <FaYoutube size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="col-md-6">
            <form className="contact-form p-4" onSubmit={handleSubmit}>
              <h4 className="fw-bold mb-3">Send a Message</h4>

              {status.text && (
                <div
                  className={`alert ${
                    status.type === "success" ? "alert-success" : "alert-danger"
                  } text-center py-2`}
                >
                  {status.text}
                </div>
              )}

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-control mb-3"
                placeholder="Email Address"
                required
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="form-control mb-3"
                rows="4"
                placeholder="Your Message"
                required
              ></textarea>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <IoSend size={18} />
              </button>
            </form>
          </div>
        </div>

        <footer className="portfolio-footer text-center mt-5 pt-4">
          <p className="small opacity-75 mb-0">
            &copy; {new Date().getFullYear()} Jay Nimbark &bull; Full Stack &amp; AI Developer &bull; Surat, Gujarat
          </p>
        </footer>
      </div>
    </section>
  );
}