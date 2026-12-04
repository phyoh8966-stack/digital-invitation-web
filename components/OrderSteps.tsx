import { ArrowRight, Images, MessageCircleHeart, Send } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Package ရွေးချယ်ခြင်း",
    description: "သင့်ရဲ့လိုအပ်ချက်နဲ့ အကိုက်ညီဆုံးဖိတ်စာ Package ကို ရွေးချယ်လိုက်ပါ။",
    icon: MessageCircleHeart,
  },
  {
    number: "02",
    title: "အချက်အလက်နှင့် ဓာတ်ပုံများ ပေးပို့ခြင်း",
    description: "မင်္ဂလာပွဲအချက်အလက်နဲ့ သင်နှစ်သက်ရာ Pre-wedding ဓာတ်ပုံတွေကို ပေးပို့ပါ။",
    icon: Images,
  },
  {
    number: "03",
    title: "ဒီဇိုင်းစစ်ဆေးပြီး Link ရယူခြင်း",
    description: "သင့်ဖိတ်စာကို စစ်ဆေးအတည်ပြုပြီးတဲ့အခါ မျှဝေဖို့ Link လေးရယူလိုက်ပါ။",
    icon: Send,
  },
];

export function OrderSteps() {
  return (
    <section className="steps-section" id="how-to-order">
      <Reveal className="section-heading">
        <p className="section-kicker">SIMPLE AS 1, 2, 3</p>
        <h2>From hello to <em>happily ever after</em></h2>
        <p className="section-subtitle" lang="my">မှာယူပုံ အဆင့်ဆင့်</p>
      </Reveal>
      <div className="steps-grid">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <Reveal key={step.number} delay={index * 0.1} className="step-wrap">
              <article className="step-card">
                <span className="step-number">{step.number}</span>
                <div className="step-icon"><Icon size={23} strokeWidth={1.4} /></div>
                <h3 lang="my">{step.title}</h3>
                <p lang="my">{step.description}</p>
              </article>
              {index < steps.length - 1 && <ArrowRight className="step-arrow" size={17} />}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
