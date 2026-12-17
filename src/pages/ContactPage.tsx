import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  preselectedTier?: string;
  preselectedCategory?: string;
}

export function ContactPage({
  preselectedTier,
  preselectedCategory,
}: ContactPageProps) {
  return (
    <div className="bg-[#09090B] text-[#F5EFE6]">
      <section className="pt-16 sm:pt-24 pb-12 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 space-y-5">
          <p className="text-xs font-medium text-[#FF8A4C]">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5EFE6] max-w-3xl text-balance">
            Let’s design your next digital chapter.
          </h1>
          <p className="text-base sm:text-lg text-[#C7BEB4] max-w-2xl leading-relaxed">
            Currently booking new website launches. Share your brief below or
            message our studio team directly on WhatsApp.
          </p>
        </div>
      </section>

      <ContactSection
        preselectedTier={preselectedTier}
        preselectedCategory={preselectedCategory}
        compact
      />
    </div>
  );
}
