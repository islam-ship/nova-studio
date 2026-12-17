import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { InteractiveTilt } from '../components/InteractiveTilt';
import { Reveal } from '../components/Reveal';
import { ABOUT_CRAFT_IMAGE, PROJECTS } from '../data/studioData';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PRINCIPLES = [
  {
    index: '01.',
    title: 'Clarity over decoration',
    body: 'Every heading, image, and button earns its place. When visitors understand your offer in three seconds, conversion follows naturally.',
  },
  {
    index: '02.',
    title: 'Hardware-grade craft',
    body: 'Inspired by industrial design, we care about spacing ratios, crisp typography, and tactile transitions that make a small business feel iconic.',
  },
  {
    index: '03.',
    title: 'Built for real owners',
    body: 'You should not need an engineer on retainer to update a seasonal dinner menu, publish an essay, or add a new coffee roast.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="bg-[#09090B] text-[#F5EFE6]">
      <section className="pt-16 sm:pt-24 pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#FF8A4C]">
                  About NOVA STUDIO
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] text-balance">
                  Small studio, senior craft, measurable commercial impact.
                </h1>
                <p className="text-base sm:text-lg text-[#C7BEB4] leading-relaxed">
                  Founded by product designers and front-end engineers, NOVA
                  STUDIO partners directly with restaurant owners, specialty
                  cafes, independent shops, and personal brands to build websites
                  that feel effortless and perform like flagship products.
                </p>
                <p className="text-base text-[#A39A90] leading-relaxed">
                  We work with only four clients per month so every layout,
                  micro-interaction, and line of copy receives senior attention
                  from day one to launch.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display font-mono-tabular text-2xl font-semibold text-[#F5EFE6]">
                    2021
                  </p>
                  <p className="text-xs text-[#A39A90] mt-0.5">
                    Studio founded
                  </p>
                </div>
                <div>
                  <p className="font-display font-mono-tabular text-2xl font-semibold text-[#FF6B1A]">
                    4
                  </p>
                  <p className="text-xs text-[#A39A90] mt-0.5">
                    Clients per month max
                  </p>
                </div>
                <div>
                  <p className="font-display font-mono-tabular text-2xl font-semibold text-[#F5EFE6]">
                    98%
                  </p>
                  <p className="text-xs text-[#A39A90] mt-0.5">
                    Client referral rate
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InteractiveTilt maxTilt={3} className="h-full">
                <div className="group h-full min-h-[340px] rounded-3xl overflow-hidden bg-[#141312] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  {!imgError ? (
                    <img
                      src={ABOUT_CRAFT_IMAGE}
                      alt="NOVA STUDIO design desk with grid notebook and aluminum hardware"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 bg-[#141312] text-[#F5EFE6]">
                      <p className="font-display text-xl">NOVA STUDIO Craft</p>
                    </div>
                  )}
                </div>
              </InteractiveTilt>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6] text-[#09090B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B] mb-12">
              What guides every build
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.index} delayMs={idx * 80}>
                <div className="h-full bg-[#FAF6F0] rounded-3xl border border-[#DED4C5] p-7 space-y-3">
                  <span className="font-mono-tabular text-xs text-[#C2410C] font-medium">
                    {item.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#09090B]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#433E39] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Voices */}
      <section className="py-16 sm:py-24 bg-[#09090B] text-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#FF8A4C]">
                Client Feedback
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5EFE6]">
                Results in their own words
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Work with us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 80}>
                <blockquote className="h-full rounded-3xl bg-[#141312] border border-white/10 p-7 flex flex-col justify-between gap-6">
                  <p className="text-sm sm:text-base text-[#F5EFE6] leading-relaxed">
                    “{project.testimonial.quote}”
                  </p>
                  <footer className="pt-4 border-t border-white/10 text-xs">
                    <p className="font-medium text-[#F5EFE6]">
                      {project.testimonial.author}
                    </p>
                    <p className="text-[#A39A90] mt-0.5">
                      {project.testimonial.role}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
