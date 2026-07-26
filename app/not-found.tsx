import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-2xl mx-auto">
        404
      </div>
      <h2 className="text-xl font-extrabold text-gray-800 dark:text-gray-100">
        Page Not Found
      </h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm">
        The community page or tribal resource you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
      >
        Return to Home Feed
      </Link>
    </div>
  );
}
