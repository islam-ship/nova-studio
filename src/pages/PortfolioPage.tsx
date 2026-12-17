import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { PROJECTS } from '../data/studioData';
import { BusinessCategory, PageId, Project } from '../types';

interface PortfolioPageProps {
  onSelectProject: (project: Project) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: BusinessCategory[] = [
  'All',
  'Restaurants',
  'Cafes',
  'Online Stores',
  'Local Businesses',
  'Personal Brands',
];

export function PortfolioPage({
  onSelectProject,
  onNavigate,
}: PortfolioPageProps) {
  const [filter, setFilter] = useState<BusinessCategory>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div className="bg-[#09090B] text-[#F5EFE6]">
      <section className="pt-16 sm:pt-24 pb-12 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <p className="text-xs font-medium text-[#FF8A4C]">Portfolio</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] max-w-3xl text-balance">
            Selected work crafted for real commercial outcomes.
          </h1>
          <p className="text-base sm:text-lg text-[#C7BEB4] max-w-2xl leading-relaxed">
            Every website is designed around a distinct business model—from
            direct restaurant reservations and coffee subscriptions to custom
            product showrooms.
          </p>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by industry"
            className="pt-4 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(category)}
                  className={`btn-studio px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                    isSelected
                      ? 'bg-[#D14900] text-[#FAF6F0]'
                      : 'bg-white/10 text-[#C7BEB4] hover:bg-white/15 hover:text-[#F5EFE6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5EFE6] text-[#09090B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 90}>
                <ProjectCard project={project} onSelect={onSelectProject} />
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={100}>
            <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#09090B] text-[#F5EFE6] flex flex-col md:flex-row md:items-center justify-between gap-6 border border-black/10">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  Want to see a tailored concept for your business?
                </h2>
                <p className="text-sm text-[#C7BEB4] leading-relaxed">
                  Share your current site or goals and we will outline how we
                  would redesign your customer journey.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-studio px-6 py-3 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
              >
                Request Custom Concept
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
