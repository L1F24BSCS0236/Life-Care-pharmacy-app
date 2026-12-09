import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Shield, Key, Mail, RefreshCw, Eye, EyeOff, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

export const Login: React.FC = () => {
  const { login, forgotPassword } = usePharmacy();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Forgot password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotResult, setForgotResult] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all email and password fields.");
      return;
    }

    setLoading(true);

    // Simulate a demo loading state (no real identity provider).
    setTimeout(() => {
      const success = login(email, password);
      setLoading(false);
      if (!success) {
        setError("Invalid demo credentials. Check the demo account details below.");
      }
    }, 800);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    const result = forgotPassword(forgotEmail);
    setForgotResult(result);
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-emerald-50 via-white to-emerald-50/50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 flex flex-col justify-center px-6 py-12 relative overflow-y-auto">
      
      {/* Background Decorative Circles */}
      <div className="absolute top-[-5%] right-[-5%] w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-56 h-56 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-sm mx-auto">
        {/* Splash Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-4 bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-600/20 mb-4 flex items-center justify-center">
            <Shield className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
            LifeCare Pharmacy
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Pharmacy management demo — not a production login
          </p>
        </div>

        {/* Login Form card */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl shadow-slate-100 dark:shadow-none border border-slate-100 dark:border-zinc-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5">
            Admin Login
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl flex items-start gap-2.5 text-xs text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="admin@lifecare.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 dark:focus:border-emerald-500 text-slate-800 dark:text-zinc-200"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Security Password</label>
                <button
                  id="forgot-password-link"
                  type="button"
                  onClick={() => {
                    setForgotResult(null);
                    setForgotEmail(email);
                    setShowForgotModal(true);
                  }}
                  className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 dark:focus:border-emerald-500 text-slate-800 dark:text-zinc-200"
                  required
                />
                <button
                  id="toggle-login-password-visibility"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl font-bold text-sm shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Opening demo...</span>
                </>
              ) : (
                <span>Sign In as Admin Staff</span>
              )}
            </button>
          </form>

          {/* Quick info credentials */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-850/60 text-[11px] text-slate-400 dark:text-zinc-500 text-center flex flex-col gap-0.5">
            <p>Demo Admin Login Credentials:</p>
            <p className="font-mono text-emerald-600 dark:text-emerald-400">admin@lifecare.com / admin123</p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-xs p-5 shadow-2xl border border-slate-100 dark:border-zinc-800 relative">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
              Forgot Password
            </h4>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4">
              Password recovery is not available in this browser-only demo. No email will be sent.
            </p>

            <form onSubmit={handleForgotSubmit} className="flex flex-col gap-3">
              <input
                id="forgot-email-input"
                type="email"
                placeholder="admin@lifecare.com"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200 focus:outline-hidden focus:border-emerald-500"
                required
              />

              {forgotResult && (
                <p className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-[11px] leading-relaxed">
                  {forgotResult}
                </p>
              )}

              <div className="flex gap-2 justify-end mt-2">
                <button
                  id="close-forgot-modal"
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 text-[11px] font-semibold rounded-lg hover:bg-slate-200"
                >
                  Close
                </button>
                <button
                  id="submit-forgot-modal"
                  type="submit"
                  className="px-3 py-1.5 bg-emerald-600 text-white text-[11px] font-semibold rounded-lg hover:bg-emerald-500 shadow-sm"
                >
                  Check Recovery Availability
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
