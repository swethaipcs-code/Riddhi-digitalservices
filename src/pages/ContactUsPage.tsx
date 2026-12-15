import React, { useEffect, useState } from 'react';
import { RIDDHI_CONFIG, SERVICES } from '../data/agencyData';

interface ContactUsPageProps {
  preselectedService?: string;
}

interface SubmittedEnquiry {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  submittedAt: string;
}

const STORAGE_KEY = 'riddhi_consultation_enquiries';

export function ContactUsPage({ preselectedService = '' }: ContactUsPageProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedEnquiry | null>(null);
  const [savedEnquiries, setSavedEnquiries] = useState<SubmittedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!service) {
      nextErrors.service = 'Please select a required service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: SubmittedEnquiry = {
      id: `ENQ-${Date.now()}`,
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service,
      budget,
      details: details.trim(),
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const updated = [record, ...savedEnquiries].slice(0, 5);
    setSavedEnquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedRecord(record);
    setFullName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setService('');
    setBudget('');
    setDetails('');
    setErrors({});
  };

  const buildWhatsAppSummaryUrl = (record: SubmittedEnquiry) => {
    const text = [
      `Hi RIDDHI DIGITAL SERVICES, I submitted a consultation enquiry:`,
      `Name: ${record.fullName}`,
      record.company ? `Business: ${record.company}` : '',
      `Service: ${record.service}`,
      record.budget ? `Budget: ${record.budget}` : '',
      `Email: ${record.email}`,
      `Phone: ${record.phone}`,
      record.details ? `Details: ${record.details}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${RIDDHI_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div>
      {/* Page Banner (Faithful reproduction of Contact_Us.html) */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <span className="font-label text-[12px] leading-4 uppercase tracking-wider font-semibold text-brand-yellow">
              Get in Touch
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[52px] md:leading-[58px] font-extrabold tracking-tight text-on-navy-deep text-balance">
              Let&apos;s Build Something Great Together.
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-dark-on-surface-variant max-w-prose">
              Ready to grow your business online? Let&apos;s discuss your goals and create a
              digital strategy that works for you.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Form & Contact Details */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-on-surface mb-gutter-lg">
              Request Your Free Consultation
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  />
                  {errors.fullName && (
                    <span className="font-body text-[12px] text-light-error">{errors.fullName}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Company / Business Name
                  </span>
                  <input
                    type="text"
                    name="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your business name"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Email Address *
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  />
                  {errors.email && (
                    <span className="font-body text-[12px] text-light-error">{errors.email}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Phone / WhatsApp Number *
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 99999 99999"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  />
                  {errors.phone && (
                    <span className="font-body text-[12px] text-light-error">{errors.phone}</span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Required Services *
                  </span>
                  <select
                    name="service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <span className="font-body text-[12px] text-light-error">{errors.service}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Monthly Budget
                  </span>
                  <select
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                  >
                    <option value="">Select monthly budget range</option>
                    <option value="Starter / Flexible">Starter / Flexible</option>
                    <option value="Growth">Growth</option>
                    <option value="Scale / Enterprise">Scale / Enterprise</option>
                    <option value="Custom Project">Custom One-Time Project</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Project Details
                </span>
                <textarea
                  name="details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your business, goals, and timeline..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-[15px] text-light-on-surface focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy"
                />
              </label>

              {submittedRecord && (
                <div
                  role="status"
                  className="rounded-md p-gutter-md text-[14px] leading-6 bg-light-secondary-container text-light-on-secondary-container flex flex-col gap-2"
                >
                  <p className="font-semibold">
                    Thank you, {submittedRecord.fullName}! Your consultation request for{' '}
                    {submittedRecord.service} is ready.
                  </p>
                  <p>
                    Please connect with us on WhatsApp or email {RIDDHI_CONFIG.EMAIL} for
                    immediate scheduling.
                  </p>
                  <div className="pt-1">
                    <a
                      href={buildWhatsAppSummaryUrl(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold hover:bg-light-secondary"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        chat
                      </span>
                      <span>Send Request via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-[15px] font-semibold shadow-sm hover:bg-light-secondary transition-colors"
              >
                <span>Get Free Consultation</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
              </button>
            </form>

            {savedEnquiries.length > 0 && (
              <div className="mt-gutter-lg pt-gutter-lg border-t border-light-surface-container flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface-variant">
                    Your Recent Requests ({savedEnquiries.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedEnquiries([]);
                      setSubmittedRecord(null);
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-brand-navy underline"
                  >
                    Clear History
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {savedEnquiries.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="text-[13px] font-body text-light-on-surface-variant flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-light-surface-container last:border-b-0"
                    >
                      <span>
                        <strong className="text-light-on-surface">{item.service}</strong> ·{' '}
                        {item.fullName}
                      </span>
                      <span className="tabular-nums">{item.submittedAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-brand-navy text-on-brand-navy rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-[26px] leading-[32px] font-bold text-on-brand-navy">
                Direct Contact
              </h2>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                    mail
                  </span>
                  <div>
                    <p className="font-label text-[12px] font-semibold text-dark-on-surface-variant">
                      Email
                    </p>
                    <a
                      href={`mailto:${RIDDHI_CONFIG.EMAIL}`}
                      className="font-title text-[16px] font-semibold text-on-brand-navy hover:text-brand-yellow underline break-all"
                    >
                      {RIDDHI_CONFIG.EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                    chat
                  </span>
                  <div>
                    <p className="font-label text-[12px] font-semibold text-dark-on-surface-variant">
                      WhatsApp
                    </p>
                    <a
                      href={`https://wa.me/${RIDDHI_CONFIG.WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-title text-[16px] font-semibold text-on-brand-navy hover:text-brand-yellow underline"
                    >
                      Chat on WhatsApp ({RIDDHI_CONFIG.WHATSAPP_DISPLAY})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-[12px] font-semibold text-dark-on-surface-variant">
                      Location
                    </p>
                    <p className="font-title text-[16px] font-semibold text-on-brand-navy">
                      {RIDDHI_CONFIG.LOCATION}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-sm">
                <p className="font-label text-[13px] font-semibold text-on-brand-navy">Follow Us</p>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {RIDDHI_CONFIG.SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-gutter-md py-1.5 rounded-md bg-navy-deep text-on-navy-deep font-label text-[12px] font-semibold hover:bg-brand-green transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-headline text-[18px] leading-[26px] font-bold text-light-on-surface">
                Need Our Brochure or Packages?
              </h3>
              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <a
                  href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-brand-navy text-on-brand-navy font-label text-[13px] font-semibold hover:bg-light-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    download
                  </span>
                  <span>Company Brochure</span>
                </a>
                <a
                  href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-[13px] font-semibold hover:bg-light-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    download
                  </span>
                  <span>Packages PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
