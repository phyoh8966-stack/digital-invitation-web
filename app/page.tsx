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

          <div
            className="packages-note"
            lang="my"
            style={{
              textAlign: "left",
              maxWidth: "820px",
              margin: "2rem auto 0",
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(184, 151, 104, 0.35)",
              backgroundColor: "rgba(250, 246, 240, 0.7)",
            }}
          >
            <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.6rem" }}>
              Canva Edition နှင့် Custom Coding Web ဘာတွေ ကွာခြားသလဲ?
            </h3>
            <p style={{ marginBottom: "1rem", opacity: 0.85 }}>
              မင်္ဂလာမောင်နှံတို့ စိတ်ကြိုက်ရွေးချယ်နိုင်ရန် ဖန်တီးမှုပုံစံ (၂) မျိုးလုံး၏
              အားသာချက်များကို အောက်ပါအတိုင်း ခွဲခြားဖော်ပြပေးထားပါသည်—
            </p>

            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <strong>1. Canva Edition (Interactive Web Card)</strong>
                <ul style={{ marginTop: "0.35rem", paddingLeft: "1.25rem", lineHeight: 1.7 }}>
                  <li>
                    <strong>ဖန်တီးမှုပုံစံ :</strong> ဒီဇိုင်းအလှအပနှင့် စာအိတ်ဖွင့်လိုက်သကဲ့သို့
                    Animation အပြင်အဆင်ကို အဓိကဦးစားပေးထားသော Interactive Card ပုံစံ ဖြစ်ပါသည်။
                  </li>
                  <li>
                    <strong>အဓိက ပါဝင်ချက်များ :</strong> စာအိတ်ပွင့် Animation၊ နောက်ခံတေးဂီတ၊
                    ဖိတ်ကြားလွှာနှင့် Love Story ဓာတ်ပုံများ၊ Google Map လမ်းညွှန်နှင့် Google Form
                    မှတစ်ဆင့် RSVP စာရင်းပေးသွင်းခြင်းတို့ ပါဝင်ပါသည်။
                  </li>
                  <li>
                    <strong>အသင့်တော်ဆုံးသူများ :</strong> ရိုးရှင်းလှပပြီး Animation ဆန်ဆန်
                    ဖိတ်စာကတ်လေး ဖန်တီးလိုသူများနှင့် အချိန်တိုအတွင်း အမြန်အပ်နှံလိုသူများအတွက်
                    အထူးသင့်တော်ပါသည်။
                  </li>
                </ul>
              </div>

              <div>
                <strong>2. Custom Coding Web (Full Website System)</strong>
                <ul style={{ marginTop: "0.35rem", paddingLeft: "1.25rem", lineHeight: 1.7 }}>
                  <li>
                    <strong>ဖန်တီးမှုပုံစံ :</strong> မင်္ဂလာပွဲအတွက် သီးသန့် Website တစ်ခုအဖြစ်
                    Code ရေးသားဖန်တီးပေးထားသော စနစ်အပြည့်အစုံ ဖြစ်ပါသည်။
                  </li>
                  <li>
                    <strong>အဓိက ပါဝင်ချက်များ :</strong> Live Countdown Timer၊ ဓာတ်ပုံများစွာ
                    စုစည်းကြည့်ရှုနိုင်မည့် Photo Album၊ Website ပေါ်တွင် တိုက်ရိုက်ဖြည့်သွင်းနိုင်သော
                    RSVP နှင့် ဆုတောင်းစာ (Blessing) စနစ်၊ Theme အရောင်ပြောင်းလဲခြင်းနှင့်
                    မြန်မာ/English (၂) ဘာသာ ပြောင်းလဲဖတ်ရှုနိုင်ခြင်းတို့ ပါဝင်ပါသည်။
                  </li>
                  <li>
                    <strong>အသင့်တော်ဆုံးသူများ :</strong> ဧည့်သည်များအနေဖြင့် Website ပေါ်တွင်
                    တိုက်ရိုက် RSVP ပြုလုပ်စေလိုသူများ၊ Pre-wedding ဓာတ်ပုံအများအပြားကို Album
                    သဖွယ် ပြသလိုသူများနှင့် ကိုယ်ပိုင်စိတ်ကြိုက် Feature များ ထည့်သွင်းလိုသူများအတွက်
                    အသင့်တော်ဆုံး ဖြစ်ပါသည်။
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {showSamples && <SampleDemos />}

      <ComparisonTable />
      <OrderSteps />
      <ContactFooter />
    </main>
  );
}