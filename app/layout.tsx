import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { AuthProvider } from '@/components/auth/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import RightBar from '@/components/layout/RightBar';
import MobileDock from '@/components/layout/MobileDock';

export const metadata: Metadata = {
  title: 'Adivasi Connect | Connecting Every Tribal Community',
  description: "India's largest digital platform dedicated to preserving tribal culture, connecting indigenous communities, promoting handicrafts, and empowering tribal youth.",
  keywords: ['Adivasi', 'Tribal India', 'Gond', 'Santhal', 'Bhil', 'Munda', 'Tribal Crafts', 'Ol Chiki', 'Forest Rights', 'PM JANMAN'],
  authors: [{ name: 'Adivasi Connect Team' }],
  openGraph: {
    title: 'Adivasi Connect | Connecting Every Tribal Community',
    description: 'Empowering 104+ million tribal citizens of India through digital social media, market links, culture preservation, and schemes.',
    siteName: 'Adivasi Connect',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#07090e] text-slate-900 dark:text-slate-100 selection:bg-emerald-500 selection:text-white">
        <ThemeProvider>
          <AuthProvider>
            {/* Ambient Liquid Glowing Orbs background */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow" />
              <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
              <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
              <Navbar />
              
              <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-4 flex gap-6">
                <Sidebar />
                <main className="flex-1 min-w-0 pb-24 lg:pb-8">
                  {children}
                </main>
                <RightBar />
              </div>

              <MobileDock />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
