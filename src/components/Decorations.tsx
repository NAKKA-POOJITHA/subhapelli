import React from 'react';
import { motion } from 'framer-motion';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="18" fill="#741E32" />
    <rect x="3" y="3" width="58" height="58" rx="15" stroke="#C6A15B" strokeWidth="2" />
    <path
      d="M32 13C26.5 20.5 23.5 27 23.5 33.5C23.5 39 27.2 43.5 32 45.5C36.8 43.5 40.5 39 40.5 33.5C40.5 27 37.5 20.5 32 13Z"
      fill="#C6A15B"
    />
    <path
      d="M18.5 24.5C17.2 31.8 19.8 38.2 24.6 42.2C21.5 36.2 21.6 30 23.8 24.8C22 24 20 23.9 18.5 24.5Z"
      fill="#FFF8EF"
      fillOpacity="0.92"
    />
    <path
      d="M45.5 24.5C46.8 31.8 44.2 38.2 39.4 42.2C42.5 36.2 42.4 30 40.2 24.8C42 24 44 23.9 45.5 24.5Z"
      fill="#FFF8EF"
      fillOpacity="0.92"
    />
    <circle cx="32" cy="49.5" r="2.6" fill="#C6A15B" />
  </svg>
);

export const VaruduIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <img
    src="/images/varudu-icon.jpg"
    alt=""
    aria-hidden="true"
    className={`rounded-lg bg-white p-0.5 object-contain ${className}`}
  />
);

export const VadhuvuIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <img
    src="/images/vadhuvu-icon.jpg"
    alt=""
    aria-hidden="true"
    className={`rounded-lg bg-[#FFF8EF] object-cover ${className}`}
  />
);

export const AllProfilesIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <img
    src="/images/all-profiles-icon.jpg"
    alt=""
    aria-hidden="true"
    className={`rounded-lg bg-[#FFF8EF] object-cover ${className}`}
  />
);

export const MandalaWatermark: React.FC<{ className?: string }> = ({
  className = 'w-80 h-80 opacity-15',
}) => (
  <motion.svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="92" stroke="#C6A15B" strokeWidth="1.2" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="74" stroke="#C6A15B" strokeWidth="1" />
    <circle cx="100" cy="100" r="52" stroke="#C6A15B" strokeWidth="1.2" strokeDasharray="2 5" />
    <circle cx="100" cy="100" r="26" stroke="#C6A15B" strokeWidth="1.2" />
    {Array.from({ length: 12 }).map((_, idx) => {
      const angle = idx * 30;
      return (
        <g key={idx} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 12C106 28 106 42 100 56C94 42 94 28 100 12Z"
            stroke="#C6A15B"
            strokeWidth="1.1"
          />
          <circle cx="100" cy="7" r="2" fill="#C6A15B" />
        </g>
      );
    })}
  </motion.svg>
);

export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C6A15B]" />
    <span className="w-3 h-3 rotate-45 border-2 border-[#C6A15B] bg-[#FFF8EF]" />
    <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C6A15B]" />
  </div>
);

const PARTICLES = [
  { left: '10%', top: '18%', size: 8, duration: 7, delay: 0 },
  { left: '25%', top: '72%', size: 6, duration: 9, delay: 1.2 },
  { left: '78%', top: '24%', size: 9, duration: 8, delay: 0.6 },
  { left: '88%', top: '68%', size: 7, duration: 10, delay: 1.8 },
  { left: '52%', top: '14%', size: 5, duration: 7.5, delay: 2.1 },
];

export const FloatingGoldParticles: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {PARTICLES.map((p, i) => (
      <motion.span
        key={i}
        className="absolute rounded-full bg-[#C6A15B]/35 blur-[0.5px]"
        style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
        animate={{
          y: [-10, 14, -10],
          opacity: [0.25, 0.7, 0.25],
          scale: [0.9, 1.2, 0.9],
        }}
        transition={{
          duration: p.duration,
          delay: p.delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);
