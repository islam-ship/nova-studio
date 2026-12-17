import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { ContactSection } from '../components/ContactSection';
import { InteractiveTilt } from '../components/InteractiveTilt';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SculptureStage } from '../components/SculptureStage';
import {
  HERO_IMAGE,
  PRICING_TIERS,
  PROJECTS,
  SERVICES,
} from '../data/studioData';
import { PageId, PricingTier, Project } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: Project) => void;
  onChoosePricing: (tier: PricingTier) => void;
}

export function HomePage({
  onNavigate,
  onSelectProject,
  onChoosePricing,
}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const featuredProjects = PROJECTS.slice(0, 3);

  const goToPage = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      goToPage('contact');
    }
  };

  return (
    <div>
      {/* 1. Cinematic Full-Screen 3D Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#09090B] text-[#F5EFE6] overflow-hidden pt-10 sm:pt-14 pb-10">
        {/* Pre-baked warm orange architectural lighting backdrop (zero GPU blur cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 18%, rgba(232, 93, 4, 0.18) 0%, rgba(232, 93, 4, 0) 48%), radial-gradient(circle at 8% 88%, rgba(194, 65, 12, 0.14) 0%, rgba(194, 65, 12, 0) 42%)',
          }}
        />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <p className="animate-hero-in text-xs sm:text-sm font-medium text-[#FF8A4C]">
                NOVA STUDIO · Digital Flagships & Interactive Experiences
              </p>

              <h1 className="animate-hero-in-delay-1 font-display text-[clamp(2.65rem,5.2vw,4.65rem)] font-bold tracking-tight leading-[1.03] text-[#F5EFE6] text-balance">
                We build websites that move businesses{' '}
                <span className="text-[#FF6B1A]">forward.</span>
              </h1>

              <p className="animate-hero-in-delay-2 text-base sm:text-xl text-[#C7BEB4] leading-relaxed max-w-xl">
                An independent creative studio crafting fast, unmistakable
                websites for restaurants, cafes, local businesses, online
                stores, and personal brands.
              </p>

              <div className="animate-hero-in-delay-2 pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => goToPage('portfolio')}
                  className="group/btn btn-studio inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] hover:shadow-[0_12px_30px_rgba(232,93,4,0.34)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] focus-visible:ring-[#FF6B1A]"
                >
                  <span>View projects</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="btn-studio inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F5EFE6] text-[#09090B] text-sm font-medium hover:bg-white hover:shadow-[0_10px_24px_rgba(245,239,230,0.18)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] focus-visible:ring-[#F5EFE6]"
                >
                  Start a project
                </button>
              </div>
            </div>

            {/* Interactive Lazy-Loaded 3D Architectural Sculpture */}
            <div className="lg:col-span-5 animate-hero-in-delay-3">
              <SculptureStage />
            </div>
          </div>
        </div>

        {/* 4-Column Studio Benchmark Bar anchored to Hero Bottom */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 pt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-7 border-t border-white/10">
            <div>
              <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                48+
              </p>
              <p className="text-xs sm:text-sm text-[#A39A90] mt-1">
                Bespoke business sites launched
              </p>
            </div>
            <div>
              <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                0.9s
              </p>
              <p className="text-xs sm:text-sm text-[#A39A90] mt-1">
                Average mobile load speed
              </p>
            </div>
            <div>
              <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#FF6B1A]">
                +118%
              </p>
              <p className="text-xs sm:text-sm text-[#A39A90] mt-1">
                Median client booking lift in 6 months
              </p>
            </div>
            <div>
              <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                2–6 wks
              </p>
              <p className="text-xs sm:text-sm text-[#A39A90] mt-1">
                From first call to live launch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cinematic Full-Screen Hardware Showcase */}
      <section className="perf-section relative py-20 sm:py-28 bg-[#121110] text-[#F5EFE6] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal variant="heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-[#FF8A4C]">
                  Craft & Presentation
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] text-balance">
                  Designed with the tactile discipline of industrial hardware.
                </h2>
              </div>
              <p className="text-sm text-[#A39A90] max-w-sm leading-relaxed">
                Every pixel, lighting shadow, and transition is calibrated so
                your business commands immediate authority on desktop and mobile.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <InteractiveTilt maxTilt={3}>
              <div className="group rounded-[28px] bg-[#09090B] p-3 sm:p-5 shadow-[0_36px_100px_rgba(0,0,0,0.6)] border border-white/15">
                <div className="flex items-center justify-between px-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E85D04]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  </div>
                  <span className="text-[11px] text-[#A39A90] font-mono-tabular">
                    novastudio.design — Interactive Flagship Stage
                  </span>
                  <span className="text-[11px] text-[#8C837A] hidden sm:inline">
                    2026 Edition
                  </span>
                </div>

                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#09090B] mt-3">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE}
                      alt="NOVA STUDIO architectural workspace and digital display"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#1A1614] to-[#09090B] flex items-center justify-center">
                      <p className="font-display text-2xl text-[#F5EFE6] tracking-tight">
                        NOVA STUDIO
                      </p>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-[#F5EFE6]">
                    <div className="max-w-xl space-y-2">
                      <p className="text-xs text-[#FF8A4C]">
                        Featured Flagship · Hospitality & Direct Reservations
                      </p>
                      <p className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-balance">
                        Precision interfaces built to turn attention into
                        revenue.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(PROJECTS[0])}
                      className="group/btn btn-studio self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5EFE6] text-[#09090B] text-xs font-medium hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Featured Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </InteractiveTilt>
          </Reveal>
        </div>
      </section>

      {/* 3. Showcase 3 Demo Projects (Warm Cream Editorial Section) */}
      <section className="perf-section py-24 sm:py-32 bg-[#F5EFE6] text-[#09090B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal variant="heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-[#C2410C]">
                  Selected Work
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#09090B] text-balance">
                  Three flagship builds across dining, coffee, and commerce.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => goToPage('portfolio')}
                className="group/btn btn-studio inline-flex items-center gap-2 text-sm font-medium text-[#09090B] hover:text-[#D14900] whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                <span>Explore full portfolio</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 100}>
                <ProjectCard project={project} onSelect={onSelectProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section (Asymmetric Obsidian & Orange Bento) */}
      <section className="perf-section py-24 sm:py-32 bg-[#09090B] text-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal variant="heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-[#FF8A4C]">
                  Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] text-balance">
                  Tailored websites built around how your customers actually buy.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => goToPage('services')}
                className="group/btn btn-studio inline-flex items-center gap-2 text-sm font-medium text-[#F5EFE6] hover:text-[#FF6B1A] whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                <span>View service details</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {SERVICES.map((service, idx) => {
              const isWide = idx === 0 || idx === 3;
              const isHighlight = idx === 0;
              return (
                <Reveal
                  key={service.index}
                  delayMs={idx * 80}
                  className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
                >
                  <div
                    className={`h-full rounded-3xl p-7 sm:p-9 border transition-transform duration-300 hover:-translate-y-1 ${
                      isHighlight
                        ? 'bg-gradient-to-br from-[#D14900] to-[#9A3412] text-[#FAF6F0] border-[#FF6B1A]/40 shadow-[0_24px_60px_rgba(209,73,0,0.22)]'
                        : 'bg-[#141312] text-[#F5EFE6] border-white/10'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`text-xs font-medium ${
                            isHighlight ? 'text-[#FDE6D8]' : 'text-[#A39A90]'
                          }`}
                        >
                          {service.audience}
                        </span>
                        <span
                          className={`font-mono-tabular text-xs ${
                            isHighlight ? 'text-[#FDE6D8]' : 'text-[#FF8A4C]'
                          }`}
                        >
                          {service.index}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                        {service.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed ${
                          isHighlight ? 'text-[#FAF6F0]/90' : 'text-[#C7BEB4]'
                        }`}
                      >
                        {service.description}
                      </p>

                      <ul
                        className={`pt-4 border-t space-y-2 text-sm ${
                          isHighlight
                            ? 'border-white/20 text-[#FAF6F0]'
                            : 'border-white/10 text-[#E6DDD0]'
                        }`}
                      >
                        {service.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isHighlight
                                  ? 'text-[#FAF6F0]'
                                  : 'text-[#FF6B1A]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Pricing Section */}
      <section className="perf-section py-24 sm:py-32 bg-[#121110] text-[#F5EFE6] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal variant="heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-[#FF8A4C]">
                  Transparent Pricing
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] text-balance">
                  Fixed-scope investment with clear deliverables.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => goToPage('pricing')}
                className="group/btn btn-studio inline-flex items-center gap-2 text-sm font-medium text-[#F5EFE6] hover:text-[#FF6B1A] whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                <span>Compare full packages</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier, idx) => (
              <Reveal key={tier.id} delayMs={idx * 100}>
                <div
                  className={`h-full flex flex-col justify-between rounded-3xl p-7 sm:p-8 border ${
                    tier.highlighted
                      ? 'bg-[#FAF6F0] text-[#09090B] border-[#FAF6F0] shadow-[0_28px_70px_rgba(232,93,4,0.18)]'
                      : 'bg-[#09090B] text-[#F5EFE6] border-white/10'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-tight">
                        {tier.name}
                      </h3>
                      <span
                        className={`font-mono-tabular text-xs ${
                          tier.highlighted ? 'text-[#C2410C]' : 'text-[#A39A90]'
                        }`}
                      >
                        {tier.timeline}
                      </span>
                    </div>

                    <div>
                      <p className="font-display font-mono-tabular text-3xl sm:text-4xl font-semibold tracking-tight">
                        {tier.price}
                      </p>
                      <p
                        className={`text-xs mt-1.5 ${
                          tier.highlighted ? 'text-[#6F6860]' : 'text-[#A39A90]'
                        }`}
                      >
                        {tier.idealFor}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        tier.highlighted ? 'text-[#433E39]' : 'text-[#C7BEB4]'
                      }`}
                    >
                      {tier.description}
                    </p>

                    <ul
                      className={`pt-5 border-t space-y-2.5 text-sm ${
                        tier.highlighted
                          ? 'border-[#DED4C5] text-[#09090B]'
                          : 'border-white/10 text-[#E6DDD0]'
                      }`}
                    >
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              tier.highlighted
                                ? 'text-[#D14900]'
                                : 'text-[#FF6B1A]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onChoosePricing(tier)}
                    className={`btn-studio mt-8 w-full py-3.5 px-5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap ${
                      tier.highlighted
                        ? 'bg-[#D14900] text-[#FAF6F0] hover:bg-[#E85D04] hover:shadow-[0_10px_24px_rgba(209,73,0,0.28)]'
                        : 'bg-[#F5EFE6] text-[#09090B] hover:bg-white'
                    }`}
                  >
                    Select {tier.name}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <ContactSection />
    </div>
  );
}
