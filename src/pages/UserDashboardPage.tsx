import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import {
  User as UserIcon,
  Briefcase,
  TrendingUp,
  FileText,
  LogOut,
  Search,
  CheckCircle,
  Calendar,
  Building2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  PlusCircle,
  ExternalLink
} from 'lucide-react';

export const UserDashboardPage: React.FC = () => {
  const {
    currentUser,
    logout,
    setCurrentPage,
    jobApplications,
    farmerRegistrations,
    investmentApplications,
    applications
  } = useApp();

  const [searchTrackingId, setSearchTrackingId] = useState('');
  const [trackedItem, setTrackedItem] = useState<{
    id: string;
    type: string;
    title: string;
    status: string;
    date: string;
    details?: string;
  } | null>(null);

  if (!currentUser) {
    return (
      <div className="bg-slate-50 min-h-screen pb-16">
        <PageHero
          badge="Farmer & Enterprise Member Services"
          title="Institutional User Dashboard"
          description="Access your Agrotech Enterprise dashboard to manage applications, track machinery leases, and inspect credit portfolios."
          image="/assets/clean/corporate-tower.jpg"
          icon={<Building2 className="w-3.5 h-3.5 text-emerald-400" />}
        />
        <div className="max-w-md mx-auto pt-10 px-4">
          <div className="bg-white p-8 rounded-xl shadow-md text-center space-y-4 border border-slate-200">
            <Building2 className="w-12 h-12 text-[#005930] mx-auto" />
            <h2 className="text-2xl font-bold text-slate-900">Sign In Required</h2>
            <p className="text-sm text-slate-600">
              Please log in with your institutional credentials to access your user dashboard and application status.
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setCurrentPage('login')}
                className="flex-1 py-2.5 bg-[#005930] text-white font-semibold rounded-lg text-sm hover:bg-emerald-900"
              >
                Log In
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className="flex-1 py-2.5 border border-slate-300 text-slate-700 font-semibold rounded-lg text-sm hover:bg-slate-100"
              >
                Register Account
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Filter user specific applications
  const userJobApps = jobApplications.filter(
    (a) => a.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const userFarmerRegs = farmerRegistrations.filter(
    (f) => f.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const userCreditApps = applications.filter(
    (c) => c.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTrackingId.trim().toUpperCase();
    if (!query) return;

    // Search across all types
    const foundJob = jobApplications.find((j) => j.trackingId.toUpperCase() === query || j.id.toUpperCase() === query);
    if (foundJob) {
      setTrackedItem({
        id: foundJob.trackingId,
        type: 'Job Recruitment Application',
        title: foundJob.jobTitle,
        status: foundJob.status,
        date: foundJob.dateSubmitted,
        details: foundJob.interviewDate ? `Interview Date: ${foundJob.interviewDate}` : undefined
      });
      return;
    }

    const foundFarmer = farmerRegistrations.find((f) => f.trackingId.toUpperCase() === query || f.id.toUpperCase() === query);
    if (foundFarmer) {
      setTrackedItem({
        id: foundFarmer.trackingId,
        type: 'Official Farmer Registration',
        title: `${foundFarmer.farmType} (${foundFarmer.farmSize})`,
        status: foundFarmer.status,
        date: foundFarmer.dateSubmitted,
        details: `Location: ${foundFarmer.farmLocation}`
      });
      return;
    }

    const foundInv = investmentApplications.find((i) => i.trackingId.toUpperCase() === query || i.id.toUpperCase() === query);
    if (foundInv) {
      setTrackedItem({
        id: foundInv.trackingId,
        type: 'Investment Facility Subscription',
        title: foundInv.opportunityTitle,
        status: foundInv.status,
        date: foundInv.dateSubmitted,
        details: `Subscribed Amount: ${foundInv.amount}`
      });
      return;
    }

    setTrackedItem({
      id: query,
      type: 'Unknown',
      title: 'No record found',
      status: 'Not Found',
      date: '-',
      details: 'Please double check your Tracking ID syntax (e.g. TRK-JOB-9821, TRK-FAR-1102).'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Shortlisted':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner with User Requested Image */}
      <PageHero
        badge="Farmer & Enterprise Member Services"
        title={`Welcome, ${currentUser.fullName}`}
        description={`Logged in as ${currentUser.category} · Track farm holdings, credit applications, and recruitment progress.`}
        image={
          currentUser.category === 'Investor'
            ? '/assets/clean/ifc-signing.jpg'
            : currentUser.category === 'Farmer'
            ? '/images/gallery/IMG_0186.jpg'
            : '/assets/clean/corporate-tower.jpg'
        }
        icon={<Building2 className="w-3.5 h-3.5 text-emerald-400" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Header Profile Section */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-[#005930] text-[#cca159] flex items-center justify-center font-bold text-2xl shadow-sm">
              {currentUser.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-slate-900">{currentUser.fullName}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-[#005930] border border-emerald-200">
                  {currentUser.category}
                </span>
                {currentUser.isVerified && (
                  <span title="Verified Account">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center"><Mail className="w-3.5 h-3.5 mr-1" /> {currentUser.email}</span>
                <span className="flex items-center"><Phone className="w-3.5 h-3.5 mr-1" /> {currentUser.phone}</span>
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {currentUser.state}, {currentUser.country}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            {currentUser.category === 'Admin' && (
              <button
                onClick={() => setCurrentPage('admin')}
                className="flex-1 md:flex-none py-2.5 px-4 bg-[#cca159] text-emerald-950 font-semibold rounded-lg text-sm hover:bg-yellow-400 transition-colors shadow-sm"
              >
                Admin Console
              </button>
            )}
            <button
              onClick={() => {
                logout();
                setCurrentPage('home');
              }}
              className="flex-1 md:flex-none py-2.5 px-4 border border-slate-300 text-slate-700 font-semibold rounded-lg text-sm hover:bg-slate-100 flex items-center justify-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Global Application Tracker Bar */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center space-x-2">
            <Search className="w-5 h-5 text-[#005930]" />
            <span>Universal Application Tracking</span>
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Enter your unique Tracking ID (e.g., TRK-JOB-9821, TRK-FAR-1102, TRK-INV-3312) to inspect real-time review status.
          </p>

          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchTrackingId}
              onChange={(e) => setSearchTrackingId(e.target.value)}
              placeholder="e.g. TRK-JOB-9821"
              className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#005930]"
            />
            <button
              type="submit"
              className="py-2.5 px-6 bg-[#005930] text-white font-semibold text-sm rounded-lg hover:bg-emerald-900 transition-colors"
            >
              Check Status
            </button>
          </form>

          {trackedItem && (
            <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{trackedItem.type}</span>
                  <h3 className="font-bold text-slate-900 text-base">{trackedItem.title}</h3>
                  <div className="text-xs text-slate-600 mt-1">Tracking ID: <span className="font-mono text-slate-800">{trackedItem.id}</span></div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(trackedItem.status)}`}>
                  {trackedItem.status}
                </span>
              </div>
              {trackedItem.details && (
                <p className="text-xs text-slate-600 border-t border-slate-200 pt-2">{trackedItem.details}</p>
              )}
            </div>
          )}
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main User Filings Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Applications Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Briefcase className="w-5 h-5 text-[#005930]" />
                  <span>Job & Career Applications</span>
                </h2>
                <button
                  onClick={() => setCurrentPage('careers')}
                  className="text-xs font-semibold text-[#005930] hover:underline flex items-center"
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-1" /> Explore Vacancies
                </button>
              </div>

              {userJobApps.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg text-slate-500 text-sm">
                  You have not submitted any job applications yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {userJobApps.map((app) => (
                    <div key={app.id} className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-sm">{app.jobTitle}</h3>
                          <div className="text-xs text-slate-500 mt-0.5">Tracking ID: <span className="font-mono text-slate-700">{app.trackingId}</span> · Submitted {app.dateSubmitted}</div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(app.status)}`}>
                          {app.status}
                        </span>
                      </div>
                      {app.interviewDate && (
                        <div className="mt-2 text-xs bg-purple-50 text-purple-900 p-2 rounded border border-purple-200 flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-purple-700 shrink-0" />
                          <span>Interview Scheduled: <strong>{app.interviewDate}</strong></span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Farmer Registrations Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-[#005930]" />
                  <span>Official Farm Registrations</span>
                </h2>
                <button
                  onClick={() => setCurrentPage('farmers')}
                  className="text-xs font-semibold text-[#005930] hover:underline flex items-center"
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-1" /> Register New Farm
                </button>
              </div>

              {userFarmerRegs.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg text-slate-500 text-sm">
                  No registered farm holdings under this profile.
                </div>
              ) : (
                <div className="space-y-3">
                  {userFarmerRegs.map((reg) => (
                    <div key={reg.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-sm">{reg.farmType} ({reg.farmSize})</h3>
                          <p className="text-xs text-slate-600 mt-0.5">{reg.farmLocation} · {reg.cooperativeName || 'Independent Smallholder'}</p>
                          <div className="text-xs text-slate-500 mt-1">Tracking ID: <span className="font-mono text-slate-700">{reg.trackingId}</span></div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(reg.status)}`}>
                          {reg.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Credit & Equipment Applications */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-[#005930]" />
                  <span>Credit Facilities & Subsidies</span>
                </h2>
                <button
                  onClick={() => setCurrentPage('farmers')}
                  className="text-xs font-semibold text-[#005930] hover:underline flex items-center"
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-1" /> Apply for Credit
                </button>
              </div>

              {userCreditApps.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg text-slate-500 text-sm">
                  No active equipment or loan applications.
                </div>
              ) : (
                <div className="space-y-3">
                  {userCreditApps.map((c) => (
                    <div key={c.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-sm">{c.category} ({c.amountRequested})</h3>
                          <p className="text-xs text-slate-600">{c.farmName} · {c.location}</p>
                          <div className="text-xs text-slate-500 mt-1">App Ref: <span className="font-mono text-slate-700">{c.id}</span></div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(c.status)}`}>
                          {c.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Quick Shortcuts */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 space-y-4">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
                Quick Shortcuts
              </h2>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() => setCurrentPage('farmers')}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-medium text-slate-800 flex justify-between items-center"
                >
                  <span>Farmer Registration Hub</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  onClick={() => setCurrentPage('investment')}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-medium text-slate-800 flex justify-between items-center"
                >
                  <span>Investment Opportunities</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  onClick={() => setCurrentPage('careers')}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-medium text-slate-800 flex justify-between items-center"
                >
                  <span>Job Vacancies & Careers</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-medium text-slate-800 flex justify-between items-center"
                >
                  <span>Contact Institutional Desk</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="bg-emerald-900 text-white p-6 rounded-xl shadow-md space-y-3">
              <h3 className="font-bold text-gold-400 text-lg flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-[#cca159]" />
                <span>Agrotech Support Desk</span>
              </h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Need assistance with document verification or financing guidelines? Speak with a field representative.
              </p>
              <div className="text-xs space-y-1 font-mono text-emerald-200">
                <div>Hotline: +234 915 706 2582</div>
                <div>WhatsApp Orders: 09157062582</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
