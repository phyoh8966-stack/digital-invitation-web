import { ComparisonTable } from "@/components/ComparisonTable";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { OrderSteps } from "@/components/OrderSteps";
import { PackageCards } from "@/components/PackageCards";
import { Reveal } from "@/components/Reveal";
import { SampleDemos } from "@/components/SampleDemos";

export default function Home() {
  return (
    <main>
      <Hero />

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

      <SampleDemos />
      <ComparisonTable />
      <OrderSteps />
      <ContactFooter />
    </main>
  );
}
