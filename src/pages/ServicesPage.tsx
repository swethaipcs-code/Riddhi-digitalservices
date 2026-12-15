import { useState } from 'react';
import { PageRoute, RIDDHI_CONFIG, SERVICES } from '../data/agencyData';

interface ServicesPageProps {
  onSelectServiceForContact: (serviceName: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function ServicesPage({ onSelectServiceForContact, onNavigate }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'Growth & Ads' | 'Content & Creative' | 'Web & E-Commerce'
  >('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div>
      {/* PAGE BANNER */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <span className="font-label text-[12px] font-semibold tracking-wider text-brand-yellow">
              Our Capabilities
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[52px] md:leading-[58px] font-extrabold tracking-tight text-on-navy-deep text-balance">
              Full-Funnel Digital Marketing Services.
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-dark-on-surface-variant max-w-prose">
              Choose an individual channel sprint or combine services into a unified monthly
              retainer tailored to your growth stage.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER BAR & SERVICE CATALOG */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
            <div
              role="tablist"
              aria-label="Filter services"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant self-start"
            >
              {(['All', 'Growth & Ads', 'Content & Creative', 'Web & E-Commerce'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap ${
                      activeCategory === cat
                        ? 'bg-brand-navy text-on-brand-navy'
                        : 'text-light-on-surface-variant hover:text-brand-navy'
                    }`}
                  >
                    {cat === 'All' ? `All Services (${SERVICES.length})` : cat}
                  </button>
                )
              )}
            </div>

            <a
              href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-[13px] font-semibold hover:bg-light-surface-container-low self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Download Full Brochure</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-lg shadow-sm"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between text-[12px] font-label font-semibold text-light-on-surface-variant">
                    <span>
                      {service.index}. {service.category}
                    </span>
                    <span className="material-symbols-outlined text-[22px] text-brand-navy" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>

                  <h2 className="font-headline text-[21px] leading-[27px] font-bold text-light-on-surface">
                    {service.name}
                  </h2>

                  <p className="font-body text-[14px] leading-6 text-light-on-surface-variant">
                    {service.summary}
                  </p>

                  <ul className="flex flex-col gap-2 pt-gutter-sm border-t border-light-surface-container">
                    {service.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2 font-body text-[13px] leading-5 text-light-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-[16px] text-brand-green shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-surface-container">
                  <span className="font-label text-[12px] font-semibold text-brand-green">
                    Outcome: {service.outcomeMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(service.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-brand-navy text-on-brand-navy font-label text-[13px] font-semibold hover:bg-light-primary transition-colors"
                  >
                    <span>Request Consultation</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* CUSTOM PACKAGE BANNER */}
          <div className="rounded-xl bg-brand-navy text-on-brand-navy p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[24px] font-bold">
                Unsure Which Services Fit Your Current Stage?
              </h2>
              <p className="font-body text-[15px] text-dark-on-surface-variant">
                Tell us your monthly target and business model—we will recommend only the channels
                that make financial sense right now.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-gutter-lg py-3 rounded-md bg-brand-green text-on-brand-green font-label text-[14px] font-semibold hover:bg-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
