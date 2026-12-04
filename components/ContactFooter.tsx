import { ArrowUpRight, Heart, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FloralMark } from "./FloralMark";

export function ContactFooter() {
  return (
    <>
      <section className="contact-section" id="contact">
        <FloralMark className="contact-flower contact-flower-one" />
        <FloralMark className="contact-flower contact-flower-two" />
        <div className="contact-content">
          <p className="section-kicker">WE CAN&apos;T WAIT TO HEAR YOUR STORY</p>
          <h2>Let&apos;s create something<br /><em>worth keeping.</em></h2>
          <p lang="my">သင့်ရဲ့ အထူးနေ့လေးအတွက် အမှတ်တရဖိတ်စာတစ်ခု အတူဖန်တီးကြရအောင်။</p>
          <a className="button button-gold contact-cta" href={siteConfig.messengerUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> Say hello <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
      <footer className="site-footer">
        <a href="#" className="footer-brand"><FloralMark /> Golden Hour</a>
        <p>Made with <Heart size={12} fill="currentColor" /> for your forever.</p>
        <span>© GOLDEN HOUR INVITATIONS</span>
      </footer>
      <nav className="floating-contact" aria-label="Quick contact">
        <a href={siteConfig.messengerUrl} target="_blank" rel="noreferrer" aria-label="Contact us on Messenger">
          <span className="float-icon messenger-icon">M</span><span className="float-label">Messenger</span>
        </a>
        <a href={siteConfig.viberUrl} aria-label="Contact us on Viber">
          <span className="float-icon viber-icon">V</span><span className="float-label">Viber</span>
        </a>
        <a href={siteConfig.telegramUrl} target="_blank" rel="noreferrer" aria-label="Contact us on Telegram">
          <span className="float-icon telegram-icon">➤</span><span className="float-label">Telegram</span>
        </a>
        <a href={`tel:${siteConfig.phone}`} aria-label={`Call ${siteConfig.phone}`}>
          <span className="float-icon phone-icon"><Phone size={15} /></span><span className="float-label">Call</span>
        </a>
      </nav>
    </>
  );
}
