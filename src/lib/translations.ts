import { CLIENT } from "@/config/client";

export type Locale = "en" | "ar";

export interface HeroCopy {
  brandWordmark: string;
  nav: {
    home: string;
    about: string;
    services: string;
    results: string;
    contact: string;
    login: string;
    bookNow: string;
    langLabel: string;
    menuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustMetrics: {
      ratingValue: string;
      ratingLabel: string;
      reviewsValue: string;
      reviewsLabel: string;
      yearsValue: string;
      yearsLabel: string;
    };
    imageAlt: string;
    availabilityPrefix: string;
    availabilityValue: string;
  };
}

export const translations: Record<Locale, HeroCopy> = {
  en: {
    brandWordmark: CLIENT.wordmark,
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      results: "Results",
      contact: "Contact",
      login: "Login",
      bookNow: "Book Now",
      langLabel: "EN",
      menuLabel: "Open menu",
      closeMenuLabel: "Close menu",
    },
    hero: {
      eyebrow: CLIENT.branchesLabel,
      headlineLine1: "Refined Beauty,",
      headlineLine2: "Rooted in Science.",
      subtitle:
        "Bespoke dermatology, aesthetic medicine, and wellness tailored to your natural radiance.",
      primaryCta: "Book Consultation",
      secondaryCta: "Explore Services",
      trustMetrics: {
        ratingValue: `${CLIENT.googleRating} ★`,
        ratingLabel: "Google Rating",
        reviewsValue: CLIENT.reviewsCount,
        reviewsLabel: "Reviews",
        yearsValue: CLIENT.yearsExcellence,
        yearsLabel: "Years Excellence",
      },
      imageAlt: `${CLIENT.name} sunlit luxury clinic reception with sculpted plaster arches, travertine marble desk, warm fluted wood paneling, and indoor greenery`,
      availabilityPrefix: "Next Available:",
      availabilityValue: `${CLIENT.nextAvailableSlot} · ${CLIENT.nextAvailableBranch}`,
    },
  },
  ar: {
    brandWordmark: "عيادات ريفيرا",
    nav: {
      home: "الرئيسية",
      about: "عن العيادة",
      services: "الخدمات",
      results: "النتائج",
      contact: "تواصل معنا",
      login: "تسجيل الدخول",
      bookNow: "احجز الآن",
      langLabel: "AR",
      menuLabel: "فتح القائمة",
      closeMenuLabel: "إغلاق القائمة",
    },
    hero: {
      eyebrow: "القاهرة الجديدة · الشيخ زايد",
      headlineLine1: "جمالٌ راقٍ،",
      headlineLine2: "مبنيّ على العلم.",
      subtitle:
        "عناية متخصصة في الأمراض الجلدية والطب التجميلي والعافية مصممة لإبراز إشراقتك الطبيعية.",
      primaryCta: "احجز استشارة",
      secondaryCta: "استكشف الخدمات",
      trustMetrics: {
        ratingValue: `${CLIENT.googleRating} ★`,
        ratingLabel: "تقييم جوجل",
        reviewsValue: CLIENT.reviewsCount,
        reviewsLabel: "تقييم",
        yearsValue: CLIENT.yearsExcellence,
        yearsLabel: "عاماً من التميّز",
      },
      imageAlt: "استقبال عيادة فاخرة مشمسة بأقواس جبسية منحوتة ومكتب رخام ترافرتين وألواح خشبية دافئة ونباتات داخلية",
      availabilityPrefix: "أقرب موعد متاح:",
      availabilityValue: "اليوم، ٢:٠٠ م · القاهرة الجديدة",
    },
  },
};
