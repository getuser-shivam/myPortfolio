import { useActiveSection } from "@/hooks/use-scroll";
import { motion } from "framer-motion";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "handover", label: "Handover" },
  { id: "recruiter-match", label: "Recruiter Match" },
  { id: "professional-stack", label: "Professional Stack" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "dotnet-library", label: "Learning Library" },
  { id: "resume", label: "Resume & CV" },
  { id: "education", label: "Education" },
  { id: "endorsements", label: "Endorsements" },
  { id: "contact", label: "Contact" },
];

export function TableOfContents() {
  const activeSection = useActiveSection();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 120);
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Page section navigation"
      className="hidden min-[1720px]:block fixed left-6 top-1/2 -translate-y-1/2 z-30 w-40"
    >
      <div className="space-y-1 border-l border-zinc-800/60 pl-3.5">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(section.id)}
              className={`block w-full text-left text-[11px] font-medium tracking-wide py-1.5 transition-colors hover:text-cyan-400 truncate ${
                isActive ? "text-cyan-400 font-semibold" : "text-zinc-500"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {isActive && (
                  <motion.div
                    layoutId="toc-active"
                    className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"
                  />
                )}
                <span className="truncate">{section.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
