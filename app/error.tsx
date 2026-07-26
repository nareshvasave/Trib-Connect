'use client';

import React from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <h2 className="text-lg font-bold text-rose-500">Something went wrong!</h2>
      <p className="text-xs text-gray-500 max-w-sm">{error?.message || 'An unhandled application error occurred.'}</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md"
      >
        Try Again
      </button>
    </div>
  );
}
