import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { Newspaper } from 'lucide-react';

export const NewsMediaPage: React.FC = () => {
  const { news, activeSiteContent } = useApp();

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <PageHero
        badge="Enterprise Newsroom & Publications"
        title="News, Media & Publications"
        description={`Official news updates and press releases from ${activeSiteContent.brandName}. All publications and news items are fully controlled from the admin panel.`}
        image="/conference_banner_new.png"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#005930] flex items-center justify-center mx-auto">
            <Newspaper className="w-7 h-7 text-[#cca159]" />
          </div>
          <h2 className="typo-h3 text-[#005930]">Newsroom &amp; Publications Feed</h2>
          <p className="typo-secondary text-slate-600 max-w-lg mx-auto">
            {news.length === 0
              ? 'No news articles are currently published. You can easily add and upload news articles, press releases, and publications directly from your Admin CMS dashboard.'
              : `Showing ${news.length} active news items. Manage and publish news updates from the Admin panel.`}
          </p>
        </div>
      </div>
    </div>
  );
};
