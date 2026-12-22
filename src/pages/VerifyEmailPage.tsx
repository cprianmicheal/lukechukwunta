import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Mail, CheckCircle, ArrowRight } from 'lucide-react';

export const VerifyEmailPage: React.FC = () => {
  const { currentUser, verifyUserEmail, setCurrentPage } = useApp();
  const [email, setEmail] = useState(currentUser?.email || '');
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      verifyUserEmail(email);
      setVerified(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-slate-200 space-y-6">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-[#005930] mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Email Verification</h2>
          <p className="mt-1 text-sm text-slate-600">
            Verify your institutional email address to unlock full member privileges.
          </p>
        </div>

        {verified ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 text-center space-y-3">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="font-semibold text-emerald-900 text-lg">Email Verified!</h3>
            <p className="text-sm text-emerald-800">
              Your account is now fully verified and linked to the Agrotech Enterprise registry.
            </p>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="w-full py-2.5 px-4 bg-[#005930] text-white font-semibold rounded-lg text-sm hover:bg-emerald-900 flex items-center justify-center space-x-2"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#005930]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                6-Digit Verification Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. 481029"
                className="block w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#005930] tracking-widest text-center text-lg font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#005930] text-white font-semibold rounded-lg text-sm hover:bg-emerald-900 transition-colors"
            >
              Verify Email Address
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
