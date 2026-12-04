"use client";

import { useState } from "react";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { OrderSteps } from "@/components/OrderSteps";
import { PackageCards } from "@/components/PackageCards";
import { Reveal } from "@/components/Reveal";
import { SampleDemos } from "@/components/SampleDemos";

export default function Home() {
  const [showPackages, setShowPackages] = useState(false);
  const [showSamples, setShowSamples] = useState(false);

  const handleOpenPackages = () => {
    setShowPackages(true);
    setTimeout(() => {
      document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleOpenSamples = () => {
    setShowSamples(true);
    setTimeout(() => {
      document.getElementById("sample-demos")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main>
      <Hero
        onViewPackages={handleOpenPackages}
        onViewSamples={handleOpenSamples}
      />

      {showPackages && (
        <section className="packages-section" id="packages">
          <Reveal className="section-heading">
            <p className="section-kicker">THOUGHTFULLY MADE FOR YOUR DAY</p>
            <h2>Choose your <em>invitation</em></h2>
            <p className="section-subtitle" lang="my">
              အမှတ်တရနေ့လေးကို ပိုမိုထူးခြားစေမယ့် Package ကို ရွေးချယ်လိုက်ပါ။
            </p>
          </Reveal>
          <PackageCards />
          <p className="packages-note" lang="my">
            Package အားလုံးတွင် ဖုန်း၊ Tablet နှင့် ကွန်ပျူတာများဖြင့် ကြည့်ရှုနိုင်သော
            Mobile-friendly ဖိတ်စာ Link ပါဝင်ပါသည်။
          </p>
        </section>
      )}

      {showSamples && <SampleDemos />}

      <ComparisonTable />
      <OrderSteps />
      <ContactFooter />
    </main>
  );
}