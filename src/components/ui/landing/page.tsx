"use client";

import { LandingCta } from "@/components/ui/landing/landing-cta";
import { LandingFeatures } from "@/components/ui/landing/landing-features";
import { LandingFooter } from "@/components/ui/landing/landing-footer";
import { LandingHero } from "@/components/ui/landing/landing-hero";
import { LandingHowItWorks } from "@/components/ui/landing/landing-how-it-works";
import { LandingNav } from "@/components/ui/landing/landing-nav";

export default function LandingPage() {
  return (
    <div className="bg-[#080808] text-zinc-100 font-[family-name:var(--font-geist-sans)]">
      <LandingNav />
      <LandingHero />
      <LandingFeatures />
      <LandingHowItWorks />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
