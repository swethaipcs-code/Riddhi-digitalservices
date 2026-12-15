export type PageRoute = 'home' | 'about' | 'services' | 'works' | 'contact';

export const RIDDHI_CONFIG = {
  COMPANY_NAME: 'RIDDHI DIGITAL SERVICES',
  TAGLINE: 'Learn • Explore • Grow',
  BROCHURE_PDF_LINK:
    'https://drive.google.com/file/d/1Tw8zeIfPLwRINwbLhCxZMfCAVZ9SA7E7/view?usp=drive_link',
  PACKAGES_PDF_LINK:
    'https://drive.google.com/file/d/1JtN8V5oO2PBtQkGtlumFi9eTeyyCQhi9/view?usp=drive_link',
  EMAIL: 'riddhidigitalservices@gmail.com',
  WHATSAPP_NUMBER: '919999999999',
  WHATSAPP_DISPLAY: '+91 99999 99999',
  LOCATION: 'India',
  LOGO_URL:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYyMgxNY-TObqgu7m_z7UwXzbhsrbREbNGcFSz8s6TPckbSNgwD4wLjcjuMOwXhjjT-cNAHJkT3CYhm6iDcUIRgNh9bvla8I_8xZfaklOcRdxxu5u0tW9wSM-l5DJ4BcTlOmNThZ9pyZexrWwBr1NGxz9Y_Bye03b6m4IYz4i6_qQW42tNItHP-fWHKTkkSdqwgxI6VI7ePMHYDXjWwW0WNS3_orHecI9gcgOtPMi9F_GD_wuG63a_Eiw',
  SOCIALS: [
    { label: 'Instagram', url: 'https://instagram.com/riddhidigitalservices' },
    { label: 'Facebook', url: 'https://facebook.com/riddhidigitalservices' },
    { label: 'LinkedIn', url: 'https://linkedin.com/company/riddhidigitalservices' },
    { label: 'YouTube', url: 'https://youtube.com/@riddhidigitalservices' },
  ],
};

export const IMAGES = {
  HERO_WORKSPACE: '/src/assets/images/hero_agency_workspace_1797312143143.jpg',
  ABOUT_TEAM: '/src/assets/images/about_team_collaboration_1797312142874.jpg',
  WORK_ECOMMERCE: '/src/assets/images/work_ecommerce_brand_1797312143070.jpg',
  WORK_VIDEO: '/src/assets/images/work_video_production_1797312142901.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: 'Growth & Ads' | 'Content & Creative' | 'Web & E-Commerce';
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
  icon: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    index: '01',
    name: 'Social Media Marketing',
    category: 'Content & Creative',
    summary:
      'Consistent channel calendars, community engagement, and audience growth across Instagram, LinkedIn, and Facebook.',
    deliverables: [
      'Monthly content calendar & copywriting',
      'Carousel, story & static feed production',
      'Hashtag & regional audience targeting',
      'Monthly reach and engagement reporting',
    ],
    outcomeMetric: 'Consistent brand recall & organic reach',
    icon: 'campaign',
  },
  {
    id: 'seo',
    index: '02',
    name: 'SEO',
    category: 'Growth & Ads',
    summary:
      'Technical site audits, keyword architecture, and authority link building designed to capture high-intent search traffic.',
    deliverables: [
      'Technical crawl & Core Web Vitals fixes',
      'On-page schema & commercial keyword mapping',
      'Search Console & ranking diagnostics',
      'High-authority editorial backlink outreach',
    ],
    outcomeMetric: 'Compounding non-paid search leads',
    icon: 'search',
  },
  {
    id: 'google-ads-ppc',
    index: '03',
    name: 'Google Ads / PPC',
    category: 'Growth & Ads',
    summary:
      'Precision search, shopping, and display campaigns structured to reduce wasted ad spend and maximize qualified inquiries.',
    deliverables: [
      'High-intent search & negative keyword sculpting',
      'Conversion tracking & GA4 tag setup',
      'A/B ad copy and landing page alignment',
      'Weekly ROAS and CPA optimization',
    ],
    outcomeMetric: 'Immediate qualified lead velocity',
    icon: 'ads_click',
  },
  {
    id: 'website-design-development',
    index: '04',
    name: 'Website Design & Development',
    category: 'Web & E-Commerce',
    summary:
      'Fast, mobile-responsive websites engineered for clarity, lead capture, and search engine readiness.',
    deliverables: [
      'Custom responsive UI & conversion architecture',
      'Speed optimization & clean semantic markup',
      'WhatsApp, CRM & enquiry form integration',
      'SSL, analytics & launch QA support',
    ],
    outcomeMetric: 'Higher visitor-to-lead conversion',
    icon: 'web',
  },
  {
    id: 'youtube-channel-management',
    index: '05',
    name: 'YouTube Channel Management',
    category: 'Content & Creative',
    summary:
      'End-to-end YouTube optimization covering topic research, high-CTR thumbnails, video SEO, and Shorts distribution.',
    deliverables: [
      'Topic & competitor retention research',
      'Search-optimized titles, tags & descriptions',
      'Custom clickable thumbnail design',
      'Playlist structuring & Shorts repurposing',
    ],
    outcomeMetric: 'Long-term evergreen video discovery',
    icon: 'smart_display',
  },
  {
    id: 'graphic-design-branding',
    index: '06',
    name: 'Graphic Design & Creative Branding',
    category: 'Content & Creative',
    summary:
      'Cohesive visual systems including logos, brand guidelines, pitch decks, packaging, and campaign creative kits.',
    deliverables: [
      'Logo suite, color palette & typography system',
      'Social & print collateral templates',
      'Brochures, menus & sales presentations',
      'Packaging and display creative assets',
    ],
    outcomeMetric: 'Distinctive, trustworthy brand identity',
    icon: 'palette',
  },
  {
    id: 'video-editing-reels',
    index: '07',
    name: 'Video Editing & Reels Creation',
    category: 'Content & Creative',
    summary:
      'Paced short-form vertical reels, product explainers, and motion-tracked captions engineered for watch-time.',
    deliverables: [
      'Instagram Reels & YouTube Shorts editing',
      'Motion graphics, subtitles & sound design',
      'Hook-first pacing & color grading',
      'Ad creative cutdowns in 9:16 and 1:1',
    ],
    outcomeMetric: 'Higher hook retention & shares',
    icon: 'movie_edit',
  },
  {
    id: 'content-marketing',
    index: '08',
    name: 'Content Marketing',
    category: 'Content & Creative',
    summary:
      'Research-backed blog articles, landing copy, case studies, and email sequences that educate buyers and build authority.',
    deliverables: [
      'SEO pillar articles & service page copy',
      'Lead magnets & downloadable guides',
      'Founder thought-leadership posts',
      'Email nurture & newsletter campaigns',
    ],
    outcomeMetric: 'Educated buyers & shorter sales cycles',
    icon: 'edit_note',
  },
  {
    id: 'gbp-optimization',
    index: '09',
    name: 'Google Business Profile Optimization',
    category: 'Growth & Ads',
    summary:
      'Local map pack visibility, service categorization, review workflows, and weekly profile updates for regional businesses.',
    deliverables: [
      'Primary & secondary category optimization',
      'Local citation & NAP consistency audit',
      'Weekly photo, offer & Q&A updates',
      'Review generation & response playbooks',
    ],
    outcomeMetric: 'More local calls & map directions',
    icon: 'storefront',
  },
  {
    id: 'ecommerce-digital-marketing',
    index: '10',
    name: 'E-Commerce Digital Marketing',
    category: 'Web & E-Commerce',
    summary:
      'Full-funnel store growth combining Meta catalog ads, Google Shopping feeds, product page CRO, and retention flows.',
    deliverables: [
      'Product feed & Merchant Center optimization',
      'Meta & Google Shopping ROAS campaigns',
      'Cart abandonment & repeat-order flows',
      'Storefront speed & checkout UX improvements',
    ],
    outcomeMetric: 'Profitable order volume & repeat buyers',
    icon: 'shopping_bag',
  },
  {
    id: 'complete-digital-package',
    index: '11',
    name: 'Complete Digital Marketing Package',
    category: 'Growth & Ads',
    summary:
      'An integrated growth team combining social media, SEO, paid ads, creative production, and web maintenance under one roof.',
    deliverables: [
      'Dedicated strategist & creative pod',
      'Unified SEO, Social & Paid Ads execution',
      'Monthly reels, graphics & landing updates',
      'Live KPI dashboard & monthly review call',
    ],
    outcomeMetric: 'Coordinated multi-channel growth',
    icon: 'hub',
  },
];

export interface PackagePlan {
  id: string;
  name: string;
  serviceOption: string;
  audience: string;
  monthlyInr: string;
  quarterlyInr: string;
  featured?: boolean;
  features: string[];
}

export const PACKAGES: PackagePlan[] = [
  {
    id: 'starter',
    name: 'Starter Presence',
    serviceOption: 'Social Media Marketing',
    audience: 'Local businesses & emerging brands building consistent visibility',
    monthlyInr: '₹15,000',
    quarterlyInr: '₹13,500',
    features: [
      '12 custom social posts & 4 short-form reels / month',
      'Google Business Profile setup & weekly updates',
      'Basic on-page SEO health check',
      'Monthly performance & reach summary',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Accelerator',
    serviceOption: 'Complete Digital Marketing Package',
    audience: 'Growing companies focused on qualified leads and steady ROAS',
    monthlyInr: '₹32,000',
    quarterlyInr: '₹28,500',
    featured: true,
    features: [
      '18 custom creatives + 8 edited Reels / Shorts monthly',
      'Full technical & local SEO management',
      'Google Ads or Meta Ads campaign management',
      'Landing page conversion optimization',
      'Bi-weekly strategy call & live reporting',
    ],
  },
  {
    id: 'scale',
    name: 'Enterprise & E-Commerce Scale',
    serviceOption: 'E-Commerce Digital Marketing',
    audience: 'D2C stores & multi-location brands scaling revenue nationwide',
    monthlyInr: '₹58,000',
    quarterlyInr: '₹52,000',
    features: [
      'Multi-channel Google Shopping, Search & Meta Ads',
      'YouTube channel & high-retention video production',
      'Full website maintenance, CRO & speed sprints',
      'Content marketing & email retention automation',
      'Dedicated account lead & weekly KPI reviews',
    ],
  },
];

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  category: 'SEO & Local' | 'Performance Ads' | 'Branding & Video' | 'Web & E-Commerce';
  headline: string;
  primaryMetric: string;
  timeframe: string;
  image?: string;
  challenge: string;
  strategy: string;
  results: { label: string; value: string }[];
  servicesUsed: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aurora-botanicals',
    client: 'Aurora Botanics India',
    industry: 'D2C Skincare & Wellness',
    category: 'Web & E-Commerce',
    headline: 'Rebuilt product storefronts and scaled Google Shopping & Meta catalog ads.',
    primaryMetric: '3.8x Blended ROAS',
    timeframe: '4 Months',
    image: IMAGES.WORK_ECOMMERCE,
    challenge:
      'High cart abandonment and rising cost-per-purchase on unsegmented broad ad sets.',
    strategy:
      'Redesigned mobile product pages with clear benefit framing, cleaned Google Merchant product feeds, and launched UGC video creative testing.',
    results: [
      { label: 'Blended ROAS', value: '3.8x' },
      { label: 'Monthly Orders', value: '+165%' },
      { label: 'Checkout Conversion', value: '3.4%' },
    ],
    servicesUsed: ['E-Commerce Digital Marketing', 'Website Design & Development'],
  },
  {
    id: 'kaveri-studio-reels',
    client: 'Kaveri Home Interiors',
    industry: 'Architecture & Interior Design',
    category: 'Branding & Video',
    headline: 'Transformed completed site walkthroughs into a high-inbound Reels & YouTube engine.',
    primaryMetric: '1.9M Organic Views',
    timeframe: '6 Months',
    image: IMAGES.WORK_VIDEO,
    challenge:
      'Strong offline portfolio with minimal digital inquiries outside word-of-mouth referrals.',
    strategy:
      'Produced scripted 45-second project walkthrough Reels with motion callouts, paired with YouTube Shorts and a redesigned portfolio inquiry funnel.',
    results: [
      { label: 'Organic Views', value: '1.9M' },
      { label: 'Qualified Consultations', value: '94 / qtr' },
      { label: 'Avg. Watch Retention', value: '68%' },
    ],
    servicesUsed: ['Video Editing & Reels Creation', 'YouTube Channel Management'],
  },
  {
    id: 'medcare-clinics',
    client: 'MedCare Dental & Wellness',
    industry: 'Healthcare Clinics',
    category: 'SEO & Local',
    headline: 'Captured top-3 Google Map Pack rankings across 4 city clinic locations.',
    primaryMetric: '+210% Local Map Calls',
    timeframe: '5 Months',
    image: IMAGES.HERO_WORKSPACE,
    challenge:
      'Inconsistent clinic listings and low non-branded search visibility in high-intent neighborhoods.',
    strategy:
      'Standardized Google Business Profiles, published weekly treatment Q&As, built location-specific service pages, and launched structured review requests.',
    results: [
      { label: 'Inbound Map Calls', value: '+210%' },
      { label: 'Direction Requests', value: '+148%' },
      { label: 'Top-3 Keywords', value: '42 Terms' },
    ],
    servicesUsed: ['Google Business Profile Optimization', 'SEO'],
  },
  {
    id: 'apex-industrial-b2b',
    client: 'Shreeji Precision Components',
    industry: 'B2B Manufacturing',
    category: 'Performance Ads',
    headline: 'Built a dedicated search lead pipeline for industrial OEM buyers across India.',
    primaryMetric: '42% Lower Cost Per Lead',
    timeframe: '90 Days',
    image: IMAGES.ABOUT_TEAM,
    challenge:
      'Generic website traffic without qualified RFQ submissions from procurement managers.',
    strategy:
      'Created exact-match Google Search ad groups by part specification, excluded consumer terms, and routed clicks to a fast RFQ landing page.',
    results: [
      { label: 'Cost Per Lead', value: '-42%' },
      { label: 'Qualified RFQs', value: '64 / mo' },
      { label: 'Search Impression Share', value: '74%' },
    ],
    servicesUsed: ['Google Ads / PPC', 'Website Design & Development'],
  },
];

export const PERFORMANCE_METRICS = [
  { value: '120+', label: 'Businesses Supported Across India' },
  { value: '3.4x', label: 'Average Paid Campaign ROAS' },
  { value: '11', label: 'Specialized Digital Services' },
  { value: '98%', label: 'Client Retention Over 12 Months' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Before working with RIDDHI DIGITAL SERVICES, our Google Ads spent budget on irrelevant clicks. Within 90 days they restructured our search campaigns and landing page, cutting our cost per lead by 42% while doubling qualified B2B inquiries.',
    name: 'Rajesh Kulkarni',
    role: 'Director',
    organization: 'Shreeji Precision Components',
  },
  {
    quote:
      'Their team brought real discipline to our Reels and YouTube presence. Every video had a clear script and call to action, helping us book 94 home-interior consultations in a single quarter.',
    name: 'Ananya Deshmukh',
    role: 'Co-Founder',
    organization: 'Kaveri Home Interiors',
  },
];
