import { useMemo, useState, type FormEvent } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquare,
  Paperclip,
  Search,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  HELP_CATEGORIES,
  HELP_FAQS,
  HELP_GUIDES,
} from '../data/helpCenterData';
import type {
  AppLanguage,
  SupportCategoryId,
  SupportTicket,
} from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import { generateId, type FaqVoteRecord } from '../services/platformStore';
import {
  filterFaqs,
  validateSupportTicket,
  type SupportTicketValidationErrors,
} from '../utils/expeditionsLogic';

interface HelpCenterPageProps {
  language: AppLanguage;
  tickets: SupportTicket[];
  faqVotes: Record<string, FaqVoteRecord>;
  onVoteFaq: (faqId: string, vote: 'helpful' | 'not_helpful') => void;
  onSubmitTicket: (ticket: SupportTicket) => void;
  onReplyTicket: (ticketId: string, body: string) => void;
}

export function HelpCenterPage({
  language,
  tickets,
  faqVotes,
  onVoteFaq,
  onSubmitTicket,
  onReplyTicket,
}: HelpCenterPageProps) {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SupportCategoryId | 'all'>('all');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-create-trip']);

  // Support ticket submission form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [categoryId, setCategoryId] =
    useState<SupportCategoryId>('trip-planning-help');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [ticketErrors, setTicketErrors] =
    useState<SupportTicketValidationErrors>({});
  const [ticketCreatedBanner, setTicketCreatedBanner] = useState<string | null>(null);

  // Follow-up reply inputs keyed by ticketId
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const visibleFaqs = useMemo(
    () => filterFaqs(HELP_FAQS, selectedCategory, searchQuery, language),
    [selectedCategory, searchQuery, language]
  );

  const popularFaqs = useMemo(
    () => HELP_FAQS.filter((item) => item.popular),
    []
  );

  const toggleFaq = (faqId: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(faqId) ? prev.filter((id) => id !== faqId) : [...prev, faqId]
    );
  };

  const openAndScrollToFaq = (faqId: string) => {
    setSelectedCategory('all');
    setSearchQuery('');
    setOpenFaqIds((prev) => (prev.includes(faqId) ? prev : [...prev, faqId]));
    window.requestAnimationFrame(() => {
      document.getElementById(`faq-${faqId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    });
  };

  const handleTicketSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTicketCreatedBanner(null);
    const errors = validateSupportTicket({
      fullName,
      email,
      subject,
      description,
    });
    if (Object.keys(errors).length > 0) {
      setTicketErrors(errors);
      return;
    }
    setTicketErrors({});

    const nowIso = new Date().toISOString();
    const refCode = `ARN-SUP-${String(Date.now()).slice(-4)}`;
    const newTicket: SupportTicket = {
      id: generateId('tkt'),
      referenceCode: refCode,
      fullName: fullName.trim(),
      email: email.trim(),
      categoryId,
      subject: subject.trim(),
      description: description.trim(),
      attachmentName: attachmentName || undefined,
      status: 'open',
      createdAt: nowIso,
      updatedAt: nowIso,
      messages: [
        {
          id: generateId('msg'),
          sender: 'traveler',
          body: description.trim(),
          createdAt: nowIso,
        },
        {
          id: generateId('msg'),
          sender: 'system_note',
          body:
            language === 'id'
              ? `Tiket ${refCode} tercatat di ruang bantuan Anda. Belum ada agen email live yang terhubung—Anda dapat menambahkan catatan lanjutan di bawah ini.`
              : `Ticket ${refCode} logged to your workspace inbox. No external live support desk agent is currently connected; you can manage notes and follow-ups here.`,
          createdAt: nowIso,
        },
      ],
    };

    onSubmitTicket(newTicket);
    setTicketCreatedBanner(refCode);
    setFullName('');
    setEmail('');
    setSubject('');
    setDescription('');
    setAttachmentName('');
  };

  const handlePostReply = (ticketId: string) => {
    const text = (replyDrafts[ticketId] ?? '').trim();
    if (!text) return;
    onReplyTicket(ticketId, text);
    setReplyDrafts((prev) => ({ ...prev, [ticketId]: '' }));
  };

  return (
    <div
      data-testid="help-center-page"
      className="min-h-screen bg-white text-[#071C2C] pt-16 md:pt-20 pb-20"
    >
      {/* Hero Search Header */}
      <div className="bg-[#071C2C] text-white py-12 sm:py-16 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-3">
            {t.help.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">
            {t.help.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E8F0F2]/80 max-w-2xl leading-relaxed">
            {t.help.subtitle}
          </p>

          <div className="mt-7 relative max-w-2xl">
            <Search
              className="w-4 h-4 text-[#071C2C]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.help.searchPlaceholder}
              aria-label={t.help.searchPlaceholder}
              className="w-full min-h-[48px] pl-11 pr-4 py-3 text-sm bg-white text-[#071C2C] border border-white/20 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-10 space-y-14">
        {/* Popular Questions + Quick Support Anchor */}
        <section aria-labelledby="popular-faq-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <h2
              id="popular-faq-heading"
              className="font-display text-2xl sm:text-3xl text-[#071C2C]"
            >
              {t.help.popularTitle}
            </h2>
            <a
              href="#support-ticket-section"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('support-ticket-section')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="min-h-[40px] px-4 py-2 bg-[#071C2C] text-white hover:bg-[#103E57] inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase self-start"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.help.contactTitle}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularFaqs.map((faq) => (
              <button
                key={faq.id}
                type="button"
                onClick={() => openAndScrollToFaq(faq.id)}
                className="text-left border border-[#071C2C]/12 bg-[#E8F0F2]/40 hover:bg-[#E8F0F2] p-4 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <HelpCircle className="w-4 h-4 text-[#103E57]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#071C2C] leading-snug">
                  {language === 'id' ? faq.questionId : faq.question}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* All 9 Help Categories */}
        <section aria-labelledby="help-categories-heading">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2
              id="help-categories-heading"
              className="font-display text-2xl sm:text-3xl text-[#071C2C]"
            >
              {t.help.categoriesTitle} ({HELP_CATEGORIES.length})
            </h2>
            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="text-xs font-semibold tracking-[0.12em] uppercase text-[#103E57] underline cursor-pointer"
              >
                Show All Categories
              </button>
            )}
          </div>

          <div
            data-testid="help-categories-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {HELP_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat.id ? 'all' : cat.id))
                  }
                  aria-pressed={active}
                  className={`text-left p-5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#071C2C] text-white border-[#071C2C]'
                      : 'bg-white text-[#071C2C] border-[#071C2C]/12 hover:border-[#103E57]/45'
                  }`}
                >
                  <h3 className="font-display text-xl">
                    {language === 'id' ? cat.titleId : cat.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                      active ? 'text-[#E8F0F2]/85' : 'text-[#071C2C]/75'
                    }`}
                  >
                    {language === 'id' ? cat.descriptionId : cat.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Expandable FAQ Accordion + Helpful Votes */}
        <section aria-labelledby="faq-accordion-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-4">
            <h2
              id="faq-accordion-heading"
              className="font-display text-2xl sm:text-3xl text-[#071C2C]"
            >
              {t.help.faqTitle} ({visibleFaqs.length})
            </h2>

            {visibleFaqs.length === 0 ? (
              <p className="text-sm text-[#103E57] border border-[#071C2C]/12 p-6">
                No FAQ entries matched your search query. Try clearing the search bar or submit a ticket below.
              </p>
            ) : (
              <div className="border border-[#071C2C]/12 divide-y divide-[#071C2C]/10">
                {visibleFaqs.map((faq) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  const voteState = faqVotes[faq.id] ?? { helpful: 0, notHelpful: 0 };
                  return (
                    <div key={faq.id} id={`faq-${faq.id}`} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-[#E8F0F2]/35 cursor-pointer"
                      >
                        <span className="font-medium text-base text-[#071C2C]">
                          {language === 'id' ? faq.questionId : faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#103E57] shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#103E57] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 space-y-4 border-t border-[#071C2C]/8 pt-4 bg-[#E8F0F2]/20">
                          <p className="text-sm text-[#071C2C]/85 leading-relaxed">
                            {language === 'id' ? faq.answerId : faq.answer}
                          </p>

                          {faq.relatedIds.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="text-[#103E57] font-semibold">
                                Related:
                              </span>
                              {faq.relatedIds.map((relId) => {
                                const rel = HELP_FAQS.find((f) => f.id === relId);
                                if (!rel) return null;
                                return (
                                  <button
                                    key={relId}
                                    type="button"
                                    onClick={() => openAndScrollToFaq(relId)}
                                    className="text-[#103E57] underline hover:text-[#071C2C] cursor-pointer"
                                  >
                                    {language === 'id' ? rel.questionId : rel.question}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="flex items-center gap-3 pt-2">
                            <span className="text-xs text-[#103E57]">
                              Was this helpful?
                            </span>
                            <button
                              type="button"
                              onClick={() => onVoteFaq(faq.id, 'helpful')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border cursor-pointer ${
                                voteState.userVote === 'helpful'
                                  ? 'bg-[#071C2C] text-white border-[#071C2C]'
                                  : 'bg-white text-[#071C2C] border-[#071C2C]/20'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.help.helpful}</span>
                              <span className="tabular-nums opacity-80">
                                ({voteState.helpful})
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onVoteFaq(faq.id, 'not_helpful')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border cursor-pointer ${
                                voteState.userVote === 'not_helpful'
                                  ? 'bg-[#071C2C] text-white border-[#071C2C]'
                                  : 'bg-white text-[#071C2C] border-[#071C2C]/20'
                              }`}
                            >
                              <ThumbsDown className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.help.notHelpful}</span>
                              <span className="tabular-nums opacity-80">
                                ({voteState.notHelpful})
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Frequently Accessed Guides */}
          <aside className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C]">
              {t.help.guidesTitle}
            </h2>
            <div className="space-y-4">
              {HELP_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  className="border border-[#071C2C]/12 p-5 bg-[#E8F0F2]/30 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <BookOpen
                      className="w-4 h-4 text-[#103E57] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg text-[#071C2C]">
                      {language === 'id' ? guide.titleId : guide.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#103E57]">
                    {language === 'id' ? guide.summaryId : guide.summary}
                  </p>
                  <ol className="text-xs text-[#071C2C]/85 space-y-1.5 list-decimal pl-4">
                    {(language === 'id' ? guide.stepsId : guide.steps).map((st) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </aside>
        </section>

        {/* Contact Support & Ticket Management */}
        <section
          id="support-ticket-section"
          className="pt-10 border-t border-[#071C2C]/15 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-6 bg-[#E8F0F2]/40 border border-[#071C2C]/12 p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C]">
              {t.help.contactTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#103E57] leading-relaxed">
              Submit a ticket for trip planning questions, map issues, or data corrections. Tickets persist inside your inbox on the right.
            </p>

            {ticketCreatedBanner && (
              <div
                role="status"
                data-testid="ticket-created-banner"
                className="bg-[#071C2C] text-white p-4 text-xs sm:text-sm"
              >
                Support Ticket <strong>{ticketCreatedBanner}</strong> has been logged to your ticket inbox.
              </div>
            )}

            <form onSubmit={handleTicketSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ticket-full-name"
                    className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="ticket-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aria Pratama"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#071C2C]/20"
                  />
                  {ticketErrors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                      {ticketErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ticket-email"
                    className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="ticket-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aria@example.com"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#071C2C]/20"
                  />
                  {ticketErrors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                      {ticketErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ticket-category"
                  className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                >
                  Support Category
                </label>
                <select
                  id="ticket-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value as SupportCategoryId)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#071C2C]/20"
                >
                  {HELP_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {language === 'id' ? cat.titleId : cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ticket-subject"
                  className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="ticket-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Question about Raja Ampat ferry timing"
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#071C2C]/20"
                />
                {ticketErrors.subject && (
                  <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                    {ticketErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ticket-description"
                  className="block text-xs font-semibold uppercase text-[#103E57] mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="ticket-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your question or issue clearly..."
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#071C2C]/20"
                />
                {ticketErrors.description && (
                  <p role="alert" className="mt-1 text-xs text-red-700 font-medium">
                    {ticketErrors.description}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ticket-attachment"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#103E57] cursor-pointer"
                >
                  <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {attachmentName
                      ? `Attached file: ${attachmentName}`
                      : 'Optional screenshot/file reference'}
                  </span>
                </label>
                <input
                  id="ticket-attachment"
                  type="file"
                  onChange={(e) =>
                    setAttachmentName(e.target.files?.[0]?.name ?? '')
                  }
                  className="block mt-1.5 text-xs text-[#103E57]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
              >
                {t.help.submitTicketBtn}
              </button>
            </form>
          </div>

          {/* Support Ticket Management Inbox */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C]">
              {t.help.ticketsTitle} ({tickets.length})
            </h2>

            {tickets.length === 0 ? (
              <div className="border border-dashed border-[#071C2C]/20 p-10 text-center text-sm text-[#103E57]">
                You have not submitted any support tickets yet.
              </div>
            ) : (
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    data-testid={`support-ticket-${ticket.referenceCode}`}
                    className="border border-[#071C2C]/15 bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#071C2C]/10">
                      <div>
                        <p className="text-xs font-semibold text-[#103E57] tabular-nums">
                          {ticket.referenceCode} · Status: {ticket.status.toUpperCase()}
                        </p>
                        <h3 className="font-display text-xl text-[#071C2C] mt-0.5">
                          {ticket.subject}
                        </h3>
                      </div>
                      <span className="text-xs text-[#103E57] tabular-nums">
                        {ticket.createdAt.slice(0, 10)}
                      </span>
                    </div>

                    <div className="space-y-2.5 max-h-60 overflow-y-auto">
                      {ticket.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-3 text-xs leading-relaxed ${
                            msg.sender === 'traveler'
                              ? 'bg-[#E8F0F2]/55 text-[#071C2C]'
                              : 'bg-[#071C2C]/5 text-[#103E57]'
                          }`}
                        >
                          <p className="font-semibold uppercase tracking-wider text-[10px] mb-1">
                            {msg.sender === 'traveler' ? ticket.fullName : 'Workspace Note'}
                          </p>
                          <p>{msg.body}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-[#071C2C]/10">
                      <input
                        type="text"
                        value={replyDrafts[ticket.id] ?? ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [ticket.id]: e.target.value,
                          }))
                        }
                        placeholder={t.help.replyPlaceholder}
                        aria-label={`Follow-up reply for ${ticket.subject}`}
                        className="flex-1 min-h-[40px] px-3 py-1.5 text-sm border border-[#071C2C]/20"
                      />
                      <button
                        type="button"
                        onClick={() => handlePostReply(ticket.id)}
                        className="px-4 py-2 bg-[#071C2C] text-white text-xs font-semibold uppercase cursor-pointer"
                      >
                        {t.help.sendReplyBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
