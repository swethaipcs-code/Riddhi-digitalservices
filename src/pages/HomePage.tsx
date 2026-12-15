import { useState } from 'react';
import {
  CASE_STUDIES,
  IMAGES,
  PACKAGES,
  PageRoute,
  PERFORMANCE_METRICS,
  RIDDHI_CONFIG,
  SERVICES,
  TESTIMONIALS,
} from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectServiceForContact: (serviceName: string) => void;
}

export function HomePage({ onNavigate, onSelectServiceForContact }: HomePageProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<
    'All' | 'Growth & Ads' | 'Content & Creative' | 'Web & E-Commerce'
  >('All');

  const visibleServices =
    selectedServiceCategory === 'All'
      ? SERVICES.slice(0, 6)
      : SERVICES.filter((s) => s.category === selectedServiceCategory);

  const handleChoosePackage = (serviceOption: string) => {
    onSelectServiceForContact(serviceOption);
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-gutter-md">
            <span className="font-label text-[12px] leading-4 font-semibold tracking-wider text-brand-yellow">
              {RIDDHI_CONFIG.TAGLINE}
            </span>
            <h1 className="font-display text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-extrabold tracking-tight text-on-navy-deep text-balance">
              Digital Marketing Built for Measurable Business Growth.
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-dark-on-surface-variant max-w-prose">
              We help growing Indian brands turn search visibility, performance ads, short-form video,
              and high-converting websites into consistent customer inquiries.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-brand-green text-on-brand-green font-label text-[15px] font-semibold shadow-sm hover:bg-light-secondary transition-colors whitespace-nowrap"
              >
                <span>Get Free Consultation</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-brand-navy text-on-brand-navy border border-dark-outline-variant font-label text-[15px] font-semibold hover:bg-[#163886] transition-colors whitespace-nowrap"
              >
                <span>Explore Our Works</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-dark-outline-variant bg-brand-navy shadow-md">
              <ResilientImage
                src={IMAGES.HERO_WORKSPACE}
                alt="RIDDHI DIGITAL SERVICES creative and marketing team collaborating in studio"
                className="w-full h-full min-h-[280px] max-h-[420px] object-cover"
                fallbackTitle="RIDDHI DIGITAL SERVICES Studio"
                fallbackIcon="groups"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH PERFORMANCE STRIP */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {PERFORMANCE_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-display text-[28px] md:text-[34px] font-extrabold text-brand-navy tabular-nums">
                {metric.value}
              </span>
              <span className="font-body text-[14px] leading-5 text-light-on-surface-variant">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CORE SERVICES OVERVIEW */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
                Core Capabilities
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] font-bold text-light-on-surface text-balance">
                11 Specialized Services Under One Roof
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant"
            >
              {(['All', 'Growth & Ads', 'Content & Creative', 'Web & E-Commerce'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selectedServiceCategory === tab}
                    onClick={() => setSelectedServiceCategory(tab)}
                    className={`px-3 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap ${
                      selectedServiceCategory === tab
                        ? 'bg-brand-navy text-on-brand-navy'
                        : 'text-light-on-surface-variant hover:text-brand-navy'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {visibleServices.map((service) => (
              <div
                key={service.id}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-label font-semibold text-light-on-surface-variant">
                    <span>
                      {service.index}. {service.category}
                    </span>
                    <span className="material-symbols-outlined text-[20px] text-brand-navy" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">
                    {service.name}
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-gutter-sm border-t border-light-surface-container flex items-center justify-between gap-2">
                  <span className="font-body text-[13px] font-medium text-brand-green">
                    {service.outcomeMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChoosePackage(service.name)}
                    className="font-label text-[13px] font-semibold text-brand-navy hover:underline whitespace-nowrap shrink-0"
                  >
                    Enquire →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors"
            >
              <span>View All 11 Services & Deliverables</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* PROOF OF IMPACT (CASE STUDIES + TESTIMONIALS ADJACENT) */}
      <section className="py-section-sm md:py-section-lg bg-light-surface border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
                Verified Outcomes
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] font-bold text-light-on-surface text-balance">
                Recent Client Results Across Search, Video & Commerce
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="font-label text-[14px] font-semibold text-brand-navy hover:underline whitespace-nowrap self-start md:self-auto"
            >
              Browse All Case Studies →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            {CASE_STUDIES.slice(0, 2).map((study) => (
              <article
                key={study.id}
                className="rounded-xl border border-light-outline-variant bg-light-background overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={study.image || IMAGES.WORK_ECOMMERCE}
                    alt={`${study.client} campaign showcase`}
                    className="w-full h-full object-cover"
                    fallbackTitle={study.client}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-body text-light-on-surface-variant">
                      <span>{study.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.timeframe}</span>
                    </div>
                    <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">
                      {study.client}: {study.headline}
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                    {study.results.map((res) => (
                      <div key={res.label} className="flex flex-col">
                        <span className="font-display text-[20px] font-extrabold text-brand-navy tabular-nums">
                          {res.value}
                        </span>
                        <span className="font-body text-[12px] text-light-on-surface-variant">
                          {res.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Client Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-2">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <p className="font-body text-[15px] leading-6 text-light-on-surface">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="text-[13px] font-label text-light-on-surface-variant">
                  <strong className="text-brand-navy font-semibold">{item.name}</strong>
                  {' · '}
                  <span>
                    {item.role}, {item.organization}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION (#packages) */}
      <section id="packages" className="py-section-sm md:py-section-lg bg-light-background scroll-mt-24">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
                Transparent Retainers
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] font-bold text-light-on-surface text-balance">
                Digital Marketing Packages Designed for Every Stage
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div className="inline-flex items-center p-1 rounded-md bg-light-surface-container border border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors ${
                    billingCycle === 'monthly'
                      ? 'bg-brand-navy text-on-brand-navy'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('quarterly')}
                  className={`px-3 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors ${
                    billingCycle === 'quarterly'
                      ? 'bg-brand-navy text-on-brand-navy'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  Quarterly (Save 10%)
                </button>
              </div>
              <a
                href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-[13px] font-semibold hover:bg-light-surface-container-low"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  download
                </span>
                <span>Packages PDF</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {PACKAGES.map((pkg) => {
              const price = billingCycle === 'monthly' ? pkg.monthlyInr : pkg.quarterlyInr;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg border ${
                    pkg.featured
                      ? 'bg-brand-navy text-on-brand-navy border-brand-navy shadow-md'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-[22px] font-bold">{pkg.name}</h3>
                      {pkg.featured && (
                        <span className="font-label text-[12px] font-semibold text-brand-yellow">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-body text-[14px] leading-5 ${
                        pkg.featured ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {pkg.audience}
                    </p>
                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="font-display text-[34px] font-extrabold tabular-nums">
                        {price}
                      </span>
                      <span
                        className={`font-body text-[13px] ${
                          pkg.featured ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                        }`}
                      >
                        / month
                      </span>
                    </div>

                    <ul
                      className={`flex flex-col gap-2.5 pt-gutter-md border-t ${
                        pkg.featured ? 'border-dark-outline-variant' : 'border-light-surface-container'
                      }`}
                    >
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 font-body text-[14px] leading-5">
                          <span
                            className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                              pkg.featured ? 'text-brand-yellow' : 'text-brand-green'
                            }`}
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg.serviceOption)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-gutter-md py-3 rounded-md font-label text-[14px] font-semibold transition-colors ${
                      pkg.featured
                        ? 'bg-brand-green text-on-brand-green hover:bg-light-secondary'
                        : 'bg-brand-navy text-on-brand-navy hover:bg-light-primary'
                    }`}
                  >
                    <span>Choose {pkg.name}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CONSULTATION BANNER */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-[26px] md:text-[32px] font-bold text-on-navy-deep text-balance">
              Ready to Build a Predictable Digital Pipeline?
            </h2>
            <p className="font-body text-[15px] text-dark-on-surface-variant">
              Book a free 30-minute strategy consultation or download our agency brochure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-gutter-lg py-3 rounded-md bg-brand-green text-on-brand-green font-label text-[15px] font-semibold hover:bg-light-secondary transition-colors whitespace-nowrap"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
