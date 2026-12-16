export const WHATSAPP_NUMBER = '917845660306';
export const WHATSAPP_DISPLAY = '+91 78456 60306';

export interface WhatsAppTopic {
  id: string;
  label: string;
  badge: string;
  message: string;
}

export const WHATSAPP_ENQUIRY_TOPICS: WhatsAppTopic[] = [
  {
    id: 'website',
    label: 'Website / E-Commerce',
    badge: 'Web',
    message: "Hi DG Technix, I'd like to enquire about a Business Website or E-Commerce platform.",
  },
  {
    id: 'software',
    label: 'Custom Software / SaaS',
    badge: 'SaaS',
    message: "Hi DG Technix, I'd like to discuss Custom Software or SaaS development.",
  },
  {
    id: 'marketing',
    label: 'Digital Marketing & Ads',
    badge: 'Growth',
    message: "Hi DG Technix, I'm looking for Meta Ads, Google Ads, LinkedIn B2B, or Brand Strategy.",
  },
  {
    id: 'whatsapp-automation',
    label: 'WhatsApp Automation & Bots',
    badge: 'Automation',
    message: "Hi DG Technix, I'd like to set up automated WhatsApp enquiry & lead workflows for my business.",
  },
  {
    id: 'voice-ai',
    label: 'AI Voice Agents (Zylinn AI)',
    badge: 'AI',
    message: "Hi DG Technix, I'd like to enquire about Zylinn AI Multilingual Voice Agents.",
  },
  {
    id: 'general',
    label: 'General Project Enquiry',
    badge: 'Chat',
    message: "Hi DG Technix, I have a project enquiry and would like to discuss next steps.",
  },
];

export const buildWhatsAppUrl = (
  message = "Hi DG Technix, I'd like to enquire about a project."
): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export interface ProjectEnquiryFields {
  name?: string;
  workEmail?: string;
  company?: string;
  country?: string;
  projectType?: string[];
  budget?: string;
  timeline?: string;
  message?: string;
}

export const buildProjectWhatsAppMessage = (fields: ProjectEnquiryFields): string => {
  const lines = [
    '*New Project Enquiry — DG Technix*',
    fields.name ? `Name: ${fields.name}` : null,
    fields.workEmail ? `Email: ${fields.workEmail}` : null,
    fields.company ? `Company: ${fields.company}` : null,
    fields.country ? `Region: ${fields.country}` : null,
    fields.projectType && fields.projectType.length > 0
      ? `Requirements: ${fields.projectType.join(', ')}`
      : null,
    fields.budget ? `Budget: ${fields.budget}` : null,
    fields.timeline ? `Timeline: ${fields.timeline}` : null,
    fields.message ? `\nProject Details:\n${fields.message}` : null,
  ].filter(Boolean);

  if (lines.length <= 1) {
    return "Hi DG Technix, I'd like to discuss a new project.";
  }
  return lines.join('\n');
};
