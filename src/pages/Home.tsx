import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Code,
  Shield,
  CheckCircle2,
  Megaphone,
  TrendingUp,
  Bot,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  Send,
  Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FadeIn from '../components/ui/FadeIn';
import SocialLinks from '../components/ui/SocialLinks';
import WhatsAppIcon from '../components/ui/WhatsAppIcon';
import AnimatedBeams from '../components/ui/AnimatedBeams';
import {
  WHATSAPP_DISPLAY,
  buildProjectWhatsAppMessage,
  buildWhatsAppUrl,
} from '../lib/whatsapp';
import { asset } from '../lib/asset';

const ROTATING_WORDS = ['SCALE.', 'CONVERT.', 'AUTOMATE.', 'PERFORM.'];

const MARQUEE_ITEMS = [
  'Custom Web Apps & SaaS',
  'WhatsApp Business Automation',
  'Meta & Google Ads',
  'GPT & LinkedIn ABM',
  'Social Media Handling',
  'Brand Identity Systems',
  'AI Voice Agents (Zylinn AI)',
  'API & Cloud Architecture',
  'E-Commerce Storefronts',
];

const SHOWCASE_PILLARS = [
  {
    id: 'engineering',
    title: 'Custom Web, E-Commerce & SaaS Engineering',
    description:
      'High-performance corporate platforms, multi-category booking portals, and scalable SaaS applications engineered for real operational workflows.',
    subtext:
      'We build fast, maintainable codebases in React, TypeScript, Next.js, and Node.js with zero vendor lock-in.',
    deliverables: [
      'Website Development',
      'E-Commerce Solutions',
      'Custom Web Applications',
      'Booking & Pricing Portals',
      'API & Payment Sync',
      'Cloud Deployment',
    ],
    ctaLabel: 'Start a Software Build',
    ctaTo: '/services/web-development',
    images: [
      { src: '/portfolio/Purple_Squad.jpg', alt: 'Purple Squad Home Services Platform' },
      { src: '/portfolio/Organivaa.jpg', alt: 'Organivaa Botanical E-Commerce Storefront' },
    ],
  },
  {
    id: 'marketing',
    title: 'Performance Ads, Social Media & Branding',
    description:
      'Full-funnel acquisition campaigns across Meta, Google, GPT Search, and LinkedIn paired with cohesive brand identity and daily social execution.',
    subtext:
      'Every ad, creative, and landing page is wired to conversion tracking so marketing spend translates directly into qualified revenue.',
    deliverables: [
      'Meta & Instagram Ads',
      'Google Search & PMax',
      'GPT & AI Search Ads',
      'LinkedIn B2B ABM',
      'Social Media Handling',
      'Brand Identity Kits',
    ],
    ctaLabel: 'Boost Your Reach',
    ctaTo: '/services/digital-marketing',
    images: [
      { src: '/portfolio/GAD_Growths.jpg', alt: 'GAD Growths Brand Performance' },
      { src: '/portfolio/LinkSync.jpg', alt: 'LinkSync Bio-Link & Lead Hub' },
    ],
  },
  {
    id: 'automation',
    title: 'In-House SaaS, WhatsApp & AI Voice Automation',
    description:
      'Practical automation that eliminates repetitive manual coordination—from WhatsApp lead routing and GST billing SaaS to multilingual AI voice agents.',
    subtext:
      'Our own engineering labs continuously ship real tools like Zylinn AI, BillNow / DG Bill, and DG Staff.',
    deliverables: [
      'WhatsApp Lead Bots',
      'Multilingual Voice AI',
      'GST Billing Systems',
      'HRMS & Team Portals',
      'CRM & Webhook Sync',
      'Automated Triage',
    ],
    ctaLabel: 'Explore Automation & AI',
    ctaTo: '/services/automation',
    images: [
      { src: '/portfolio/Zylinn_AI.jpg', alt: 'Zylinn AI Multilingual Voice Agents' },
      { src: '/portfolio/DG_Bill.jpg', alt: 'DG Bill Billing & Inventory SaaS' },
    ],
  },
];

const FAQS = [
  {
    q: 'How does DG Technix handle both software engineering and digital marketing?',
    a: 'Unlike fragmented vendors, our engineers, designers, and growth strategists work under one roof. Your website, CRM, Meta/Google conversion APIs, and WhatsApp enquiry automation are engineered together from day one.',
  },
  {
    q: 'Can you connect WhatsApp automation and CRM tracking to my website?',
    a: 'Yes. We integrate structured WhatsApp Business enquiry flows, automated lead qualification, CRM webhooks, and server-side attribution so every prospect receives instant routing and zero leads fall through the cracks.',
  },
  {
    q: 'Who owns the source code, designs, and ad accounts?',
    a: 'You do. Upon milestone completion, 100% of custom source code, vector brand kits, cloud setups, and advertising assets remain exclusively your intellectual property with zero lock-in.',
  },
  {
    q: 'What is your working hours overlap for international clients?',
    a: 'Operating from India (UTC+5:30), our schedule provides 3.5 to 4.5 hours of daily overlap with the UK/Europe, up to 5 hours with the UAE and Middle East, and convenient morning syncs for Australia.',
  },
  {
    q: 'Do you work on fixed-cost milestones or monthly retainers?',
    a: 'Both. Defined builds ship on fixed-scope milestones with written deliverables before coding starts, while continuous product iterations and performance ad management run on transparent monthly capacity.',
  },
];

const Home = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quickName, setQuickName] = useState('');
  const [quickEmail, setQuickEmail] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickHelp, setQuickHelp] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handleQuickEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildProjectWhatsAppMessage({
      name: quickName.trim() || undefined,
      workEmail: quickEmail.trim() || undefined,
      company: quickPhone.trim() ? `Phone: ${quickPhone.trim()}` : undefined,
      message: quickHelp.trim() || "Hi DG Technix, I'd like to discuss a project.",
    });
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Helmet>
        <title>DG Technix | Custom Software &amp; Digital Engineering</title>
        <meta
          name="description"
          content="DG Technix designs and develops business websites, e-commerce platforms, performance ads, WhatsApp automation, and custom software built around your business."
        />
      </Helmet>

      {/* =========================================================================
          SECTION 1: HERO (Obsidian Dark Canvas + Beams + Cycling Accent Headline)
          ========================================================================= */}
      <section className="min-h-[92vh] bg-[#070709] text-white pt-36 pb-20 md:pt-44 md:pb-28 flex flex-col items-center justify-center relative overflow-hidden">
        <AnimatedBeams meteorCount={8} />
        {/* Warm central ambient spotlight */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[340px] md:w-[760px] md:h-[420px] bg-gradient-to-r from-[#FF8F1C]/20 via-[#FF6A00]/15 to-[#FD4A00]/10 rounded-full blur-3xl pointer-events-none"
        />

        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#242429]/90 border border-white/15 text-[11px] sm:text-xs font-bold tracking-widest uppercase text-gray-100 mb-7 shadow-lg backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
            <span>Digital &bull; Marketing &bull; Technology</span>
          </motion.div>

          {/* Two-line Bold Display Headline with Rotating Blur/Fade Word */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-[1.08] tracking-tight mb-6"
          >
            <span className="block bg-gradient-to-b from-white to-neutral-300 bg-clip-text text-transparent">
              ENGINEERING DIGITAL
            </span>
            <span className="block mt-1">
              <span className="bg-gradient-to-b from-white to-neutral-300 bg-clip-text text-transparent">
                SYSTEMS THAT{' '}
              </span>
              <span className="inline-block min-w-[210px] sm:min-w-[260px] md:min-w-[330px] text-center align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
                    transition={{ duration: 0.38, ease: 'easeOut' }}
                    className="inline-block text-[#FF7324]"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed"
          >
            From custom software, SaaS products, and AI voice agents to high-ROAS paid ads and WhatsApp automation&mdash;DG Technix builds your complete growth engine.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-9"
          >
            <Link
              to="/contact"
              className="btn btn-primary px-8 py-4 text-sm sm:text-base font-bold rounded-xl hover:scale-105 transition-transform group"
            >
              Let&apos;s Build Together
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={buildWhatsAppUrl("Hi DG Technix, I'd like to enquire about a project or automation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1EB956] text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Enquiry</span>
            </a>

            <Link
              to="/work"
              className="px-6 py-4 rounded-xl border border-white/20 hover:border-accent-500 text-white hover:bg-white/5 text-sm sm:text-base font-semibold transition-all"
            >
              Explore Our Work
            </Link>
          </motion.div>

          {/* Social Links (White Icons) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Follow Us:
            </span>
            <SocialLinks variant="pills" />
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SEAMLESS CAPABILITIES MARQUEE
          ========================================================================= */}
      <div className="bg-[#0E0E12] text-gray-200 border-y border-white/10 py-3.5 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-seamless">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center mx-6 text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mr-3" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: WHY US SPLIT (Clean Off-White Editorial Section)
          ========================================================================= */}
      <section id="whyus" className="py-24 bg-[#F8FAFB] border-b border-gray-200/70">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <FadeIn>
                <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-accent-600 text-xs font-bold uppercase tracking-wider mb-4">
                  Why DG Technix
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-gray-900 leading-[1.12] tracking-tight mb-5">
                  BUILT FOR SPEED, CLARITY &amp; COMMERCIAL IMPACT
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-7">
                  Partner with one focused engineering and growth team. We combine custom software architecture, high-ROI performance ads, and automated WhatsApp workflows under transparent milestones.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center text-sm font-bold text-accent-600 hover:text-accent-700 group"
                >
                  Learn how we work
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Code className="w-6 h-6" />,
                  title: 'Direct Engineer Access',
                  desc: 'Collaborate directly with the developers and strategists building your platform—no layers of account friction.',
                },
                {
                  icon: <TrendingUp className="w-6 h-6" />,
                  title: 'Results-Driven Growth',
                  desc: 'Meta CAPI, Google Search, GPT Ads, and LinkedIn ABM wired directly to measurable enquiries and ROAS.',
                },
                {
                  icon: <Shield className="w-6 h-6" />,
                  title: '100% IP Ownership',
                  desc: 'Every line of custom code, design kit, and cloud asset belongs strictly to you with zero vendor lock-in.',
                },
                {
                  icon: <Bot className="w-6 h-6" />,
                  title: 'WhatsApp & AI Automation',
                  desc: 'Capture leads 24/7 with automated WhatsApp routing and multilingual Zylinn AI voice workflows.',
                },
              ].map((item, idx) => (
                <FadeIn key={item.title} delay={idx * 0.08}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:border-accent-500/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                    <div className="w-12 h-12 rounded-full bg-orange-100 text-accent-600 flex items-center justify-center mb-4">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: SIGNATURE ROUNDED BLACK SHOWCASE CONTAINER
          ========================================================================= */}
      <section id="ourServices" className="py-12 px-3 sm:px-6 bg-[#F8FAFB]">
        <div className="max-w-7xl mx-auto bg-[#060608] text-white rounded-[2rem] px-5 sm:px-10 lg:px-14 py-20 relative overflow-hidden shadow-2xl">
          {/* Decorative dot-matrix corner accents */}
          <div className="absolute top-0 left-0 w-44 h-44 bg-dot-orange opacity-45 pointer-events-none" />
          <div className="absolute top-0 right-0 w-44 h-44 bg-dot-orange opacity-45 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-dot-orange opacity-30 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-44 h-44 bg-dot-orange opacity-30 pointer-events-none" />

          <div className="relative z-10">
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#242429] border border-white/10 text-xs font-bold uppercase tracking-widest text-gray-200 mb-4">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight mb-5">
                YOUR PATH TO DIGITAL EXCELLENCE
              </h2>
              <p className="text-neutral-300 text-base sm:text-lg">
                Full-stack software builds, performance marketing, and AI automation crafted in one cohesive studio.
              </p>
            </div>

            {/* 3 Stacked Warm-Ember Gradient Capability Cards */}
            <div className="space-y-8 sm:space-y-10 mb-24">
              {SHOWCASE_PILLARS.map((card, idx) => (
                <FadeIn key={card.id} delay={idx * 0.06}>
                  <div className="rounded-2xl bg-gradient-to-br from-[#341400] via-[#170800] to-[#08080A] border border-orange-500/20 hover:border-orange-500/50 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(253,74,0,0.12)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      {/* Left 1/3 Narrative */}
                      <div className="lg:col-span-5">
                        <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-400/40 text-accent-400 flex items-center justify-center mb-4">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3 leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-sm text-neutral-300 leading-relaxed mb-3">
                          {card.description}
                        </p>
                        <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                          {card.subtext}
                        </p>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-7">
                          {card.deliverables.map((item) => (
                            <div key={item} className="flex items-center gap-2 text-xs text-neutral-200 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        <Link
                          to={card.ctaTo}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#E47143] to-[#FF6A00] hover:brightness-110 text-white text-xs sm:text-sm font-bold shadow-md hover:scale-105 transition-all"
                        >
                          <span>{card.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>

                      {/* Right 2/3 Staggered Visual Showcase */}
                      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/50 aspect-[16/11] group shadow-lg">
                          <img
                            src={asset(card.images[0].src)}
                            alt={card.images[0].alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/50 aspect-[16/11] sm:translate-y-4 group shadow-lg">
                          <img
                            src={asset(card.images[1].src)}
                            alt={card.images[1].alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Selected Client Work & Products Showcase inside Dark Container */}
            <div className="pt-14 border-t border-white/10 mb-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#242429] border border-white/10 text-xs font-bold uppercase tracking-widest text-accent-400 mb-3">
                    Client Work &amp; Engineering Labs
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-heading font-bold text-white">
                    Live Launches &amp; In-House SaaS Products
                  </h3>
                </div>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-400 hover:text-white transition-colors"
                >
                  View all 10 projects &amp; blueprints <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {[
                  {
                    slug: 'purple-squad',
                    title: 'Purple Squad',
                    tag: 'Client Delivery • Home Services',
                    img: '/portfolio/Purple_Squad.jpg',
                    live: 'https://purplesquad.in/',
                    desc: 'On-demand home appliance booking platform with transparent tier pricing.',
                  },
                  {
                    slug: 'organivaa',
                    title: 'Organivaa',
                    tag: 'Client Delivery • E-Commerce',
                    img: '/portfolio/Organivaa.jpg',
                    live: 'https://organivaa.netlify.app/',
                    desc: 'Botanical Ayurvedic wellness storefront engineered for instant mobile conversion.',
                  },
                  {
                    slug: 'gad-growths',
                    title: 'GAD Growths',
                    tag: 'Client Delivery • Brand Performance',
                    img: '/portfolio/GAD_Growths.jpg',
                    desc: 'Conversion-focused brand identity, web platform, and social growth funnel.',
                  },
                ].map((work, idx) => (
                  <FadeIn key={work.slug} delay={idx * 0.08}>
                    <div className="bg-[#111115] border border-white/10 hover:border-accent-500/60 rounded-2xl overflow-hidden flex flex-col h-full group transition-all duration-300 hover:-translate-y-1">
                      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                        <img
                          src={asset(work.img)}
                          alt={work.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {work.live && (
                          <a
                            href={work.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 text-white text-[11px] font-semibold inline-flex items-center gap-1 border border-white/15 hover:bg-accent-500 transition-colors"
                          >
                            Live <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-accent-400 mb-1.5">
                          {work.tag}
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">{work.title}</h4>
                        <p className="text-sm text-neutral-400 leading-relaxed mb-5 flex-grow">
                          {work.desc}
                        </p>
                        <Link
                          to={`/work/${work.slug}`}
                          className="text-xs font-bold text-white hover:text-accent-400 inline-flex items-center gap-1"
                        >
                          Case Study Details <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* 4 In-House Products Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    slug: 'linksync',
                    name: 'LinkSync',
                    sub: 'Bio-Link SaaS MVP',
                    img: '/portfolio/LinkSync.jpg',
                    live: 'https://linksynk.vercel.app/',
                  },
                  {
                    slug: 'dgbill',
                    name: 'BillNow / DG Bill',
                    sub: 'GST Billing & Inventory',
                    img: '/portfolio/DG_Bill.jpg',
                  },
                  {
                    slug: 'dgstaff',
                    name: 'DG Staff',
                    sub: 'HRMS & Attendance Hub',
                    img: '/portfolio/DG_Staff.jpg',
                  },
                  {
                    slug: 'zylinn-ai',
                    name: 'Zylinn AI',
                    sub: 'Multilingual Voice AI',
                    img: '/portfolio/Zylinn_AI.jpg',
                  },
                ].map((prod, idx) => (
                  <FadeIn key={prod.slug} delay={idx * 0.06}>
                    <div className="bg-[#111115] border border-white/10 hover:border-emerald-500/60 rounded-2xl overflow-hidden flex flex-col h-full group transition-all duration-300 hover:-translate-y-1">
                      <div className="aspect-[16/10] overflow-hidden border-b border-white/10">
                        <img
                          src={asset(prod.img)}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div>
                          <Link to={`/work/${prod.slug}`} className="text-sm font-bold text-white hover:text-accent-400 block">
                            {prod.name}
                          </Link>
                          <span className="text-[11px] text-neutral-400">{prod.sub}</span>
                        </div>
                        {prod.live ? (
                          <a
                            href={prod.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${prod.name}`}
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors flex-shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <Link
                            to={`/work/${prod.slug}`}
                            aria-label={`View ${prod.name}`}
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent-500 flex items-center justify-center text-white transition-colors flex-shrink-0"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* 3-Step Delivery Process inside Dark Showcase */}
            <div className="pt-14 border-t border-white/10">
              <div className="mb-10 text-center max-w-2xl mx-auto">
                <span className="text-accent-400 font-bold uppercase text-xs tracking-widest block mb-2">
                  Delivery Methodology
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                  How DG Technix Delivers
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    step: '01',
                    title: 'Understand & Scope',
                    desc: 'We evaluate technical feasibility and deliver an explicit written scope, timeline, and fixed milestones before coding.',
                  },
                  {
                    step: '02',
                    title: 'Build & Iterate',
                    desc: 'Structured weekly sprints with live staging demos. You collaborate directly with the engineers shipping your build.',
                  },
                  {
                    step: '03',
                    title: 'Deploy & Scale',
                    desc: 'Production deployment, 100% IP handover, conversion tracking, and optional ongoing growth & SLA support.',
                  },
                ].map((s, idx) => (
                  <FadeIn key={s.step} delay={idx * 0.08}>
                    <div className="p-7 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-accent-500/40 transition-colors h-full">
                      <div className="w-11 h-11 rounded-xl gradient-orange text-white flex items-center justify-center font-extrabold text-base mb-5 shadow-md">
                        {s.step}
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">{s.title}</h4>
                      <p className="text-sm text-neutral-300 leading-relaxed">{s.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: TESTIMONIAL & VERIFIED CLIENT COLLABORATIONS
          ========================================================================= */}
      <section className="py-20 bg-[#F8FAFB] border-b border-gray-200/70">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeIn>
            <div className="bg-[#0B0B0F] text-white p-8 md:p-12 rounded-2xl border-l-4 border-accent-500 shadow-lg mb-14">
              <span className="text-xs font-bold text-accent-400 uppercase tracking-widest block mb-4">
                Verified Client Feedback
              </span>
              <blockquote className="text-lg md:text-xl font-light italic leading-relaxed text-gray-200 mb-6">
                &ldquo;DG Technix structured our service catalog and booking flow with remarkable clarity. Customers now understand our maintenance packages and pricing immediately, saving our team hours of back-and-forth consultation.&rdquo;
              </blockquote>
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <div className="font-bold text-white text-base">Operational Lead</div>
                  <div className="text-accent-400 text-sm">Purple Squad Home Services (Chennai, India)</div>
                </div>
                <a
                  href="https://purplesquad.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1"
                >
                  purplesquad.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </FadeIn>

          <div className="text-center">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">
              Verified Client Collaborations
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
              <a
                href="https://purplesquad.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:border-accent-500 transition-all hover:-translate-y-0.5 shadow-xs"
                title="Purple Squad"
              >
                <img src={asset('/purplesquad.png')} alt="Purple Squad" className="h-9 md:h-10 w-auto object-contain" />
              </a>

              <Link
                to="/work/gad-growths"
                className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:border-accent-500 transition-all hover:-translate-y-0.5 shadow-xs"
                title="GAD Growths"
              >
                <img src={asset('/gadgrowths.png')} alt="GAD Growths" className="h-9 md:h-10 w-auto object-contain" />
              </Link>

              <a
                href="https://organivaa.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:border-accent-500 transition-all hover:-translate-y-0.5 shadow-xs"
                title="Organivaa"
              >
                <span className="text-base font-heading font-bold text-emerald-800 tracking-tight flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span>
                  Organivaa
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: ASYMMETRIC FAQ ACCORDION (Accordion Left + Display Heading Right)
          ========================================================================= */}
      <section className="py-24 bg-[#F8FAFB] border-b border-gray-200/70">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: White Interactive Accordion Card */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="transition-colors">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-orange-50/40 transition-colors cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base font-bold text-gray-900 leading-snug">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Oversized Display Heading */}
            <div className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-28">
              <FadeIn>
                <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-accent-600 text-xs font-bold uppercase tracking-wider mb-4">
                  Got Questions?
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-[1.08] tracking-tight mb-5">
                  <span className="text-gray-900 block">Frequently Asked</span>
                  <span className="text-gradient-orange block">Questions</span>
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  Clear answers regarding our delivery milestones, WhatsApp automation, intellectual property, and international timezone overlap.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-accent-600 transition-colors"
                >
                  Have a specific requirement? Ask us directly <ArrowRight className="w-4 h-4" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: ANIMATED-BORDER QUICK ENQUIRY CTA (#contact)
          ========================================================================= */}
      <section id="contact" className="py-24 bg-[#F8FAFB]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <FadeIn>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-accent-600 text-xs font-bold uppercase tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Let&apos;s Create Together
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-[1.08] tracking-tight mb-6">
                  <span className="text-gray-900 block">Ready to elevate</span>
                  <span className="text-gradient-orange block">your digital presence?</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl">
                  Tell us what you&apos;re building or automating. Receive a clear scope, technical recommendations, and instant WhatsApp routing within 24&ndash;48 hours.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="px-6 py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    Open Full Project Scope Form <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="mailto:support@dgtechnix.com"
                    className="px-5 py-3 rounded-full bg-white border border-gray-300 hover:border-accent-500 text-gray-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-accent-600" />
                    support@dgtechnix.com
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Right: White Quick Enquiry Card with Sweeping Orange Border Glow */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <div className="w-full max-w-md p-[2px] rounded-2xl bg-gradient-to-r from-[#FF6B35] via-[#FF8F1C] to-[#FD4A00] bg-[length:200%_200%] animate-border-sweep shadow-xl">
                <form
                  onSubmit={handleQuickEnquirySubmit}
                  className="bg-white rounded-[14px] p-7 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-2xl font-heading font-extrabold text-gray-900">
                      Connect with us!
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <WhatsAppIcon className="w-3 h-3" /> Instant
                    </span>
                  </div>

                  <div>
                    <label htmlFor="quick-name" className="block text-xs font-bold text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      id="quick-name"
                      type="text"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg bg-[#FFF8F5] border border-[#F1C1A3] focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none text-sm text-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-email" className="block text-xs font-bold text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="quick-email"
                      type="email"
                      value={quickEmail}
                      onChange={(e) => setQuickEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#FFF8F5] border border-[#F1C1A3] focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none text-sm text-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-phone" className="block text-xs font-bold text-gray-700 mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="quick-phone"
                      type="tel"
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-lg bg-[#FFF8F5] border border-[#F1C1A3] focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none text-sm text-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label htmlFor="quick-help" className="block text-xs font-bold text-gray-700">
                        How can we help?
                      </label>
                      <span className="text-[11px] text-gray-400 font-medium">
                        {quickHelp.length} / 200
                      </span>
                    </div>
                    <textarea
                      id="quick-help"
                      rows={3}
                      maxLength={200}
                      value={quickHelp}
                      onChange={(e) => setQuickHelp(e.target.value)}
                      placeholder="Website, SaaS, Paid Ads, or WhatsApp Automation..."
                      className="w-full px-4 py-3 rounded-lg bg-[#FFF8F5] border border-[#F1C1A3] focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none text-sm text-gray-900 resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E47143] to-[#FF6A00] hover:brightness-110 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send Enquiry via WhatsApp ({WHATSAPP_DISPLAY})</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
