import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { FloralMark } from "./FloralMark";

interface HeroProps {
  onViewPackages?: () => void;
  onViewSamples?: () => void;
}

export function Hero({ onViewPackages, onViewSamples }: HeroProps) {
  return (
    <section className="hero-section relative overflow-hidden px-5 pb-20 pt-6 sm:px-8 sm:pb-28 sm:pt-8">
      <div className="hero-topline mx-auto flex max-w-7xl items-center justify-between">
        <a href="#" className="brand-lockup" aria-label="Golden Hour Invitations home">
          <span className="brand-icon"><FloralMark /></span>
          <span>
            <span className="brand-name">Golden Hour</span>
            <span className="brand-caption">DIGITAL WEDDING STUDIO</span>
          </span>
        </a>
        <button
          type="button"
          className="nav-demo hidden sm:inline-flex"
          onClick={onViewSamples}
          lang="my"
        >
          Sample ကြည့်ရန် <ArrowUpRight size={14} />
        </button>
        <button
          type="button"
          className="mobile-demo sm:hidden"
          onClick={onViewSamples}
          aria-label="Sample ကြည့်ရန်"
        >
          <ArrowUpRight size={18} />
        </button>
      </div>

      <FloralMark className="hero-flower hero-flower-left" />
      <FloralMark className="hero-flower hero-flower-right" />

      <div className="hero-content relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="eyebrow"><span /> YOUR STORY, BEAUTIFULLY INVITED <span /></div>
        <div className="hero-seal" aria-hidden="true">
          <span className="seal-line" />
          <Sparkles size={16} strokeWidth={1.4} />
          <span className="seal-line" />
        </div>
        <p className="hero-pretitle">A little invitation to forever</p>
        <h1 className="hero-title">
          Digital Wedding
          <span>Invitation Packages</span>
        </h1>
        <p className="hero-burmese" lang="my">
          ဒစ်ဂျစ်တယ် မင်္ဂလာဖိတ်စာ ဝန်ဆောင်မှု Package များ
        </p>
        <p className="hero-description" lang="my">
          သင့်ရဲ့ အထူးနေ့လေးအတွက် တစ်သက်တာသိမ်းထားနိုင်မယ့်၊ ဖုန်းတိုင်းမှာလှပစွာကြည့်ရှုနိုင်တဲ့
          ဒစ်ဂျစ်တယ်ဖိတ်စာလေးများ။ Viber၊ Messenger၊ Telegram တို့မှ အလွယ်တကူမျှဝေပြီး
          ခေတ်မီ interactive features များကို အသုံးပြုလိုက်ပါ။
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="button button-gold"
            onClick={onViewPackages}
            lang="my"
          >
            Package များကြည့်ရန် <ArrowDown size={16} />
          </button>
          <button
            type="button"
            className="button button-outline"
            onClick={onViewSamples}
            lang="my"
          >
            <span className="play-dot" /> Sample ကြည့်ရန်
          </button>
        </div>
        <div className="hero-note">
          <span className="note-rule" />
          MADE WITH LOVE, SHARED WITH JOY
          <span className="note-rule" />
        </div>
      </div>
      <div className="hero-bottom-ornament" aria-hidden="true"><span>✦</span></div>
    </section>
  );
}