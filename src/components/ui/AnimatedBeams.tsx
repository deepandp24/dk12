import React from 'react';

interface AnimatedBeamsProps {
  meteorCount?: number;
  className?: string;
}

const METEORS = [
  { top: '-5%', left: '15%', delay: '0s', duration: '6s' },
  { top: '8%', left: '35%', delay: '1.8s', duration: '5.5s' },
  { top: '-10%', left: '55%', delay: '0.7s', duration: '7s' },
  { top: '12%', left: '72%', delay: '2.6s', duration: '6.2s' },
  { top: '2%', left: '88%', delay: '1.1s', duration: '5.8s' },
  { top: '20%', left: '95%', delay: '3.4s', duration: '6.6s' },
  { top: '-8%', left: '42%', delay: '4.2s', duration: '5.2s' },
  { top: '18%', left: '62%', delay: '2.1s', duration: '6.8s' },
];

/**
 * Diagonal background vector beams and orange meteor streaks for dark hero/footer canvases.
 */
const AnimatedBeams: React.FC<AnimatedBeamsProps> = ({
  meteorCount = 8,
  className = '',
}) => {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Curved diagonal vector beams */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="dg-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8F1C" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF6A00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FD4A00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[-220, -140, -60, 20, 100, 180, 260, 340, 420].map((offset, idx) => (
          <path
            key={idx}
            d={`M${offset} -80C${offset + 180} 60 ${offset + 340} 180 ${offset + 560} 390`}
            stroke="url(#dg-beam-grad)"
            strokeWidth={idx % 3 === 0 ? '1' : '0.6'}
          />
        ))}
      </svg>

      {/* Orange meteor streaks */}
      {METEORS.slice(0, meteorCount).map((m, idx) => (
        <span
          key={idx}
          className="animate-meteor absolute h-[1.5px] w-24 rounded-full bg-gradient-to-r from-[#FF8F1C] via-[#FF6A00] to-transparent shadow-[0_0_8px_rgba(255,106,0,0.6)]"
          style={
            {
              top: m.top,
              left: m.left,
              animationDelay: m.delay,
              '--meteor-duration': m.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

export default AnimatedBeams;
