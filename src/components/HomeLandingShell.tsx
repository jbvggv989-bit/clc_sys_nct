"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Locale, translations } from "@/lib/translations";

export function HomeLandingShell() {
  const [locale, setLocale] = useState<Locale>("en");
  const copy = translations[locale];

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[var(--cr-ivory)] text-[var(--cr-ink)]"
    >
      <Navbar copy={copy} locale={locale} onLocaleChange={setLocale} />
      <main>
        <HeroSection copy={copy} />
      </main>
    </div>
  );
}
