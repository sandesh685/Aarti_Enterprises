import React from 'react';

interface BrandLogoProps {
  light?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ light = false }) => {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1765B5] rounded-lg"
      aria-label="Aarti Enterprises Home"
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
          light
            ? 'bg-white text-[#102D55] shadow-sm'
            : 'bg-[#102D55] text-white shadow-sm'
        }`}
      >
        <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M11 30L18.5 10H21.5L29 30H24.8L23 25H17L15.2 30H11ZM18.1 21.8H21.9L20 16.2L18.1 21.8Z"
            fill="currentColor"
          />
          <circle cx="30.5" cy="10.5" r="3" fill="#E9C65A" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold text-lg tracking-tight ${
            light ? 'text-white' : 'text-[#102D55]'
          }`}
        >
          Aarti Enterprises
        </span>
        <span
          className={`text-[11px] font-medium tracking-wider uppercase ${
            light ? 'text-blue-200/90' : 'text-[#1765B5]'
          }`}
        >
          Shirur, Pune • Product Supply
        </span>
      </div>
    </a>
  );
};
