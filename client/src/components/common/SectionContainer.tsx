import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionContainerProps {
  children: ReactNode;
  id: string;
  className?: string;
  variant?: "default" | "alternate" | "dark";
  title?: string;
  subtitle?: string;
}

export function SectionContainer({
  children,
  id,
  className = "",
  variant = "default",
  title,
  subtitle
}: SectionContainerProps) {
  const bgColor = {
    default: "bg-background",
    alternate: "bg-zinc-950/40",
    dark: "bg-zinc-950"
  }[variant];

  return (
    <section
      id={id}
      className={`py-24 sm:py-32 relative overflow-hidden border-b border-zinc-800/40 ${bgColor} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {(title || subtitle) && (
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="mb-16 sm:mb-20 text-center"
          >
            {title && (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-bold tracking-tight text-white mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
                {subtitle}
              </p>
            )}
            <div className="w-12 h-1 bg-cyan-500 mx-auto mt-6 rounded-full" />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
