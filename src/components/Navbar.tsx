import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const CENTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/95 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-base font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-sm"
        >
          NOVA STUDIO
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {CENTER_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-xs ${
                  isActive
                    ? 'text-[#F5EFE6] border-[#E85D04]'
                    : 'text-[#A39A90] border-transparent hover:text-[#F5EFE6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="btn-studio hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#FAF6F0] bg-[#D14900] rounded-full hover:bg-[#E85D04] hover:shadow-[0_6px_18px_rgba(232,93,4,0.32)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] focus-visible:ring-[#FF6B1A]"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5EFE6] hover:bg-white/10 active:scale-95 rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D0C0B] animate-page-enter">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-1"
          >
            {[...CENTER_LINKS, { id: 'contact' as PageId, label: 'Contact' }].map(
              (item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-3 text-base font-medium rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E85D04]/15 text-[#F5EFE6]'
                        : 'text-[#A39A90] hover:text-[#F5EFE6] hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
