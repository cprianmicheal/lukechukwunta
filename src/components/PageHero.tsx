import React from 'react';

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  image: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  description,
  image,
  children
}) => {
  const [currentSrc, setCurrentSrc] = React.useState(image || '/hero-bg.jpg');

  React.useEffect(() => {
    setCurrentSrc(image || '/hero-bg.jpg');
  }, [image]);

  const showBadge = badge && !badge.toLowerCase().includes('de luke ezeiji');

  return (
    <div className="w-full">
      {/* Unobstructed Hero Image — ZERO text, pills, icons or dark overlays over image */}
      <div className="w-full h-[220px] sm:h-[300px] lg:h-[360px] bg-slate-900 overflow-hidden border-b border-slate-200">
        <img
          src={currentSrc}
          alt={title}
          onError={() => {
            if (currentSrc !== '/hero-bg.jpg') {
              setCurrentSrc('/hero-bg.jpg');
            }
          }}
          fetchPriority="high"
          decoding="async"
          className="hero-img w-full h-full object-cover object-center"
          data-hero="true"
        />
      </div>

      {/* Page Heading, Eyebrow, Description & Action Controls Below Hero Image */}
      <div className="bg-white border-b border-slate-200 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          {showBadge && (
            <span className="typo-eyebrow text-[#cca159] block">
              {badge}
            </span>
          )}

          <h1 className="typo-hero-h1 text-[#005930] max-w-[22ch]">
            {title}
          </h1>

          {description && (
            <p className="typo-hero-desc text-slate-600 max-w-4xl border-l-4 border-[#005930] pl-4 py-0.5">
              {description}
            </p>
          )}

          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </div>
  );
};


