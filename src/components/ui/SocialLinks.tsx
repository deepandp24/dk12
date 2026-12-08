import React from 'react';

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/dg_technix/?hl=en',
    label: 'Follow DG Technix on Instagram',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-white"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61596736019763',
    label: 'Follow DG Technix on Facebook',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 text-white"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

interface SocialLinksProps {
  variant?: 'pills' | 'list';
  className?: string;
}

/**
 * Renders DG Technix's official Facebook and Instagram links with white icons.
 */
const SocialLinks: React.FC<SocialLinksProps> = ({ variant = 'pills', className = '' }) => {
  if (variant === 'list') {
    return (
      <div className={`flex flex-col space-y-3 text-sm ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="inline-flex items-center gap-2.5 text-gray-300 hover:text-accent-400 transition-colors group"
          >
            <span className="w-7 h-7 rounded-sm bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-accent-500 group-hover:border-accent-500 transition-colors">
              {item.icon}
            </span>
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-white/10 hover:bg-accent-500 text-white border border-white/20 hover:border-accent-500 transition-all duration-300 hover:-translate-y-0.5 shadow-xs"
        >
          {item.icon}
          <span className="text-xs font-semibold tracking-wide text-white">{item.name}</span>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
