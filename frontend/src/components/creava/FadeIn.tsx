"use client";

import { type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "none";
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  const translate =
    direction === "up"
      ? isInView
        ? "translate-y-0"
        : "translate-y-8"
      : direction === "down"
        ? isInView
          ? "translate-y-0"
          : "-translate-y-8"
        : "";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isInView ? "opacity-100" : "opacity-0"
      } ${translate} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
