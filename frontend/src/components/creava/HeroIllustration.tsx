"use client";

import { FLOW_STAGES } from "@/lib/creava/data";
import { useInView } from "@/hooks/useInView";

export function HeroIllustration() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-16 w-full max-w-3xl lg:mt-0 lg:max-w-none"
      aria-hidden
    >
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,0,0,0.04),transparent_50%)]" />

        <div className="relative flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:justify-between">
          {FLOW_STAGES.map((stage, index) => (
            <div key={stage.label} className="flex flex-1 flex-col items-center sm:flex-row">
              <div
                className={`flex w-full flex-col items-center transition-all duration-700 ease-out ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="relative flex h-24 w-full max-w-[140px] items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm sm:h-28">
                  <StageGraphic index={index} />
                </div>
                <p className="mt-3 text-sm font-semibold text-zinc-950">{stage.label}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{stage.description}</p>
              </div>

              {index < FLOW_STAGES.length - 1 && (
                <div
                  className={`mx-auto hidden h-px flex-1 bg-gradient-to-r from-zinc-300 to-zinc-200 sm:mx-3 sm:block sm:min-w-[24px] ${
                    isInView ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  } origin-left transition-all duration-700`}
                  style={{ transitionDelay: `${index * 120 + 80}ms` }}
                >
                  <svg className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 text-zinc-400" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M4 2l4 4-4 4V2z" />
                  </svg>
                </div>
              )}

              {index < FLOW_STAGES.length - 1 && (
                <div className="flex justify-center py-2 sm:hidden">
                  <svg className="h-5 w-5 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          className={`mt-8 h-1 overflow-hidden rounded-full bg-zinc-200 transition-all duration-1000 ${
            isInView ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`h-full rounded-full bg-zinc-950 transition-all duration-[1.8s] ease-out ${
              isInView ? "w-full" : "w-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

function StageGraphic({ index }: { index: number }) {
  const graphics = [
    <svg key="design" className="h-14 w-14 text-zinc-800" viewBox="0 0 64 64" fill="none">
      <rect x="12" y="12" width="40" height="40" rx="4" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="28" cy="28" r="6" fill="currentColor" opacity="0.15" />
      <path d="M20 44 L32 32 L44 44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    <svg key="community" className="h-14 w-14 text-zinc-800" viewBox="0 0 64 64" fill="none">
      <circle cx="24" cy="26" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="26" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 48c0-6 6-10 10-10s10 4 10 10M30 48c0-4 4-8 10-8s10 4 10 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>,
    <svg key="production" className="h-14 w-14 text-zinc-800" viewBox="0 0 64 64" fill="none">
      <path d="M20 20h24v28H20z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M28 20V14h8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26 36h12M26 42h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>,
    <svg key="sales" className="h-14 w-14 text-zinc-800" viewBox="0 0 64 64" fill="none">
      <path d="M16 44 L24 28 L34 36 L48 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="20" r="4" fill="currentColor" />
      <path d="M16 48h36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>,
  ];
  return graphics[index];
}
