export default function Loading() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-lg mx-auto space-y-6">
        {/* Header skeleton */}
        <div className="animate-pulse">
          <div className="h-8 bg-surface rounded-md w-48 mb-2"></div>
          <div className="h-4 bg-surface rounded-md w-64"></div>
        </div>

        {/* Asset cards skeleton */}
        <div className="grid grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-surface rounded-lg p-4 space-y-3">
                <div className="h-4 bg-background rounded w-16"></div>
                <div className="h-6 bg-background rounded w-20"></div>
                <div className="h-3 bg-background rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart skeleton */}
        <div className="animate-pulse">
          <div className="bg-surface rounded-lg p-4">
            <div className="h-4 bg-background rounded w-32 mb-4"></div>
            <div className="h-48 bg-background rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
