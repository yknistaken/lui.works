export function PageLoading() {
  return (
    <div className="space-y-6">
      <div className="h-32 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
    </div>
  );
}
