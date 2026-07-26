'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/ui/GlassCard';
import { useAuth } from '@/components/auth/AuthContext';
import { Mail, Lock, Phone, ArrowRight, KeyRound } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const targetIdentifier = loginMethod === 'email' ? email : phone;

    if (loginMethod === 'phone' && !otpSent) {
      setTimeout(() => {
        setLoading(false);
        setOtpSent(true);
      }, 800);
      return;
    }

    const success = await login(targetIdentifier || 'user@adivasiconnect.org', password || 'password123');
    setLoading(false);

    if (success) {
      router.push('/');
    } else {
      setError('Authentication failed. Please check your details.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center max-w-md mx-auto p-4">
      <GlassCard className="w-full p-8 space-y-6 border border-emerald-500/30">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-md">
            🏹
          </div>
          <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
            Welcome Back to Adivasi Connect
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Sign in to connect with your tribe, market crafts, and access schemes.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-bold text-center">
            {error}
          </div>
        )}

        <div className="flex p-1 rounded-xl bg-gray-100 dark:bg-gray-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setLoginMethod('email'); setOtpSent(false); }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              loginMethod === 'email' ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-500'
            }`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod('phone')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              loginMethod === 'phone' ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-500'
            }`}
          >
            Phone OTP Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {loginMethod === 'email' ? (
            <>
              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-gray-300">Email Address or Username</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sita@adivasiconnect.org"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">Password</label>
                  <Link href="/forgot-password" className="text-[11px] font-bold text-emerald-500 hover:underline">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-gray-300">Mobile Number (India +91)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {otpSent && (
                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-gray-300">Enter OTP (Verification Code: 994120)</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="994120"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 font-mono tracking-widest focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>
              {loading
                ? 'Authenticating...'
                : loginMethod === 'phone' && !otpSent
                ? 'Send OTP Code'
                : 'Sign In & Access Feed'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-gray-500">
          Don't have an account? <Link href="/signup" className="font-bold text-emerald-500 hover:underline">Register here</Link>
        </div>
      </GlassCard>
    </div>
  );
}
