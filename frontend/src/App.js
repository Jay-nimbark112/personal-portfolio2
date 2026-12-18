import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Portfolio } from "./components/Portfolio";
import { Education } from "./components/Education";
import { Testimonial } from "./components/Testimonial";
import { Contact } from "./components/Contact";

function App() {
  const [projects, setProjects] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  // toggle theme
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // safer body theme handling
  useEffect(() => {
    document.body.classList.remove(
      "bg-black",
      "bg-white",
      "text-white",
      "text-dark",
      "dark"
    );

    if (darkMode) {
      document.body.classList.add("bg-black", "text-white", "dark");
    } else {
      document.body.classList.add("bg-white", "text-dark");
    }
  }, [darkMode]);

  // fetch dynamic projects with error handling
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(
          "https://personal-portfolio2-2.onrender.com/api/projects"
        );
        if (Array.isArray(res.data)) {
          setProjects(res.data);
        }
      } catch (err) {
        console.log("Error loading projects:", err);
      }
    };

    fetchProjects();
  }, []);

  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <Home darkMode={darkMode} />
      <Services darkMode={darkMode} />
      <Skills darkMode={darkMode} />
      <Experience darkMode={darkMode} />
      <Portfolio darkMode={darkMode} projects={projects} />
      <Education darkMode={darkMode} />
      <Testimonial darkMode={darkMode} />
      <Contact darkMode={darkMode} />
    </>
  );
}

export default App;