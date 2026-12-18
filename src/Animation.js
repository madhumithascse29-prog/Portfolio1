import { useEffect } from "react";

// Mirrors the original [data-scroll] IntersectionObserver behavior.
export default function useScrollAnimation() {
  useEffect(() => {
    const scrollElements = document.querySelectorAll("[data-scroll]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    scrollElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}