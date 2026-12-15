import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Eye,
  Home,
  MapPin,
  Menu,
  Phone,
  ShoppingCart,
  X,
} from 'lucide-react';
import {
  HERO_SLIDES,
  Lang,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  SERVICES,
  ServiceId,
  ServiceItem,
  SITE_COPY,
} from './data/sinanData';
import { SinanBrandMark } from './components/SinanBrandMark';
import { HandshakeEmblem, ServiceIcon } from './components/ServiceIcon';
import {
  AboutModal,
  ContactModal,
  PortfolioModal,
  QuoteModal,
  ServiceDetailModal,
} from './components/Modals';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeNav, setActiveNav] = useState<'home' | 'services' | 'portfolio' | 'about' | 'contact'>('home');
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteInitialService, setQuoteInitialService] = useState<ServiceId>('printing-services');

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const [portfolioModalOpen, setPortfolioModalOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);

  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const [copiedPhoneToast, setCopiedPhoneToast] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (heroPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const scrollToSection = (
    id: string,
    navKey: 'home' | 'services' | 'portfolio' | 'about' | 'contact'
  ) => {
    setActiveNav(navKey);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openQuoteWithService = (serviceId: ServiceId = 'printing-services') => {
    setQuoteInitialService(serviceId);
    setQuoteModalOpen(true);
  };

  const openPortfolioItem = (item: PortfolioItem) => {
    setSelectedPortfolio(item);
    setPortfolioModalOpen(true);
  };

  const openFullPortfolio = () => {
    setSelectedPortfolio(null);
    setPortfolioModalOpen(true);
  };

  const copyPhoneQuick = async (phoneNum: string) => {
    try {
      await navigator.clipboard.writeText(phoneNum);
      setCopiedPhoneToast(true);
      window.setTimeout(() => setCopiedPhoneToast(false), 2200);
    } catch {
      setContactModalOpen(true);
    }
  };

  const currentSlide = HERO_SLIDES[heroSlide];
  const featuredPortfolio = PORTFOLIO_ITEMS.filter((item) => item.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7EFE5] text-[#2B0A12] overflow-x-hidden">
      {/* ================================================================== */}
      {/* HEADER + HERO BAND (Deep Burgundy & Metallic Gold Swoosh)          */}
      {/* ================================================================== */}
      <div className="relative bg-[#2E0913] text-[#FAF6F0] overflow-hidden">
        {/* Subtle radial ambient glow behind hero headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 45%, rgba(112, 24, 48, 0.55) 0%, rgba(46, 9, 19, 0.96) 62%, #24060E 100%)',
          }}
        />

        {/* Top Navigation Bar */}
        <header className="relative z-30 max-w-[1280px] mx-auto px-4 sm:px-8 pt-4 pb-3">
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            <SinanBrandMark showPro onClick={() => scrollToSection('top', 'home')} />

            {/* Desktop Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 text-[14px] font-medium"
            >
              <button
                type="button"
                onClick={() => scrollToSection('top', 'home')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeNav === 'home'
                    ? 'gold-pill-btn text-[#2B0A12] font-semibold'
                    : 'text-[#FAF6F0]/90 hover:text-[#EED59F]'
                }`}
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SITE_COPY.nav.home[lang]}</span>
              </button>

              {/* Services Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('services');
                    setServicesDropdownOpen((prev) => !prev);
                  }}
                  aria-expanded={servicesDropdownOpen}
                  className={`inline-flex items-center gap-1 px-2 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeNav === 'services'
                      ? 'text-[#E8CA8C] font-semibold'
                      : 'text-[#FAF6F0]/90 hover:text-[#EED59F]'
                  }`}
                >
                  <span>{SITE_COPY.nav.services[lang]}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      servicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {servicesDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-64 rounded-xl bg-[#FBF6EF] text-[#2B0A12] border border-[#C89B48]/40 shadow-2xl py-2 z-40">
                    {SERVICES.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setServicesDropdownOpen(false);
                          setSelectedService(svc);
                        }}
                        className="w-full px-4 py-2.5 text-left hover:bg-[#EFE2D2] flex items-center gap-3 transition-colors cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#360B17] text-[#E8CA8C] flex items-center justify-center shrink-0">
                          <ServiceIcon id={svc.id} className="w-3.5 h-3.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[#2B0A12] truncate">
                            {svc.title[lang]}
                          </span>
                          <span className="block text-[11px] text-[#5C3B42] truncate">
                            {svc.subtitle[lang]}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('portfolio', 'portfolio')}
                className={`px-2 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeNav === 'portfolio'
                    ? 'text-[#E8CA8C] font-semibold'
                    : 'text-[#FAF6F0]/90 hover:text-[#EED59F]'
                }`}
              >
                {SITE_COPY.nav.portfolio[lang]}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about', 'about')}
                className={`px-2 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeNav === 'about'
                    ? 'text-[#E8CA8C] font-semibold'
                    : 'text-[#FAF6F0]/90 hover:text-[#EED59F]'
                }`}
              >
                {SITE_COPY.nav.about[lang]}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveNav('contact');
                  setContactModalOpen(true);
                }}
                className={`px-2 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeNav === 'contact'
                    ? 'text-[#E8CA8C] font-semibold'
                    : 'text-[#FAF6F0]/90 hover:text-[#EED59F]'
                }`}
              >
                {SITE_COPY.nav.contact[lang]}
              </button>
            </nav>

            {/* Language Switcher + Mobile Menu Button */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:block h-6 w-[1px] bg-[#E8CA8C]/35" aria-hidden="true" />
              <div
                className="inline-flex items-center p-0.5 rounded-lg bg-[#24060E] border border-[#C89B48]/50"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    lang === 'en'
                      ? 'gold-pill-btn text-[#2B0A12]'
                      : 'text-[#E8DCCF] hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('am')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    lang === 'am'
                      ? 'gold-pill-btn text-[#2B0A12]'
                      : 'text-[#E8DCCF] hover:text-white'
                  }`}
                >
                  አማ
                </button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-lg border border-[#C89B48]/45 flex items-center justify-center text-[#E8CA8C] hover:bg-white/10 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 p-4 rounded-xl bg-[#24060E]/95 border border-[#C89B48]/35 space-y-2">
              <button
                type="button"
                onClick={() => scrollToSection('top', 'home')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
              >
                {SITE_COPY.nav.home[lang]}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('services', 'services')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
              >
                {SITE_COPY.nav.services[lang]}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('portfolio', 'portfolio')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
              >
                {SITE_COPY.nav.portfolio[lang]}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about', 'about')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
              >
                {SITE_COPY.nav.about[lang]}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactModalOpen(true);
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
              >
                {SITE_COPY.nav.contact[lang]}
              </button>
            </div>
          )}
        </header>

        {/* Top Metallic Gold Curve Accent beneath header */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 46"
          preserveAspectRatio="none"
          className="relative z-20 w-full h-5 sm:h-7 pointer-events-none -mb-3"
        >
          <defs>
            <linearGradient id="topGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7328" />
              <stop offset="28%" stopColor="#E9CC8E" />
              <stop offset="65%" stopColor="#C89B48" />
              <stop offset="100%" stopColor="#8B6220" />
            </linearGradient>
          </defs>
          <path
            d="M0,18 Q260,46 680,16 T1440,8 L1440,14 Q1020,24 680,22 T0,26 Z"
            fill="url(#topGoldRibbon)"
            opacity="0.88"
          />
        </svg>

        {/* Hero Split Composition */}
        <section
          className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 pt-6 pb-20 sm:pt-8 sm:pb-24"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 relative z-20 space-y-5">
              <p className="font-display italic text-xl sm:text-2xl text-[#FAF6F0]/95 tracking-wide">
                {currentSlide.eyebrow[lang]}
              </p>

              <h1
                className="font-display font-bold tracking-tight gold-gradient-text text-balance leading-[1.12]"
                style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.65rem)' }}
              >
                {currentSlide.headline[lang]}
              </h1>

              <p className="text-[15px] sm:text-base text-[#E8DCCF] max-w-[46ch] leading-relaxed">
                {currentSlide.description[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openQuoteWithService('printing-services')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full gold-pill-btn text-[#2B0A12] text-sm font-bold transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_COPY.hero.getQuote[lang]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('portfolio', 'portfolio')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#24060E]/80 border border-[#DFB96E]/75 text-[#FAF6F0] text-sm font-semibold hover:bg-[#3F0E1C] hover:border-[#F5DFAC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#E8CA8C]" aria-hidden="true" />
                  <span>{SITE_COPY.hero.exploreWork[lang]}</span>
                </button>
              </div>
            </div>

            {/* Right Wide-Format Printer Visual with Curved Gold Swoosh */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl lg:rounded-l-[120px] lg:rounded-r-2xl overflow-hidden border border-[#C89B48]/45 shadow-2xl bg-[#1D040B] aspect-[16/10] sm:aspect-[16/10]">
                <img
                  src="/src/assets/images/hero_printer_sinan_logo_1797326073764.jpg"
                  alt={currentSlide.imageAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-opacity duration-300"
                />
                {/* Subtle left burgundy vignette + gold arc edge matching mockup */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2E0913]/60 via-transparent to-transparent"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 300"
                  preserveAspectRatio="none"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 h-full w-20"
                >
                  <defs>
                    <linearGradient id="heroCurveGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9E7328" />
                      <stop offset="45%" stopColor="#E9CC8E" />
                      <stop offset="100%" stopColor="#A97B2F" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,0 L76,0 C20,85 18,215 76,300 L0,300 Z"
                    fill="#2E0913"
                  />
                  <path
                    d="M76,0 C20,85 18,215 76,300 L54,300 C2,215 4,85 54,0 Z"
                    fill="url(#heroCurveGold)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="mt-7 flex items-center justify-center gap-2.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setHeroSlide(idx)}
                aria-label={`Hero slide ${idx + 1}`}
                aria-current={heroSlide === idx ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  heroSlide === idx
                    ? 'w-6 bg-[#DFB96E]'
                    : 'w-2.5 bg-[#FAF6F0]/45 hover:bg-[#FAF6F0]/80'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Bottom Gold & Ivory Wave Divider into Our Services */}
        <div className="relative w-full overflow-hidden leading-none -mb-px">
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-14 block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveGold1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B88B3B" />
                <stop offset="50%" stopColor="#EED59F" />
                <stop offset="100%" stopColor="#A97A2C" />
              </linearGradient>
            </defs>
            <path
              d="M0,48 C340,4 1080,68 1440,18 L1440,72 L0,72 Z"
              fill="url(#waveGold1)"
            />
            <path
              d="M0,58 C360,16 1080,72 1440,30 L1440,72 L0,72 Z"
              fill="#F7EFE5"
            />
          </svg>
        </div>
      </div>

      {/* ================================================================== */}
      {/* OUR SERVICES SECTION (Warm Ivory Canvas)                           */}
      {/* ================================================================== */}
      <section
        id="services"
        className="relative bg-[#F7EFE5] py-12 sm:py-16 px-4 sm:px-8"
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Section Title Flanked by Hairline Gold Rules */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-9">
            <div className="h-[1px] w-16 sm:w-36 bg-gradient-to-r from-transparent to-[#C89B48]/70" />
            <h2 className="font-display italic font-semibold text-3xl sm:text-[2.15rem] text-[#2B0A12] whitespace-nowrap">
              {SITE_COPY.sections.ourServices[lang]}
            </h2>
            <div className="h-[1px] w-16 sm:w-36 bg-gradient-to-l from-transparent to-[#C89B48]/70" />
          </div>

          {/* 5 Service Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => setSelectedService(svc)}
                className="group flex flex-col items-center text-center p-5 rounded-xl bg-[#F2E7DA] border border-[#C89B48]/30 hover:border-[#9E7328] hover:bg-[#EFE1D0] transition-all duration-150 shadow-xs hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7328]"
              >
                <div className="w-16 h-16 rounded-full bg-[#360B17] text-[#E8CA8C] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-150">
                  <ServiceIcon id={svc.id} className="w-7 h-7" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#2B0A12] leading-snug">
                  {svc.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#5C3B42] leading-relaxed">
                  {svc.subtitle[lang]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* OUR PORTFOLIO SECTION (Deep Burgundy Band with Gold Curved Waves)  */}
      {/* ================================================================== */}
      <section id="portfolio" className="relative bg-[#2E0913] text-[#FAF6F0]">
        {/* Top Curved Ivory-to-Gold-to-Burgundy Transition */}
        <div className="w-full overflow-hidden leading-none -mt-px bg-[#F7EFE5]">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-12 block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveGold2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9E7328" />
                <stop offset="50%" stopColor="#EED59F" />
                <stop offset="100%" stopColor="#9E7328" />
              </linearGradient>
            </defs>
            <path
              d="M0,34 C420,4 1020,56 1440,16 L1440,60 L0,60 Z"
              fill="url(#waveGold2)"
            />
            <path
              d="M0,44 C420,14 1020,62 1440,26 L1440,60 L0,60 Z"
              fill="#2E0913"
            />
          </svg>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-6 pb-14">
          {/* Portfolio Heading */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <div className="h-[1px] w-16 sm:w-40 bg-gradient-to-r from-transparent to-[#DFB96E]/70" />
              <h2 className="font-display italic font-semibold text-3xl sm:text-[2.2rem] gold-gradient-text whitespace-nowrap">
                {SITE_COPY.sections.ourPortfolio[lang]}
              </h2>
              <div className="h-[1px] w-16 sm:w-40 bg-gradient-to-l from-transparent to-[#DFB96E]/70" />
            </div>
            <p className="mt-1.5 text-sm text-[#E8DCCF]/85">
              {SITE_COPY.sections.portfolioSub[lang]}
            </p>
          </div>

          {/* 4 Showcase Photo Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredPortfolio.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openPortfolioItem(item)}
                className={`group relative rounded-xl overflow-hidden border border-[#C89B48]/45 aspect-[16/10] shadow-lg hover:border-[#F5DFAC] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB96E] ${
                  item.fit === 'contain' ? 'bg-[#DDE0E5]' : 'bg-[#24060E]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-300 ${
                    item.fit === 'contain'
                      ? 'object-contain group-hover:scale-105'
                      : 'object-cover scale-[1.03] group-hover:scale-108'
                  }`}
                />
                <div className="
                  absolute inset-0 bg-gradient-to-t from-[#1A040A]/85 via-[#1A040A]/15 to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-200
                  flex flex-col justify-end p-3.5 text-left
                ">
                  <span className="text-[11px] font-medium text-[#E8CA8C]">
                    {item.categoryLabel[lang]}
                  </span>
                  <span className="text-sm font-semibold text-[#FAF6F0] leading-tight">
                    {item.title[lang]}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* View More Button matching bottom-right placement */}
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={openFullPortfolio}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#24060E] border border-[#DFB96E]/75 text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#3F0E1C] hover:border-[#F5DFAC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{SITE_COPY.sections.viewMore[lang]}</span>
              <ArrowRight className="w-4 h-4 text-[#E8CA8C]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Burgundy-to-Gold-to-Ivory Wave Transition */}
        <div className="w-full overflow-hidden leading-none -mb-px">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-12 block"
            aria-hidden="true"
          >
            <path
              d="M0,36 C360,4 1020,58 1440,18 L1440,60 L0,60 Z"
              fill="url(#waveGold2)"
            />
            <path
              d="M0,48 C360,18 1020,64 1440,30 L1440,60 L0,60 Z"
              fill="#F7EFE5"
            />
          </svg>
        </div>
      </section>

      {/* ================================================================== */}
      {/* ABOUT SINAN & LET'S WORK TOGETHER SECTION (Warm Ivory Canvas)      */}
      {/* ================================================================== */}
      <section
        id="about"
        className="bg-[#F7EFE5] py-12 sm:py-16 px-4 sm:px-8 flex-1"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Storefront Image */}
          <div className="lg:col-span-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#C89B48]/45 shadow-md bg-[#2E0913] aspect-[16/10] lg:aspect-[16/10]">
              <img
                src="/assets/images/about_storefront.png"
                alt="Sinan Graphics and Printing Press storefront in Dilla"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* About Sinan Copy */}
          <div className="lg:col-span-5 space-y-4 lg:pr-6">
            <div>
              <h2 className="font-display italic font-semibold text-2xl sm:text-[1.95rem] text-[#2B0A12]">
                {SITE_COPY.sections.aboutTitle[lang]}
              </h2>
              <div className="mt-1.5 h-[2px] w-36 bg-gradient-to-r from-[#C89B48] to-transparent" />
            </div>

            <p className="text-[14.5px] sm:text-[15px] text-[#4E2A32] leading-[1.65]">
              {SITE_COPY.sections.aboutBody[lang]}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setAboutModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1120] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <span>{SITE_COPY.sections.learnMore[lang]}</span>
                <ArrowRight className="w-4 h-4 text-[#E8CA8C]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Let's Work Together CTA Column with Hairline Gold Divider */}
          <div
            id="contact"
            className="lg:col-span-3 lg:border-l lg:border-[#C89B48]/45 lg:pl-7 flex flex-col items-center text-center space-y-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#C89B48]/30"
          >
            <HandshakeEmblem className="w-16 h-12" />

            <h3 className="font-display italic font-semibold text-2xl text-[#2B0A12]">
              {SITE_COPY.sections.workTogetherTitle[lang]}
            </h3>

            <p className="text-xs sm:text-[13px] text-[#5C3B42] leading-relaxed max-w-[26ch]">
              {SITE_COPY.sections.workTogetherBody[lang]}
            </p>

            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#360B17] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1120] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8CA8C]" aria-hidden="true" />
              <span>{SITE_COPY.sections.contactUs[lang]}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* FOOTER (Deep Burgundy with Subtle Gold Top Curve)                  */}
      {/* ================================================================== */}
      <footer className="relative bg-[#260710] text-[#FAF6F0]">
        {/* Thin Gold Wave Crest */}
        <div className="w-full overflow-hidden leading-none bg-[#F7EFE5]">
          <svg
            viewBox="0 0 1440 28"
            preserveAspectRatio="none"
            className="w-full h-4 sm:h-6 block"
            aria-hidden="true"
          >
            <path
              d="M0,18 Q380,0 780,16 T1440,6 L1440,28 L0,28 Z"
              fill="url(#waveGold2)"
            />
            <path
              d="M0,22 Q380,6 780,20 T1440,12 L1440,28 L0,28 Z"
              fill="#260710"
            />
          </svg>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Compact Brand Mark */}
            <SinanBrandMark compact onClick={() => scrollToSection('top', 'home')} />

            {/* Social Badges: Facebook, Telegram, YouTube, WhatsApp, TikTok */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                aria-label={`Facebook: ${SITE_COPY.contactInfo.socials.facebook}`}
                title={`Facebook: ${SITE_COPY.contactInfo.socials.facebook}`}
                className="w-8 h-8 rounded-full bg-[#DFB96E] text-[#2B0A12] hover:bg-[#F0D59B] flex items-center justify-center transition-colors cursor-pointer font-bold text-sm"
              >
                f
              </button>
              <a
                href="https://t.me/sinan500"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Telegram: ${SITE_COPY.contactInfo.socials.telegram}`}
                title={`Telegram: ${SITE_COPY.contactInfo.socials.telegram}`}
                className="w-8 h-8 rounded-full bg-[#DFB96E] text-[#2B0A12] hover:bg-[#F0D59B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M21.5 4.3 2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.9c.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.9-1.7-1.3Z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                aria-label={`YouTube: ${SITE_COPY.contactInfo.socials.youtube}`}
                title={`YouTube: ${SITE_COPY.contactInfo.socials.youtube}`}
                className="w-8 h-8 rounded-full bg-[#DFB96E] text-[#2B0A12] hover:bg-[#F0D59B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                aria-label={`TikTok: ${SITE_COPY.contactInfo.socials.tiktok}`}
                title={`TikTok: ${SITE_COPY.contactInfo.socials.tiktok}`}
                className="w-8 h-8 rounded-full bg-[#DFB96E] text-[#2B0A12] hover:bg-[#F0D59B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M19.3 6.4a4.5 4.5 0 0 1-3.3-3.4h-3.1v12.2a2.6 2.6 0 1 1-1.9-2.5V9.5a5.8 5.8 0 1 0 5 5.7V9.4a7.6 7.6 0 0 0 4.3 1.3V7.5a4.5 4.5 0 0 1-1-.1Z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                aria-label={`WhatsApp: ${SITE_COPY.contactInfo.socials.whatsapp}`}
                title={`WhatsApp: ${SITE_COPY.contactInfo.socials.whatsapp}`}
                className="w-8 h-8 rounded-full bg-[#DFB96E] text-[#2B0A12] hover:bg-[#F0D59B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Location, Phones & Working Hours */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#E8DCCF] lg:border-l lg:border-r lg:border-[#C89B48]/35 lg:px-5">
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#E8CA8C] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#DFB96E]" aria-hidden="true" />
                <span>{SITE_COPY.contactInfo.location[lang]}</span>
              </button>

              <button
                type="button"
                onClick={() => copyPhoneQuick(SITE_COPY.contactInfo.phones[0])}
                className="inline-flex items-center gap-1.5 hover:text-[#E8CA8C] transition-colors tabular-nums cursor-pointer"
                title={lang === 'en' ? 'Click to copy phone number' : 'ስልክ ቁጥሩን ለመቅዳት ይጫኑ'}
              >
                <Phone className="w-3.5 h-3.5 text-[#DFB96E]" aria-hidden="true" />
                <span>
                  {copiedPhoneToast
                    ? lang === 'en'
                      ? 'Copied!'
                      : 'ተቀድቷል!'
                    : `${SITE_COPY.contactInfo.phones[0]} / ${SITE_COPY.contactInfo.phones[1]}`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAboutModalOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#E8CA8C] transition-colors cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5 text-[#DFB96E]" aria-hidden="true" />
                <span>{SITE_COPY.contactInfo.hours[lang]}</span>
              </button>
            </div>

            {/* Footer Italic Gold Tagline */}
            <div className="font-display italic text-base sm:text-[17px] text-[#E8CA8C] text-center lg:text-right leading-snug">
              <span className="block">{SITE_COPY.brand.footerTagline[lang][0]}</span>
              <span className="block">{SITE_COPY.brand.footerTagline[lang][1]}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* INTERACTIVE MODALS                                                 */}
      {/* ================================================================== */}
      <QuoteModal
        open={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        lang={lang}
        initialServiceId={quoteInitialService}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        lang={lang}
        onRequestQuote={(svcId) => openQuoteWithService(svcId)}
      />

      <PortfolioModal
        open={portfolioModalOpen}
        selectedItem={selectedPortfolio}
        onSelectItem={(item) => setSelectedPortfolio(item)}
        onClose={() => setPortfolioModalOpen(false)}
        lang={lang}
        onRequestQuote={(svcId) => openQuoteWithService(svcId)}
      />

      <AboutModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        lang={lang}
        onContact={() => setContactModalOpen(true)}
      />

      <ContactModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
