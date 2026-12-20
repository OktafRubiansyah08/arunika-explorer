import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import type {
  Destination,
  InquiryErrors,
  InquiryFormData,
  InquirySubmission,
} from '../types/expedition';
import {
  MAX_TRAVELERS,
  MIN_TRAVELERS,
  TRAVEL_PREFERENCES_OPTIONS,
  adjustTravelerCount,
  buildInquiryReference,
  buildWhatsAppInquiryUrl,
  formatTravelerLabel,
  togglePreference,
  validateInquiryForm,
} from '../utils/expeditionsLogic';

interface InquirySectionProps {
  destinations: Destination[];
  preselectedDestinationId: string;
}

const FORMSPREE_ENDPOINT = (
  import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
)?.trim();

const WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
  '628110000000';

export function InquirySection({
  destinations,
  preselectedDestinationId,
}: InquirySectionProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    destinationId: preselectedDestinationId || destinations[0]?.id || '',
    departureDate: '',
    returnDate: '',
    travelers: 2,
    preferences: ['Private Yacht / Vessel'],
    message: '',
  });

  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submission, setSubmission] = useState<InquirySubmission | null>(null);

  const clearFieldError = (field: keyof InquiryErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  useEffect(() => {
    if (preselectedDestinationId) {
      setFormData((prev) => ({
        ...prev,
        destinationId: preselectedDestinationId,
      }));
      setSubmission(null);
      clearFieldError('destinationId');
    }
  }, [preselectedDestinationId]);

  const selectedDestinationLabel =
    destinations.find((d) => d.id === formData.destinationId)?.name ??
    'Custom Archipelago Route';

  const whatsappUrl = buildWhatsAppInquiryUrl(
    WHATSAPP_NUMBER,
    formData,
    selectedDestinationLabel
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateInquiryForm(formData, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (FORMSPREE_ENDPOINT) {
      setIsSubmitting(true);
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            destination: selectedDestinationLabel,
            departureDate: formData.departureDate,
            returnDate: formData.returnDate,
            travelers: formData.travelers,
            preferences: formData.preferences.join(', '),
            message: formData.message,
          }),
        });

        if (!response.ok) {
          throw new Error('Inquiry endpoint returned an error.');
        }

        setSubmission({
          mode: 'submitted_backend',
          referenceId: buildInquiryReference(),
          submittedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          data: { ...formData },
          destinationLabel: selectedDestinationLabel,
        });
      } catch {
        setSubmitError(
          'Unable to reach the configured submission endpoint. Please verify VITE_FORMSPREE_ENDPOINT or use the WhatsApp inquiry option below.'
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setSubmission({
      mode: 'preview_only',
      referenceId: buildInquiryReference(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      data: { ...formData },
      destinationLabel: selectedDestinationLabel,
    });
  };

  const handleCopyBrief = async () => {
    if (!submission) return;
    const summaryText = [
      `Destination: ${submission.destinationLabel}`,
      `Name: ${submission.data.fullName} (${submission.data.email})`,
      `Dates: ${submission.data.departureDate} to ${submission.data.returnDate}`,
      `Travelers: ${formatTravelerLabel(submission.data.travelers)}`,
      submission.data.preferences.length > 0
        ? `Preferences: ${submission.data.preferences.join(', ')}`
        : null,
      submission.data.message.trim()
        ? `Notes: ${submission.data.message.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setSubmitError(null);
    setCopiedSummary(false);
    setFormData({
      fullName: '',
      email: '',
      destinationId: destinations[0]?.id || '',
      departureDate: '',
      returnDate: '',
      travelers: 2,
      preferences: ['Private Yacht / Vessel'],
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="bg-[#103E57] text-white py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-3">
            Expedition Inquiry
          </p>
          <h2
            id="inquiry-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] text-balance"
          >
            Begin Planning Your Archipelago Crossing
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#E8F0F2]/85 leading-relaxed">
            Specify your destination, travel dates, party size, and preferences. Connect Formspree via environment configuration for live email delivery, or launch a pre-filled WhatsApp inquiry directly.
          </p>

          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/15 space-y-5 text-sm text-[#E8F0F2]/85">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#D8C5A5]">
                Portfolio Agency Showcase
              </p>
              <p className="mt-1">
                {FORMSPREE_ENDPOINT
                  ? 'Formspree email delivery endpoint is configured.'
                  : 'Formspree endpoint is not configured (VITE_FORMSPREE_ENDPOINT). Form validation and WhatsApp handoff remain active.'}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#D8C5A5]">
                Embarkation Hubs
              </p>
              <p className="mt-1">
                Sorong (SOQ) · Labuan Bajo (LBJ) · Denpasar (DPS) · Matahora (WNI)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white text-[#071C2C] p-5 sm:p-8 lg:p-10 border border-[#071C2C]/10 shadow-xl">
          {submission ? (
            <div
              role="status"
              aria-live="polite"
              data-testid="inquiry-confirmation"
              className="space-y-6 py-2"
            >
              <div className="flex items-start gap-3">
                {submission.mode === 'submitted_backend' ? (
                  <CheckCircle2
                    className="w-6 h-6 text-[#103E57] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="w-6 h-6 text-[#103E57] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#103E57]">
                    {submission.mode === 'submitted_backend'
                      ? `Inquiry Delivered · ${submission.referenceId}`
                      : `Validated Inquiry Brief · ${submission.referenceId}`}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#071C2C]">
                    {submission.mode === 'submitted_backend'
                      ? `Thank you, ${submission.data.fullName}`
                      : `Ready to Send, ${submission.data.fullName}`}
                  </h3>
                </div>
              </div>

              {submission.mode === 'submitted_backend' ? (
                <p className="text-sm text-[#071C2C]/80 leading-relaxed bg-[#E8F0F2]/70 p-4 border border-[#071C2C]/10">
                  Your expedition inquiry was transmitted via the configured Formspree service. No reservation or payment has been processed automatically.
                </p>
              ) : (
                <p className="text-sm text-[#071C2C]/85 leading-relaxed bg-[#E8F0F2]/80 p-4 border border-[#071C2C]/15">
                  <strong>No backend email service is currently connected:</strong> Because{' '}
                  <code>VITE_FORMSPREE_ENDPOINT</code> is not configured in this portfolio deployment, no email was sent. You can send this validated brief directly via WhatsApp or copy it below.
                </p>
              )}

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#071C2C]/10 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#103E57]">
                    Destination
                  </dt>
                  <dd className="mt-1 font-medium text-[#071C2C]">
                    {submission.destinationLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#103E57]">
                    Travel Dates
                  </dt>
                  <dd className="mt-1 font-medium text-[#071C2C] tabular-nums">
                    {submission.data.departureDate} → {submission.data.returnDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#103E57]">
                    Party Size
                  </dt>
                  <dd className="mt-1 font-medium text-[#071C2C] tabular-nums">
                    {formatTravelerLabel(submission.data.travelers)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#103E57]">
                    Contact Email
                  </dt>
                  <dd className="mt-1 font-medium text-[#071C2C] break-all">
                    {submission.data.email}
                  </dd>
                </div>
              </dl>

              {submission.data.preferences.length > 0 && (
                <div className="text-sm">
                  <p className="text-xs uppercase tracking-wider text-[#103E57]">
                    Travel Preferences
                  </p>
                  <p className="mt-1 text-[#071C2C]/85">
                    {submission.data.preferences.join(' · ')}
                  </p>
                </div>
              )}

              {submission.data.message.trim() && (
                <div className="text-sm">
                  <p className="text-xs uppercase tracking-wider text-[#103E57]">
                    Additional Message
                  </p>
                  <p className="mt-1 text-[#071C2C]/80">
                    {submission.data.message}
                  </p>
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppInquiryUrl(
                    WHATSAPP_NUMBER,
                    submission.data,
                    submission.destinationLabel
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="min-h-[44px] inline-flex items-center gap-2 border border-[#071C2C]/25 text-[#071C2C] hover:bg-[#E8F0F2] transition-colors px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copiedSummary ? 'Copied Brief' : 'Copy Brief'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] hover:text-[#071C2C] px-3 py-2 cursor-pointer"
                >
                  Edit or New Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {Object.values(errors).some(Boolean) && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 font-medium"
                >
                  Please review the highlighted fields below before continuing.
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 font-medium"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="inquiry-full-name"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                      clearFieldError('fullName');
                    }}
                    placeholder="Elena Vance"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] placeholder:text-[#103E57]/45 focus:outline-none focus:border-[#071C2C] transition-colors"
                  />
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                      clearFieldError('email');
                    }}
                    placeholder="elena@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] placeholder:text-[#103E57]/45 focus:outline-none focus:border-[#071C2C] transition-colors"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="inquiry-destination"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Destination <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="inquiry-destination"
                    name="destinationId"
                    required
                    value={formData.destinationId}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, destinationId: e.target.value }));
                      clearFieldError('destinationId');
                    }}
                    aria-invalid={Boolean(errors.destinationId)}
                    aria-describedby={
                      errors.destinationId ? 'error-destination' : undefined
                    }
                    className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C] transition-colors"
                  >
                    {destinations.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} ({dest.province})
                      </option>
                    ))}
                    <option value="custom-archipelago">
                      Custom Multi-Island Route
                    </option>
                  </select>
                  {errors.destinationId && (
                    <p
                      id="error-destination"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.destinationId}
                    </p>
                  )}
                </div>

                <div>
                  <span
                    id="travelers-label"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Number of Travelers
                  </span>
                  <div
                    role="group"
                    aria-labelledby="travelers-label"
                    className="flex items-center justify-between border border-[#071C2C]/20 bg-[#E8F0F2]/40 min-h-[44px]"
                  >
                    <button
                      type="button"
                      aria-label="Decrease number of travelers"
                      disabled={formData.travelers <= MIN_TRAVELERS}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          travelers: adjustTravelerCount(prev.travelers, -1),
                        }))
                      }
                      className="w-11 h-11 inline-flex items-center justify-center text-[#071C2C] hover:bg-[#071C2C] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#071C2C] transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      data-testid="traveler-count"
                      className="px-4 py-2 text-sm font-medium text-[#071C2C] tabular-nums text-center"
                    >
                      {formatTravelerLabel(formData.travelers)}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase number of travelers"
                      disabled={formData.travelers >= MAX_TRAVELERS}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          travelers: adjustTravelerCount(prev.travelers, 1),
                        }))
                      }
                      className="w-11 h-11 inline-flex items-center justify-center text-[#071C2C] hover:bg-[#071C2C] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#071C2C] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {errors.travelers && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                      {errors.travelers}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="inquiry-departure-date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Departure Date <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inquiry-departure-date"
                    name="departureDate"
                    type="date"
                    min={todayIso}
                    required
                    value={formData.departureDate}
                    onChange={(e) => {
                      const nextDep = e.target.value;
                      setFormData((prev) => ({ ...prev, departureDate: nextDep }));
                      clearFieldError('departureDate');
                    }}
                    aria-invalid={Boolean(errors.departureDate)}
                    aria-describedby={
                      errors.departureDate ? 'error-departure-date' : undefined
                    }
                    className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] tabular-nums focus:outline-none focus:border-[#071C2C] transition-colors"
                  />
                  {errors.departureDate && (
                    <p
                      id="error-departure-date"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.departureDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-return-date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                  >
                    Return Date <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inquiry-return-date"
                    name="returnDate"
                    type="date"
                    min={formData.departureDate || todayIso}
                    required
                    value={formData.returnDate}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, returnDate: e.target.value }));
                      clearFieldError('returnDate');
                    }}
                    aria-invalid={Boolean(errors.returnDate)}
                    aria-describedby={
                      errors.returnDate ? 'error-return-date' : undefined
                    }
                    className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] tabular-nums focus:outline-none focus:border-[#071C2C] transition-colors"
                  />
                  {errors.returnDate && (
                    <p
                      id="error-return-date"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.returnDate}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2.5">
                  Travel Preferences
                </span>
                <div
                  role="group"
                  aria-label="Travel Preferences"
                  className="flex flex-wrap gap-2"
                >
                  {TRAVEL_PREFERENCES_OPTIONS.map((pref) => {
                    const selected = formData.preferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            preferences: togglePreference(prev.preferences, pref),
                          }))
                        }
                        className={`min-h-[40px] px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#071C2C] text-white border-[#071C2C]'
                            : 'bg-white text-[#103E57] border-[#071C2C]/20 hover:border-[#071C2C]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
                >
                  Additional Message
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, message: e.target.value }));
                    clearFieldError('message');
                  }}
                  placeholder="Share diving certification levels, vessel interests, or route questions."
                  className="w-full px-4 py-3 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] placeholder:text-[#103E57]/45 focus:outline-none focus:border-[#071C2C] transition-colors resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-inquiry-link"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-[#071C2C]/25 text-[#071C2C] hover:bg-[#E8F0F2] transition-colors px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#103E57]" aria-hidden="true" />
                  <span>Inquire via WhatsApp</span>
                </a>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] bg-[#071C2C] text-white hover:bg-[#103E57] disabled:opacity-60 transition-colors px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57]"
                >
                  {isSubmitting ? 'Submitting...' : 'Validate & Submit Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
