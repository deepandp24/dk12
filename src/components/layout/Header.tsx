import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Search, Globe, Shield, Cpu, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchModal from './SearchModal';
import { asset } from '../../lib/asset';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dropdown states
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [globalOpen, setGlobalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto transition-all duration-500 ease-out rounded-full border ${
            isScrolled
              ? 'max-w-5xl bg-[#0A0A0D]/90 backdrop-blur-xl border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)] py-2.5 px-4 sm:px-6 translate-y-1'
              : 'max-w-7xl bg-[#0A0A0D]/85 backdrop-blur-md border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.25)] py-3 px-4 sm:px-7'
          }`}
        >
          <div className="flex justify-between items-center gap-4">
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <img
                src={asset('/logo-color-on-dark.svg')}
                alt="DG Technix"
                className={`w-auto transition-all duration-300 ${
                  isScrolled ? 'h-7 md:h-8' : 'h-8 md:h-9'
                }`}
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-7">
              {/* Solutions Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <button className="flex items-center text-sm font-semibold text-gray-200 hover:text-accent-400 transition-colors py-1">
                  Solutions <ChevronDown className="ml-1 w-4 h-4 opacity-75" />
                </button>
                <AnimatePresence>
                  {solutionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 mt-2 w-64 bg-[#111115] text-white shadow-2xl rounded-2xl overflow-hidden py-2 border border-white/10"
                    >
                      <Link
                        to="/services"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Product Engineering
                      </Link>
                      <Link
                        to="/services/digital-marketing"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Digital Marketing & Ads
                      </Link>
                      <Link
                        to="/services/automation"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        AI & WhatsApp Automation
                      </Link>
                      <Link
                        to="/services"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Cloud & DevOps
                      </Link>
                      <div className="border-t border-white/10 my-2"></div>
                      <Link
                        to="/services/dedicated-team"
                        className="block px-4 py-2.5 text-sm font-bold text-accent-400 hover:bg-white/5 flex items-center"
                      >
                        <Users className="w-4 h-4 mr-2" /> Dedicated Team
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setIndustriesOpen(true)}
                onMouseLeave={() => setIndustriesOpen(false)}
              >
                <button className="flex items-center text-sm font-semibold text-gray-200 hover:text-accent-400 transition-colors py-1">
                  Industries <ChevronDown className="ml-1 w-4 h-4 opacity-75" />
                </button>
                <AnimatePresence>
                  {industriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 mt-2 w-56 bg-[#111115] text-white shadow-2xl rounded-2xl overflow-hidden py-2 border border-white/10"
                    >
                      <Link
                        to="/industries/fintech"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        FinTech
                      </Link>
                      <Link
                        to="/industries/healthcare"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Healthcare
                      </Link>
                      <Link
                        to="/industries/agriculture"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Agriculture
                      </Link>
                      <Link
                        to="/industries/e-commerce"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        E-commerce
                      </Link>
                      <Link
                        to="/industries/logistics"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Logistics
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setCompanyOpen(true)}
                onMouseLeave={() => setCompanyOpen(false)}
              >
                <button className="flex items-center text-sm font-semibold text-gray-200 hover:text-accent-400 transition-colors py-1">
                  Company <ChevronDown className="ml-1 w-4 h-4 opacity-75" />
                </button>
                <AnimatePresence>
                  {companyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 mt-2 w-64 bg-[#111115] text-white shadow-2xl rounded-2xl overflow-hidden py-2 border border-white/10"
                    >
                      <Link
                        to="/about"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        About DG Technix
                      </Link>
                      <Link
                        to="/work"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Case Studies & Work
                      </Link>
                      <Link
                        to="/insights"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Insights & Blog
                      </Link>
                      <div className="border-t border-white/10 my-2"></div>
                      <Link
                        to="/engineering"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium flex items-center"
                      >
                        <Cpu className="w-4 h-4 mr-2 text-accent-400" /> Architecture
                      </Link>
                      <Link
                        to="/security"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium flex items-center"
                      >
                        <Shield className="w-4 h-4 mr-2 text-emerald-400" /> Security & Privacy
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Global Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setGlobalOpen(true)}
                onMouseLeave={() => setGlobalOpen(false)}
              >
                <button className="flex items-center text-sm font-semibold text-gray-200 hover:text-accent-400 transition-colors py-1">
                  <Globe className="w-4 h-4 mr-1.5 text-accent-400" /> Regions
                </button>
                <AnimatePresence>
                  {globalOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 mt-2 w-48 bg-[#111115] text-white shadow-2xl rounded-2xl overflow-hidden py-2 border border-white/10"
                    >
                      <Link
                        to="/europe"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        UK & Europe
                      </Link>
                      <Link
                        to="/middle-east"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Middle East
                      </Link>
                      <Link
                        to="/australia"
                        className="block px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 hover:text-accent-400 font-medium"
                      >
                        Australia & APAC
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right Action Controls */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="text-gray-300 hover:text-accent-400 transition-colors p-2 rounded-full hover:bg-white/10"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
              <Link
                to="/work"
                className="px-4 py-2 rounded-full border border-accent-500/80 text-accent-400 hover:bg-accent-500 hover:text-white text-xs font-bold tracking-wide transition-all hover:-translate-y-0.5"
              >
                Our Work
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2 rounded-full bg-white text-neutral-950 hover:bg-accent-500 hover:text-white text-xs font-bold tracking-wide shadow-md transition-all hover:-translate-y-0.5"
              >
                Discuss Project
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="text-gray-300 hover:text-accent-400 transition-colors p-1.5"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="text-white p-1.5"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden mt-3 bg-[#101014] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <div className="px-5 py-5 flex flex-col max-h-[72vh] overflow-y-auto text-white">
                  <MobileAccordion title="Solutions">
                    <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Product Engineering</Link>
                    <Link to="/services/digital-marketing" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Digital Marketing & Ads</Link>
                    <Link to="/services/automation" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">AI & WhatsApp Automation</Link>
                    <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Cloud & DevOps</Link>
                    <Link to="/services/dedicated-team" onClick={() => setMobileMenuOpen(false)} className="text-accent-400 font-bold flex items-center">
                      <Users className="w-4 h-4 mr-2" /> Dedicated Team
                    </Link>
                  </MobileAccordion>

                  <MobileAccordion title="Industries">
                    <Link to="/industries/fintech" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">FinTech</Link>
                    <Link to="/industries/healthcare" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Healthcare</Link>
                    <Link to="/industries/agriculture" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Agriculture</Link>
                    <Link to="/industries/e-commerce" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">E-commerce</Link>
                    <Link to="/industries/logistics" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Logistics</Link>
                  </MobileAccordion>

                  <MobileAccordion title="Company">
                    <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">About DG Technix</Link>
                    <Link to="/work" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium">Case Studies</Link>
                    <Link to="/engineering" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium flex items-center">
                      <Cpu className="w-4 h-4 mr-2 text-accent-400" /> Architecture
                    </Link>
                    <Link to="/security" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium flex items-center">
                      <Shield className="w-4 h-4 mr-2 text-emerald-400" /> Security & Privacy
                    </Link>
                  </MobileAccordion>

                  <MobileAccordion title="Global Delivery">
                    <Link to="/europe" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-accent-400" /> UK & Europe
                    </Link>
                    <Link to="/middle-east" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-accent-400" /> Middle East
                    </Link>
                    <Link to="/australia" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 font-medium flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-accent-400" /> Australia & APAC
                    </Link>
                  </MobileAccordion>

                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      to="/work"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block w-full px-5 py-3 rounded-full border border-accent-500 text-accent-400 text-center font-bold text-sm"
                    >
                      Explore Our Work
                    </Link>
                    <Link
                      to="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block w-full btn btn-primary px-5 py-3.5 rounded-full text-center font-bold text-sm"
                    >
                      Discuss Your Project
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

const MobileAccordion = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0 py-1.5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-3 text-base font-bold text-white"
      >
        {title}
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180 text-accent-400' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col space-y-3.5 pb-4 pt-1 pl-2 text-sm">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
