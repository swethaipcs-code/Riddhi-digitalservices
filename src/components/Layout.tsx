import React, { useState } from 'react';
import { PageRoute, RIDDHI_CONFIG } from '../data/agencyData';

interface LayoutProps {
  currentPage: PageRoute;
  activeNav: 'home' | 'about' | 'services' | 'works' | 'packages' | 'contact';
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  children: React.ReactNode;
}

export function Layout({ activeNav, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navItems: {
    key: LayoutProps['activeNav'];
    label: string;
    page: PageRoute;
    sectionId?: string;
  }[] = [
    { key: 'home', label: 'Home', page: 'home' },
    { key: 'about', label: 'About Us', page: 'about' },
    { key: 'services', label: 'Services', page: 'services' },
    { key: 'works', label: 'Our Works', page: 'works' },
    { key: 'packages', label: 'Packages', page: 'home', sectionId: 'packages' },
    { key: 'contact', label: 'Contact Us', page: 'contact' },
  ];

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy rounded-md"
          >
            {!logoError ? (
              <img
                src={RIDDHI_CONFIG.LOGO_URL}
                alt="RIDDHI DIGITAL SERVICES Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-12 object-contain rounded-md bg-light-surface border border-light-surface-container p-1 shrink-0"
              />
            ) : (
              <div className="h-12 w-12 rounded-md bg-brand-navy text-on-brand-navy flex items-center justify-center font-display font-extrabold text-lg shrink-0">
                RD
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-headline text-[16px] leading-tight font-bold text-brand-navy whitespace-nowrap">
                {RIDDHI_CONFIG.COMPANY_NAME}
              </span>
              <span className="font-label text-[12px] leading-4 font-semibold tracking-wide text-brand-green whitespace-nowrap">
                {RIDDHI_CONFIG.TAGLINE}
              </span>
            </div>
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {navItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.sectionId)}
                  className={`font-label text-[15px] leading-5 font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy ${
                    isActive
                      ? 'text-brand-navy border-b-2 border-brand-yellow pb-1'
                      : 'text-light-on-surface-variant hover:text-brand-navy pb-1 border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
            <a
              href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                download
              </span>
              <span>Download Brochure</span>
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold shadow-sm hover:bg-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get Free Consultation</span>
            </button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-brand-navy border border-light-outline-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-light-surface border-t border-light-outline-variant px-gutter-md py-gutter-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
              {navItems.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.page, item.sectionId)}
                    className={`text-left font-label text-[15px] font-semibold py-1 ${
                      isActive ? 'text-brand-navy' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col sm:flex-row gap-gutter-sm">
                <a
                  href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-[13px] font-semibold"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    download
                  </span>
                  <span>Download Brochure</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold"
                >
                  <span>Get Free Consultation</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-navy-deep text-on-navy-deep pt-section-sm pb-gutter-xl border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pb-gutter-lg border-b border-dark-outline-variant">
            <div className="md:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-headline text-[18px] font-bold text-on-navy-deep">
                {RIDDHI_CONFIG.COMPANY_NAME}
              </span>
              <span className="font-label text-[13px] font-semibold text-brand-yellow">
                {RIDDHI_CONFIG.TAGLINE}
              </span>
              <p className="font-body text-[14px] leading-6 text-dark-on-surface-variant max-w-md">
                Full-service digital marketing partner helping Indian businesses build predictable
                online growth through SEO, performance ads, content, and web development.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <span className="font-label text-[13px] font-semibold text-on-navy-deep">Explore</span>
              <div className="flex flex-col items-start gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.page, item.sectionId)}
                    className="font-body text-[14px] text-dark-on-surface-variant hover:text-brand-yellow transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <span className="font-label text-[13px] font-semibold text-on-navy-deep">
                Direct Reach
              </span>
              <a
                href={`mailto:${RIDDHI_CONFIG.EMAIL}`}
                className="font-body text-[14px] text-dark-on-surface-variant hover:text-brand-yellow underline"
              >
                {RIDDHI_CONFIG.EMAIL}
              </a>
              <a
                href={`https://wa.me/${RIDDHI_CONFIG.WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[14px] text-dark-on-surface-variant hover:text-brand-yellow underline"
              >
                WhatsApp: {RIDDHI_CONFIG.WHATSAPP_DISPLAY}
              </a>
              <span className="font-body text-[14px] text-dark-on-surface-variant">
                Location: {RIDDHI_CONFIG.LOCATION}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
            <p className="font-body text-[13px] text-dark-on-surface-variant">
              © 2026 RIDDHI DIGITAL SERVICES. All Rights Reserved.
            </p>
            <div className="flex items-center gap-gutter-md">
              <a
                href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[12px] font-semibold text-brand-yellow hover:underline"
              >
                Download Brochure
              </a>
              <a
                href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[12px] font-semibold text-brand-yellow hover:underline"
              >
                Download Packages
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${RIDDHI_CONFIG.WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-brand-green text-on-brand-green shadow-lg hover:bg-light-secondary transition-colors"
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          chat
        </span>
        <span className="font-label text-[13px] font-semibold hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
