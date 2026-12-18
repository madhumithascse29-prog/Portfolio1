import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Certificates from "./Certificates";
import Contact from "./Contact";
import ContactModal from "./ContactModal";
import Footer from "./Footer";
import useTheme from "./Theme";
import useScrollAnimation from "./Animation";
import './App.css';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Reproduces the original IntersectionObserver fade-in behavior
  useScrollAnimation();

  // Reproduces the original window.scrollToSection function
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        scrollToSection={scrollToSection}
        openContactForm={() => setIsModalOpen(true)}
      />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Contact openContactForm={() => setIsModalOpen(true)} />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Footer scrollToSection={scrollToSection} />
    </>
  );
}