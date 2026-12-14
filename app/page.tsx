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
  const [showPackages, setShowPackages] = useState(true);
  const [showSamples, setShowSamples] = useState(true);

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

      {/* Hero အောက်မှာ တိုက်ရိုက်ပေါ်မည့် Canva vs Custom Coding ကွာခြားချက် */}
      <section
        lang="my"
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "2.5rem 1.25rem 1rem",
        }}
      >
        <p
          style={{
            textAlign: "center",
            fontSize: "0.85rem",
            letterSpacing: "0.08em",
            color: "#8C735B",
            marginBottom: "1rem",
            fontWeight: 600,
          }}
        >
          CANVA EDITION VS CUSTOM CODING — ဘာတွေ ကွာခြားသလဲ?
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {/* Left Card: Canva Edition */}
          <div
            style={{
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(184, 151, 104, 0.35)",
              backgroundColor: "rgba(250, 246, 240, 0.75)",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: "0.75rem",
                padding: "3px 10px",
                borderRadius: "999px",
                backgroundColor: "rgba(184, 151, 104, 0.18)",
                color: "#8C735B",
                fontWeight: 600,
                marginBottom: "0.6rem",
              }}
            >
              INTERACTIVE WEB CARD
            </span>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.75rem" }}>
              Canva Edition
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.55rem", fontSize: "0.92rem" }}>
              <li>✦ <strong>စာအိတ်ပွင့် Animation</strong> ပါဝင်သော Luxury Card ဒီဇိုင်း</li>
              <li>✦ Pre-wedding ဓာတ်ပုံ <strong>(၅ – ၈ ပုံ)</strong> နှင့် Love Story</li>
              <li>✦ <strong>Google Form</strong> မှတစ်ဆင့် RSVP စာရင်းကောက်ယူခြင်း</li>
              <li>✦ အချိန်တိုအတွင်း <strong>အမြန်ဆုံး</strong> ပြင်ဆင်အပ်နှံနိုင်ခြင်း</li>
            </ul>
          </div>

          {/* Right Card: Custom Coding Web */}
<div
  style={{
    padding: "1.5rem",
    borderRadius: "16px",
    border: "1px solid rgba(184, 151, 104, 0.55)",
    backgroundColor: "#FAF6F0",
  }}
>
  <span
    style={{
      display: "inline-block",
      fontSize: "0.75rem",
      padding: "3px 10px",
      borderRadius: "999px",
      backgroundColor: "#B89768",
      color: "#FFFFFF",
      fontWeight: 600,
      marginBottom: "0.6rem",
    }}
  >
    FULL WEBSITE SYSTEM
  </span>
  <h3 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.75rem" }}>
    Custom Coding Web
  </h3>
  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.55rem", fontSize: "0.92rem" }}>
    <li>✦ <strong>Live Countdown Timer</strong> နှင့် ဓာတ်ပုံများစွာပါဝင်သော <strong>Photo Album</strong></li>
    <li>✦ Website ပေါ်တွင် တိုက်ရိုက် <strong>RSVP & ဆုတောင်းစာ</strong> ပေးပို့နိုင်ခြင်း</li>
    <li>✦ Theme အရောင်ပြောင်းလဲခြင်း နှင့် <strong>မြန်မာ / Eng (၂) ဘာသာ</strong> စနစ်</li>
    <li>✦ မင်္ဂလာမောင်နှံနာမည်ဖြင့် <strong>သီးသန့် Website Link & QR Code</strong> ပါဝင်ခြင်း</li>
  </ul>
</div>
        </div>
      </section>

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