import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import {
  Package,
  BookOpen,
  FileText,
  Globe,
  Palette,
  Sprout,
  CheckCircle2,
  ArrowRight,
  Send,
  X,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

export const ProductsServicesPage: React.FC = () => {
  const {
    services,
    submitEnquiry,
    setPaymentModalItem,
    seedlingPrices,
    activeSiteContent,
    bankDetails
  } = useApp();
  const currency = activeSiteContent.currencySymbol || '₦';
  const waDisplay = bankDetails.whatsappNumber || '09157062582';
  const waClean = waDisplay.replace(/\D/g, '').startsWith('0')
    ? '234' + waDisplay.replace(/\D/g, '').slice(1)
    : waDisplay.replace(/\D/g, '') || '2349157062582';
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteService, setQuoteService] = useState('Professional Ebook Writing');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !projectDetails) return;

    submitEnquiry({
      name: clientName,
      email: clientEmail,
      phone: clientPhone,
      subject: `Quotation Request: ${quoteService}`,
      message: projectDetails,
      type: 'General'
    });

    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setQuoteModalOpen(false);
      setProjectDetails('');
    }, 1800);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <PageHero
        badge="Service Offerings & Enterprise Solutions"
        title="Products & Professional Services"
        description="We help individuals, entrepreneurs, businesses, and farmers transform their ideas into professional books, modern websites, creative branding, and high-yield oil palm plantations."
        image="/agrotech_harvesting.jpg"
        icon={<Package className="w-3.5 h-3.5 text-[#cca159]" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        
        {/* Core Services Showcase */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="typo-eyebrow text-[#cca159] block mb-1">
                OUR SERVICE PORTFOLIO
              </span>
              <h2 className="typo-h2 text-slate-900">
                Your Ideas. Our Creativity. Your Success.
              </h2>
              <p className="typo-secondary text-slate-600 mt-1 max-w-2xl">
                Explore our core service divisions in writing, biography publishing, web development, graphic design, and certified F1 Hybrid Tenera oil palm seedlings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Service Image on Top of Card Before Descriptions */}
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner group/img">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#005930]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/20">
                      {service.category}
                    </div>
                  </div>

                  <div>
                    <h3 className="typo-card-title text-slate-900 group-hover:text-[#005930] transition-colors">
                      {service.title}
                    </h3>
                    <p className="typo-caption text-[#cca159] font-semibold mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="typo-secondary text-slate-600">
                    {service.description}
                  </p>

                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    {service.items.slice(0, 6).map((item, idx) => (
                      <div key={idx} className="flex items-start typo-caption text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#005930] shrink-0 mt-0.5 mr-2" />
                        <span>{item}</span>
                      </div>
                    ))}
                    {service.items.length > 6 && (
                      <div className="text-[11px] text-[#005930] font-semibold pl-5 pt-1">
                        + {service.items.length - 6} more specialized capabilities
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 space-y-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentModalItem({
                          title: service.title,
                          category: service.category,
                          unitPrice:
                            service.id.includes('agro') || service.title.toLowerCase().includes('seedling')
                              ? seedlingPrices.oneYear
                              : undefined,
                          quantity:
                            service.id.includes('agro') || service.title.toLowerCase().includes('seedling') ? 10 : undefined,
                          price:
                            service.id.includes('agro') || service.title.toLowerCase().includes('seedling')
                              ? `${currency}${seedlingPrices.threeMonth.toLocaleString()} – ${currency}${seedlingPrices.oneYear.toLocaleString()} / unit (1-Yr: ${currency}${seedlingPrices.oneYear.toLocaleString()})`
                              : 'Custom Quote / Deposit',
                          description: service.description
                        })
                      }
                      className="flex-1 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold rounded-xl text-xs shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#cca159]" />
                      <span>Buy / Pay Now</span>
                    </button>
                    <a
                      href={`https://wa.me/${waClean}?text=${encodeURIComponent(`Hello ${activeSiteContent.ceoName}, I am interested in your services for: ${service.title}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl shadow-sm transition-colors flex items-center justify-center cursor-pointer"
                      title={`Order on WhatsApp (${waDisplay})`}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteService(service.title);
                      setQuoteModalOpen(true);
                    }}
                    className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-[11px] transition-colors cursor-pointer"
                  >
                    Request Detailed Quotation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Step Customer Payment & Delivery Process (Prompt Item 12) */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cca159]">
              TRANSPARENT CLIENT PROCESS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              How to Order Services & Payment Arrangements
            </h2>
            <p className="text-slate-600 text-sm">
              We operate a simple, reliable, and mutually protective project workflow designed for complete peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                step: '01',
                title: 'Request a Quotation',
                desc: 'Contact us with your project idea, book concept, website specifications, or seedling quantities.'
              },
              {
                step: '02',
                title: 'Agree on Requirements',
                desc: 'We review the project scope, timeline, deliverables, and agree on transparent, fair pricing.'
              },
              {
                step: '03',
                title: 'Agreed Initial Deposit',
                desc: 'Client pays the agreed deposit commitment before creative writing or development begins.'
              },
              {
                step: '04',
                title: 'Review Previews',
                desc: 'We share detailed previews, chapter drafts, website mockups, or seedling inspection records for your feedback.'
              },
              {
                step: '05',
                title: 'Final Delivery',
                desc: 'Client completes the remaining balance upon satisfaction and receives final files, publications, or seedling dispatch.'
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 relative">
                <span className="text-3xl font-black text-[#cca159]/40 font-mono block">
                  {step.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="typo-card-title text-[#005930]">Ready to bring your ideas to life or pay your deposit?</h4>
              <p className="typo-caption text-slate-600">
                Bank Transfer: <strong>{bankDetails.bankName} · {bankDetails.accountNumber}</strong> ({bankDetails.accountName}) · WhatsApp Orders: <strong>{waDisplay}</strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setPaymentModalItem({
                    title: `${activeSiteContent.brandName} — Service Payment / Deposit`,
                    category: 'Services & Products',
                    price: 'Agreed Project Amount',
                    description: `Make your agreed service deposit or full payment via ${bankDetails.bankName} and confirm directly on WhatsApp.`
                  })
                }
                className="px-5 py-3 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ShoppingBag className="w-4 h-4 text-[#cca159]" />
                <span>Buy / Pay via {bankDetails.bankName}</span>
              </button>
              <a
                href={`https://wa.me/${waClean}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl shadow-md transition-all shrink-0"
              >
                WhatsApp Chat ({waDisplay})
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Quotation Request Modal */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setQuoteModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-1">
                LUKE CHUKWUNTA INTERNATIONAL
              </span>
              <h3 className="text-2xl font-bold text-[#005930]">
                Request a Service Quotation
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Selected: <strong>{quoteService}</strong>
              </p>
            </div>

            {quoteSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#005930] mx-auto" />
                <h4 className="text-lg font-bold text-[#005930]">Quotation Request Sent!</h4>
                <p className="text-xs text-slate-600">
                  Thank you, {clientName}. Luke Chukwunta will review your requirements and reply with a personalized quotation and schedule within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Dr. Ngozi Eze"
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. ngozi@example.com"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="e.g. 09157062582"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Service Required</label>
                  <select
                    value={quoteService}
                    onChange={(e) => setQuoteService(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  >
                    <option value="Professional Ebook & Book Writing">Professional Ebook & Book Writing</option>
                    <option value="Novel & Fiction Story Writing">Novel & Fiction Story Writing</option>
                    <option value="Biography & Autobiography Writing">Biography & Autobiography Writing</option>
                    <option value="Website Design & Development">Website Design & Development</option>
                    <option value="Creative Graphic Design & Branding">Creative Graphic Design & Branding</option>
                    <option value="Book Cover Design & Formatting">Book Cover Design & Formatting</option>
                    <option value="De LUKE Tenera Seedling Supply">
                      De LUKE Tenera Seedling Supply ({currency}{seedlingPrices.threeMonth.toLocaleString()} – {currency}{seedlingPrices.oneYear.toLocaleString()} / unit)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Project Description & Needs</label>
                  <textarea
                    rows={4}
                    required
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder="Tell us about your story, book topic, website features, or quantity of Tenera seedlings needed..."
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#005930] hover:bg-emerald-900 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Quotation Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
