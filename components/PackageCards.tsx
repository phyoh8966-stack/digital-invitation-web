"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, ExternalLink, X } from "lucide-react";
import { packages, type Package } from "@/data/packages";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

function withOrderMessage(configuredUrl: string, packageInfo: Package) {
  const url = new URL(configuredUrl);
  url.searchParams.delete("text");
  const query = url.searchParams.toString();
  const baseUrl = `${url.protocol}//${url.host}${url.pathname}`;
  const message = `မင်္ဂလာပါ ${packageInfo.name} (${packageInfo.price}) မှာယူချင်လို့ပါ`;

  return `${baseUrl}?${query}${query ? "&" : ""}text=${encodeURIComponent(message)}${url.hash}`;
}

function contactHref(channel: "messenger" | "viber" | "telegram", packageInfo: Package) {
  if (channel === "messenger") {
    return `${siteConfig.messengerUrl}?ref=${encodeURIComponent(`${packageInfo.name} - ${packageInfo.price}`)}`;
  }
  if (channel === "viber") {
    return withOrderMessage(siteConfig.viberUrl, packageInfo);
  }
  return withOrderMessage(siteConfig.telegramUrl, packageInfo);
}

export function PackageCards() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  return (
    <>
      <div className="package-grid">
        {packages.map((packageInfo, index) => (
          <Reveal key={packageInfo.id} delay={index * 0.07} className="package-grid-item">
            <motion.article
              whileHover={{ y: -7 }}
              transition={{ duration: 0.25 }}
              className={`package-card ${packageInfo.highlight ? "package-card-featured" : ""}`}
            >
              {packageInfo.highlight && (
                <div className="best-ribbon" lang="my">
                  <span>BEST VALUE</span>
                  <span>လူကြိုက်အများဆုံး</span>
                </div>
              )}
              {packageInfo.platform === "canva" && !packageInfo.highlight && (
                <div className="best-ribbon" lang="my">
                  <span>CANVA EDITION</span>
                  <span>Canva ဖြင့်ဖန်တီးထားသည်</span>
                </div>
              )}
              <div className="card-topline">
                <span className="card-number">{packageInfo.number}</span>
                <span className="card-ornament" aria-hidden="true">
                  {packageInfo.platform === "canva" ? "CANVA ✦" : "✦"}
                </span>
              </div>
              <h3 className="package-name">{packageInfo.name}</h3>
              <div className="price-line">
                <span className="price">{packageInfo.price.replace(" Ks", "")}</span>
                <span className="currency">Ks</span>
              </div>
              <div className="price-caption">
                {packageInfo.platform === "canva"
                  ? "CANVA INTERACTIVE WEB · FAST DELIVERY"
                  : "ONE-TIME PAYMENT · YOURS TO KEEP"}
              </div>
              <div className="card-divider"><span>❧</span></div>
              <ul className="feature-list" lang="my">
                {packageInfo.features.map((feature) => (
                  <li key={feature}>
                    <span className="check-wrap"><Check size={12} strokeWidth={2.2} /></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="package-card-actions">
                <button
                  type="button"
                  className={`order-button ${packageInfo.highlight ? "order-button-featured" : ""}`}
                  onClick={() => setSelectedPackage(packageInfo)}
                  lang="my"
                >
                  ဒီ Package မှာယူမည်
                  <span aria-hidden="true">↗</span>
                </button>
                <a
                  className="sample-button"
                  href={packageInfo.sampleUrl}
                  target="_blank"
                  rel="noreferrer"
                  lang="my"
                >
                  {packageInfo.platform === "canva" ? "Canva Sample ကြည့်ရန်" : "Sample ကြည့်ရန်"}{" "}
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedPackage(null);
            }}
          >
            <motion.div
              className="order-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <button className="modal-close" type="button" onClick={() => setSelectedPackage(null)} aria-label="Close order options">
                <X size={18} />
              </button>
              <div className="modal-flower">✧</div>
              <p className="modal-eyebrow">YOUR FOREVER STARTS HERE</p>
              <h2 id="order-modal-title">Let&apos;s make it yours</h2>
              <p className="modal-package">{selectedPackage.name} <span>·</span> {selectedPackage.price}</p>
              <p className="modal-copy" lang="my">အောက်ပါနည်းလမ်းများထဲမှ တစ်ခုကိုရွေးပြီး ဆက်သွယ်မှာယူနိုင်ပါတယ်။</p>
              <div className="modal-contacts">
                <a href={contactHref("messenger", selectedPackage)} target="_blank" rel="noreferrer" onClick={() => setSelectedPackage(null)}>
                  <span className="channel-icon channel-messenger">M</span><span>Messenger<small>Quick chat</small></span><span className="channel-arrow">↗</span>
                </a>
                <a href={contactHref("viber", selectedPackage)} onClick={() => setSelectedPackage(null)}>
                  <span className="channel-icon channel-viber">V</span><span>Viber<small>Send your order</small></span><span className="channel-arrow">↗</span>
                </a>
                <a href={contactHref("telegram", selectedPackage)} target="_blank" rel="noreferrer" onClick={() => setSelectedPackage(null)}>
                  <span className="channel-icon channel-telegram">➤</span><span>Telegram<small>Share your order</small></span><span className="channel-arrow">↗</span>
                </a>
              </div>
              <div className="modal-footnote"><CheckCircle2 size={14} /> We&apos;ll be in touch to help with every detail.</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}