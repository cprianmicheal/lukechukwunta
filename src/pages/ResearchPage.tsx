import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import {
  Globe,
  ExternalLink,
  Laptop,
  Smartphone,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Code2,
  Layers,
  ShoppingBag,
  Briefcase,
  Sparkles,
  ArrowRight,
  Send,
  X,
  Eye,
  Landmark
} from 'lucide-react';
import { WebProject } from '../types';

export const ResearchPage: React.FC = () => {
  const { webProjects, submitEnquiry, setPaymentModalItem, bankDetails, activeSiteContent } = useApp();
  const waDisplay = bankDetails.whatsappNumber || '09157062582';
  const waClean = waDisplay.replace(/\D/g, '').startsWith('0')
    ? '234' + waDisplay.replace(/\D/g, '').slice(1)
    : waDisplay.replace(/\D/g, '') || '2349157062582';
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<WebProject | null>(null);

  // Website Order Modal
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [projectType, setProjectType] = useState('Corporate Website');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectScope, setProjectScope] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const categories = ['All', 'Corporate', 'E-Commerce', 'Web Application', 'Portfolio & Author', 'Agro-Platform'];

  const filteredProjects = webProjects.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    submitEnquiry({
      name: clientName,
      email: clientEmail || `${clientPhone.replace(/\D/g, '')}@client.org`,
      phone: clientPhone,
      subject: `New Website Project Request: ${projectType}`,
      message: `Project Type: ${projectType}\nDetails: ${projectScope}\nClient Phone: ${clientPhone}`,
      type: 'General'
    });

    setOrderSubmitted(true);
    setTimeout(() => {
      setOrderSubmitted(false);
      setOrderModalOpen(false);
      setClientName('');
      setClientPhone('');
      setClientEmail('');
      setProjectScope('');
    }, 2500);
  };

  const whatsAppOrderHref = `https://wa.me/${waClean}?text=${encodeURIComponent(
    `Hello ${activeSiteContent.ceoName}, I am interested in building a website with ${activeSiteContent.brandName}.\n\nProject Type: ${projectType}\nName: ${clientName || 'Prospective Client'}\nNotes: ${projectScope || 'Looking for a custom quote'}`
  )}`;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Banner relating directly to Website Development */}
      <PageHero
        badge="Web Design & Digital Solutions Division"
        title="Websites & Custom Digital Solutions"
        description={`High-performance websites, corporate portals, and custom web applications designed and built by ${activeSiteContent.brandName}. Helping businesses, agro-enterprises, and global brands thrive online.`}
        image="/agrotech_digital_field.jpg"
      >
        <div className="pt-3 flex flex-wrap items-center gap-3">
          <button
            onClick={() =>
              setPaymentModalItem({
                title: 'Custom Website & Digital Solution Package',
                category: 'Web Design & Digital Solutions',
                price: 'Custom Project Deposit / Agreed Package',
                description:
                  `Transfer your website design deposit or full payment to ${bankDetails.bankName} (${bankDetails.accountNumber}), then send your payment receipt and project details directly to our WhatsApp.`
              })
            }
            className="px-6 py-2.5 rounded-xl bg-[#cca159] hover:bg-amber-600 text-white typo-btn shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Landmark className="w-4 h-4" />
            <span>Buy / Pay for a Website</span>
          </button>
          <button
            onClick={() => setOrderModalOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-[#005930] hover:bg-white hover:text-[#005930] text-white typo-btn shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer border-2 border-emerald-500/40"
          >
            <Code2 className="w-4 h-4 text-[#cca159]" />
            <span>Request Free Quote</span>
          </button>
          <a
            href={`https://wa.me/${waClean}?text=${encodeURIComponent(`Hello ${activeSiteContent.ceoName}, I would like to discuss a website project`)}`}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn shadow-sm transition-all flex items-center gap-2"
          >
            <Smartphone className="w-4 h-4 text-white" />
            <span>WhatsApp ({waDisplay})</span>
          </a>
        </div>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Core Web Development Pillars */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="typo-eyebrow text-[#cca159] block mb-2">
              End-to-End Web Capabilities
            </span>
            <h2 className="typo-h2 text-[#005930]">
              Website Solutions Built for Growth
            </h2>
            <p className="typo-secondary text-slate-600 mt-2">
              Every website engineered by {activeSiteContent.ceoName} is mobile-first, SEO-ready, secured, and crafted with high-impact visual design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Briefcase className="w-6 h-6 text-[#005930]" />,
                title: 'Corporate & Business Websites',
                desc: 'Present your company with authority. Fast loading, responsive layouts, client inquiry funnels, and executive branding.'
              },
              {
                icon: <ShoppingBag className="w-6 h-6 text-[#cca159]" />,
                title: 'E-Commerce & Online Stores',
                desc: 'Complete digital storefronts with product catalogs, shopping carts, WhatsApp ordering, and secure payment checkout.'
              },
              {
                icon: <Code2 className="w-6 h-6 text-emerald-600" />,
                title: 'Custom Web Applications & Portals',
                desc: 'Tailored administrative dashboards, member logins, customer databases, and automated reporting systems.'
              },
              {
                icon: <Globe className="w-6 h-6 text-blue-600" />,
                title: 'Author, Book & Portfolio Sites',
                desc: 'Stunning platforms designed specifically for authors, thought leaders, executives, and creative artists.'
              },
              {
                icon: <Zap className="w-6 h-6 text-amber-500" />,
                title: 'Performance & Speed Optimization',
                desc: 'Lightning-fast load speeds, SEO optimization for Google indexing, and smooth transitions across all devices.'
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-[#005930]" />,
                title: 'Hosting, Security & Support',
                desc: 'SSL certificate installation, domain connection, daily database backups, and ongoing technical maintenance.'
              }
            ].map((srv, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {srv.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#005930] transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#005930]">
                  <span>Included in every build</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#005930]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Website Portfolio Section (Managed from Admin Panel) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-1">
                Portfolio Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Websites Built by Luke Chukwunta
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore real web platforms designed, developed, and deployed for businesses, authors, and agricultural projects.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#005930] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Web Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Website Screenshot with Hover Zoom */}
                  <div className="relative h-56 overflow-hidden bg-slate-900">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-white/20">
                      <span className={`w-2 h-2 rounded-full ${proj.status === 'Live' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      <span>{proj.status}</span>
                    </div>

                    <div className="absolute top-3 right-3 bg-[#cca159] text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase shadow-sm">
                      {proj.category}
                    </div>

                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-[11px] text-white/80 font-medium">{proj.client}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#005930] transition-colors leading-snug mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-3 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="text-xs font-bold text-[#005930] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <button
                      onClick={() =>
                        setPaymentModalItem({
                          title: `Website Package: ${proj.title}`,
                          category: proj.category,
                          price: 'Custom Project Deposit / Full Payment',
                          description: `Order a website similar to ${proj.title}. Pay into ${bankDetails.bankName} (${bankDetails.accountNumber}) and confirm receipt on WhatsApp.`
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#005930] hover:bg-emerald-900 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3 text-[#cca159]" />
                      <span>Buy Similar</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Website Project Callout */}
        <div className="bg-gradient-to-r from-[#005930] to-[#003820] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-[#f2cb63] text-xs font-bold uppercase tracking-wider">
              Ready to Launch Your Website?
            </span>
            <h3 className="typo-h3 text-white">
              Get a Professional Website Built by {activeSiteContent.brandName}
            </h3>
            <p className="text-white/80 typo-secondary">
              Whether you need an e-commerce platform, a corporate showcase, or an author portfolio, we deliver modern code, search engine readiness, and reliable post-launch support.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => setOrderModalOpen(true)}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#cca159] hover:bg-[#b88f47] text-white typo-btn shadow-md transition-all cursor-pointer"
            >
              Request Website Quote
            </button>
            <a
              href={`tel:${waDisplay}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white typo-btn border border-white/25 transition-all text-center"
            >
              Call / Orders: {waDisplay}
            </a>
          </div>
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 w-full bg-slate-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 bg-[#005930] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                {selectedProject.category}
              </div>
            </div>

            <div className="p-7 space-y-5">
              <div>
                <span className="text-xs font-bold text-[#cca159] uppercase tracking-wider">
                  Client: {selectedProject.client}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Technologies & Frameworks
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-emerald-50 text-[#005930] text-xs font-semibold border border-emerald-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Status: <strong className="text-slate-800">{selectedProject.status}</strong>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      const title = selectedProject.title;
                      const category = selectedProject.category;
                      setSelectedProject(null);
                      setPaymentModalItem({
                        title: `Website Package: ${title}`,
                        category,
                        price: 'Custom Website Deposit / Full Payment',
                        description: `Direct Access Bank payment to order a website like "${title}".`
                      });
                    }}
                    className="px-4 py-2 bg-[#cca159] hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    <span>Buy / Pay Now</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      setProjectType(selectedProject.title);
                      setOrderModalOpen(true);
                    }}
                    className="px-4 py-2 bg-[#005930] hover:bg-white hover:text-[#005930] border border-[#005930] text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Website Order / Consultation Modal */}
      {orderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 relative">
            <button
              onClick={() => setOrderModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSubmitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#005930] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Request Received!</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you! Luke Chukwunta will review your project brief and get back to you via phone or WhatsApp shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-[#cca159] uppercase tracking-wider">
                    Luke Chukwunta International
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Start Your Website Project</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tell us what kind of website you need. We provide transparent pricing and fast turnaround.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Website Type
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#005930] focus:outline-none"
                  >
                    <option value="Corporate / Company Website">Corporate / Company Website</option>
                    <option value="E-Commerce / Online Store">E-Commerce / Online Store</option>
                    <option value="Author & Book Publishing Site">Author & Book Publishing Site</option>
                    <option value="Agro-Enterprise Portal">Agro-Enterprise Portal</option>
                    <option value="Custom Web Application">Custom Web Application</option>
                    <option value="Website Redesign & Speed Optimization">Website Redesign & Speed Optimization</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Chief Emeka"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#005930] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#005930] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Details & Features Needed
                  </label>
                  <textarea
                    rows={3}
                    value={projectScope}
                    onChange={(e) => setProjectScope(e.target.value)}
                    placeholder="Describe the website you want built, pages needed, or reference websites..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#005930] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#005930] hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Project Brief</span>
                  </button>
                  <a
                    href={whatsAppOrderHref}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
