import { useState } from 'react';
import { CASE_STUDIES, CaseStudy, IMAGES, PageRoute } from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';

interface OurWorksPageProps {
  onSelectServiceForContact: (serviceName: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function OurWorksPage({ onSelectServiceForContact, onNavigate }: OurWorksPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | CaseStudy['category']
  >('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCategory);

  return (
    <div>
      {/* PAGE BANNER */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <span className="font-label text-[12px] font-semibold tracking-wider text-brand-yellow">
              Our Works & Proof
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[52px] md:leading-[58px] font-extrabold tracking-tight text-on-navy-deep text-balance">
              Campaigns Backed by Real Numbers.
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-dark-on-surface-variant max-w-prose">
              Explore how we help D2C storefronts, healthcare clinics, B2B manufacturers, and
              design studios grow leads and sales.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER & CASE STUDIES */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div
            role="tablist"
            aria-label="Filter case studies by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant self-start"
          >
            {(
              ['All', 'Web & E-Commerce', 'Branding & Video', 'SEO & Local', 'Performance Ads'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-on-brand-navy'
                    : 'text-light-on-surface-variant hover:text-brand-navy'
                }`}
              >
                {cat === 'All' ? 'All Projects' : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col shadow-sm"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={study.image || IMAGES.WORK_ECOMMERCE}
                    alt={`${study.client} case study preview`}
                    className="w-full h-full object-cover"
                    fallbackTitle={study.client}
                  />
                </div>

                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] font-label font-semibold text-light-on-surface-variant">
                      <span className="text-brand-green">{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.timeframe}</span>
                    </div>
                    <h2 className="font-headline text-[22px] leading-[28px] font-bold text-light-on-surface">
                      {study.client}
                    </h2>
                    <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                      {study.headline}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-gutter-md py-gutter-md border-y border-light-surface-container">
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

                  <div className="flex items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-brand-navy hover:underline"
                    >
                      <span>Read Case Breakdown</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        open_in_new
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(study.servicesUsed[0])}
                      className="px-4 py-2 rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold hover:bg-light-secondary transition-colors whitespace-nowrap"
                    >
                      Similar Results
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY DETAIL MODAL */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 bg-navy-deep/70 flex items-center justify-center p-gutter-md"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="bg-light-surface rounded-xl border border-light-outline-variant max-w-2xl w-full max-h-[90vh] overflow-y-auto p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <p className="font-label text-[12px] font-semibold text-brand-green">
                  {activeStudy.category} · {activeStudy.industry} · {activeStudy.timeframe}
                </p>
                <h2
                  id="case-study-modal-title"
                  className="font-headline text-[24px] font-bold text-light-on-surface mt-1"
                >
                  {activeStudy.client}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setActiveStudy(null)}
                className="w-10 h-10 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-[16px] leading-6 font-medium text-light-on-surface">
              {activeStudy.headline}
            </p>

            <div className="grid grid-cols-3 gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              {activeStudy.results.map((res) => (
                <div key={res.label} className="flex flex-col">
                  <span className="font-display text-[22px] font-extrabold text-brand-navy tabular-nums">
                    {res.value}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant">
                    {res.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[16px] font-bold text-light-on-surface">
                The Challenge
              </h3>
              <p className="font-body text-[14px] leading-6 text-light-on-surface-variant">
                {activeStudy.challenge}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[16px] font-bold text-light-on-surface">
                Our Execution
              </h3>
              <p className="font-body text-[14px] leading-6 text-light-on-surface-variant">
                {activeStudy.strategy}
              </p>
            </div>

            <div className="flex flex-col gap-1 pt-2 border-t border-light-surface-container">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Services Deployed: {activeStudy.servicesUsed.join(' · ')}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container-low"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const primaryService = activeStudy.servicesUsed[0];
                  setActiveStudy(null);
                  onSelectServiceForContact(primaryService);
                  onNavigate('contact');
                }}
                className="px-5 py-2 rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold hover:bg-light-secondary"
              >
                Start a Similar Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
