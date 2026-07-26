'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/ui/GlassCard';
import { KeyRound, Mail, Phone, ArrowRight, CheckCircle2, Lock } from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<'request' | 'verify' | 'success'>('request');
  const [identifier, setIdentifier] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep('verify');
      setMessage(`Verification OTP sent to ${identifier}. Use code 994120.`);
    }, 1000);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || !newPassword) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 1200);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center max-w-md mx-auto p-4">
      <GlassCard className="w-full p-8 space-y-6 border border-emerald-500/30">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-emerald-500 flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-md">
            <KeyRound className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-gray-800 dark:text-gray-100">
            Reset Account Password
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Recover your Adivasi Connect account via Email or Mobile OTP.
          </p>
        </div>

        {message && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold text-center">
            {message}
          </div>
        )}

        {step === 'request' && (
          <form onSubmit={handleSendOTP} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Registered Email or Mobile Number
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="sita@adivasiconnect.org or +91 98765 43210"
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center space-x-2 shadow-md transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Sending OTP...' : 'Send Verification OTP'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 'verify' && (
          <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">
                6-Digit Verification OTP (Code: 994120)
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="994120"
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 font-mono text-center tracking-widest text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Enter New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center space-x-2 shadow-md transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Updating Password...' : 'Reset & Save Password'}</span>
              <Lock className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 'success' && (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold text-sm text-gray-800 dark:text-gray-100">Password Reset Successfully!</h3>
            <p className="text-xs text-gray-500">You can now sign in with your new credentials.</p>
            <Link
              href="/login"
              className="block w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md"
            >
              Go to Sign In
            </Link>
          </div>
        )}

        <div className="text-center text-xs text-gray-500">
          Remembered your password? <Link href="/login" className="font-bold text-emerald-500 hover:underline">Sign In</Link>
        </div>
      </GlassCard>
    </div>
  );
}
