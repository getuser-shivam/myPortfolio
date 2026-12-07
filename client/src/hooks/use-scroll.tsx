import { useState, useEffect } from "react";

export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    setScrollY(window.scrollY);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return scrollY;
}

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "experience",
      "recruiter-match",
      "handover",
      "professional-stack",
      "projects",
      "skills",
      "dotnet-library",
      "resume",
      "education",
      "endorsements",
      "blog-insights",
      "contact",
    ];

    let rafId: number | null = null;

    const updateActive = () => {
      const headerOffset = window.innerWidth >= 768 ? 140 : 90;
      const scrollPosition = window.scrollY + headerOffset;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection((prev) => (prev === section ? prev : section));
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateActive();
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateActive();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return activeSection;
}
