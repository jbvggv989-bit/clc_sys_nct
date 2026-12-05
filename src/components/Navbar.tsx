"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { ClinicLogo } from "@/components/ClinicLogo";
import { HeroCopy, Locale } from "@/lib/translations";
import { cn } from "@/lib/utils";

interface NavbarProps {
  copy: HeroCopy;
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

export function Navbar({ copy, locale, onLocaleChange }: NavbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const navItems = [
    { key: "home", label: copy.nav.home, href: "#home", active: true },
    { key: "about", label: copy.nav.about, href: "#about", active: false },
    { key: "services", label: copy.nav.services, href: "#services", active: false },
    { key: "results", label: copy.nav.results, href: "#results", active: false },
    { key: "contact", label: copy.nav.contact, href: "#contact", active: false },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--cr-divider)] bg-[var(--cr-ivory)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] sm:h-[78px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Botanical emblem + REVERA CLINICS wordmark */}
        <Link
          href="#home"
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cr-accent)]"
        >
          <ClinicLogo wordmark={copy.brandWordmark} />
        </Link>

        {/* Center: Five evenly spaced links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center justify-center gap-7 lg:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "text-[13.5px] tracking-[0.01em] transition-colors whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cr-accent)]",
                item.active
                  ? "font-semibold text-[var(--cr-ink)]"
                  : "font-normal text-[var(--cr-muted-ink)] hover:text-[var(--cr-ink)]"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language dropdown (EN ⌄), Login link, Book Now pill */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label="Select language"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[13px] font-medium text-[var(--cr-ink)] transition-colors hover:text-[var(--cr-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cr-accent)] cursor-pointer"
            >
              <span>{copy.nav.langLabel}</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-[var(--cr-muted-ink)] transition-transform duration-150",
                  langOpen && "rotate-180"
                )}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-32 rounded-xl border border-[var(--cr-divider)] bg-[var(--cr-white)] p-1 shadow-[var(--cr-shadow-glass)]"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "en"}
                  onClick={() => {
                    onLocaleChange("en");
                    setLangOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[12.5px] transition-colors cursor-pointer",
                    locale === "en"
                      ? "bg-[var(--cr-secondary)] font-semibold text-[var(--cr-ink)]"
                      : "text-[var(--cr-muted-ink)] hover:bg-[var(--cr-surface-hover)] hover:text-[var(--cr-ink)]"
                  )}
                >
                  <span>English</span>
                  <span className="text-[11px] opacity-75">EN</span>
                </button>
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "ar"}
                  onClick={() => {
                    onLocaleChange("ar");
                    setLangOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[12.5px] transition-colors cursor-pointer",
                    locale === "ar"
                      ? "bg-[var(--cr-secondary)] font-semibold text-[var(--cr-ink)]"
                      : "text-[var(--cr-muted-ink)] hover:bg-[var(--cr-surface-hover)] hover:text-[var(--cr-ink)]"
                  )}
                >
                  <span>العربية</span>
                  <span className="text-[11px] opacity-75">AR</span>
                </button>
              </div>
            )}
          </div>

          <a
            href="#login"
            className="hidden sm:inline-block text-[13.5px] font-medium text-[var(--cr-ink)] transition-colors hover:text-[var(--cr-muted-ink)] whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cr-accent)]"
          >
            {copy.nav.login}
          </a>

          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-[var(--cr-primary)] px-5 sm:px-6 py-2.5 text-[13px] font-medium tracking-[0.01em] text-[var(--cr-white)] transition-colors hover:bg-[var(--cr-primary-hover)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cr-accent)]"
          >
            {copy.nav.bookNow}
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.closeMenuLabel : copy.nav.menuLabel}
            className="inline-flex md:hidden items-center justify-center rounded-full p-2 text-[var(--cr-ink)] hover:bg-[var(--cr-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cr-accent)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--cr-divider)] bg-[var(--cr-ivory)] px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "py-1.5 text-[15px] transition-colors",
                  item.active
                    ? "font-semibold text-[var(--cr-ink)]"
                    : "font-normal text-[var(--cr-muted-ink)] hover:text-[var(--cr-ink)]"
                )}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 border-t border-[var(--cr-divider)] pt-3 text-[15px] font-medium text-[var(--cr-ink)]"
            >
              {copy.nav.login}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
