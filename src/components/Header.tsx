import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types';
import {
  Menu,
  X,
  ChevronRight,
  Home,
  Building2,
  Sprout,
  Package,
  Users,
  FolderGit2,
  Microchip,
  Newspaper,
  Briefcase,
  MapPin,
  Leaf
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  home: <Home className="w-4 h-4 text-emerald-400" />,
  about: <Building2 className="w-4 h-4 text-emerald-400" />,
  agriculture: <Sprout className="w-4 h-4 text-emerald-400" />,
  fertilizer: <Leaf className="w-4 h-4 text-emerald-400" />,
  products: <Package className="w-4 h-4 text-emerald-400" />,
  services: <Package className="w-4 h-4 text-emerald-400" />,
  farmers: <Users className="w-4 h-4 text-emerald-400" />,
  projects: <FolderGit2 className="w-4 h-4 text-emerald-400" />,
  programmes: <Briefcase className="w-4 h-4 text-emerald-400" />,
  research: <Microchip className="w-4 h-4 text-emerald-400" />,
  news: <Newspaper className="w-4 h-4 text-emerald-400" />,
  contact: <MapPin className="w-4 h-4 text-emerald-400" />
};

export const Header: React.FC = () => {
  const { currentPage, setCurrentPage, activeSiteContent, bankDetails } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleLinks = [...(activeSiteContent.navLinks || [])]
    .filter((l) => l.visible)
    .sort((a, b) => a.order - b.order);

  const navLinks: { id: PageId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: ICON_MAP.home },
    ...visibleLinks.map((l) => ({
      id: l.pageId,
      label: l.label,
      icon: ICON_MAP[l.pageId] || <FolderGit2 className="w-4 h-4 text-emerald-400" />
    }))
  ];

  const handleNav = (id: PageId) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
  };

  const whatsappDigits = (bankDetails.whatsappNumber || '2349157062582').replace(/\D/g, '');
  const whatsappDisplay = activeSiteContent.contactWhatsapp || '09157062582';

  return (
    <header className="sticky top-0 left-0 right-0 w-full z-40 bg-[#042f20]/95 backdrop-blur-md border-b border-white/15 shadow-md transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand / Protected Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cca159] rounded-lg py-1 text-left cursor-pointer shrink-0"
        >
          <img
            src="/luke_chukwunta_logo.jpg"
            alt={`${activeSiteContent.brandName} Logo`}
            data-protected="true"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-[#cca159] shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-white drop-shadow-sm leading-tight">
              {activeSiteContent.brandName || 'LUKE CHUKWUNTA'}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[11px] tracking-wider uppercase font-semibold text-[#cca159]">
                De LUKE Ezeiji Agro Palm
              </span>
            </div>
          </div>
        </button>

        {/* Center Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-4 lg:gap-5 typo-nav text-white/90">
          {navLinks.map((item) => {
            const active = currentPage === item.id || currentPage.startsWith(`${item.id}/`);
            return (
              <button
                key={`${item.id}-${item.label}`}
                onClick={() => handleNav(item.id)}
                className={`py-1.5 transition-all cursor-pointer relative whitespace-nowrap ${
                  active
                    ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#cca159]'
                    : 'text-white/85 hover:text-white font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Area: Direct WhatsApp Order Desk */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <a
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 rounded-lg typo-btn text-sm bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center gap-1.5 shadow-md transition-all duration-300 whitespace-nowrap"
            title={`Chat & Order on WhatsApp: ${whatsappDisplay}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/85 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Right-Hand Side Floating Dropdown Menu Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 pointer-events-auto">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="absolute top-16 sm:top-18 right-3 sm:right-6 w-[calc(100vw-24px)] max-w-xs sm:max-w-sm h-auto max-h-[82vh] bg-slate-900 text-white rounded-2xl shadow-2xl z-10 flex flex-col overflow-hidden border border-white/25">
            <div className="relative z-10 p-3.5 border-b border-white/15 flex items-center justify-between bg-black/60 backdrop-blur-xs">
              <div className="flex items-center gap-2.5">
                <img
                  src="/luke_chukwunta_logo.jpg"
                  alt="Logo"
                  data-protected="true"
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-[#cca159]"
                />
                <div className="flex flex-col">
                  <span className="typo-label text-white leading-none">
                    {activeSiteContent.brandName || 'LUKE CHUKWUNTA'}
                  </span>
                  <span className="text-[11px] text-[#cca159] font-semibold mt-0.5">
                    Enterprise Navigation
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 overflow-y-auto px-3.5 py-3 space-y-1.5 max-h-[54vh]">
              {navLinks.map((item) => {
                const active = currentPage === item.id || currentPage.startsWith(`${item.id}/`);
                return (
                  <button
                    key={`${item.id}-${item.label}`}
                    onClick={() => handleNav(item.id)}
                    className={`w-full py-2.5 px-3 text-left rounded-lg typo-nav flex items-center justify-between transition-all cursor-pointer ${
                      active
                        ? 'bg-[#005930] text-white shadow-md border border-[#cca159]/60 font-semibold'
                        : 'text-white/95 hover:bg-white/15 hover:text-white bg-slate-950/40 border border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`p-1 rounded-md ${active ? 'bg-white/20' : 'bg-white/10'}`}>
                        {item.icon}
                      </div>
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${active ? 'text-[#cca159]' : 'opacity-60'}`} />
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 p-3.5 border-t border-white/15 bg-black/60 backdrop-blur-md">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn text-sm rounded-lg text-center shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Order &amp; Chat on WhatsApp ({whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
