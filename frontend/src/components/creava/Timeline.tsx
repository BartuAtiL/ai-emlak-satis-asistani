"use client";

import { PROCESS_STEPS } from "@/lib/creava/data";
import { useInView } from "@/hooks/useInView";

export function Timeline() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div ref={ref} className="relative mt-14">
      <div
        className="absolute left-[19px] top-0 hidden h-full w-px bg-zinc-200 sm:left-1/2 sm:block sm:-translate-x-px"
        aria-hidden
      >
        <div
          className="w-full bg-zinc-950 transition-all duration-[2s] ease-out"
          style={{ height: isInView ? "100%" : "0%" }}
        />
      </div>

      <ol className="space-y-0">
        {PROCESS_STEPS.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <li
              key={item.step}
              className={`relative flex flex-col gap-4 pb-12 sm:grid sm:grid-cols-2 sm:gap-8 sm:pb-16 ${
                isEven ? "" : "sm:[&>div:first-child]:order-2"
              }`}
            >
              <div
                className={`pl-12 sm:pl-0 ${isEven ? "sm:pr-16 sm:text-right" : "sm:pl-16"}`}
              >
                <div
                  className={`transition-all duration-700 ease-out ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">
                    Adım {item.step}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-zinc-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.description}</p>
                </div>
              </div>

              <div className="hidden sm:block" aria-hidden />

              <div
                className={`absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white text-sm font-semibold transition-all duration-500 sm:left-1/2 sm:-translate-x-1/2 ${
                  isInView
                    ? "border-zinc-950 text-zinc-950 shadow-md"
                    : "border-zinc-200 text-zinc-400"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {item.step}
              </div>

              <div
                className={`ml-12 h-px flex-1 bg-zinc-200 sm:hidden ${
                  index < PROCESS_STEPS.length - 1 ? "block" : "hidden"
                }`}
                aria-hidden
              />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
