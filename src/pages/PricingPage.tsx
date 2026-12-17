import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { PRICING_TIERS } from '../data/studioData';
import { PricingTier } from '../types';

interface PricingPageProps {
  onChoosePricing: (tier: PricingTier) => void;
}

const FAQS = [
  {
    q: 'Are there recurring monthly fees?',
    a: 'No mandatory retainers. You own your design, code, and domain outright. Optional monthly care plans for menu updates, seasonal campaigns, or new pages are available if you want ongoing hands-off support.',
  },
  {
    q: 'How do payments work?',
    a: 'Projects are split into two equal milestones: 50% to reserve your studio sprint window and 50% upon final approval right before launch.',
  },
  {
    q: 'Can you update our existing restaurant or store without losing search traffic?',
    a: 'Yes. We map every existing URL, set up clean 301 redirects, preserve structured metadata, and improve Core Web Vitals so search rankings strengthen on launch.',
  },
  {
    q: 'Do you help with photography or copywriting?',
    a: 'Yes. Every package includes editorial copy polish so headlines and calls to action read clearly, and our Signature and Commerce tiers include art-direction briefs for photography.',
  },
];

export function PricingPage({ onChoosePricing }: PricingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#09090B] text-[#F5EFE6]">
      <section className="pt-16 sm:pt-24 pb-16 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <p className="text-xs font-medium text-[#FF8A4C]">Pricing</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] max-w-3xl text-balance">
            Simple, fixed pricing built for clarity.
          </h1>
          <p className="text-base sm:text-lg text-[#C7BEB4] max-w-2xl leading-relaxed">
            No surprise hourly overages. Choose the package aligned with your
            business stage and lock in your launch date.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5EFE6] text-[#09090B]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier, idx) => (
              <Reveal key={tier.id} delayMs={idx * 80}>
                <div
                  className={`h-full flex flex-col justify-between rounded-3xl p-8 border ${
                    tier.highlighted
                      ? 'bg-[#09090B] text-[#F5EFE6] border-[#09090B] shadow-[0_28px_70px_rgba(9,9,11,0.25)]'
                      : 'bg-[#FAF6F0] text-[#09090B] border-[#DED4C5]'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-xl font-semibold tracking-tight">
                        {tier.name}
                      </h2>
                      <span
                        className={`font-mono-tabular text-xs ${
                          tier.highlighted ? 'text-[#FF8A4C]' : 'text-[#6F6860]'
                        }`}
                      >
                        {tier.timeline}
                      </span>
                    </div>

                    <div>
                      <p className="font-display font-mono-tabular text-4xl font-semibold tracking-tight">
                        {tier.price}
                      </p>
                      <p
                        className={`text-xs mt-1.5 ${
                          tier.highlighted ? 'text-[#A39A90]' : 'text-[#6F6860]'
                        }`}
                      >
                        {tier.idealFor}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        tier.highlighted ? 'text-[#C7BEB4]' : 'text-[#433E39]'
                      }`}
                    >
                      {tier.description}
                    </p>

                    <ul
                      className={`pt-6 border-t space-y-3 text-sm ${
                        tier.highlighted
                          ? 'border-white/15 text-[#F5EFE6]'
                          : 'border-[#DED4C5] text-[#09090B]'
                      }`}
                    >
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              tier.highlighted
                                ? 'text-[#FF6B1A]'
                                : 'text-[#D14900]'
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
                    className={`btn-studio mt-8 w-full py-3.5 px-6 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap ${
                      tier.highlighted
                        ? 'bg-[#D14900] text-[#FAF6F0] hover:bg-[#E85D04]'
                        : 'bg-[#09090B] text-[#F5EFE6] hover:bg-[#D14900]'
                    }`}
                  >
                    Choose {tier.name}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-[#09090B] text-[#F5EFE6]">
        <div className="max-w-[820px] mx-auto px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5EFE6] mb-8">
            Common questions
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#F5EFE6]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF8A4C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#C7BEB4] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
