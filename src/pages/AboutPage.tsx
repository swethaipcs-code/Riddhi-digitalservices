import { IMAGES, PageRoute, PERFORMANCE_METRICS, RIDDHI_CONFIG } from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PRINCIPLES = [
  {
    index: '01',
    title: 'Clear Reporting Over Vanity Likes',
    description:
      'Every campaign is measured against calls, form submissions, store purchases, and qualified pipeline—never inflated impression counts.',
  },
  {
    index: '02',
    title: 'Learn • Explore • Grow Philosophy',
    description:
      'We continuously audit audience behavior, test fresh creative formats, and double down on the channels producing real return.',
  },
  {
    index: '03',
    title: 'Creative & Performance Together',
    description:
      'Our graphic designers, video editors, web developers, and ad buyers work as one pod so landing pages and ad creatives never clash.',
  },
  {
    index: '04',
    title: 'Direct Access & Fast Turnarounds',
    description:
      'Dedicated WhatsApp and email communication channels keep campaign launches, seasonal offers, and edits moving without agency delays.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01. Audit & Goal Alignment',
    detail:
      'We review your existing website, Google Business Profile, ad history, and local or national competitors.',
  },
  {
    step: '02. 90-Day Channel Roadmap',
    detail:
      'You receive a plain-language plan specifying monthly deliverables, ad budget allocation, and target lead benchmarks.',
  },
  {
    step: '03. Production & Launch',
    detail:
      'Our studio produces your reels, graphics, search copy, and tracking setup, launching campaigns cleanly.',
  },
  {
    step: '04. Optimize & Scale',
    detail:
      'Weekly bid, keyword, and creative refinements shift budget toward top-performing audiences every month.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* PAGE BANNER */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <span className="font-label text-[12px] font-semibold tracking-wider text-brand-yellow">
              About Us
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[52px] md:leading-[58px] font-extrabold tracking-tight text-on-navy-deep text-balance">
              Learn, Explore & Grow With a Dedicated Digital Partner.
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-dark-on-surface-variant max-w-prose">
              {RIDDHI_CONFIG.COMPANY_NAME} helps businesses across India build credible online
              brands, attract high-intent customers, and scale revenue sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* STORY & TEAM PHOTO */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface shadow-sm">
              <ResilientImage
                src={IMAGES.ABOUT_TEAM}
                alt="RIDDHI DIGITAL SERVICES strategists reviewing brand guidelines and analytics"
                className="w-full h-full min-h-[280px] object-cover"
                fallbackTitle="Our Studio Team"
                fallbackIcon="diversity_3"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center gap-gutter-md">
            <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
              Who We Are
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] font-bold text-light-on-surface text-balance">
              Practical Strategy Meets Everyday Creative Execution.
            </h2>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
              Too many businesses invest in fragmented freelancers—one person for logos, another for
              Reels, and someone else running ads—resulting in disconnected messaging and wasted
              budget.
            </p>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
              We built {RIDDHI_CONFIG.COMPANY_NAME} as an integrated growth studio where brand
              identity, search optimization, paid advertising, web engineering, and short-form
              video production operate together with one shared goal: measurable client ROI.
            </p>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              {PERFORMANCE_METRICS.slice(0, 2).map((m) => (
                <div key={m.label} className="flex flex-col">
                  <span className="font-display text-[28px] font-extrabold text-brand-navy tabular-nums">
                    {m.value}
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section className="py-section-sm md:py-section-lg bg-light-surface border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
              How We Work
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] font-bold text-light-on-surface">
              Four Commitments Behind Every Client Account
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-light-outline-variant bg-light-background p-gutter-lg flex flex-col gap-2"
              >
                <span className="font-label text-[13px] font-semibold text-brand-green">
                  {item.index}.
                </span>
                <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-STEP WORKFLOW */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-semibold tracking-wider text-brand-green">
                Onboarding Process
              </span>
              <h2 className="font-headline text-[26px] md:text-[34px] font-bold text-light-on-surface">
                From Discovery Call to Live Campaigns in Days
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-gutter-lg py-3 rounded-md bg-brand-green text-on-brand-green font-label text-[14px] font-semibold hover:bg-light-secondary transition-colors self-start md:self-auto"
            >
              Schedule Free Consultation
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-2"
              >
                <h3 className="font-headline text-[18px] font-bold text-brand-navy">{wf.step}</h3>
                <p className="font-body text-[14px] leading-6 text-light-on-surface-variant">
                  {wf.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
