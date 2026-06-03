import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";

type LogoProps = {
  variant?: "header" | "footer" | "hero" | "full";
  href?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
};

const SIZES = {
  header: { height: 36, width: 120, className: "h-9 w-auto sm:h-10" },
  footer: { height: 48, width: 160, className: "h-12 w-auto sm:h-14" },
  hero: { height: 120, width: 280, className: "h-24 w-auto sm:h-28 md:h-32" },
  full: { height: 80, width: 200, className: "h-16 w-auto sm:h-20" },
} as const;

export function Logo({ variant = "header", href, onClick, className = "" }: LogoProps) {
  const size = SIZES[variant];

  const image = (
    <Image
      src="/creava-logo.png"
      alt="CREAVA"
      width={size.width}
      height={size.height}
      className={`${size.className} object-contain object-left ${className}`}
      priority={variant === "header" || variant === "hero"}
    />
  );

  const linkClass =
    "inline-flex shrink-0 items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2";

  if (href === "#" || onClick) {
    return (
      <a href={href ?? "#"} className={linkClass} onClick={onClick}>
        {image}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={linkClass}>
        {image}
      </Link>
    );
  }

  return <span className="inline-flex shrink-0 items-center">{image}</span>;
}
