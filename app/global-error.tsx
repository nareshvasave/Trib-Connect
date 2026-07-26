'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-xl font-bold text-rose-500">System Error Boundary</h2>
        <p className="text-xs text-gray-400 max-w-sm">{error?.message || 'A global system error occurred.'}</p>
        <button
          onClick={() => reset()}
          className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md"
        >
          Recover Application
        </button>
      </body>
    </html>
  );
}
