import { useId } from "react";
import type { ReactNode } from "react";

import type { Country } from "@/lib/country";

type Props = {
  country: Country;
  /** Size of the flag slot. Flags keep their own proportions inside it. */
  className?: string;
};

/**
 * Small inline flag used beside country headings. Drawn as SVG so it stays
 * crisp at any density and needs no image request. Decorative: the country name
 * is always rendered as text next to it.
 */
export function CountryFlag({ country, className = "h-4 w-8" }: Props) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = `flag-${rawId}`;
  const classes = "h-full w-auto overflow-hidden rounded-[2px] ring-1 ring-black/10";

  let flag: ReactNode;

  if (country === "Germany") {
    flag = (
      <svg viewBox="0 0 30 20" className={classes} focusable="false">
        <rect width="30" height="6.667" fill="#000000" />
        <rect y="6.667" width="30" height="6.667" fill="#DD0000" />
        <rect y="13.333" width="30" height="6.667" fill="#FFCE00" />
      </svg>
    );
  } else if (country === "United Kingdom") {
    flag = (
      <svg viewBox="0 0 60 30" className={classes} focusable="false">
        <defs>
          <clipPath id={`${id}-diagonals`}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
        </defs>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          stroke="#C8102E"
          strokeWidth="4"
          clipPath={`url(#${id}-diagonals)`}
        />
        <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  } else {
    flag = (
      <svg viewBox="0 0 38 20" className={classes} focusable="false">
        <defs>
          <pattern id={`${id}-stars`} width="3.04" height="2.154" patternUnits="userSpaceOnUse">
            <circle cx="1.1" cy="1.05" r="0.5" fill="#FFFFFF" />
          </pattern>
        </defs>
        <rect width="38" height="20" fill="#FFFFFF" />
        {Array.from({ length: 13 }, (_, index) => (
          <rect
            key={index}
            y={(index * 20) / 13}
            width="38"
            height={20 / 13}
            fill={index % 2 === 0 ? "#B22234" : "#FFFFFF"}
          />
        ))}
        <rect width="15.2" height="10.77" fill="#3C3B6E" />
        <rect width="15.2" height="10.77" fill={`url(#${id}-stars)`} />
      </svg>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`} aria-hidden>
      {flag}
    </span>
  );
}
