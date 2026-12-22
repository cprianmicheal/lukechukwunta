import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import {
  MapPin,
  Phone,
  Send,
  MessageSquare,
  CheckCircle,
  Mail,
  Sprout,
  Globe,
  Clock,
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { submitEnquiry, seedlingPrices, activeSiteContent, bankDetails } = useApp();
  const currency = activeSiteContent.currencySymbol || '₦';
  const waClean = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
  const waDisplay = waClean.startsWith('234') ? `0${waClean.slice(3)}` : waClean;

  const [activeFormTab, setActiveFormTab] = useState<'general' | 'seedlings' | 'writing'>('general');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    submitEnquiry({
      name,
      email,
      phone,
      subject: `[${service}] Enquiry from ${name}`,
      message,
      type: 'General'
    });

    setSubmitted(true);
  };

  const offices = [
    {
      city: 'Agbanoke, Ohofia Oduma (Headquarters)',
      address: activeSiteContent.contactAddress,
      phone: `${waDisplay} (Orders & WhatsApp)`,
      email: activeSiteContent.contactEmail,
      note: 'De LUKE Ezeiji Agro Palm Nursery & Farm Base'
    },
    {
      city: 'Enugu State & South-East Operations',
      address: 'Serving Enugu, Anambra, Ebonyi, Abia and Imo States',
      phone: waDisplay,
      email: activeSiteContent.contactEmail,
      note: 'Direct Seedling & Fertilizer Supply Logistics'
    },
    {
      city: 'Digital Publishing & Web Desk',
      address: activeSiteContent.contactHours || 'Mon – Sat · 8:00 AM – 6:00 PM WAT',
      phone: waDisplay,
      email: activeSiteContent.contactEmail,
      note: 'Ebook Writing, Biography Development, Website & Graphic Design'
    }
  ];

  const faqs = [
    {
      q: 'How can I order F1 Hybrid Tenera Oil Palm Seedlings?',
      a: `You can contact ${activeSiteContent.ceoName || 'Luke Chukwunta'} directly via WhatsApp or phone on ${waDisplay}. We supply 1-month nursery starters (enquiry), 3-month (${currency}${seedlingPrices.threeMonth.toLocaleString()}), 8-month (${currency}${seedlingPrices.eightMonth.toLocaleString()}), and 1-year seedlings (${currency}${seedlingPrices.oneYear.toLocaleString()}), with delivery arrangements across Nigeria.`
    },
    {
      q: 'How does the professional ebook and biography writing process work?',
      a: 'We begin with a consultation to understand your ideas, story, or manuscript. We agree on requirements, receive an agreed deposit, develop and share previews for your review, and deliver the final edited publication upon completion.'
    },
    {
      q: 'How are orders paid and confirmed?',
      a: `Click Buy Now on any product to view our verified ${bankDetails.bankName} transfer details (${bankDetails.accountNumber}), then tap the WhatsApp confirmation button to send your receipt directly to ${waDisplay}.`
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <PageHero
        badge="Direct Contact & Enquiries"
        title={`Get in Touch with ${activeSiteContent.ceoName || 'Luke Chukwunta'}`}
        description="Whether you need an ebook written, a biography developed, a website created, or information about our F1 Hybrid Tenera oil palm seedlings and fertilizers, we are ready to discuss your project."
        image="/assets/clean/corporate-tower.jpg"
        icon={<MapPin className="w-3.5 h-3.5 text-[#cca159]" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Interactive Enquiry Form */}
          <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
              <button
                onClick={() => {
                  setActiveFormTab('general');
                  setService('General Enquiry');
                  setSubmitted(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeFormTab === 'general'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                General Inquiry
              </button>

              <button
                onClick={() => {
                  setActiveFormTab('seedlings');
                  setService('F1 Tenera Seedlings Order');
                  setSubmitted(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeFormTab === 'seedlings'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tenera Seedling Orders
              </button>

              <button
                onClick={() => {
                  setActiveFormTab('writing');
                  setService('Ebook / Writing / Website Design');
                  setSubmitted(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeFormTab === 'writing'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Writing & Digital Services
              </button>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-[#005930] mx-auto" />
                <h3 className="text-xl font-bold text-[#005930]">Enquiry Successfully Received!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {name}. Your inquiry has been forwarded directly to Luke Chukwunta. We will respond via phone, email, or WhatsApp shortly.
                </p>
                <div className="pt-2">
                  <a
                    href={`https://wa.me/2349157062582?text=Hello%20Luke%20Chukwunta,%20I%20just%20submitted%20an%20enquiry%20on%20your%20website%20under%20the%20name%20${encodeURIComponent(name)}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    <span>Follow up on WhatsApp Immediately</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {activeFormTab === 'seedlings'
                      ? 'Order F1 Hybrid Tenera Oil Palm Seedlings'
                      : activeFormTab === 'writing'
                      ? 'Discuss an Ebook, Biography, or Website Project'
                      : 'Send a Message to Luke Chukwunta'}
                  </h3>
                  <p className="text-slate-500 text-xs">
                    Please provide your contact information and details. We will reach out promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chief Luke Eze"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 09157062582"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. yourname@example.com"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Area of Interest</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    >
                      <option value="F1 Tenera Seedlings (1-Year)">F1 Tenera Seedlings (1-Year Stage)</option>
                      <option value="F1 Tenera Seedlings (8-Month)">F1 Tenera Seedlings (8-Month Stage)</option>
                      <option value="F1 Tenera Seedlings (1 & 3 Months)">F1 Tenera Seedlings (1 & 3 Months)</option>
                      <option value="Professional Ebook Writing">Professional Ebook Writing</option>
                      <option value="Novel & Fiction Story Writing">Novel & Fiction Story Writing</option>
                      <option value="Biography & Autobiography Writing">Biography & Autobiography Writing</option>
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="Graphic Design & Branding">Graphic Design & Branding</option>
                      <option value="International Partnership">International Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Message & Project Details *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide details about your project, seedling quantity, delivery destination, or questions..."
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Luke Chukwunta</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Founder & Office Details */}
          <div className="space-y-6">
            <div className="bg-[#005930] text-white p-7 rounded-3xl shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <img
                  src="/luke_chukwunta_ceo.png"
                  alt={activeSiteContent.ceoName || 'Luke Chukwunta'}
                  data-protected="true"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-[#cca159] shadow-md"
                />
                <div>
                  <h3 className="typo-card-title text-white">{activeSiteContent.ceoName || 'Luke Chukwunta'}</h3>
                  <div className="typo-caption text-[#cca159] font-semibold mt-0.5">Founder &amp; Owner</div>
                </div>
              </div>

              <div className="border-t border-emerald-800 pt-4 space-y-3 typo-secondary text-emerald-100">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#cca159] shrink-0 mt-0.5" />
                  <span>{activeSiteContent.contactAddress}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#cca159] shrink-0" />
                  <span>{waDisplay} (Direct Call &amp; Orders WhatsApp)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#cca159] shrink-0" />
                  <span>{activeSiteContent.contactEmail}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Order &amp; Chat on WhatsApp ({waDisplay})</span>
                </a>
              </div>
            </div>

            {/* Quick Regional Details */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs">
              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
                Regional & Global Reach
              </h4>
              <div className="space-y-3 text-slate-600">
                <div>
                  <strong>Primary Nigerian Coverage:</strong> Enugu, Anambra, Ebonyi, Abia, and Imo States.
                </div>
                <div>
                  <strong>Nationwide Deliveries:</strong> Available to all Nigerian states upon confirmation.
                </div>
                <div>
                  <strong>International Markets:</strong> Nigeria, India, United States, United Kingdom, Canada.
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Operating Locations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offices.map((office, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h4 className="font-bold text-slate-900 text-base text-[#005930]">{office.city}</h4>
              <p className="text-xs text-slate-600">{office.address}</p>
              <div className="pt-2 text-xs font-semibold text-[#cca159]">{office.note}</div>
              <div className="text-xs text-slate-500 pt-1">
                Phone: {office.phone}
              </div>
            </div>
          ))}
        </div>

        {/* Frequently Asked Questions */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="space-y-2 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{faq.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
