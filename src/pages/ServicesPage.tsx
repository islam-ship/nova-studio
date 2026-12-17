import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { PROCESS_STEPS, SERVICES } from '../data/studioData';
import { PageId } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const goTo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#09090B] text-[#F5EFE6]">
      <section className="pt-16 sm:pt-24 pb-16 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <p className="text-xs font-medium text-[#FF8A4C]">Services</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] max-w-3xl text-balance">
            Focused web design and engineering for five core industries.
          </h1>
          <p className="text-base sm:text-lg text-[#C7BEB4] max-w-2xl leading-relaxed">
            We do not spread ourselves thin across bloated enterprise portals. We
            specialize in restaurants, cafes, local businesses, online stores,
            and personal brands.
          </p>
        </div>
      </section>

      {/* Capabilities List */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6] text-[#09090B]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.index} delayMs={idx * 70}>
              <div className="bg-[#FAF6F0] rounded-3xl border border-[#DED4C5] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-[0_12px_36px_rgba(9,9,11,0.06)]">
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#6F6860]">
                    <span className="font-mono-tabular text-[#C2410C] font-medium">
                      {service.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.audience}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B]">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#433E39] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="lg:col-span-6 lg:border-l lg:border-[#DED4C5] lg:pl-8 space-y-4">
                  <p className="text-xs font-medium text-[#6F6860]">
                    Included Outcomes
                  </p>
                  <ul className="space-y-3 text-sm text-[#09090B]">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-3">
                        <Check
                          className="w-4 h-4 mt-0.5 text-[#D14900] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio 4-Week Process */}
      <section className="py-16 sm:py-24 bg-[#09090B] text-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-medium text-[#FF8A4C]">How We Work</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5EFE6] text-balance">
                Predictable four-week studio cadence.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <div className="h-full rounded-3xl bg-[#141312] border border-white/10 p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#A39A90]">
                    <span className="font-mono-tabular text-[#FF6B1A]">
                      {item.step}
                    </span>
                    <span className="font-mono-tabular">{item.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#C7BEB4] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-white/10">
            <p className="text-base text-[#F5EFE6]">
              Every project includes clean code ownership, SEO setup, and launch
              support.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goTo('pricing')}
                className="btn-studio px-6 py-3 rounded-full bg-[#F5EFE6] text-[#09090B] text-sm font-medium hover:bg-white cursor-pointer"
              >
                View Pricing
              </button>
              <button
                type="button"
                onClick={() => goTo('contact')}
                className="group/btn btn-studio inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
