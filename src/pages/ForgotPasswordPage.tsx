import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KeyRound, Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { resetUserPassword, setCurrentPage } = useApp();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      resetUserPassword(email);
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-slate-200 space-y-6">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-[#005930] mb-3">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Forgot Password</h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter your registered institutional email address to receive password reset instructions.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 text-center space-y-3">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="font-semibold text-emerald-900 text-lg">Reset Email Sent</h3>
            <p className="text-sm text-emerald-800">
              We have dispatched a password reset link to <strong>{email}</strong>. Please check your inbox and spam folders.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setCurrentPage('reset-password')}
                className="w-full py-2.5 px-4 bg-[#005930] text-white font-semibold rounded-lg text-sm hover:bg-emerald-900"
              >
                Proceed to Reset Password Page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Institutional Email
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
                  placeholder="e.g. musa.danladi@kanofarms.ng"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#005930]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#005930] text-white font-semibold rounded-lg text-sm hover:bg-emerald-900 transition-colors"
            >
              Send Reset Instructions
            </button>
          </form>
        )}

        <div className="text-center pt-2">
          <button
            onClick={() => setCurrentPage('login')}
            className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-[#005930]"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
};
