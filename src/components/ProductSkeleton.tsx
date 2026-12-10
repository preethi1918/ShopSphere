export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white border border-[#E4E6DD] rounded-xl overflow-hidden p-3.5 space-y-3"
          aria-hidden="true"
        >
          <div className="qk-skeleton aspect-[4/3] w-full" />
          <div className="qk-skeleton h-4 w-16" />
          <div className="qk-skeleton h-4 w-full" />
          <div className="qk-skeleton h-3 w-12" />
          <div className="flex items-center justify-between pt-2">
            <div className="qk-skeleton h-5 w-14" />
            <div className="qk-skeleton h-9 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
