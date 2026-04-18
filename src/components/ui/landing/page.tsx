"use client";

import { LandingFooter } from "@/components/ui/landing/landing-footer";
import { LandingHero } from "@/components/ui/landing/landing-hero";
import { LandingNav } from "@/components/ui/landing/landing-nav";
import { LandingApp } from "./landing-app";
import { LandingFeatures } from "./landing-features";
import { LandingHowItWorks } from "./landing-how-it-works";

export default function LandingPage() {
  return (
    <div className="bg-[#080808] text-zinc-100 font-[family-name:var(--font-geist-sans)]">
      <LandingNav />
      <LandingHero />
      <LandingApp />
      <LandingFeatures />
      <LandingHowItWorks />
      <LandingFooter />
    </div>
  );
}
