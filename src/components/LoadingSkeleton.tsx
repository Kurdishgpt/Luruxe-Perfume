export function ProductCardSkeleton() {
  return (
    <div className="bg-[#141418] border border-white/10 overflow-hidden">
      <div className="aspect-[3/4] skeleton-shimmer bg-[#1B1B21]" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 w-20 skeleton-shimmer bg-white/5" />
        <div className="h-5 w-3/4 skeleton-shimmer bg-white/10" />
        <div className="h-3 w-full skeleton-shimmer bg-white/5" />
        <div className="h-4 w-24 skeleton-shimmer bg-white/10 mt-2" />
        <div className="h-10 w-full skeleton-shimmer bg-white/10 mt-3" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="bg-[#0B0B0D] pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] skeleton-shimmer bg-[#141418] border border-white/10" />
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-[4/3] skeleton-shimmer bg-[#141418]" />
            <div className="aspect-[4/3] skeleton-shimmer bg-[#141418]" />
            <div className="aspect-[4/3] skeleton-shimmer bg-[#141418]" />
          </div>
        </div>
        <div className="lg:col-span-6 space-y-5 pt-4">
          <div className="h-3 w-36 skeleton-shimmer bg-white/10" />
          <div className="h-10 w-2/3 skeleton-shimmer bg-white/10" />
          <div className="h-7 w-32 skeleton-shimmer bg-white/10" />
          <div className="h-20 w-full skeleton-shimmer bg-white/5" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-14 skeleton-shimmer bg-[#141418]" />
            <div className="h-14 skeleton-shimmer bg-[#141418]" />
            <div className="h-14 skeleton-shimmer bg-[#141418]" />
          </div>
          <div className="h-12 w-full skeleton-shimmer bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function PageRouteSkeleton() {
  return (
    <div className="min-h-[75vh] bg-[#0B0B0D] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto space-y-8">
        <div className="space-y-3">
          <div className="h-3 w-32 skeleton-shimmer bg-white/10" />
          <div className="h-10 w-72 max-w-full skeleton-shimmer bg-white/10" />
        </div>
        <ProductGridSkeleton count={4} />
      </div>
    </div>
  );
}
