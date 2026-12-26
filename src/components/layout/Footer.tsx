import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight, Mail, ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { asset } from '../../lib/asset';
import SocialLinks from '../ui/SocialLinks';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import AnimatedBeams from '../ui/AnimatedBeams';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../../lib/whatsapp';

const Footer = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <AnimatedBeams meteorCount={4} className="opacity-45" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Top Row: Brand & Primary Quick Links */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-md">
            <Link to="/" className="inline-block mb-4">
              <img src={asset('/logo-color-on-dark.svg')} alt="DG Technix" className="h-10 md:h-12 w-auto" />
            </Link>
            <p className="text-accent-400 mb-2 font-bold tracking-widest uppercase text-[11px]">
              Digital &bull; Marketing &bull; Technology
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Engineering solutions built around your business—custom software, AI automation, performance ads, and brand systems.
            </p>
          </div>

          {/* 3 Contact Highlight Cards inspired by sleek dark agency footers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={buildWhatsAppUrl("Hi DG Technix, I'd like to make a project enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#25D366]/60 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">WhatsApp Enquiry</div>
                <div className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors">{WHATSAPP_DISPLAY}</div>
              </div>
            </a>

            <a
              href="mailto:support@dgtechnix.com"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-accent-500/60 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg gradient-orange text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">Send Email</div>
                <div className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">support@dgtechnix.com</div>
              </div>
            </a>

            <Link
              to="/contact"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-accent-500/60 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg gradient-orange text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">Global Delivery</div>
                <div className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">India &bull; UK &bull; UAE &bull; AU</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Middle Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 py-14">
          {/* Social & Regions */}
          <div className="col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">Follow Us</p>
            <SocialLinks variant="pills" className="mb-6" />

            <h4 className="text-white font-bold mb-2 flex items-center text-sm">
              <Globe className="w-4 h-4 mr-2 text-accent-500" />
              Delivery Timezone Overlap
            </h4>
            <p className="text-gray-400 text-xs flex flex-wrap gap-2 mb-6">
              <span>India Hub</span>
              <span className="text-gray-600">|</span>
              <Link to="/europe" className="hover:text-accent-400 transition-colors">UK &amp; Europe</Link>
              <span className="text-gray-600">|</span>
              <Link to="/middle-east" className="hover:text-accent-400 transition-colors">Middle East</Link>
              <span className="text-gray-600">|</span>
              <Link to="/australia" className="hover:text-accent-400 transition-colors">Australia</Link>
            </p>

            <div className="max-w-[220px]">
              <label htmlFor="region-select" className="sr-only">Select Region</label>
              <select
                id="region-select"
                onChange={handleLanguageChange}
                defaultValue={i18n.language}
                className="bg-white/5 text-gray-200 border border-white/15 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-accent-500 w-full"
              >
                <option value="en" className="bg-neutral-900">Global (English)</option>
                <option value="en-GB" className="bg-neutral-900">UK &amp; Europe</option>
                <option value="en-AU" className="bg-neutral-900">Australia &amp; APAC</option>
                <option value="en-AE" className="bg-neutral-900">Middle East</option>
              </select>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white font-heading">Solutions</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="text-gray-400 hover:text-accent-400 transition-colors">Custom Software</Link></li>
              <li><Link to="/services/web-development" className="text-gray-400 hover:text-accent-400 transition-colors">Web Applications</Link></li>
              <li><Link to="/services/digital-marketing" className="text-gray-400 hover:text-accent-400 transition-colors">Digital Marketing &amp; Ads</Link></li>
              <li><Link to="/services/automation" className="text-gray-400 hover:text-accent-400 transition-colors">WhatsApp &amp; AI Automation</Link></li>
              <li><Link to="/services/dedicated-team" className="text-gray-400 hover:text-accent-400 transition-colors">Dedicated Teams</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white font-heading">Industries</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/industries/fintech" className="text-gray-400 hover:text-accent-400 transition-colors">FinTech</Link></li>
              <li><Link to="/industries/healthcare" className="text-gray-400 hover:text-accent-400 transition-colors">Healthcare</Link></li>
              <li><Link to="/industries/agriculture" className="text-gray-400 hover:text-accent-400 transition-colors">Agriculture</Link></li>
              <li><Link to="/industries/e-commerce" className="text-gray-400 hover:text-accent-400 transition-colors">E-commerce</Link></li>
              <li><Link to="/industries/logistics" className="text-gray-400 hover:text-accent-400 transition-colors">Logistics</Link></li>
            </ul>
          </div>

          {/* Company & Architecture */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white font-heading">Company</h4>
            <ul className="space-y-3 mb-6 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-accent-400 transition-colors">About DG Technix</Link></li>
              <li><Link to="/work" className="text-gray-400 hover:text-accent-400 transition-colors">Our Work &amp; Products</Link></li>
              <li><Link to="/engineering" className="text-gray-400 hover:text-accent-400 transition-colors">Architecture</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-accent-400 transition-colors">Security &amp; Privacy</Link></li>
              <li><Link to="/insights" className="text-gray-400 hover:text-accent-400 transition-colors">Technical Insights</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white font-heading">Connect</h4>
            <div className="flex flex-col space-y-3 text-sm">
              <a
                href={buildWhatsAppUrl("Hi DG Technix, I'd like to make an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-gray-300 hover:text-[#25D366] transition-colors group"
              >
                <span className="w-7 h-7 rounded-sm bg-[#25D366] flex items-center justify-center text-white shadow-xs">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span>WhatsApp Enquiry</span>
              </a>
              <SocialLinks variant="list" />
              <a
                href="https://www.linkedin.com/company/dg-technix"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-accent-400 transition-colors"
              >
                <ArrowRight className="w-4 h-4 mr-2" /> LinkedIn
              </a>
              <a
                href="https://github.com/dineshjadeja08"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-accent-400 transition-colors"
              >
                <ArrowRight className="w-4 h-4 mr-2" /> GitHub
              </a>
              <a
                href="mailto:support@dgtechnix.com"
                className="flex items-center text-gray-400 hover:text-accent-400 transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" /> Direct Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Accent Divider + Back to Top */}
        <div className="pt-8 border-t border-accent-500/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 md:pr-56">
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-accent-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-accent-400 transition-colors">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-accent-400 transition-colors">Cookie Policy</Link>
          </div>

          <p className="text-accent-400 font-medium text-center">
            &copy; {new Date().getFullYear()} DG Technix. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Back to Top</span>
            <span className="w-7 h-7 rounded-md gradient-orange text-white flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
