import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_EMAIL } from '../data/studioData';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleSelect = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#09090B] text-[#F5EFE6]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <p className="font-display text-lg font-semibold tracking-tight text-[#F5EFE6]">
              NOVA STUDIO
            </p>
            <p className="text-sm text-[#A39A90] leading-relaxed max-w-sm">
              Independent digital design agency crafting minimal, fast, and
              conversion-focused websites for restaurants, cafes, local businesses,
              online stores, and personal brands.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#8C837A]">Navigation</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(link.id)}
                    className="text-sm text-[#F5EFE6] hover:text-[#FF6B1A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#8C837A]">Direct Contact</p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#F5EFE6] hover:text-[#FF6B1A] transition-colors"
              >
                {STUDIO_EMAIL}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FF6B1A] hover:text-[#F5EFE6] transition-colors w-fit"
              >
                <span>WhatsApp Studio Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#8C837A] pt-1">
                New York · Copenhagen · Remote Worldwide
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C837A]">
          <p>© {new Date().getFullYear()} NOVA STUDIO. All rights reserved.</p>
          <p>Crafted with precision for ambitious modern businesses.</p>
        </div>
      </div>
    </footer>
  );
}
