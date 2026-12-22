import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JobVacancy } from '../types';
import { PageHero } from '../components/PageHero';
import { Briefcase, MapPin, Calendar, CheckCircle2, Search, X, Send, Award, Clock } from 'lucide-react';

export const CareersPage: React.FC = () => {
  const { jobVacancies, submitJobApplication, jobApplications, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState<'vacancies' | 'status' | 'why-join'>('vacancies');
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);

  // Application form state
  const [applicantName, setApplicantName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [education, setEducation] = useState('B.Sc. Agriculture / Agronomy');
  const [experienceYears, setExperienceYears] = useState('5 Years');
  const [cvFileName, setCvFileName] = useState('Curriculum_Vitae_2026.pdf');
  const [coverLetter, setCoverLetter] = useState('');

  const [submittedTrackingId, setSubmittedTrackingId] = useState<string | null>(null);

  // Status check state
  const [queryTrackingId, setQueryTrackingId] = useState('');
  const [queriedApp, setQueriedApp] = useState<any | null>(null);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !applicantName || !email) return;

    const res = submitJobApplication({
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      applicantName,
      email,
      phone,
      education,
      experienceYears,
      cvFileName,
      coverLetter
    });

    setSubmittedTrackingId(res.trackingId);
  };

  const handleQueryStatus = (e: React.FormEvent) => {
    e.preventDefault();
    const q = queryTrackingId.trim().toUpperCase();
    if (!q) return;

    const found = jobApplications.find(
      (a) => a.trackingId.toUpperCase() === q || a.id.toUpperCase() === q || a.email.toLowerCase() === q.toLowerCase()
    );

    if (found) {
      setQueriedApp(found);
    } else {
      setQueriedApp({
        trackingId: q,
        jobTitle: 'Record Not Found',
        status: 'Not Found',
        dateSubmitted: '-',
        interviewNotes: 'No matching recruitment application found. Please check syntax (e.g. TRK-JOB-9821).'
      });
    }
  };

  const getStatusBadgeClass = (st: string) => {
    switch (st) {
      case 'Shortlisted':
      case 'Approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Under Review':
      case 'Submitted':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <PageHero
        badge="Enterprise Talent & Opportunities"
        title="Careers & Opportunities"
        description="Join Luke Chukwunta International and De LUKE Ezeiji Agro Palm Nigeria Limited — collaborating with dedicated professionals in plantation management, agronomy, writing, and digital solutions."
        image="/assets/clean/tech-hub.jpg"
        icon={<Briefcase className="w-3.5 h-3.5 text-[#cca159]" />}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveTab('vacancies')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'vacancies'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Current Job Vacancies ({jobVacancies.length})
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'status'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Track Application Status
          </button>
          <button
            onClick={() => setActiveTab('why-join')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'why-join'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Why Join Our Team?
          </button>
        </div>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Tab 1: Current Vacancies */}
        {activeTab === 'vacancies' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobVacancies.map((vacancy) => (
                <div
                  key={vacancy.id}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#005930] uppercase">
                        {vacancy.department}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                        {vacancy.type}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900">{vacancy.title}</h2>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1 text-[#005930]" /> {vacancy.location}</span>
                      <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-[#005930]" /> Deadline: {vacancy.deadline}</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{vacancy.description}</p>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                      <div className="font-semibold text-slate-800">Requirements:</div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-600">
                        {vacancy.requirements.slice(0, 2).map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedJob(vacancy);
                      setSubmittedTrackingId(null);
                    }}
                    className="w-full py-2.5 bg-[#005930] text-white font-bold text-xs rounded-lg hover:bg-emerald-900 transition-colors flex items-center justify-center space-x-1"
                  >
                    <span>View Details & Apply</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Application Status Tracking */}
        {activeTab === 'status' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-2xl font-bold text-slate-900">Career Application Status Checker</h2>
              <p className="text-xs text-slate-600 mt-1">
                Enter your unique Recruitment Tracking ID (e.g., TRK-JOB-9821) or registered applicant email address.
              </p>
            </div>

            <form onSubmit={handleQueryStatus} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={queryTrackingId}
                onChange={(e) => setQueryTrackingId(e.target.value)}
                placeholder="e.g. TRK-JOB-9821 or samuel.adeyemi@yahoo.com"
                className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#005930]"
              />
              <button
                type="submit"
                className="py-2.5 px-6 bg-[#005930] text-white font-semibold text-sm rounded-lg hover:bg-emerald-900 transition-colors flex items-center justify-center space-x-2"
              >
                <Search className="w-4 h-4" />
                <span>Verify Status</span>
              </button>
            </form>

            {queriedApp && (
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recruitment Record</span>
                    <h3 className="text-lg font-bold text-slate-900">{queriedApp.jobTitle}</h3>
                    <p className="text-xs text-slate-600">Applicant: <strong>{queriedApp.applicantName || 'Applicant'}</strong></p>
                    <div className="text-xs text-slate-500 mt-1">Tracking ID: <span className="font-mono text-slate-800">{queriedApp.trackingId}</span></div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClass(queriedApp.status)}`}>
                    {queriedApp.status}
                  </span>
                </div>

                {queriedApp.interviewDate && (
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-xs text-purple-900 space-y-1">
                    <div className="font-bold flex items-center"><Calendar className="w-4 h-4 mr-1 text-purple-700" /> Interview Session Scheduled</div>
                    <div>Date & Time: <strong>{queriedApp.interviewDate}</strong></div>
                    {queriedApp.interviewNotes && <div>Notes: {queriedApp.interviewNotes}</div>}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Why Join */}
        {activeTab === 'why-join' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              Why Build Your Career With Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 border border-slate-200 rounded-lg space-y-2 bg-slate-50">
                <Award className="w-8 h-8 text-[#005930]" />
                <h3 className="font-bold text-slate-900 text-base">Impact Driven Mission</h3>
                <p className="text-xs text-slate-600">Directly contribute to national food security, smallholder prosperity, and climate adaptation across Africa.</p>
              </div>

              <div className="p-5 border border-slate-200 rounded-lg space-y-2 bg-slate-50">
                <Briefcase className="w-8 h-8 text-[#005930]" />
                <h3 className="font-bold text-slate-900 text-base">Cutting-Edge Agritech Stack</h3>
                <p className="text-xs text-slate-600">Work with autonomous RTK drones, multi-spectral satellite imagery, and LoRaWAN subterranean IoT sensor meshes.</p>
              </div>

              <div className="p-5 border border-slate-200 rounded-lg space-y-2 bg-slate-50">
                <Calendar className="w-8 h-8 text-[#005930]" />
                <h3 className="font-bold text-slate-900 text-base">Competitive Benefits</h3>
                <p className="text-xs text-slate-600">Competitive institutional compensation, healthcare coverage, regional research stipends, and continuous professional training.</p>
              </div>
            </div>
          </div>
        )}

        {/* Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white max-w-xl w-full rounded-xl shadow-2xl border border-slate-200 overflow-hidden relative max-h-[90vh] overflow-y-auto">
              <div className="relative h-32 sm:h-40 w-full overflow-hidden">
                <img
                  src="/assets/clean/corporate-tower.jpg"
                  alt="Job Application Header"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <button
                  onClick={() => {
                    setSelectedJob(null);
                    setSubmittedTrackingId(null);
                  }}
                  className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#005930] uppercase tracking-wider">{selectedJob.department}</span>
                <h3 className="text-xl font-bold text-slate-900">{selectedJob.title}</h3>
                <div className="text-xs text-slate-500">{selectedJob.location} · {selectedJob.type}</div>
              </div>

              {submittedTrackingId ? (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-2xl font-bold text-emerald-900">Application Submitted!</h4>
                  <p className="text-xs text-emerald-800">
                    Your candidate profile has been logged on the HR recruitment pipeline. Use this Tracking ID to inspect recruitment progress.
                  </p>
                  <div className="inline-block p-3 bg-white border border-emerald-300 rounded font-mono text-lg text-[#005930] font-bold">
                    Tracking ID: {submittedTrackingId}
                  </div>
                  <button
                    onClick={() => {
                      setSelectedJob(null);
                      setSubmittedTrackingId(null);
                    }}
                    className="block w-full py-2.5 bg-[#005930] text-white font-semibold text-xs rounded-lg mt-2"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4 text-sm">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Candidate Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Dr. Samuel Adeyemi"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none text-slate-900 focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="samuel.adeyemi@yahoo.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none text-slate-900 focus:ring-2 focus:ring-[#005930]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 802 990 1122"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none text-slate-900 focus:ring-2 focus:ring-[#005930]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Highest Qualification</label>
                      <select
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="B.Sc. Agriculture / Agronomy">B.Sc. Agriculture / Agronomy</option>
                        <option value="M.Sc. Soil Science / Engineering">M.Sc. Soil Science / Engineering</option>
                        <option value="Ph.D. Plant Protection / Biotech">Ph.D. Plant Protection / Biotech</option>
                        <option value="HND / B.Eng. Electrical & Mechatronics">HND / B.Eng. Mechatronics</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Years of Experience</label>
                      <select
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Graduate / 0 - 2 Years">Graduate / 0 - 2 Years</option>
                        <option value="3 - 5 Years">3 - 5 Years</option>
                        <option value="6 - 10 Years">6 - 10 Years</option>
                        <option value="10+ Senior Years">10+ Senior Years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">CV / Resume File Attachment</label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={cvFileName}
                        onChange={(e) => setCvFileName(e.target.value)}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs bg-slate-50 font-mono"
                      />
                      <button
                        type="button"
                        className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold"
                      >
                        Attach CV
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Cover Letter & Statement of Interest</label>
                    <textarea
                      rows={3}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Outline relevant field achievements or technical qualifications..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none text-slate-900 focus:ring-2 focus:ring-[#005930]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#005930] text-white font-bold rounded-lg hover:bg-emerald-900 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Job Application & Obtain Tracking ID</span>
                  </button>
                </form>
              )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
