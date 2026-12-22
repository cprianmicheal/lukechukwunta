import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const {
    setCurrentPage,
    addSubscriber,
    seedlingPrices,
    activeSiteContent,
    bankDetails
  } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (addSubscriber(newsletterEmail)) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    }
  };

  const currency = activeSiteContent.currencySymbol || '₦';
  const whatsappDigits = (bankDetails.whatsappNumber || '2349157062582').replace(/\D/g, '');
  const phoneDisplay = activeSiteContent.contactWhatsapp || activeSiteContent.contactPhone || '09157062582';

  return (
    <footer className="w-full bg-[#005930] text-white pt-16 pb-12 px-6 sm:px-10 lg:px-14 border-t border-emerald-900">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Brand Banner with Protected Logo, Name & Social Media Icons */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 mb-14 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <img
              src="/luke_chukwunta_logo.jpg"
              alt={`${activeSiteContent.brandName} Logo`}
              data-protected="true"
              className="w-14 h-14 rounded-full object-cover ring-2 ring-[#cca159] shadow-lg shrink-0"
            />
            <div>
              <div className="typo-h4 text-white leading-tight">
                {activeSiteContent.brandName || 'LUKE CHUKWUNTA INTERNATIONAL'}
              </div>
              <p className="typo-secondary text-emerald-100 mt-1 font-medium">
                {activeSiteContent.brandTagline || 'Turning Ideas Into Opportunities · De LUKE Ezeiji Agro Palm Nigeria Limited'}
              </p>
            </div>
          </div>

          {/* Official Social Media Links & WhatsApp Direct Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://www.tiktok.com/@lukechukwunta"
              target="_blank"
              rel="noopener noreferrer"
              title="Follow Luke Chukwunta on TikTok"
              aria-label="TikTok: @lukechukwunta"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#000000] text-white hover:text-[#25F4EE] border border-white/15 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003 15.28 6.34 6.34 0 009.34 21.62a6.34 6.34 0 006.34-6.34V8.58a8.28 8.28 0 004.91 1.61V6.74a4.83 4.83 0 01-1-.05z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/lukchukwunta?mdxt=bG11Yzhua2VjcmE4"
              target="_blank"
              rel="noopener noreferrer"
              title="Follow Luke Chukwunta on Instagram"
              aria-label="Instagram: @lukchukwunta"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-white border border-white/15 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61596137595268"
              target="_blank"
              rel="noopener noreferrer"
              title="Connect on Facebook"
              aria-label="Facebook Profile"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] text-white border border-white/15 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              title={`Order & Chat on WhatsApp: ${phoneDisplay}`}
              className="px-4 py-2 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn text-sm rounded-full flex items-center gap-1.5 shadow-md transition-all duration-300"
            >
              <span>WhatsApp ({phoneDisplay})</span>
            </a>
          </div>
        </div>

        {/* Footer Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14 typo-secondary">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/luke_chukwunta_logo.jpg"
                alt="Logo"
                data-protected="true"
                className="w-9 h-9 rounded-full object-cover ring-1 ring-[#cca159]"
              />
              <span className="typo-card-title text-white">
                {activeSiteContent.brandName || 'Luke Chukwunta International'}
              </span>
            </div>
            <p className="text-white/85 leading-relaxed max-w-sm">
              {activeSiteContent.footerDescription}
            </p>
            <div className="space-y-1.5 text-white/80 typo-caption">
              <div><strong>Founder &amp; Owner:</strong> {activeSiteContent.ceoName}</div>
              <div><strong>Operational Base:</strong> {activeSiteContent.contactAddress}</div>
              <div><strong>Direct Call &amp; Orders WhatsApp:</strong> {phoneDisplay}</div>
              <div><strong>Official Email:</strong> {activeSiteContent.contactEmail}</div>
            </div>
          </div>

          {/* Col 2: Writing & Digital */}
          <div>
            <h4 className="typo-label text-[#f2cb63] mb-4 uppercase tracking-wider">
              Writing &amp; Digital
            </h4>
            <ul className="space-y-2.5 text-white/85">
              <li><button onClick={() => setCurrentPage('projects')} className="hover:text-white transition-colors cursor-pointer">Professional Ebook Writing</button></li>
              <li><button onClick={() => setCurrentPage('projects')} className="hover:text-white transition-colors cursor-pointer">Novel &amp; Fiction Writing</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors cursor-pointer">Biography &amp; Autobiography</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors cursor-pointer">Website Design &amp; Development</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors cursor-pointer">Graphic Design &amp; Branding</button></li>
            </ul>
          </div>

          {/* Col 3: De LUKE Agro Palm (Dynamic Prices) */}
          <div>
            <h4 className="typo-label text-[#f2cb63] mb-4 uppercase tracking-wider">
              De LUKE Agro Palm
            </h4>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <button onClick={() => setCurrentPage('agriculture')} className="hover:text-white transition-colors cursor-pointer">
                  1-Month Tenera {seedlingPrices.oneMonth ? `(${currency}${seedlingPrices.oneMonth.toLocaleString()})` : 'Seedlings'}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('agriculture')} className="hover:text-white transition-colors cursor-pointer">
                  3-Month Tenera ({currency}{seedlingPrices.threeMonth.toLocaleString()})
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('agriculture')} className="hover:text-white transition-colors cursor-pointer">
                  8-Month Tenera ({currency}{seedlingPrices.eightMonth.toLocaleString()})
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('agriculture')} className="hover:text-white transition-colors cursor-pointer">
                  1-Year Tenera ({currency}{seedlingPrices.oneYear.toLocaleString()})
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('fertilizer')} className="hover:text-white transition-colors cursor-pointer font-semibold text-emerald-200">
                  Fertilizers &amp; Soil Nutrition
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Newsletter */}
          <div className="space-y-4">
            <h4 className="typo-label text-[#f2cb63] uppercase tracking-wider">
              Updates &amp; Orders
            </h4>
            <ul className="space-y-2 text-white/85">
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors cursor-pointer">About Founder</button></li>
              <li><button onClick={() => setCurrentPage('farmers')} className="hover:text-white transition-colors cursor-pointer">Farmer Programmes</button></li>
              <li><button onClick={() => setCurrentPage('news')} className="hover:text-white transition-colors cursor-pointer">News &amp; Media</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors cursor-pointer">Order Quotation Desk</button></li>
            </ul>

            <form onSubmit={handleNewsletter} className="pt-2 space-y-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Email for farm & book updates"
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 typo-caption outline-none focus:border-[#cca159]"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-[#cca159] hover:bg-[#b58c42] text-slate-950 typo-caption font-bold cursor-pointer transition-colors"
              >
                {newsletterSubmitted ? 'Subscribed ✓' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between typo-caption text-white/70 gap-4">
          <div>{activeSiteContent.footerCopyright}</div>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Enugu State, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
