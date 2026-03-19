// loading.tsx — Server Component
// Shown by Next.js (via Suspense) while the async page.tsx awaits fetchProject.
// Mirrors the detail page layout to avoid layout shift.
export default function ProjectDetailLoading() {
  return (
    <div className="p-8 max-w-[860px]">
      <div className="skeleton w-[140px] h-[14px] mb-6" />

      <div className="flex gap-2.5 mb-3.5">
        <div className="skeleton w-[76px] h-[22px] rounded-full" />
        <div className="skeleton w-[110px] h-[22px] rounded-full" />
      </div>

      <div className="skeleton w-[68%] h-[38px] mb-2.5 rounded-lg" />
      <div className="skeleton w-[42%] h-[38px] mb-5 rounded-lg" />

      <div className="skeleton w-full h-[15px] mb-2" />
      <div className="skeleton w-[90%] h-[15px] mb-2" />
      <div className="skeleton w-[58%] h-[15px] mb-8" />

      <div className="grid grid-cols-fit-160 gap-3 mb-7">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-surface border border-line rounded-[10px] p-4">
            <div className="skeleton w-[55px] h-[11px] mb-3.5" />
            <div className="skeleton w-[70px] h-[34px] mb-2.5 rounded-md" />
            <div className="skeleton w-full h-1 rounded-sm" />
          </div>
        ))}
      </div>

      <div className="bg-card border border-line rounded-xl p-5 mb-4">
        <div className="skeleton w-[55px] h-[11px] mb-4" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2.5 mb-2.5">
            <div className="skeleton w-8 h-8 rounded-full shrink-0" />
            <div className="skeleton h-[14px]" style={{ width: `${100 + i * 40}px` }} />
          </div>
        ))}
      </div>

      <div className="bg-card border border-line rounded-xl p-5">
        <div className="skeleton w-20 h-[11px] mb-4" />
        <div className="flex gap-2">
          {[80, 100, 70].map((w, i) => (
            <div key={i} className="skeleton h-7 rounded-md" style={{ width: `${w}px` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
