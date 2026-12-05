import React from "react";
import { cn } from "@/lib/utils";

interface ClinicLogoProps {
  wordmark: string;
  className?: string;
}

export function ClinicLogo({ wordmark, className }: ClinicLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="20"
        height="22"
        viewBox="0 0 24 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[20px] w-[18px] shrink-0 text-[var(--cr-primary)]"
      >
        <path
          d="M12 2.2C7.4 6.2 5.2 10.9 5.2 15.2C5.2 19.3 8.1 22.3 12 22.8C15.9 22.3 18.8 19.3 18.8 15.2C18.8 10.9 16.6 6.2 12 2.2Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 5.2V24.2"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M12 12.2L8.4 9.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M12 16L8.2 13.3"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M12 13.8L15.6 11.1"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M12 17.6L15.4 15.1"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-[family-name:var(--font-wordmark)] text-[14px] sm:text-[15px] font-normal tracking-[0.14em] uppercase text-[var(--cr-primary)] whitespace-nowrap">
        {wordmark}
      </span>
    </span>
  );
}
