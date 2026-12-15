import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Check,
  MapPin,
  Phone,
  X,
  ArrowRight,
  Layers,
  Send,
  Award,
  Users,
} from 'lucide-react';
import {
  Lang,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
  SERVICES,
  ServiceId,
  ServiceItem,
  SITE_COPY,
} from '../data/sinanData';
import { ServiceIcon } from './ServiceIcon';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const ModalShell: React.FC<BaseModalProps> = ({
  open,
  onClose,
  title,
  children,
  maxWidth = 'max-w-xl',
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A040A]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FBF6EF] text-[#2B0A12] border border-[#C89B48]/40 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#2E0913] text-[#FAF6F0] border-b border-[#C89B48]/35">
          <h3 className="font-display italic text-xl font-semibold text-[#E8CA8C] pr-4">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#FAF6F0]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const buildTelegramUrl = (message: string) =>
  `https://t.me/sinan500?text=${encodeURIComponent(message)}`;

/* -------------------------------------------------------------------------- */
/* 1. Quote Request Modal                                                     */
/* -------------------------------------------------------------------------- */

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialServiceId?: ServiceId;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  open,
  onClose,
  lang,
  initialServiceId = 'printing-services',
}) => {
  const [serviceId, setServiceId] = useState<ServiceId>(initialServiceId);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryChannel, setDeliveryChannel] = useState<'pickup' | 'telegram'>('telegram');
  const [quantity, setQuantity] = useState('100');
  const [finish, setFinish] = useState('matte');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);
  const telegramAnchorRef = React.useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) {
      setServiceId(initialServiceId);
      setError('');
      setSubmittedRef(null);
      setSubmittedMessage('');
      setCopiedMsg(false);
    }
  }, [open, initialServiceId]);

  const getFinishLabel = (val: string) => {
    switch (val) {
      case 'matte':
        return 'Full-Color Document & Brochure Print';
      case 'canon':
        return 'Black & White Print / Photocopy';
      case 'banner':
        return 'Indoor / Outdoor Banner Print';
      case 'digital':
        return 'Digital Design Only (Free Revisions)';
      default:
        return val;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError(
        lang === 'en'
          ? 'Please enter your name or organization.'
          : 'እባክዎ ስምዎን ወይም የድርጅትዎን ስም ያስገቡ።'
      );
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/[^0-9+]/g, '').length < 7) {
      setError(
        lang === 'en'
          ? 'Please provide a valid phone number.'
          : 'እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።'
      );
      return;
    }

    const refNum = `SIN-${Math.floor(100000 + Math.random() * 900000)}`;
    const serviceTitle = SERVICES.find((s) => s.id === serviceId)?.title.en ?? serviceId;
    const deliveryLabel =
      deliveryChannel === 'telegram'
        ? 'Remote Digital via Telegram (@sinan500)'
        : 'Dilla Print Shop Pickup';

    const messageText = [
      `Hello Sinan Graphics (@sinan500),`,
      `New Quote Request [${refNum}]`,
      `• Service: ${serviceTitle}`,
      `• Format: ${getFinishLabel(finish)}`,
      `• Quantity: ${quantity || '1'}`,
      `• Delivery: ${deliveryLabel}`,
      `• Client: ${trimmedName}`,
      `• Phone: ${trimmedPhone}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setError('');
    setSubmittedRef(refNum);
    setSubmittedMessage(messageText);

    if (telegramAnchorRef.current) {
      telegramAnchorRef.current.href = buildTelegramUrl(messageText);
      telegramAnchorRef.current.click();
    }
  };

  const copyQuoteMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted context
    }
  };

  const telegramUrl = buildTelegramUrl(submittedMessage);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={lang === 'en' ? 'Request a Quote via Telegram' : 'በቴሌግራም የዋጋ ጥያቄ ይላኩ'}
    >
      <a
        ref={telegramAnchorRef}
        href="https://t.me/sinan500"
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      >
        Open Telegram
      </a>

      {submittedRef ? (
        <div className="py-4 text-center space-y-4">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#360B17] text-[#E8CA8C] flex items-center justify-center">
            <Send className="w-7 h-7" />
          </div>
          <h4 className="font-display text-2xl font-semibold text-[#2B0A12]">
            {lang === 'en' ? 'Ready to Send on Telegram' : 'በቴሌግራም ለመላክ ዝግጁ ነው'}
          </h4>
          <p className="text-sm text-[#5C3B42] max-w-md mx-auto leading-relaxed">
            {lang === 'en'
              ? `Your quote (${submittedRef}) is formatted for @sinan500. Click below to open Telegram and hit send—you can also attach artwork or logos in the chat.`
              : `የዋጋ ጥያቄዎ (${submittedRef}) ለ @sinan500 ተዘጋጅቷል። ቴሌግራምን ለመክፈት እና ለመላክ ከታች ያለውን ቁልፍ ይጫኑ።`}
          </p>

          <pre className="text-left text-xs bg-[#EFE2D2] border border-[#C89B48]/40 rounded-xl p-3.5 text-[#2B0A12] whitespace-pre-wrap font-sans leading-relaxed">
            {submittedMessage}
          </pre>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full gold-pill-btn text-[#2B0A12] text-sm font-bold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'en' ? 'Open Telegram (@sinan500)' : 'ቴሌግራምን ክፈት (@sinan500)'}</span>
            </a>

            <button
              type="button"
              onClick={copyQuoteMessage}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C89B48]/50 text-xs font-semibold text-[#360B17] hover:bg-[#EFE2D2] transition-colors cursor-pointer"
            >
              {copiedMsg ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copiedMsg
                  ? lang === 'en'
                    ? 'Copied!'
                    : 'ተቀድቷል!'
                  : lang === 'en'
                  ? 'Copy Message'
                  : 'መልዕክቱን ቅዳ'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Service Category' : 'የአገልግሎት አይነት'}
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value as ServiceId)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.title[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Quantity / Copies' : 'ብዛት'}
              </label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm tabular-nums text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Full Name / Organization *' : 'ሙሉ ስም / ድርጅት *'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'e.g. Abebe Kebede' : 'ምሳሌ፡ አበበ ከበደ'}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Phone Number *' : 'ስልክ ቁጥር *'}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+251 936 133 997"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm tabular-nums text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Service Delivery' : 'የአገልግሎት አሰጣጥ'}
              </label>
              <select
                value={deliveryChannel}
                onChange={(e) => setDeliveryChannel(e.target.value as 'pickup' | 'telegram')}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              >
                <option value="pickup">
                  {lang === 'en' ? 'Dilla Print Shop Pickup' : 'ዲላ ማተሚያ ቤት መውሰድ'}
                </option>
                <option value="telegram">
                  {lang === 'en'
                    ? 'Remote Digital via Telegram (@sinan500)'
                    : 'በቴሌግራም የርቀት አገልግሎት (@sinan500)'}
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
                {lang === 'en' ? 'Print / Design Format' : 'የህትመት / የዲዛይን አይነት'}
              </label>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              >
                <option value="matte">
                  {lang === 'en' ? 'Full-Color Document & Brochure Print' : 'ባለሙሉ ቀለም ሰነድ እና ብሮሹር ህትመት'}
                </option>
                <option value="canon">
                  {lang === 'en' ? 'Black & White Print / Photocopy' : 'ጥቁር እና ነጭ ህትመት / ፎቶኮፒ'}
                </option>
                <option value="banner">
                  {lang === 'en' ? 'Indoor / Outdoor Banner Print' : 'የውስጥ / የውጭ ባነር ህትመት'}
                </option>
                <option value="digital">
                  {lang === 'en' ? 'Digital Design Only (Free Revisions)' : 'ዲጂታል ዲዛይን ብቻ (ነጻ ማስተካከያ)'}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4E2A32] mb-1.5">
              {lang === 'en' ? 'Dimensions, Brand Colors & Notes' : 'መጠን፣ የብራንድ ቀለም እና ዝርዝሮች'}
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Share text, preferred fonts, brand colors, banner dimensions, or deadline...'
                  : 'ጽሁፍ፣ የሚፈልጉትን ቀለም፣ የባነር መጠን ወይም የማስረከቢያ ጊዜ ይግለጹ...'
              }
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-[#8B1A2B] bg-[#8B1A2B]/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#5C3B42] hover:text-[#2B0A12] cursor-pointer"
            >
              {lang === 'en' ? 'Cancel' : 'ሰርዝ'}
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1120] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#E8CA8C]" />
              <span>{lang === 'en' ? 'Send via Telegram (@sinan500)' : 'በቴሌግራም ላክ (@sinan500)'}</span>
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Service Detail Modal                                                    */
/* -------------------------------------------------------------------------- */

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  lang: Lang;
  onRequestQuote: (serviceId: ServiceId) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  lang,
  onRequestQuote,
}) => {
  if (!service) return null;

  return (
    <ModalShell open={!!service} onClose={onClose} title={service.title[lang]}>
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-[#360B17] text-[#E8CA8C] flex items-center justify-center shrink-0">
            <ServiceIcon id={service.id} className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#9E7328]">{service.subtitle[lang]}</p>
            <p className="mt-1.5 text-sm text-[#4E2A32] leading-relaxed">
              {service.description[lang]}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/30 text-xs font-semibold text-[#360B17]">
          <Clock className="w-4 h-4 text-[#9E7328]" />
          <span>
            {lang === 'en' ? 'Turnaround & Availability:' : 'የአገልግሎት ጊዜ:'}{' '}
            {service.turnaround[lang]}
          </span>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#63192D] mb-2.5">
            {lang === 'en' ? 'Included Capabilities' : 'የተካተቱ አገልግሎቶች'}
          </h4>
          <ul className="space-y-2">
            {service.specs[lang].map((spec, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#360B17]">
                <CheckCircle2 className="w-4 h-4 text-[#9E7328] mt-0.5 shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#5C3B42] hover:text-[#2B0A12] cursor-pointer"
          >
            {lang === 'en' ? 'Close' : 'ዝጋ'}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(service.id);
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full gold-pill-btn text-[#2B0A12] text-sm font-semibold cursor-pointer"
          >
            <span>{SITE_COPY.hero.getQuote[lang]}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Portfolio Lightbox & Full Gallery Modal                                 */
/* -------------------------------------------------------------------------- */

interface PortfolioModalProps {
  open: boolean;
  selectedItem: PortfolioItem | null;
  onSelectItem: (item: PortfolioItem | null) => void;
  onClose: () => void;
  lang: Lang;
  onRequestQuote: (serviceId: ServiceId) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  open,
  selectedItem,
  onSelectItem,
  onClose,
  lang,
  onRequestQuote,
}) => {
  const [filter, setFilter] = useState<PortfolioCategory>('all');

  const filtered =
    filter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={
        selectedItem
          ? selectedItem.title[lang]
          : SITE_COPY.sections.ourPortfolio[lang]
      }
      maxWidth="max-w-4xl"
    >
      {selectedItem ? (
        <div className="space-y-5">
          <div
            className={`overflow-hidden rounded-xl border border-[#C89B48]/35 ${
              selectedItem.fit === 'contain' ? 'bg-[#DDE0E5]' : 'bg-[#24060E]'
            }`}
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.title[lang]}
              referrerPolicy="no-referrer"
              className={`w-full max-h-[440px] ${
                selectedItem.fit === 'contain' ? 'object-contain mx-auto' : 'object-cover'
              }`}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9E7328]">
                <span>{selectedItem.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.client[lang]}</span>
              </div>
              <p className="text-sm text-[#4E2A32]">{selectedItem.specs[lang]}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectItem(null)}
                className="px-4 py-2 rounded-full border border-[#C89B48]/50 text-xs font-semibold text-[#360B17] hover:bg-[#EFE2D2] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'All Projects' : 'ሁሉንም ስራዎች ይመልከቱ'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(selectedItem.serviceId);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-xs font-semibold hover:bg-[#4A1120] transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'Order Similar Print' : 'ተመሳሳይ ይዘዙ'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8CA8C]" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#5C3B42]">
              {SITE_COPY.sections.portfolioSub[lang]}
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE2D2] border border-[#C89B48]/25">
              {(
                [
                  { id: 'all', en: 'All', am: 'ሁሉም' },
                  { id: 'branding', en: 'Branding', am: 'ብራንዲንግ' },
                  { id: 'print', en: 'Print', am: 'ህትመት' },
                  { id: 'banners', en: 'Banners', am: 'ባነር' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#360B17] text-[#FAF6F0]'
                      : 'text-[#4E2A32] hover:text-[#2B0A12]'
                  }`}
                >
                  {tab[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group text-left rounded-xl overflow-hidden bg-white border border-[#C89B48]/30 hover:border-[#9E7328] transition-all cursor-pointer"
              >
                <div
                  className={`aspect-[16/10] overflow-hidden ${
                    item.fit === 'contain' ? 'bg-[#DDE0E5]' : 'bg-[#2E0913]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                      item.fit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-medium text-[#9E7328]">
                    {item.categoryLabel[lang]}
                  </p>
                  <h4 className="mt-0.5 text-sm font-semibold text-[#2B0A12] line-clamp-1">
                    {item.title[lang]}
                  </h4>
                  <p className="mt-1 text-xs text-[#5C3B42] line-clamp-1">
                    {item.client[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </ModalShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Company Profile & About Modal                                           */
/* -------------------------------------------------------------------------- */

export const AboutModal: React.FC<{
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onContact: () => void;
}> = ({ open, onClose, lang, onContact }) => {
  const profile = SITE_COPY.companyProfile;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={SITE_COPY.sections.aboutTitle[lang]}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="overflow-hidden rounded-xl border border-[#C89B48]/35">
          <img
            src="./assets/images/about_storefront.png"
            alt="Sinan Graphics and Printing Press in Dilla, Ethiopia"
            referrerPolicy="no-referrer"
            className="w-full h-44 object-cover"
          />
        </div>

        <p className="text-sm text-[#4E2A32] leading-relaxed">
          {SITE_COPY.sections.aboutBody[lang]}
        </p>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/30">
            <h4 className="font-display italic text-base font-semibold text-[#360B17]">
              {profile.visionTitle[lang]}
            </h4>
            <p className="mt-1.5 text-xs text-[#4E2A32] leading-relaxed">
              {profile.vision[lang]}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/30">
            <h4 className="font-display italic text-base font-semibold text-[#360B17]">
              {profile.missionTitle[lang]}
            </h4>
            <p className="mt-1.5 text-xs text-[#4E2A32] leading-relaxed">
              {profile.mission[lang]}
            </p>
          </div>
        </div>

        {/* 7 Core Values */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#360B17] mb-2.5">
            <Award className="w-4 h-4 text-[#9E7328]" />
            <span>{profile.valuesTitle[lang]}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {profile.values[lang].map((val, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 rounded-lg bg-[#EFE2D2]/70 border border-[#C89B48]/25"
              >
                <span className="block text-xs font-bold text-[#360B17]">{val.name}</span>
                <span className="block text-[11px] text-[#5C3B42] mt-0.5">{val.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Target Market & Working Hours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-3.5 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/25">
            <div className="flex items-center gap-2 text-xs font-bold text-[#360B17]">
              <Users className="w-4 h-4 text-[#9E7328]" />
              <span>{profile.segmentsTitle[lang]}</span>
            </div>
            <p className="mt-1.5 text-xs text-[#5C3B42] leading-relaxed">
              {profile.segments[lang].join(' · ')}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/25">
            <div className="flex items-center gap-2 text-xs font-bold text-[#360B17]">
              <Clock className="w-4 h-4 text-[#9E7328]" />
              <span>{lang === 'en' ? 'Working Hours (7 Days)' : 'የስራ ሰዓት (7 ቀናት)'}</span>
            </div>
            <p className="mt-1.5 text-xs text-[#5C3B42] leading-relaxed">
              {SITE_COPY.contactInfo.hours[lang]}
            </p>
            <p className="mt-1 text-xs font-medium text-[#360B17]">
              <Layers className="w-3.5 h-3.5 inline mr-1 text-[#9E7328]" />
              {lang === 'en' ? 'Cooperative Business · Dilla, Ethiopia' : 'የህብረት ስራ ማህበር · ዲላ፣ ኢትዮጵያ'}
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onContact();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1120] transition-colors cursor-pointer"
          >
            <span>{SITE_COPY.sections.contactUs[lang]}</span>
            <ArrowRight className="w-4 h-4 text-[#E8CA8C]" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Contact Modal                                                           */
/* -------------------------------------------------------------------------- */

export const ContactModal: React.FC<{
  open: boolean;
  onClose: () => void;
  lang: Lang;
}> = ({ open, onClose, lang }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentMessage, setSentMessage] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const contactTelegramRef = React.useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) {
      setError('');
      setSentMessage('');
      setCopiedMsg(false);
    }
  }, [open]);

  const copyPhone = async (num: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // Clipboard blocked in sandbox fallback: ignore silently
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError(
        lang === 'en'
          ? 'Please complete your name, phone or Telegram handle, and message.'
          : 'እባክዎ ስምዎን፣ ስልክ ወይም ቴሌግራም እና መልዕክትዎን ያስገቡ።'
      );
      return;
    }

    const formatted = [
      'Hello Sinan Graphics (@sinan500),',
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    setError('');
    setSentMessage(formatted);

    if (contactTelegramRef.current) {
      contactTelegramRef.current.href = buildTelegramUrl(formatted);
      contactTelegramRef.current.click();
    }
  };

  const copyContactMessage = async () => {
    if (!sentMessage) return;
    try {
      await navigator.clipboard.writeText(sentMessage);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const { phones, socials, location, hours } = SITE_COPY.contactInfo;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={SITE_COPY.sections.workTogetherTitle[lang]}
      maxWidth="max-w-2xl"
    >
      <a
        ref={contactTelegramRef}
        href="https://t.me/sinan500"
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      >
        Open Telegram
      </a>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/25">
            <div className="flex items-center gap-1.5 font-semibold text-[#360B17]">
              <MapPin className="w-3.5 h-3.5 text-[#9E7328]" />
              <span>{lang === 'en' ? 'Location & Hours' : 'አድራሻ እና የስራ ሰዓት'}</span>
            </div>
            <p className="mt-1 font-medium text-[#2B0A12]">{location[lang]}</p>
            <p className="mt-0.5 text-[11px] text-[#5C3B42]">{hours[lang]}</p>
          </div>

          <div className="p-3 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/25 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-[#360B17]">
              <Phone className="w-3.5 h-3.5 text-[#9E7328]" />
              <span>{lang === 'en' ? 'Telephone' : 'ስልክ ቁጥሮች'}</span>
            </div>
            {phones.map((num, idx) => (
              <div key={num} className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${num.replace(/\s+/g, '')}`}
                  className="text-[#4E2A32] hover:text-[#2B0A12] tabular-nums font-medium"
                >
                  {num}
                </a>
                <button
                  type="button"
                  onClick={() => copyPhone(num, idx)}
                  className="text-[#9E7328] hover:text-[#360B17] cursor-pointer"
                  aria-label={`Copy ${num}`}
                >
                  {copiedIdx === idx ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-[#EFE2D2] border border-[#C89B48]/25 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[#360B17]">
              <Send className="w-3.5 h-3.5 text-[#9E7328]" />
              <span>{lang === 'en' ? 'Digital Channels' : 'ዲጂታል መገናኛዎች'}</span>
            </div>
            <a
              href="https://t.me/sinan500"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[11px] font-semibold text-[#360B17] underline hover:text-[#9E7328]"
            >
              Telegram: {socials.telegram}
            </a>
            <p className="text-[11px] text-[#4E2A32]">WhatsApp: {socials.whatsapp}</p>
            <p className="text-[11px] text-[#4E2A32]">
              FB: {socials.facebook} · TT: {socials.tiktok}
            </p>
          </div>
        </div>

        {sentMessage ? (
          <div className="py-4 text-center space-y-4">
            <Send className="w-9 h-9 text-[#360B17] mx-auto" />
            <h4 className="font-display text-xl font-semibold text-[#2B0A12]">
              {lang === 'en' ? 'Ready to Send on Telegram' : 'በቴሌግራም ለመላክ ዝግጁ ነው'}
            </h4>
            <pre className="text-left text-xs bg-[#EFE2D2] border border-[#C89B48]/40 rounded-xl p-3.5 text-[#2B0A12] whitespace-pre-wrap font-sans leading-relaxed">
              {sentMessage}
            </pre>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildTelegramUrl(sentMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full gold-pill-btn text-[#2B0A12] text-sm font-bold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'en' ? 'Open Telegram (@sinan500)' : 'ቴሌግራምን ክፈት (@sinan500)'}</span>
              </a>
              <button
                type="button"
                onClick={copyContactMessage}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C89B48]/50 text-xs font-semibold text-[#360B17] hover:bg-[#EFE2D2] transition-colors cursor-pointer"
              >
                {copiedMsg ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMsg ? (lang === 'en' ? 'Copied!' : 'ተቀድቷል!') : (lang === 'en' ? 'Copy Message' : 'መልዕክቱን ቅዳ')}</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Your Name' : 'ስምዎ'}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={lang === 'en' ? 'Phone or Telegram (@username)' : 'ስልክ ወይም ቴሌግራም'}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
              />
            </div>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Tell us about your print order, banner size, or remote graphic design request...'
                  : 'ስለ ትዕዛዝዎ፣ የባነር መጠን ወይም የርቀት ዲዛይን ጥያቄዎ ይጻፉልን...'
              }
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B48]/40 text-sm text-[#2B0A12] focus:outline-none focus:ring-2 focus:ring-[#C89B48]"
            />
            {error && (
              <p className="text-xs font-medium text-[#8B1A2B] bg-[#8B1A2B]/10 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1120] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#E8CA8C]" />
                <span>{lang === 'en' ? 'Send via Telegram (@sinan500)' : 'በቴሌግራም ላክ (@sinan500)'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
};
