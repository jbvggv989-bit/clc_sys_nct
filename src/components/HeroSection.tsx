import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CLIENT } from "@/config/client";
import { HeroCopy } from "@/lib/translations";

interface HeroSectionProps {
  copy: HeroCopy;
}

export function HeroSection({ copy }: HeroSectionProps) {
  const { hero } = copy;

  return (
    <section
      id="home"
      aria-labelledby="hero-headline"
      className="w-full bg-[var(--cr-ivory)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-8 sm:py-11 lg:py-12 xl:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left Column: Messaging, Dual CTAs & Bottom Trust Strip */}
          <div className="flex flex-col justify-between pt-2 lg:pt-14 pb-1">
            <div className="my-auto lg:my-0">
              <p className="mb-4 sm:mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--cr-muted-ink)]">
                {hero.eyebrow}
              </p>

              <h1
                id="hero-headline"
                className="mb-5 sm:mb-6 font-heading text-[40px] sm:text-[50px] lg:text-[54px] xl:text-[62px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--cr-ink)]"
              >
                {hero.headlineLine1}
                <br />
                {hero.headlineLine2}
              </h1>

              <p className="mb-8 sm:mb-9 max-w-[430px] text-[15px] sm:text-[15.5px] leading-[1.65] text-[var(--cr-muted-ink)]">
                {hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#book"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--cr-primary)] px-7 py-3.5 text-[13.5px] font-medium text-[var(--cr-white)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--cr-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cr-accent)]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--cr-outline-border)] bg-transparent px-7 py-3.5 text-[13.5px] font-medium text-[var(--cr-ink)] transition-colors duration-200 hover:border-[var(--cr-primary)]/40 hover:bg-[var(--cr-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cr-accent)]"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Bottom Trust Strip */}
            <div className="mt-10 lg:mt-14 border-t border-[var(--cr-divider)] pt-5">
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] sm:text-[12.5px] text-[var(--cr-muted-ink)]"
                aria-label="Clinic trust metrics"
              >
                <span>
                  <strong className="font-semibold text-[var(--cr-ink)]">
                    {hero.trustMetrics.ratingValue}
                  </strong>{" "}
                  {hero.trustMetrics.ratingLabel}
                </span>
                <span aria-hidden="true" className="text-[var(--cr-outline-border)]">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-[var(--cr-ink)]">
                    {hero.trustMetrics.reviewsValue}
                  </strong>{" "}
                  {hero.trustMetrics.reviewsLabel}
                </span>
                <span aria-hidden="true" className="text-[var(--cr-outline-border)]">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-[var(--cr-ink)]">
                    {hero.trustMetrics.yearsValue}
                  </strong>{" "}
                  {hero.trustMetrics.yearsLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Visual & Live Availability Badge */}
          <div className="relative w-full">
            <div className="relative h-[400px] sm:h-[490px] lg:h-[530px] xl:h-[570px] w-full overflow-hidden rounded-[20px] bg-[var(--cr-secondary)] shadow-[var(--cr-shadow-photo)]">
              <Image
                src={CLIENT.heroImageSrc}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              {/* Soft bottom gradient for legible frosted badge contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/15 to-transparent"
              />

              {/* Floating Availability Badge */}
              <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 rtl:left-auto rtl:right-5 rtl:sm:right-6 z-10 inline-flex max-w-[calc(100%-2.5rem)] items-center rounded-full border border-[var(--cr-glass-border)] bg-[var(--cr-glass)] px-4 sm:px-5 py-2.5 text-[12px] sm:text-[12.5px] text-[var(--cr-ink)] backdrop-blur-md shadow-[var(--cr-shadow-glass)]">
                <span className="truncate">
                  <strong className="font-semibold text-[var(--cr-ink)]">
                    {hero.availabilityPrefix}
                  </strong>{" "}
                  <span className="text-[var(--cr-ink)]/90">
                    {hero.availabilityValue}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
