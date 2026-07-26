'use client';

import React from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Code, Terminal, FileCode, CheckCircle2 } from 'lucide-react';

export default function DeveloperDocsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <Code className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Adivasi Connect Developer API Documentation
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Integrate tribal open data, MSP mandi feeds, language dictionaries, and schemes into your applications.
        </p>
      </div>

      <GlassCard className="p-5 space-y-4 font-mono text-xs">
        <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-emerald-500" />
          <span>Available Production API Routes</span>
        </h3>

        <div className="space-y-3 font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-gray-900 text-emerald-400 space-y-1">
            <span className="font-bold text-amber-400">GET</span> /api/posts - Fetch community social feed
          </div>
          <div className="p-3 rounded-xl bg-gray-900 text-emerald-400 space-y-1">
            <span className="font-bold text-amber-400">GET</span> /api/reels - Fetch short video reels feed
          </div>
          <div className="p-3 rounded-xl bg-gray-900 text-emerald-400 space-y-1">
            <span className="font-bold text-amber-400">GET</span> /api/marketplace - Fetch tribal artisan products
          </div>
          <div className="p-3 rounded-xl bg-gray-900 text-emerald-400 space-y-1">
            <span className="font-bold text-amber-400">GET</span> /api/schemes - Fetch government schemes directory
          </div>
        </div>

        <div className="pt-2 font-sans flex space-x-4 text-xs">
          <a
            href="/docs/openapi.json"
            target="_blank"
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-all"
          >
            Download OpenAPI 3.0 Specification
          </a>
          <a
            href="/docs/postman_collection.json"
            target="_blank"
            className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold hover:bg-amber-600 transition-all"
          >
            Download Postman Collection
          </a>
        </div>
      </GlassCard>
    </div>
  );
}
