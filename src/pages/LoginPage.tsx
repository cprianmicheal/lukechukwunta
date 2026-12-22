import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle, AlertCircle, Building2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, setCurrentPage } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setNotification({ type: 'error', message: 'Please provide both your email and password.' });
      return;
    }
    setLoading(true);
    setNotification(null);

    setTimeout(() => {
      const result = login(email, password);
      setLoading(false);
      if (result.success) {
        setNotification({ type: 'success', message: result.message });
        setTimeout(() => {
          if (result.user?.category === 'Admin') {
            setCurrentPage('admin');
          } else {
            setCurrentPage('dashboard');
          }
        }, 800);
      } else {
        setNotification({ type: 'error', message: result.message });
      }
    }, 600);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner with User Requested Image */}
      <PageHero
        badge="Institutional Member Access"
        title="Agrotech Member Sign In"
        description="Access your Agrotech Enterprise dashboard to manage applications, track machinery leases, and inspect credit portfolios."
        image="/hero-bg.jpg"
        icon={<Building2 className="w-3.5 h-3.5 text-emerald-400" />}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 space-y-6">
          {notification && (
            <div
              className={`p-4 rounded-lg flex items-start space-x-3 text-sm ${
                notification.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {notification.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              )}
              <span>{notification.message}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Email Address or Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. musa.danladi@kanofarms.ng or admin@agrotech.org"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005930] focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005930] focus:border-transparent text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-[#005930] focus:ring-[#005930] border-slate-300 rounded"
                />
                <span className="ml-2">Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setCurrentPage('forgot-password')}
                className="font-medium text-[#005930] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#005930] hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#005930] transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Sign In to Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </button>
            </div>
          </form>

          <div className="border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
            Don't have an institutional account yet?{' '}
            <button
              onClick={() => setCurrentPage('register')}
              className="font-semibold text-[#005930] hover:underline ml-1"
            >
              Register an account
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-500 space-y-1">
            <div className="font-semibold text-slate-700 flex items-center space-x-1">
              <Shield className="w-3.5 h-3.5 text-[#005930]" />
              <span>Quick Demo Credentials</span>
            </div>
            <div>Farmer Demo: <code className="text-slate-800">musa.danladi@kanofarms.ng</code></div>
            <div>Admin Demo: <code className="text-slate-800">admin@agrotech.org</code></div>
          </div>
        </div>
      </div>
    </div>
  );
};
