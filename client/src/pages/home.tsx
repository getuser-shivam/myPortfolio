import { useState, useEffect } from "react";
import {
  Navigation,
  Hero,
  About,
  Experience,
  RecruiterScreening,
  ResignationHandover,
  ProfessionalShowcase,
  Projects,
  Skills,
  DotNetLearningLibrary,
  ResumeSection,
  Education,
  Endorsements,
  BlogPosts,
  Contact,
  Footer,
  AiChatAssistant,
  CvPdfPreviewModal,
  AccessibilityToolbar,
  ScrollProgressBar,
  QuickNav,
  TableOfContents,
} from "@/components";
import StickyDownloadBar from "@/components/ui/StickyDownloadBar";
import BottomMobileDock from "@/components/common/BottomMobileDock";

export default function Home() {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfPresetId, setPdfPresetId] = useState("default");

  useEffect(() => {
    const handleOpenPdf = (e: Event) => {
      const customEvent = e as CustomEvent<{ presetId?: string }>;
      if (customEvent.detail?.presetId) {
        setPdfPresetId(customEvent.detail.presetId);
      }
      setIsPdfModalOpen(true);
    };

    window.addEventListener("open-cv-pdf-preview", handleOpenPdf);
    return () => {
      window.removeEventListener("open-cv-pdf-preview", handleOpenPdf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip selection:bg-primary/20">
      {/* WCAG 2.1 AA Bypass Block: Skip to main content keyboard link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-cyan-500 focus:text-zinc-950 focus:font-bold focus:text-sm focus:rounded-xl focus:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white transition-all duration-150"
      >
        Skip to main content
      </a>
      <Navigation />
      <StickyDownloadBar />
      <main id="main-content" role="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Experience />
        <RecruiterScreening />
        <ResignationHandover />
        <ProfessionalShowcase />
        <Projects />
        <Skills />
        <DotNetLearningLibrary />
        <ResumeSection />
        <Education />
        <Endorsements />
        <BlogPosts />
        <Contact />
      </main>
      <Footer />
      <AiChatAssistant />
      <AccessibilityToolbar />
      <ScrollProgressBar />
      <QuickNav />
      <TableOfContents />
      <BottomMobileDock />

      {/* View-only CV PDF Preview Modal */}
      <CvPdfPreviewModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        initialPresetId={pdfPresetId}
      />
    </div>
  );
}
