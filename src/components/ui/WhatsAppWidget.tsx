import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Check } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_ENQUIRY_TOPICS,
  buildWhatsAppUrl,
} from '../../lib/whatsapp';

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState(WHATSAPP_ENQUIRY_TOPICS[0].id);
  const [visitorName, setVisitorName] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [cookieBannerVisible, setCookieBannerVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !localStorage.getItem('cookie-consent');
  });

  useEffect(() => {
    const onAccepted = () => setCookieBannerVisible(false);
    window.addEventListener('cookie-consent-accepted', onAccepted);
    return () => window.removeEventListener('cookie-consent-accepted', onAccepted);
  }, []);

  const selectedTopic =
    WHATSAPP_ENQUIRY_TOPICS.find((t) => t.id === selectedTopicId) ||
    WHATSAPP_ENQUIRY_TOPICS[0];

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      `*Automated Website Enquiry — ${selectedTopic.label}*`,
      visitorName.trim() ? `Name: ${visitorName.trim()}` : null,
      `Message: ${customNote.trim() || selectedTopic.message}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(parts.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`fixed right-5 md:right-6 z-50 transition-all duration-300 ${
        cookieBannerVisible ? 'bottom-28 md:bottom-20' : 'bottom-5 md:bottom-6'
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[330px] sm:w-[360px] bg-white rounded-sm shadow-2xl border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-navy-900 text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#25D366]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight flex items-center gap-1.5">
                    DG Technix WhatsApp
                    <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  </div>
                  <div className="text-[11px] text-gray-300">
                    Instant Enquiry &bull; {WHATSAPP_DISPLAY}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp enquiry box"
                className="text-gray-400 hover:text-white p-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Automated Enquiry Form */}
            <form onSubmit={handleStartChat} className="p-4 space-y-3.5 bg-gray-50">
              <div className="bg-white border border-gray-200 rounded-sm p-3 text-xs text-gray-700 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                <span>
                  Select your enquiry topic below for instant WhatsApp routing and fast scoping response.
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  1. Choose Service / Topic
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {WHATSAPP_ENQUIRY_TOPICS.map((topic) => {
                    const active = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`text-left px-2.5 py-2 rounded-sm border text-xs font-medium transition-all flex items-center justify-between ${
                          active
                            ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-accent-500'
                        }`}
                      >
                        <span className="truncate pr-1">{topic.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#25D366] flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="wa-widget-name" className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  2. Your Name (Optional)
                </label>
                <input
                  id="wa-widget-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 text-xs bg-white border border-gray-300 rounded-sm focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="wa-widget-note" className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  3. Quick Requirement Note (Optional)
                </label>
                <textarea
                  id="wa-widget-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={selectedTopic.message}
                  className="w-full px-3 py-2 text-xs bg-white border border-gray-300 rounded-sm focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-sm bg-[#25D366] hover:bg-[#1EB956] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send WhatsApp Enquiry</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open WhatsApp Automated Enquiry"
        className="ml-auto flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer border-2 border-white/80"
      >
        <WhatsAppIcon className="w-6 h-6 text-white" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide pr-1">
          WhatsApp Enquiry
        </span>
      </button>
    </div>
  );
};

export default WhatsAppWidget;
