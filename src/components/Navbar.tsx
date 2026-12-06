import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ARTIST } from '../data/artistData';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'music', label: 'Music' },
    { id: 'about', label: 'About' },
    { id: 'connect', label: 'Connect' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#171310]/95 backdrop-blur-md border-b border-[#3A3026]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left font-serif text-2xl tracking-[0.2em] font-bold text-[#F5EEDD] hover:text-[#D9A441] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-[#D9A441]"
        >
          JADAVINE
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#D9A441] font-semibold'
                    : 'text-[#BDB4A4] hover:text-[#F5EEDD]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9A441]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={ARTIST.bandlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#171310] bg-[#D9A441] hover:bg-[#E5B355] transition-colors whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#D9A441]"
          >
            <span>Listen on BandLab</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2.5 text-[#F5EEDD] hover:text-[#D9A441] focus-visible:outline-[#D9A441] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E1813] border-b border-[#3A3026] px-5 py-6 space-y-4">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left py-2.5 text-base font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#D9A441] font-semibold pl-2 border-l-2 border-[#D9A441]'
                      : 'text-[#BDB4A4] hover:text-[#F5EEDD]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#3A3026]">
            <a
              href={ARTIST.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 text-xs font-semibold tracking-wider uppercase text-[#171310] bg-[#D9A441] hover:bg-[#E5B355] transition-colors"
            >
              <span>Listen on BandLab</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
