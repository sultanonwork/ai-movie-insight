export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="shimmer rounded-xl aspect-[2/3] w-full" />
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="shimmer h-10 rounded-lg w-3/4" />
          <div className="shimmer h-5 rounded-lg w-1/3" />
          <div className="shimmer h-32 rounded-xl w-full mt-4" />
          <div className="shimmer h-40 rounded-xl w-full" />
        </div>
      </div>
      <p className="text-center text-[#6b6b8a] mt-8 text-sm flex items-center justify-center gap-2">
        <span className="w-4 h-4 border-2 border-[#f5c842] border-t-transparent rounded-full animate-spin" />
        Fetching movie data and running AI analysis...
      </p>
    </div>
  );
}