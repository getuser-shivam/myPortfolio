import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/use-scroll";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "handover", label: "Handover" },
  { id: "recruiter-match", label: "Recruiter Match" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume & CV" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function QuickNav() {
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
      aria-label="Quick section jump"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden min-[1440px]:flex min-[1720px]:hidden flex-col gap-2"
    >
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <Tooltip key={item.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => scrollTo(item.id)}
                className="group relative flex items-center justify-center w-5 h-5 outline-none rounded-full focus-visible:ring-2 focus-visible:ring-cyan-400"
                aria-label={`Scroll to ${item.label}`}
              >
                <motion.div
                  initial={false}
                  animate={{
                    scale: isActive ? 1.35 : 1,
                    backgroundColor: isActive ? "rgb(34, 211, 238)" : "rgb(63, 63, 70)",
                  }}
                  className="w-2.5 h-2.5 rounded-full transition-colors group-hover:bg-cyan-400"
                />
              </button>
            </TooltipTrigger>
            <TooltipContent side="left" className="bg-zinc-900 border-zinc-800 text-cyan-400 font-semibold text-xs px-3 py-1.5 rounded-lg shadow-xl">
              {item.label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </aside>
  );
}
