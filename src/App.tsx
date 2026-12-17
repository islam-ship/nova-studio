import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';
import { PageId, PricingTier, Project } from './types';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'NOVA STUDIO – Custom Web Design Agency for Modern Brands',
  portfolio: 'Portfolio – NOVA STUDIO Selected Websites',
  services: 'Services – NOVA STUDIO Web Design & Development',
  pricing: 'Pricing – NOVA STUDIO Fixed-Scope Packages',
  about: 'About – NOVA STUDIO Independent Design Studio',
  contact: 'Contact – Start a Project with NOVA STUDIO',
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [preselectedTier, setPreselectedTier] = useState<string | undefined>(
    undefined
  );
  const [preselectedCategory, setPreselectedCategory] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleChoosePricing = (tier: PricingTier) => {
    setPreselectedTier(`${tier.name} (${tier.price})`);
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSimilar = (project: Project) => {
    setPreselectedCategory(project.category);
    setSelectedProject(null);
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F5EFE6]">
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1">
        <div key={activePage} className="animate-page-enter">
          {activePage === 'home' && (
            <HomePage
              onNavigate={setActivePage}
              onSelectProject={setSelectedProject}
              onChoosePricing={handleChoosePricing}
            />
          )}
          {activePage === 'portfolio' && (
            <PortfolioPage
              onSelectProject={setSelectedProject}
              onNavigate={setActivePage}
            />
          )}
          {activePage === 'services' && (
            <ServicesPage onNavigate={setActivePage} />
          )}
          {activePage === 'pricing' && (
            <PricingPage onChoosePricing={handleChoosePricing} />
          )}
          {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}
          {activePage === 'contact' && (
            <ContactPage
              preselectedTier={preselectedTier}
              preselectedCategory={preselectedCategory}
            />
          )}
        </div>
      </main>

      <Footer onNavigate={setActivePage} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
