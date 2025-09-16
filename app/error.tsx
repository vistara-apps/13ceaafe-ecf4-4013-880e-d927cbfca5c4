'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-lg mx-auto text-center space-y-4">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-text-primary">
          Something went wrong!
        </h2>
        <p className="text-text-secondary">
          Unable to load market data. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
