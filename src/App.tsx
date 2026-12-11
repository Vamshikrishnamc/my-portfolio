import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import type { ProjectItem } from './data/portfolioData';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="w-full pt-16 flex-1 relative overflow-hidden">
        {/* Subtle Background Atmospheric Glows from Stitch Design */}
        <div
          className="absolute -top-40 -left-40 w-96 h-96 bg-primary-container/10 rounded-full blur-[140px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-[35%] -right-40 w-[30rem] h-[30rem] bg-secondary-container/15 rounded-full blur-[160px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[20%] left-1/4 w-80 h-80 bg-tertiary-container/10 rounded-full blur-[130px] pointer-events-none"
          aria-hidden="true"
        />

        <HeroSection
          onExploreSkills={() => navigateToSection('skills')}
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        <ConnectSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
