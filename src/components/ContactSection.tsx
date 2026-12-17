import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  PRICING_TIERS,
  STUDIO_EMAIL,
} from '../data/studioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedTier?: string;
  preselectedCategory?: string;
  compact?: boolean;
}

const BUSINESS_TYPES = [
  'Restaurant',
  'Cafe / Bakery',
  'Local Business',
  'Online Store',
  'Personal Brand',
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({
  preselectedTier,
  preselectedCategory,
  compact = false,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState(
    preselectedCategory || 'Restaurant'
  );
  const [selectedTier, setSelectedTier] = useState(
    preselectedTier || 'Signature Studio ($5,400)'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTier) {
      setSelectedTier(preselectedTier);
    }
  }, [preselectedTier]);

  useEffect(() => {
    if (preselectedCategory) {
      const match = BUSINESS_TYPES.find((type) =>
        type.toLowerCase().includes(preselectedCategory.toLowerCase().slice(0, 4))
      );
      if (match) setBusinessType(match);
    }
  }, [preselectedCategory]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name or brand name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 12) {
      nextErrors.message =
        'Share a few details about your goals and timeline (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const whatsappDirectHref = buildWhatsAppUrl(
    `Hello NOVA STUDIO, I'm interested in a ${selectedTier} website for my ${businessType}.`
  );

  return (
    <section
      id="contact-section"
      className={`bg-[#F5EFE6] text-[#09090B] ${
        compact ? 'py-16 sm:py-20' : 'py-24 sm:py-32'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Clear studio invitation & WhatsApp option */}
          <Reveal variant="heading" className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#C2410C]">
                Start a Project
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#09090B] text-balance">
                Ready to build a website your customers remember?
              </h2>
              <p className="text-base text-[#433E39] leading-relaxed">
                Tell us about your restaurant, cafe, local business, online store,
                or personal brand. We reply within one business day with a clear
                scope and timeline.
              </p>
            </div>

            <div className="pt-5 border-t border-[#DED4C5] space-y-5">
              <div>
                <p className="text-xs text-[#6F6860]">Instant Messaging</p>
                <p className="text-sm text-[#09090B] mt-1">
                  Prefer a quick conversation before writing a brief?
                </p>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio mt-3 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#09090B] text-[#F5EFE6] text-sm font-medium hover:bg-[#D14900] hover:shadow-[0_10px_24px_rgba(209,73,0,0.22)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E85D04]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 space-y-1">
                <p className="text-xs text-[#6F6860]">Direct Email</p>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="text-sm font-medium text-[#09090B] hover:text-[#D14900] transition-colors"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="font-display font-mono-tabular text-lg font-semibold text-[#09090B]">
                    24 hrs
                  </p>
                  <p className="text-xs text-[#6F6860]">
                    Typical studio response
                  </p>
                </div>
                <div>
                  <p className="font-display font-mono-tabular text-lg font-semibold text-[#09090B]">
                    2–6 wks
                  </p>
                  <p className="text-xs text-[#6F6860]">
                    Concept to live launch
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right column: Clean validated form */}
          <Reveal delayMs={100} className="lg:col-span-7 bg-[#09090B] text-[#F5EFE6] rounded-3xl border border-black/15 p-6 sm:p-10 shadow-[0_28px_70px_rgba(9,9,11,0.22)]">
            {submitted ? (
              <div className="py-8 space-y-6">
                <div className="w-12 h-12 rounded-full bg-[#D14900] text-[#FAF6F0] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5EFE6]">
                    Project inquiry received
                  </h3>
                  <p className="text-sm text-[#A39A90] leading-relaxed max-w-lg">
                    Thank you, {name}. We have logged your brief for{' '}
                    <span className="font-medium text-[#F5EFE6]">
                      {businessType}
                    </span>{' '}
                    ({selectedTier}) and will reply to{' '}
                    <span className="font-medium text-[#F5EFE6]">{email}</span>{' '}
                    within one business day.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi NOVA STUDIO, I just sent a project brief from ${name} (${email}) for ${businessType} — ${selectedTier}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm font-medium text-[#F5EFE6] hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#F5EFE6]"
                    >
                      Name or Brand
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Clara Lindqvist / Atelier Noir"
                      className="w-full px-4 py-3 rounded-xl bg-[#141312] border border-white/15 text-sm text-[#F5EFE6] placeholder:text-[#8C837A] focus:outline-none focus:border-[#FF6B1A] focus:ring-1 focus:ring-[#FF6B1A] transition-colors"
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1.5 text-xs text-[#FF8A4C] mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#F5EFE6]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#141312] border border-white/15 text-sm text-[#F5EFE6] placeholder:text-[#8C837A] focus:outline-none focus:border-[#FF6B1A] focus:ring-1 focus:ring-[#FF6B1A] transition-colors"
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-[#FF8A4C] mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-medium text-[#F5EFE6]"
                    >
                      Business Category
                    </label>
                    <select
                      id="contact-category"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#141312] border border-white/15 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#FF6B1A] focus:ring-1 focus:ring-[#FF6B1A] transition-colors"
                    >
                      {BUSINESS_TYPES.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#141312] text-[#F5EFE6]"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-tier"
                      className="block text-xs font-medium text-[#F5EFE6]"
                    >
                      Estimated Package
                    </label>
                    <select
                      id="contact-tier"
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#141312] border border-white/15 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#FF6B1A] focus:ring-1 focus:ring-[#FF6B1A] transition-colors"
                    >
                      {PRICING_TIERS.map((tier) => {
                        const label = `${tier.name} (${tier.price})`;
                        return (
                          <option
                            key={tier.id}
                            value={label}
                            className="bg-[#141312] text-[#F5EFE6]"
                          >
                            {label}
                          </option>
                        );
                      })}
                      <option
                        value="Custom Enterprise Scope"
                        className="bg-[#141312] text-[#F5EFE6]"
                      >
                        Custom Scope
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#F5EFE6]"
                  >
                    Project Goals & Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Describe your business, what your current site lacks, and when you hope to launch..."
                    className="w-full px-4 py-3 rounded-xl bg-[#141312] border border-white/15 text-sm text-[#F5EFE6] placeholder:text-[#8C837A] focus:outline-none focus:border-[#FF6B1A] focus:ring-1 focus:ring-[#FF6B1A] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1.5 text-xs text-[#FF8A4C] mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#A39A90]">
                    No automated spam. Direct response from our design partners.
                  </p>
                  <button
                    type="submit"
                    className="group/btn btn-studio inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D14900] text-[#FAF6F0] text-sm font-medium hover:bg-[#E85D04] hover:shadow-[0_10px_28px_rgba(232,93,4,0.3)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] focus-visible:ring-[#FF6B1A]"
                  >
                    <span>Send Project Brief</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
